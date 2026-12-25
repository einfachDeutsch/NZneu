/* Netzwerk neu A2 · Kapitel 10 "Zusammen leben" — chapter data (v2 engine). Same task ids and storage key as the classic "Kapitel 10.html". */
(() => {
  "use strict";
  const CHAPTER_CONFIG = {
 "nr": 10,
 "title": "Zusammen leben",
 "storageKey": "netzwerk_interactive_kap10_v1",
 "backupName": "netzwerk_neu_a2_kapitel10_backup.json",
 "mediaSubtitle": "12 Kursbuch-Tracks, 7 Übungsbuch-Tracks (mit offiziellen Transkripten), die Video-Szenen 26 bis 28 der Netzwerk-WG und Grammatik-Clip 3",
 "kbAudioTitle": "Kursbuch Audio-Tracks (KB 2.30 – 2.41)",
 "kbAudioSub": "Original Klett Audios · offizielle Transkripte",
 "ubAudioTitle": "Übungsbuch Audio-Tracks (ÜB 2.26 – 2.32)",
 "ubAudioSub": "Original Klett Audios · offizielle Transkripte",
 "videoTitle": "Die Netzwerk-WG · Video-Szenen 26 bis 28 (KB S. 50)",
 "kkSub": "Redemittel und Grammatik aus Kursbuch S. 51 und Übungsbuch R1–R3 (S. 127) auf einen Blick",
 "vocabSub": "Offizielle Wortliste (ÜB Lernwortschatz S. 128–129)",
 "canDoItems": [
  {
   "id": "c1",
   "txt": "Ich kann Informationen zur Wohnsituation verstehen und über Wohnformen sprechen (KB 1–2; ÜB 1–2)."
  },
  {
   "id": "c2",
   "txt": "Ich kann um einen Gefallen bitten, mich beschweren und mich entschuldigen (KB 3–4; ÜB 3–4, R1)."
  },
  {
   "id": "c3",
   "txt": "Ich kann Orts- und Richtungsangaben mit Wechselpräpositionen (Wo? + Dativ / Wohin? + Akkusativ) richtig machen und ein Fest vorbereiten (KB 5; ÜB 5, R2)."
  },
  {
   "id": "c4",
   "txt": "Ich kann Erfahrungsberichte zum Wohnungstausch verstehen und mit „als“ und „wenn“ über Vergangenes berichten (KB 6–7; ÜB 6–7, R3)."
  },
  {
   "id": "c5",
   "txt": "Ich kann eine Stadt präsentieren sowie Informationen über Haustiere verstehen, darüber sprechen und darauf reagieren (KB 8–11; ÜB 8–11)."
  },
  {
   "id": "c6",
   "txt": "Ich kann eine Tiergeschichte schreiben, anhand einer Checkliste verbessern und die WG-Szenen verstehen (KB 12–15; ÜB 12)."
  }
 ],
 "coverTopic": "Auftakt: Zusammen leben",
 "pageImages": true,
 "specialPages": {
  "kurzKlar": {
   "src": "KB",
   "page": 51
  },
  "rueckblick": {
   "src": "UB",
   "page": 127
  },
  "lernwortschatz": {
   "src": "UB",
   "pages": [
    128,
    129
   ]
  }
 }
};
  const AUDIO_TRACKS = {
 "kb_2_30": {
  "id": "kb_2_30",
  "source": "KB",
  "code": "KB 2.30",
  "title": "Wohnort 1: Hallig Südfall (KB 2a)",
  "dur": "00:53",
  "src": "assets/audio/NWn_A2_KB_Audio_2-030.mp3",
  "transcript": [
   {
    "sp": "Sprecher 1",
    "txt": "Ich wohne mit meiner Frau auf der Hallig Südfall in der Nordsee, weil ich hier arbeite. Südfall ist eine ganz kleine Insel, sie gehört zum Nationalpark Wattenmeer."
   },
   {
    "sp": "Sprecher 1",
    "txt": "Ich bin Biologe. Für mich sind die Vögel hier besonders interessant."
   },
   {
    "sp": "Sprecher 1",
    "txt": "Es ist oft einsam, denn wir wohnen nur zu zweit hier. Die wichtigsten Personen sind für uns unsere erwachsenen Kinder."
   },
   {
    "sp": "Sprecher 1",
    "txt": "Sie leben in Kiel, aber wir sind immer in Kontakt – über Telefon oder sie besuchen uns. Und natürlich sind meine Kollegen vom Nationalpark auch sehr wichtig."
   },
   {
    "sp": "Sprecher 1",
    "txt": "Es dürfen nur wenige Touristen auf die Insel, weil sie zum Nationalpark gehört."
   }
  ]
 },
 "kb_2_31": {
  "id": "kb_2_31",
  "source": "KB",
  "code": "KB 2.31",
  "title": "Wohnort 2: Hausboot (KB 2a)",
  "dur": "00:41",
  "src": "assets/audio/NWn_A2_KB_Audio_2-031.mp3",
  "transcript": [
   {
    "sp": "Sprecher 2",
    "txt": "Unser Hausboot ist einfach gemütlich, die Räume sind nicht hoch und auch nicht besonders groß, aber in unserer Wohngemeinschaft hat natürlich jeder ein eigenes Zimmer."
   },
   {
    "sp": "Sprecher 2",
    "txt": "Die Küche und das Bad teilen wir uns. Für uns ist das perfekt, die Atmosphäre ist einfach toll, auch wenn es im Winter ein bisschen kalt ist."
   },
   {
    "sp": "Sprecher 2",
    "txt": "Dafür kann man im Sommer die Füße ins Wasser hängen, wenn es heiß ist. Freunde kommen uns oft besuchen, weil sie es interessant finden, wie wir wohnen."
   },
   {
    "sp": "Sprecher 2",
    "txt": "Und wir finden es immer schön, wenn wir Besuch haben."
   }
  ]
 },
 "kb_2_32": {
  "id": "kb_2_32",
  "source": "KB",
  "code": "KB 2.32",
  "title": "Wohnort 3: Tiny House (KB 2a)",
  "dur": "00:44",
  "src": "assets/audio/NWn_A2_KB_Audio_2-032.mp3",
  "transcript": [
   {
    "sp": "Sprecher 3",
    "txt": "Man braucht eigentlich nicht viel. Deshalb wollten meine Freundin und ich ein kleines, einfaches Haus. Wir haben es selbst gebaut."
   },
   {
    "sp": "Sprecher 3",
    "txt": "Wir haben genug Platz, es gibt alles, was wir brauchen, aber man muss natürlich gut organisieren. Jede Sache, jeder Gegenstand hat seinen Platz."
   },
   {
    "sp": "Sprecher 3",
    "txt": "Man muss immer aufräumen. Viele Leute verstehen nicht, dass wir zusammen auf so wenig Platz leben."
   },
   {
    "sp": "Sprecher 3",
    "txt": "Aber meine Freundin ist der wichtigste Mensch in meinem Leben, für mich ist das kein Problem. In ein paar Monaten bekommen wir ein Kind. Ich weiß nicht, wie das wird."
   },
   {
    "sp": "Sprecher 3",
    "txt": "Kann man als Familie in so einem kleinen Haus wohnen?"
   }
  ]
 },
 "kb_2_33": {
  "id": "kb_2_33",
  "source": "KB",
  "code": "KB 2.33",
  "title": "Wohnort 4: Einsamer Bauernhof (KB 2a)",
  "dur": "00:42",
  "src": "assets/audio/NWn_A2_KB_Audio_2-033.mp3",
  "transcript": [
   {
    "sp": "Sprecher 4",
    "txt": "Ich lebe mit meiner Familie auf einem alten Bauernhof, weit weg vom Dorf und von der Stadt. Für uns ist das Leben hier schön so, wie es ist."
   },
   {
    "sp": "Sprecher 4",
    "txt": "Wir brauchen den Stress und Lärm einer Stadt nicht. Viele Leute denken, dass das Leben hier langweilig ist."
   },
   {
    "sp": "Sprecher 4",
    "txt": "Aber ich habe ja den ganzen Tag Arbeit, da wird mir nicht langweilig. Wir haben viele Tiere. Um die müssen wir uns kümmern."
   },
   {
    "sp": "Sprecher 4",
    "txt": "Die Nachbarn sind wichtig, wenn man so weit weg vom Dorf lebt. Und wir haben gute Nachbarn in der Umgebung. Jeder hilft dem anderen, wenn er Hilfe braucht."
   }
  ]
 },
 "kb_2_34": {
  "id": "kb_2_34",
  "source": "KB",
  "code": "KB 2.34",
  "title": "Wohnort 5: Wagenburg (KB 2a)",
  "dur": "00:40",
  "src": "assets/audio/NWn_A2_KB_Audio_2-034.mp3",
  "transcript": [
   {
    "sp": "Sprecher 5",
    "txt": "Für mich ist die Wagenburg der ideale Wohnort. Das Leben ist einfach, aber schön. Natürlich ist es auch anstrengend."
   },
   {
    "sp": "Sprecher 5",
    "txt": "Man muss zum Beispiel Wasser holen und im Winter ist es ziemlich kalt. Im Sommer sind wir fast immer draußen. Wir machen dann viel zusammen."
   },
   {
    "sp": "Sprecher 5",
    "txt": "Wir organisieren auch Konzerte und Kunstprojekte. Die Bewohner sind wie eine große Familie, das ist super."
   },
   {
    "sp": "Sprecher 5",
    "txt": "Es ist immer jemand da, wenn man nicht allein sein will und mit jemandem sprechen möchte. Wir essen oft zusammen und wir entscheiden alles gemeinsam."
   }
  ]
 },
 "kb_2_35": {
  "id": "kb_2_35",
  "source": "KB",
  "code": "KB 2.35",
  "title": "Nachbarschaftsgespräch 1: Lärm (KB 3b–c)",
  "dur": "00:58",
  "src": "assets/audio/NWn_A2_KB_Audio_2-035.mp3",
  "transcript": [
   {
    "sp": "Frau Morena",
    "txt": "Guten Abend, Herr Olsen."
   },
   {
    "sp": "Herr Olsen",
    "txt": "Oh, hallo, Frau Morena."
   },
   {
    "sp": "Frau Morena",
    "txt": "Es ist 24 Uhr und die Musik ist sehr laut. Das geht wirklich nicht. Ich muss morgen arbeiten und ich kann bei diesem Lärm nicht schlafen."
   },
   {
    "sp": "Herr Olsen",
    "txt": "Oh, Verzeihung. Das tut mir leid. Ist es schon so spät?"
   },
   {
    "sp": "Frau Morena",
    "txt": "Ja, wie gesagt, Mitternacht."
   },
   {
    "sp": "Herr Olsen",
    "txt": "Ich habe gar nicht auf die Uhr gesehen. Und die Musik ist wohl wirklich ein bisschen zu laut. Ich mache sie gleich leiser."
   },
   {
    "sp": "Frau Morena",
    "txt": "Okay, danke."
   },
   {
    "sp": "Herr Olsen",
    "txt": "Oder wollen Sie reinkommen und mit uns feiern?"
   },
   {
    "sp": "Frau Morena",
    "txt": "Nein, ich muss früh aufstehen. Also, dann …"
   }
  ]
 },
 "kb_2_36": {
  "id": "kb_2_36",
  "source": "KB",
  "code": "KB 2.36",
  "title": "Nachbarschaftsgespräch 2: Blumen gießen (KB 3b–c)",
  "dur": "00:42",
  "src": "assets/audio/NWn_A2_KB_Audio_2-036.mp3",
  "transcript": [
   {
    "sp": "Frau Gromer",
    "txt": "Ach, Herr Wolny, guten Morgen. Gut, dass ich Sie treffe."
   },
   {
    "sp": "Herr Wolny",
    "txt": "Guten Morgen, Frau Gromer."
   },
   {
    "sp": "Frau Gromer",
    "txt": "Könnten Sie mir einen Gefallen tun?"
   },
   {
    "sp": "Herr Wolny",
    "txt": "Ja, gerne."
   },
   {
    "sp": "Frau Gromer",
    "txt": "Wir fahren am Samstag für eine Woche nach Italien. Könnten Sie unsere Blumen gießen?"
   },
   {
    "sp": "Herr Wolny",
    "txt": "Kein Problem. Das mache ich gern."
   },
   {
    "sp": "Frau Gromer",
    "txt": "Ach, vielen Dank. Haben Sie kurz Zeit? Dann kommen Sie doch gleich mit rein, dann zeige ich Ihnen alles."
   },
   {
    "sp": "Herr Wolny",
    "txt": "Ja, gut."
   },
   {
    "sp": "Frau Gromer",
    "txt": "Also, die Blumen hier im Wohnzimmer brauchen viel Wasser und diese Pflanze …"
   }
  ]
 },
 "kb_2_37": {
  "id": "kb_2_37",
  "source": "KB",
  "code": "KB 2.37",
  "title": "Melly erzählt (als / wenn, KB 7c)",
  "dur": "01:18",
  "src": "assets/audio/NWn_A2_KB_Audio_2-037.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Komm, Melly, trink einen Kaffee mit uns."
   },
   {
    "sp": "Melly",
    "txt": "Ja, gern. Ich brauche eine Pause."
   },
   {
    "sp": "○",
    "txt": "Kennst du Melly? Sie macht ein Semester bei uns."
   },
   {
    "sp": "Lea",
    "txt": "Jetzt schon! Hi Melly, ich bin Lea. Wo hast du bisher studiert?"
   },
   {
    "sp": "Melly",
    "txt": "In Fribourg."
   },
   {
    "sp": "Lea",
    "txt": "Spricht man da nicht Französisch?"
   },
   {
    "sp": "Melly",
    "txt": "Französisch und Deutsch. Aber als ich mit sechs in die Schule gekommen bin, da konnte ich nur Französisch."
   },
   {
    "sp": "○",
    "txt": "Warum kannst du dann so gut Deutsch?"
   },
   {
    "sp": "Melly",
    "txt": "Meine beste Freundin ist aus Zürich nach Fribourg gezogen. Wenn ich sie getroffen habe, haben wir meistens Deutsch geredet."
   },
   {
    "sp": "Melly",
    "txt": "Als ich dann 14 war, habe ich die Schule gewechselt. Ich war dann in einer zweisprachigen Schule mit Französisch und Deutsch."
   },
   {
    "sp": "Lea",
    "txt": "Und hast du manche Dinge nur in der einen oder in der anderen Sprache gemacht?"
   },
   {
    "sp": "Melly",
    "txt": "Das weiß ich nicht so genau … Doch, ich habe immer französische Musik gehört, wenn es mir nicht so gut gegangen ist, wenn ich ein bisschen traurig war."
   },
   {
    "sp": "○",
    "txt": "Wie findest du eigentlich Heidelberg?"
   },
   {
    "sp": "Melly",
    "txt": "Als ich zum ersten Mal hier war, vor ein paar Jahren, da hat es mir super gefallen. Es gefällt mir jetzt auch noch gut. Aber wenn man hier wohnt, dann …"
   }
  ]
 },
 "kb_2_38": {
  "id": "kb_2_38",
  "source": "KB",
  "code": "KB 2.38",
  "title": "Aussprache: Satzakzent (KB 9a)",
  "dur": "00:29",
  "src": "assets/audio/NWn_A2_KB_Audio_2-038.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Melly kommt aus der SCHWEIZ."
   },
   {
    "sp": "2.",
    "txt": "Melly und Vera sind StuDENtinnen."
   },
   {
    "sp": "3.",
    "txt": "Sie haben ihre WOHnungen getauscht."
   },
   {
    "sp": "4.",
    "txt": "Vera vermisst ihre FREUNdinnen."
   }
  ]
 },
 "kb_2_39": {
  "id": "kb_2_39",
  "source": "KB",
  "code": "KB 2.39",
  "title": "Aussprache: Pausen und Satzakzente (KB 9b)",
  "dur": "00:38",
  "src": "assets/audio/NWn_A2_KB_Audio_2-039.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Melly hat vor einem MONAT | mit ihrem Studium in HEIdelberg begonnen."
   },
   {
    "sp": "2.",
    "txt": "Sie studiert an der UNI | und arbeitet ABends in einem Café."
   },
   {
    "sp": "3.",
    "txt": "Vera hat sich in Fribourg verIRRT | und musste nach dem WEG fragen."
   },
   {
    "sp": "4.",
    "txt": "Vera hat in der SCHUle | NICHT so gut Französisch gesprochen."
   }
  ]
 },
 "kb_2_40": {
  "id": "kb_2_40",
  "source": "KB",
  "code": "KB 2.40",
  "title": "Ninas Telefonate wegen der Kätzchen (KB 10a–b)",
  "dur": "02:18",
  "src": "assets/audio/NWn_A2_KB_Audio_2-040.mp3",
  "transcript": [
   {
    "sp": "Nina",
    "txt": "Hallo Anne, hier ist Nina."
   },
   {
    "sp": "Anne",
    "txt": "Hallo Nina. Na, was gibt’s Neues?"
   },
   {
    "sp": "Nina",
    "txt": "Also, ich habe tolle Neuigkeiten. Unsere Katze hat Junge bekommen!"
   },
   {
    "sp": "Anne",
    "txt": "Echt? Das ist ja super. Wie süß!"
   },
   {
    "sp": "Nina",
    "txt": "Total! Und jetzt suchen wir einen Platz für die Kleinen. Habt ihr vielleicht Interesse?"
   },
   {
    "sp": "Anne",
    "txt": "Ein Kätzchen? Oh, das geht leider nicht. Weißt du, René und ich, wir sind so viel unterwegs. Die Katze wäre so viel allein. Tut mir echt leid. Aber frag doch mal Tanja."
   },
   {
    "sp": "Nina",
    "txt": "Ach so. Na gut. — Hallo Tanja, hier ist Nina."
   },
   {
    "sp": "Tanja",
    "txt": "Hi Nina. Lange nichts gehört. Wie geht es dir?"
   },
   {
    "sp": "Nina",
    "txt": "Du, eigentlich super. Wir haben gerade junge Kätzchen und da habe ich an dich gedacht!"
   },
   {
    "sp": "Tanja",
    "txt": "An mich? Na, ich mag Katzen ja wirklich wahnsinnig gern, aber Dirk hat eine Katzenallergie. Ganz schlimm. Leider …"
   },
   {
    "sp": "Nina",
    "txt": "Echt? Das habe ich ja gar nicht gewusst! Dann geht das natürlich nicht."
   },
   {
    "sp": "Tanja",
    "txt": "Nee, leider nicht. Aber frag doch mal Sven."
   },
   {
    "sp": "Nina",
    "txt": "Gute Idee. Der ist ja ein echter Tierfan! Also bis dann! Danke."
   },
   {
    "sp": "Sven",
    "txt": "Sven Rieger."
   },
   {
    "sp": "Nina",
    "txt": "Hi Sven, hier ist Nina."
   },
   {
    "sp": "Sven",
    "txt": "Hallo. Wie geht’s?"
   },
   {
    "sp": "Nina",
    "txt": "Eigentlich gut. Du weißt doch, wir haben junge Kätzchen und jetzt suche ich gerade ein neues Zuhause."
   },
   {
    "sp": "Sven",
    "txt": "Junge Kätzchen? Eigentlich total gern, aber ich kann nicht!"
   },
   {
    "sp": "Nina",
    "txt": "Warum? Hast du etwa auch eine Allergie?"
   },
   {
    "sp": "Sven",
    "txt": "Nee, zum Glück nicht. Und ich finde Katzen super – aber mein Vermieter erlaubt es nicht."
   },
   {
    "sp": "Nina",
    "txt": "Das ist aber schade. Hast du eine Idee, wen ich noch fragen kann?"
   },
   {
    "sp": "Sven",
    "txt": "Vielleicht Markus und Inge …"
   }
  ]
 },
 "kb_2_41": {
  "id": "kb_2_41",
  "source": "KB",
  "code": "KB 2.41",
  "title": "Gut gesagt: Kosenamen (KB 11a)",
  "dur": "00:26",
  "src": "assets/audio/NWn_A2_KB_Audio_2-041.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Mausi, komm zum Mittagessen! Ach, Mäuschen, jetzt komm doch endlich!"
   },
   {
    "sp": "●",
    "txt": "Da bist du ja endlich, mein Hasilein! Wo warst du so lange?"
   },
   {
    "sp": "△",
    "txt": "Entschuldigung, Bärchen. Es war so viel Verkehr!"
   }
  ]
 },
 "ub_2_26": {
  "id": "ub_2_26",
  "source": "ÜB",
  "code": "ÜB 2.26",
  "title": "Gespräch 1: Neue Waschmaschine (ÜB 4a–b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-026.mp3",
  "transcript": [
   {
    "sp": "Frau Seifert",
    "txt": "Moment, ich mach’ gleich auf!"
   },
   {
    "sp": "Herr Steiner",
    "txt": "Hallo Frau Seifert!"
   },
   {
    "sp": "Frau Seifert",
    "txt": "Ach, Sie sind’s. Tag, Herr Steiner. Wollen Sie nicht reinkommen?"
   },
   {
    "sp": "Herr Steiner",
    "txt": "Nein, danke. Ich hätte eine Bitte, Frau Seifert: Heute Nachmittag bekomme ich eine neue Waschmaschine von der Firma Schelling. Aber ich bin leider nicht da."
   },
   {
    "sp": "Herr Steiner",
    "txt": "Können Sie bitte die Wohnung aufmachen und den Leuten von der Firma Schelling das Bad zeigen?"
   },
   {
    "sp": "Frau Seifert",
    "txt": "Wann kommen die Leute von der Firma denn ungefähr?"
   },
   {
    "sp": "Herr Steiner",
    "txt": "Sie haben gesagt, am frühen Nachmittag. Sind Sie da zu Hause? Geht das bei Ihnen?"
   },
   {
    "sp": "Frau Seifert",
    "txt": "Ja, das geht gut! Sagen Sie ihnen, dass sie sich bei mir melden."
   },
   {
    "sp": "Herr Steiner",
    "txt": "Danke, das ist sehr nett. Und hier ist der Schlüssel. Und sagen Sie ihnen bitte, dass sie die kaputte alte Maschine mitnehmen müssen."
   },
   {
    "sp": "Frau Seifert",
    "txt": "Ja, das sag’ ich ihnen."
   },
   {
    "sp": "Herr Steiner",
    "txt": "Das ist sehr nett von Ihnen, Frau Seifert."
   },
   {
    "sp": "Frau Seifert",
    "txt": "Aber das mache ich doch gern, Herr Steiner. Das klappt bestimmt."
   }
  ],
  "dur": "01:14"
 },
 "ub_2_27": {
  "id": "ub_2_27",
  "source": "ÜB",
  "code": "ÜB 2.27",
  "title": "Gespräch 2: Schwere Pflanze (ÜB 4a–b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-027.mp3",
  "transcript": [
   {
    "sp": "Stefan",
    "txt": "Hallo Lena, wie geht’s?"
   },
   {
    "sp": "Lena",
    "txt": "Danke, gut. Und dir?"
   },
   {
    "sp": "Stefan",
    "txt": "Auch gut, danke."
   },
   {
    "sp": "Lena",
    "txt": "Weil wir uns gerade sehen, Stefan: Könntest du mir bitte kurz helfen?"
   },
   {
    "sp": "Stefan",
    "txt": "Ja, gern. Was gibt’s?"
   },
   {
    "sp": "Lena",
    "txt": "Ich habe eine neue Pflanze gekauft und die ist ziemlich schwer. Können wir die zusammen in die Wohnung tragen?"
   },
   {
    "sp": "Stefan",
    "txt": "Ja, klar. Wo ist sie denn?"
   },
   {
    "sp": "Lena",
    "txt": "Im Auto."
   },
   {
    "sp": "Stefan",
    "txt": "Oh, ja! Jetzt sehe ich das Problem. Die ist ja riesig!"
   },
   {
    "sp": "Lena",
    "txt": "Warte, ich helfe dir."
   },
   {
    "sp": "Stefan",
    "txt": "Nein, das geht besser allein. Und wohin kommt sie?"
   },
   {
    "sp": "Lena",
    "txt": "Auf den Balkon. Warte, ich mach’ dir …"
   }
  ],
  "dur": "01:01"
 },
 "ub_2_28": {
  "id": "ub_2_28",
  "source": "ÜB",
  "code": "ÜB 2.28",
  "title": "Gespräch 3: Post & Licht im Urlaub (ÜB 4a–b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-028.mp3",
  "transcript": [
   {
    "sp": "Frau Scholz",
    "txt": "Tag, Herr Baran! Gut, dass ich Sie sehe."
   },
   {
    "sp": "Herr Baran",
    "txt": "Guten Tag, Frau Scholz."
   },
   {
    "sp": "Frau Scholz",
    "txt": "Ich fahre am Samstag in den Urlaub. Könnten Sie mir bitte einen Gefallen tun und die Post in die Wohnung legen?"
   },
   {
    "sp": "Herr Baran",
    "txt": "Natürlich, das mache ich gern, Frau Scholz. Wohin soll ich sie denn legen?"
   },
   {
    "sp": "Frau Scholz",
    "txt": "Ich gebe Ihnen einen Schlüssel, dann können Sie die Post auf den kleinen Tisch im Flur legen."
   },
   {
    "sp": "Herr Baran",
    "txt": "Ja, das mache ich. Kann ich sonst noch etwas tun?"
   },
   {
    "sp": "Frau Scholz",
    "txt": "Ich wollte Sie auch fragen, ob Sie an einigen Tagen am Abend für ein paar Stunden das Licht anmachen können?"
   },
   {
    "sp": "Herr Baran",
    "txt": "Ja, kein Problem, Frau Scholz."
   },
   {
    "sp": "Frau Scholz",
    "txt": "Dann gebe ich Ihnen gleich die Schlüssel. Das ist wirklich sehr nett von Ihnen."
   }
  ],
  "dur": "00:45"
 },
 "ub_2_29": {
  "id": "ub_2_29",
  "source": "ÜB",
  "code": "ÜB 2.29",
  "title": "Frau Sammer beschwert sich (ÜB 4c)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-029.mp3",
  "transcript": [
   {
    "sp": "Frau Sammer",
    "txt": "Entschuldigen Sie, gestern war die Haustür die ganze Nacht offen."
   },
   {
    "sp": "Nachbar",
    "txt": "Ach, wir müssen die Haustür abschließen? Ab wie viel Uhr?"
   },
   {
    "sp": "Frau Sammer",
    "txt": "Ja, ab acht Uhr soll die Haustür geschlossen sein. Hat man Ihnen das nicht gesagt?"
   },
   {
    "sp": "Nachbar",
    "txt": "Nein. Das habe ich nicht gewusst. Warum muss die Tür dann zu sein?"
   },
   {
    "sp": "Frau Sammer",
    "txt": "Das machen wir hier immer so. Man fühlt sich einfach sicherer, verstehen Sie?"
   },
   {
    "sp": "Nachbar",
    "txt": "Ja, das kann ich gut verstehen. Tut mir leid."
   },
   {
    "sp": "Frau Sammer",
    "txt": "Kein Problem. Sie wohnen ja erst seit zwei Wochen hier, da kann man nicht alles wissen."
   }
  ],
  "dur": "00:41"
 },
 "ub_2_30": {
  "id": "ub_2_30",
  "source": "ÜB",
  "code": "ÜB 2.30",
  "title": "Annes Wohnungstausch in Sevilla (ÜB 6a–b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-030.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Sag mal, Anne, ihr habt doch dieses Jahr in den Ferien einen Wohnungstausch gemacht. Wie war das?"
   },
   {
    "sp": "Anne",
    "txt": "Ach, das war eigentlich ganz gut. Wir wollten wieder nach Spanien fahren, nach Sevilla. Zuerst haben wir gedacht, dass wir ein schönes Hotel buchen."
   },
   {
    "sp": "Anne",
    "txt": "Aber mit zwei Kindern ist das einfach zu teuer."
   },
   {
    "sp": "○",
    "txt": "Ja, das kenne ich … Und war es dann schwer, eine Wohnung zu finden?"
   },
   {
    "sp": "Anne",
    "txt": "Nein, eigentlich gar nicht. Wir haben aber das Glück, dass wir in Freiburg wohnen. Da wollen viele Touristen auch mal hin. Da kann man einfach tauschen."
   },
   {
    "sp": "○",
    "txt": "Und wie war es jetzt genau?"
   },
   {
    "sp": "Anne",
    "txt": "Also, die Wohnung in Sevilla war toll, mitten in der Altstadt, im dritten Stock. Und sie war sehr hübsch möbliert. Wir haben uns wirklich wohlgefühlt."
   },
   {
    "sp": "Anne",
    "txt": "Und die Unterkunft hat fast nichts gekostet."
   },
   {
    "sp": "○",
    "txt": "Und was war mit eurer Wohnung?"
   },
   {
    "sp": "Anne",
    "txt": "Auch alles gut. Die Familie aus Spanien war sehr nett. In unserer Wohnung war danach alles in Ordnung. Und unserer Katze ist es auch gut gegangen mit ihnen."
   },
   {
    "sp": "Anne",
    "txt": "Sie haben sich gut um sie gekümmert."
   },
   {
    "sp": "Anne",
    "txt": "Na ja, an eine Sache habe ich am Anfang nicht so gedacht: Man muss vor dem Urlaub die ganze Wohnung sauber machen und alles aufräumen."
   },
   {
    "sp": "○",
    "txt": "Oh, das sollte ich auch wieder mal machen …"
   },
   {
    "sp": "Anne",
    "txt": "Na ja, und ein paar private Sachen habe ich zu meinen Eltern gebracht. Die Wohnung in Sevilla haben wir dann natürlich am Ende auch noch geputzt."
   },
   {
    "sp": "Anne",
    "txt": "Das ist schon ein Nachteil … Im Hotel muss man das alles nicht machen."
   },
   {
    "sp": "○",
    "txt": "Siehst du auch noch andere Nachteile?"
   },
   {
    "sp": "Anne",
    "txt": "Na ja. Wir hatten ja großes Glück mit unserer „Tausch-Familie“, sie waren sehr nett. Da kann man bestimmt auch mal Pech haben."
   },
   {
    "sp": "○",
    "txt": "Und, wollt ihr nächstes Jahr wieder tauschen?"
   },
   {
    "sp": "Anne",
    "txt": "Ja, ich denke schon. Und ihr, wollt ihr es auch mal probieren?"
   }
  ],
  "dur": "02:02"
 },
 "ub_2_31": {
  "id": "ub_2_31",
  "source": "ÜB",
  "code": "ÜB 2.31",
  "title": "Aussprache: Satzakzent 1–3 (ÜB 9a)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-031.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Ich habe dieses Jahr | einen Wohnungstausch gemacht."
   },
   {
    "sp": "2.",
    "txt": "Ich möchte nächstes Jahr | wieder einen Wohnungstausch machen."
   },
   {
    "sp": "3.",
    "txt": "Ich möchte nächstes Jahr mit den Kindern | einen Wohnungstausch in Spanien machen."
   }
  ],
  "dur": "00:51"
 },
 "ub_2_32": {
  "id": "ub_2_32",
  "source": "ÜB",
  "code": "ÜB 2.32",
  "title": "Aussprache: Pausen & Akzente 1–4 (ÜB 9b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-032.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Wir räumen heute die Wohnung auf."
   },
   {
    "sp": "2.",
    "txt": "Wir räumen heute Nachmittag | die Wohnung auf."
   },
   {
    "sp": "3.",
    "txt": "Wir haben heute Nachmittag | die ganze Wohnung aufgeräumt."
   },
   {
    "sp": "4.",
    "txt": "Wir haben heute Nachmittag | drei Stunden lang | die ganze Wohnung aufgeräumt."
   }
  ],
  "dur": "00:43"
 }
};
  const VIDEO_SCENES = [
 {
  "id": "vid_26",
  "nr": 26,
  "title": "Nach der WG-Party",
  "ref": "KB 13a–b",
  "lines": [
   {
    "sp": "Anna",
    "txt": "Ah, Luca? Wenn du schon auf dem Weg bist, kannst du bitte noch Bananen kaufen?"
   },
   {
    "sp": "Bea",
    "txt": "Und für mich bitte Essiggurken. Und Tomatensaft."
   },
   {
    "sp": "Max",
    "txt": "Bringst du auch sauren Hering mit? Bitte."
   }
  ],
  "src": "assets/videos/NWn_A2_Film_026_UT.mp4",
  "duration": "00:40"
 },
 {
  "id": "vid_27",
  "nr": 27,
  "title": "Vor dem Aufzug",
  "ref": "KB 14a–b",
  "lines": [
   {
    "sp": "Frau Müller",
    "txt": "Guten Morgen."
   },
   {
    "sp": "Luca",
    "txt": "Guten Morgen."
   },
   {
    "sp": "Frau Müller",
    "txt": "Sie hatten ja wohl eine tolle Party. Und ich keinen Schlaf."
   },
   {
    "sp": "Luca",
    "txt": "Es tut mir schrecklich leid, Frau Müller. Es ist wohl ein bisschen später geworden."
   },
   {
    "sp": "Frau Müller",
    "txt": "Ein bisschen später? Ich hab’ bis 5 Uhr keine Minute geschlafen."
   },
   {
    "sp": "Luca",
    "txt": "Es tut mir wirklich leid, Frau Müller."
   },
   {
    "sp": "Frau Müller",
    "txt": "Das geht einfach nicht. Sie können doch nicht die ganze Nacht feiern."
   },
   {
    "sp": "Luca",
    "txt": "Entschuldigen Sie, bitte. Wir haben ein kleines Abschiedsfest für Bea gegeben."
   },
   {
    "sp": "Frau Müller",
    "txt": "Ah, wo geht sie denn hin?"
   },
   {
    "sp": "Luca",
    "txt": "Sie geht für zwei Monate nach Bremen – wegen ihrer Arbeit."
   },
   {
    "sp": "Frau Müller",
    "txt": "Und wenn sie wiederkommt und Sie wieder ein Fest machen wollen, sagen Sie bitte früh genug Bescheid."
   },
   {
    "sp": "Luca",
    "txt": "Das machen wir. Möchten Sie vielleicht noch vorbeikommen? Wir haben noch Kaffee."
   },
   {
    "sp": "Frau Müller",
    "txt": "Das ist nett, aber ich hab’ heute leider keine Zeit."
   },
   {
    "sp": "Luca",
    "txt": "Es ist noch Kuchen da."
   },
   {
    "sp": "Frau Müller",
    "txt": "Nein, danke."
   },
   {
    "sp": "Luca",
    "txt": "Der ist sehr lecker."
   },
   {
    "sp": "Frau Müller",
    "txt": "Danke. Auf Wiedersehen."
   }
  ],
  "src": "assets/videos/NWn_A2_Film_027_UT.mp4",
  "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1020toc20022-2&type=video&assetPage=50",
  "duration": "01:13"
 },
 {
  "id": "vid_28",
  "nr": 28,
  "title": "Das WG-Casting",
  "ref": "KB 15a",
  "lines": [
   {
    "sp": "Max",
    "txt": "Also, der Kühlschrank ist für alle. Und dieser kleine Schrank ist der von Bea, also der von dir."
   },
   {
    "sp": "Bewerberin",
    "txt": "Okay, alles klar!"
   },
   {
    "sp": "Anna",
    "txt": "Also, wir kochen oft gemeinsam und da kaufen wir aus der WG-Kasse ein. Kochst du auch?"
   },
   {
    "sp": "Bewerberin",
    "txt": "Doch, ich kann schon kochen. Am liebsten asiatisch."
   },
   {
    "sp": "Anna",
    "txt": "Oh, lecker!"
   },
   {
    "sp": "Luca",
    "txt": "Und wir haben keinen Putzplan. Wir machen einmal in der Woche eine Putzstunde. Da müssen alle da sein."
   },
   {
    "sp": "Bewerberin",
    "txt": "Ja, kein Problem. Ich hab’ schon zwei Jahre in einer WG gelebt, in Hamburg. Aber ich hab’ noch eine Frage: Ich habe einen Hund. Kann ich den mitbringen?"
   },
   {
    "sp": "Luca",
    "txt": "Ja, also, für mich wäre das okay."
   },
   {
    "sp": "Bewerberin",
    "txt": "Super."
   },
   {
    "sp": "Anna",
    "txt": "Ja, für mich auch."
   },
   {
    "sp": "Max",
    "txt": "Ich bin mir nicht sicher, ob wir ein Tier in der Wohnung haben dürfen. Da müssen wir zuerst den Vermieter fragen. Ich kann ihn gerne anrufen. Und wenn er ja sagt, …"
   },
   {
    "sp": "Max",
    "txt": "Ja, schönen Tag, Herr Hussl. Max Grossmann hier. Wir haben da eine Frage: …"
   }
  ],
  "src": "assets/videos/NWn_A2_Film_028_UT.mp4",
  "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1021toc20023-2&type=video&assetPage=50",
  "duration": "01:17"
 }
];
  const ONLINE_EXERCISES = [
 {
  "id": "ou_1",
  "nr": 1,
  "kbRef": "KB 4a",
  "kbPage": 44,
  "taskId": "kb_4a",
  "title": "sich beschweren – sich entschuldigen",
  "instruction": "Ordnen Sie die Sätze zu.",
  "type": "classify",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k10/",
  "options": [
   "sich beschweren",
   "sich entschuldigen"
  ],
  "optionLabels": {
   "sich beschweren": "sich beschweren",
   "sich entschuldigen": "sich entschuldigen"
  },
  "items": [
   {
    "txt": "1. Es stört mich, wenn …",
    "ans": "sich beschweren"
   },
   {
    "txt": "2. Verzeihung.",
    "ans": "sich entschuldigen"
   },
   {
    "txt": "3. Entschuldigung.",
    "ans": "sich entschuldigen"
   },
   {
    "txt": "4. Das geht wirklich nicht.",
    "ans": "sich beschweren"
   },
   {
    "txt": "5. Sie können doch nicht …",
    "ans": "sich beschweren"
   },
   {
    "txt": "6. Entschuldigung, könnten Sie bitte …?",
    "ans": "sich beschweren"
   },
   {
    "txt": "7. Das tut mir sehr leid.",
    "ans": "sich entschuldigen"
   },
   {
    "txt": "8. Das kommt nicht mehr vor.",
    "ans": "sich entschuldigen"
   }
  ]
 },
 {
  "id": "ou_2",
  "nr": 2,
  "kbRef": "KB 4b",
  "kbPage": 44,
  "taskId": "kb_4b",
  "title": "Um einen Gefallen bitten",
  "instruction": "Wie sagen Sie es Ihren Nachbarn?",
  "type": "select",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k10/",
  "items": [
   {
    "q": "1. Ihr Fahrrad ist kaputt und Sie möchten schnell in die Stadt.",
    "opts": [
     "Könnten Sie bitte mein Fahrrad sauber machen?",
     "Ich wollte Sie fragen, ob Sie mir Ihr Fahrrad leihen könnten.",
     "Ich hätte eine Bitte: Könnten Sie mir bitte mein Fahrrad reparieren?"
    ],
    "ans": "Ich wollte Sie fragen, ob Sie mir Ihr Fahrrad leihen könnten."
   },
   {
    "q": "2. Sie fahren zwei Wochen in Urlaub.",
    "opts": [
     "Könnten Sie mir bitte Blumen kaufen?",
     "Könnten Sie bitte meine Blumen gießen?",
     "Könnten Sie mir bitte einen Brief schreiben?"
    ],
    "ans": "Könnten Sie bitte meine Blumen gießen?"
   },
   {
    "q": "3. Sie wollen Spaghetti Bolognese kochen und brauchen etwas.",
    "opts": [
     "Ich hätte eine Bitte: Haben Sie zwei Zwiebeln für mich?",
     "Ich wollte Sie fragen, ob Sie mir zwei Zwiebeln kaufen könnten.",
     "Könnten Sie mir einen Gefallen tun und die Nudeln kochen?"
    ],
    "ans": "Ich hätte eine Bitte: Haben Sie zwei Zwiebeln für mich?"
   },
   {
    "q": "4. Ein Handwerker kommt und Sie müssen ins Büro.",
    "opts": [
     "Könnten Sie für mich bitte ein Päckchen annehmen?",
     "Ich wollte Sie fragen, ob Sie bitte die Heizung reparieren könnten.",
     "Könnten Sie mir einen Gefallen tun und den Handwerker in die Wohnung lassen?"
    ],
    "ans": "Könnten Sie mir einen Gefallen tun und den Handwerker in die Wohnung lassen?"
   }
  ]
 },
 {
  "id": "ou_3",
  "nr": 3,
  "kbRef": "KB 5c",
  "kbPage": 45,
  "taskId": "kb_5c",
  "title": "Ich räume auf.",
  "instruction": "Ordnen Sie die Sätze den Bildern zu. Es sind die Bilder 1–9 von Aufgabe 5c im Kursbuch.",
  "type": "select",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k10/",
  "items": [
   {
    "q": "Bild 1",
    "opts": [
     "Das Fahrrad stelle ich in die Garage.",
     "Das Kissen lege ich auf den Stuhl.",
     "Den Ball lege ich vor die Garage.",
     "Den Roller stelle ich an den Baum.",
     "Die Blumen stelle ich neben den Tisch.",
     "Die Gläser stelle ich auf den Tisch.",
     "Die Kerze stelle ich zwischen die Teller und die Gläser.",
     "Die Lampions hänge ich in den Baum.",
     "Die Zeitungen lege ich unter die Bank."
    ],
    "ans": "Das Kissen lege ich auf den Stuhl."
   },
   {
    "q": "Bild 2",
    "opts": [
     "Das Fahrrad stelle ich in die Garage.",
     "Das Kissen lege ich auf den Stuhl.",
     "Den Ball lege ich vor die Garage.",
     "Den Roller stelle ich an den Baum.",
     "Die Blumen stelle ich neben den Tisch.",
     "Die Gläser stelle ich auf den Tisch.",
     "Die Kerze stelle ich zwischen die Teller und die Gläser.",
     "Die Lampions hänge ich in den Baum.",
     "Die Zeitungen lege ich unter die Bank."
    ],
    "ans": "Den Roller stelle ich an den Baum."
   },
   {
    "q": "Bild 3",
    "opts": [
     "Das Fahrrad stelle ich in die Garage.",
     "Das Kissen lege ich auf den Stuhl.",
     "Den Ball lege ich vor die Garage.",
     "Den Roller stelle ich an den Baum.",
     "Die Blumen stelle ich neben den Tisch.",
     "Die Gläser stelle ich auf den Tisch.",
     "Die Kerze stelle ich zwischen die Teller und die Gläser.",
     "Die Lampions hänge ich in den Baum.",
     "Die Zeitungen lege ich unter die Bank."
    ],
    "ans": "Die Kerze stelle ich zwischen die Teller und die Gläser."
   },
   {
    "q": "Bild 4",
    "opts": [
     "Das Fahrrad stelle ich in die Garage.",
     "Das Kissen lege ich auf den Stuhl.",
     "Den Ball lege ich vor die Garage.",
     "Den Roller stelle ich an den Baum.",
     "Die Blumen stelle ich neben den Tisch.",
     "Die Gläser stelle ich auf den Tisch.",
     "Die Kerze stelle ich zwischen die Teller und die Gläser.",
     "Die Lampions hänge ich in den Baum.",
     "Die Zeitungen lege ich unter die Bank."
    ],
    "ans": "Das Fahrrad stelle ich in die Garage."
   },
   {
    "q": "Bild 5",
    "opts": [
     "Das Fahrrad stelle ich in die Garage.",
     "Das Kissen lege ich auf den Stuhl.",
     "Den Ball lege ich vor die Garage.",
     "Den Roller stelle ich an den Baum.",
     "Die Blumen stelle ich neben den Tisch.",
     "Die Gläser stelle ich auf den Tisch.",
     "Die Kerze stelle ich zwischen die Teller und die Gläser.",
     "Die Lampions hänge ich in den Baum.",
     "Die Zeitungen lege ich unter die Bank."
    ],
    "ans": "Die Lampions hänge ich in den Baum."
   },
   {
    "q": "Bild 6",
    "opts": [
     "Das Fahrrad stelle ich in die Garage.",
     "Das Kissen lege ich auf den Stuhl.",
     "Den Ball lege ich vor die Garage.",
     "Den Roller stelle ich an den Baum.",
     "Die Blumen stelle ich neben den Tisch.",
     "Die Gläser stelle ich auf den Tisch.",
     "Die Kerze stelle ich zwischen die Teller und die Gläser.",
     "Die Lampions hänge ich in den Baum.",
     "Die Zeitungen lege ich unter die Bank."
    ],
    "ans": "Die Gläser stelle ich auf den Tisch."
   },
   {
    "q": "Bild 7",
    "opts": [
     "Das Fahrrad stelle ich in die Garage.",
     "Das Kissen lege ich auf den Stuhl.",
     "Den Ball lege ich vor die Garage.",
     "Den Roller stelle ich an den Baum.",
     "Die Blumen stelle ich neben den Tisch.",
     "Die Gläser stelle ich auf den Tisch.",
     "Die Kerze stelle ich zwischen die Teller und die Gläser.",
     "Die Lampions hänge ich in den Baum.",
     "Die Zeitungen lege ich unter die Bank."
    ],
    "ans": "Die Zeitungen lege ich unter die Bank."
   },
   {
    "q": "Bild 8",
    "opts": [
     "Das Fahrrad stelle ich in die Garage.",
     "Das Kissen lege ich auf den Stuhl.",
     "Den Ball lege ich vor die Garage.",
     "Den Roller stelle ich an den Baum.",
     "Die Blumen stelle ich neben den Tisch.",
     "Die Gläser stelle ich auf den Tisch.",
     "Die Kerze stelle ich zwischen die Teller und die Gläser.",
     "Die Lampions hänge ich in den Baum.",
     "Die Zeitungen lege ich unter die Bank."
    ],
    "ans": "Den Ball lege ich vor die Garage."
   },
   {
    "q": "Bild 9",
    "opts": [
     "Das Fahrrad stelle ich in die Garage.",
     "Das Kissen lege ich auf den Stuhl.",
     "Den Ball lege ich vor die Garage.",
     "Den Roller stelle ich an den Baum.",
     "Die Blumen stelle ich neben den Tisch.",
     "Die Gläser stelle ich auf den Tisch.",
     "Die Kerze stelle ich zwischen die Teller und die Gläser.",
     "Die Lampions hänge ich in den Baum.",
     "Die Zeitungen lege ich unter die Bank."
    ],
    "ans": "Die Blumen stelle ich neben den Tisch."
   }
  ]
 },
 {
  "id": "ou_4",
  "nr": 4,
  "kbRef": "KB 7a",
  "kbPage": 47,
  "taskId": "kb_7a",
  "title": "Nebensatz mit als und wenn",
  "instruction": "Ergänzen Sie die Sätze.",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k10/",
  "wordBank": [],
  "paragraphs": [
   "{{0}} ich und meine Mitbewohner zu Hause sind, spielen wir zusammen Spiele.",
   "{{1}} Tom 20 Jahre alt war, ist er von Zuhause ausgezogen.",
   "{{2}} mein Bruder und ich Zeit haben, besuchen wir unsere Eltern.",
   "Immer {{3}} ich traurig war, hat mein Vater Pfannkuchen gemacht.",
   "Carlotta hat in einem Hostel gewohnt, {{4}} sie nach Deutschland gekommen ist.",
   "Ich wollte Lehrerin werden, {{5}} ich klein war. Jetzt bin ich Hotelmanagerin."
  ],
  "answers": [
   [
    "Wenn"
   ],
   [
    "Als"
   ],
   [
    "Wenn"
   ],
   [
    "wenn"
   ],
   [
    "als"
   ],
   [
    "als"
   ]
  ]
 }
];
  const EXTRA_MEDIA = {
 "clipsOverview": [
  {
   "label": "Video 26",
   "title": "Nach der WG-Party",
   "kbRef": "KB 13a–b",
   "src": "KB",
   "page": 50,
   "vidId": "vid_26",
   "duration": "00:40"
  },
  {
   "label": "Video 27",
   "title": "Vor dem Aufzug",
   "kbRef": "KB 14a–b (passt auch zu KB 4a, S. 44)",
   "src": "KB",
   "page": 50,
   "vidId": "vid_27",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1020toc20022-2&type=video&assetPage=50",
   "duration": "01:13"
  },
  {
   "label": "Video 28",
   "title": "Das WG-Casting",
   "kbRef": "KB 15a (passt auch zu KB 6b, S. 46)",
   "src": "KB",
   "page": 50,
   "vidId": "vid_28",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1021toc20023-2&type=video&assetPage=50",
   "duration": "01:17"
  },
  {
   "label": "Grammatik-Clip 03",
   "title": "Wechselpräpositionen",
   "kbRef": "KB 5c",
   "src": "KB",
   "page": 45,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1029toc20031&type=video&assetPage=45"
  }
 ],
 "wortschatzModules": [
  {
   "id": "ws10_42",
   "title": "Wortschatz üben · KB 1b",
   "detail": "Klett Flipquiz auf Allango",
   "src": "KB",
   "page": 42,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1925toc20040&type=html&assetPage=42"
  },
  {
   "id": "ws10_45",
   "title": "Wortschatz üben · KB 5c",
   "detail": "Klett Flipquiz auf Allango",
   "src": "KB",
   "page": 45,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1926toc20041&type=html&assetPage=45"
  },
  {
   "id": "ws10_118",
   "title": "Wortschatz üben · ÜB 1a",
   "detail": "Klett Flipquiz auf Allango",
   "src": "UB",
   "page": 118,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1935toc20050&type=html&assetPage=118"
  }
 ],
 "klettDecks": []
};
  const GRAMMAR_CARDS = {
 "g_wechselpraep": {
  "id": "g_wechselpraep",
  "title": "1. Wechselpräpositionen: Wo? (+ Dativ) vs. Wohin? (+ Akkusativ)",
  "subtitle": "KB S. 45 und 51 — an, auf, hinter, in, neben, über, unter, vor, zwischen",
  "headers": [
   "Frage / Verbgruppe",
   "Artikel (m / n / f / Pl.)",
   "Beispiele"
  ],
  "rows": [
   [
    "Wo? (Position · Dativ)",
    "dem · dem · der · den",
    "unter dem Tisch · neben dem Gartenhaus · vor der Garage · zwischen den Stühlen"
   ],
   [
    "Positionsverben",
    "stehen · liegen · hängen",
    "Der Müll steht neben der Garage. · Das Kissen liegt unter dem Stuhl. · Ein Poster hängt am Gartenhaus."
   ],
   [
    "Wohin? (Richtung · Akkusativ)",
    "den · das · die · die",
    "auf den Tisch · hinter das Gartenhaus · neben die Garage · auf die Stühle"
   ],
   [
    "Richtungsverben",
    "stellen · legen · hängen",
    "Sie stellen das Fahrrad in die Garage. · Sie legen das Kissen auf den Stuhl. · Sie hängen die Lampions in den Baum."
   ]
  ],
  "notes": [
   "Kurzformen: an + dem = am · in + dem = im · an + das = ans · in + das = ins.",
   "Merke die Perfektformen bei hängen: Richtung (hat gehängt) vs. Position (hat gehangen).",
   "stellen / stehen (senkrecht) vs. legen / liegen (waagerecht)."
  ],
  "anhang": [
   {
    "page": 169,
    "img": "assets/kap10_v2/anhang/Anhang_S169.webp"
   }
  ]
 },
 "g_als_wenn": {
  "id": "g_als_wenn",
  "title": "2. Nebensatz mit als und wenn",
  "subtitle": "KB S. 47 und 51 — Einmalige und mehrmalige Ereignisse",
  "headers": [
   "Konjunktion",
   "Zeit & Häufigkeit",
   "Beispiel (Nebensatz → Verb am Ende!)"
  ],
  "rows": [
   [
    "als",
    "Vergangenheit · einmalig (auch längerer Zeitraum)",
    "Als Melly 14 Jahre alt war, hat sie die Schule gewechselt. · Als ich ein Kind war, …"
   ],
   [
    "wenn",
    "Vergangenheit · mehrmalig (oft, meistens, immer)",
    "(Immer) Wenn Melly traurig war, hat sie französische Musik gehört."
   ],
   [
    "wenn",
    "Gegenwart (Präsens) · immer",
    "Wenn Vera Fragen hat, helfen ihr andere Studierende."
   ]
  ],
  "notes": [
   "Nebensätze mit als gibt es NUR in der Vergangenheit (einmaliges Ereignis, z. B. „als ich zum ersten Mal in Japan war“).",
   "Im Präsens verwendet man IMMER wenn.",
   "Steht der Nebensatz vor dem Hauptsatz, folgt direkt nach dem Komma das konjugierte Verb des Hauptsatzes!"
  ],
  "anhang": [
   {
    "page": 160,
    "img": "assets/kap10_v2/anhang/Anhang_S160.webp"
   }
  ]
 },
 "g_diminutiv_akzent": {
  "id": "g_diminutiv_akzent",
  "title": "3. Verkleinerung (-chen / -lein) & Satzakzent",
  "subtitle": "KB S. 47–48 — Genus bei -chen/-lein und Pausen im Satz",
  "headers": [
   "Regel",
   "Merkmal",
   "Beispiele"
  ],
  "rows": [
   [
    "-chen und -lein",
    "machen alles klein · IMMER neutrum (das)",
    "die Katze → das Kätzchen · die Maus → das Mäuschen · der Hase → das Hasilein · der Bär → das Bärchen"
   ],
   [
    "Satzakzent (kurze Sätze)",
    "Akzent meistens am Satzende",
    "Melly kommt aus der SCHWEIZ. · Sie haben ihre WOHnungen getauscht."
   ],
   [
    "Satzakzent (lange Sätze)",
    "mit Pausen (|) sprechen · pro Wortgruppe 1 Akzent",
    "Melly hat vor einem MONAT | mit ihrem Studium in HEIdelberg begonnen."
   ]
  ],
  "notes": [
   "Substantive auf -chen und -lein haben immer den Artikel „das“ und oft einen Umlaut (a → ä, o → ö, u → ü)."
  ]
 }
};
  const REDEMITTEL_CARDS = {
 "r_nachbarn": {
  "id": "r_nachbarn",
  "title": "1. Um einen Gefallen bitten, sich beschweren und sich entschuldigen",
  "groups": [
   {
    "h": "um einen Gefallen bitten (KB S. 44 und 51)",
    "list": [
     "Könnten Sie mir einen Gefallen tun? …",
     "Könnte ich / Könnten Sie …?",
     "Ich wollte Sie fragen, ob …",
     "Ich hätte eine Bitte: …"
    ]
   },
   {
    "h": "auf eine Bitte reagieren",
    "list": [
     "Ja, gerne.",
     "Kein Problem!",
     "Natürlich, das mache ich gern.",
     "Schade, das geht leider nicht."
    ]
   },
   {
    "h": "sich beschweren",
    "list": [
     "Entschuldigung, könnten Sie bitte …?",
     "… Das geht wirklich nicht.",
     "Sie können doch nicht …",
     "Es stört mich, wenn …"
    ]
   },
   {
    "h": "sich entschuldigen",
    "list": [
     "Das tut mir leid.",
     "Das kommt nicht mehr vor.",
     "Entschuldigung.",
     "Verzeihung."
    ]
   }
  ]
 },
 "r_reagieren": {
  "id": "r_reagieren",
  "title": "2. Auf Informationen reagieren",
  "groups": [
   {
    "h": "Interesse und Überraschung ausdrücken (KB S. 48 und 51)",
    "list": [
     "Ich finde interessant, dass …",
     "Mich hat überrascht, dass …",
     "Ich habe nicht gewusst, dass …",
     "Ich habe auch schon gehört, dass …",
     "Für mich ist neu, dass …",
     "Das ist bei uns ganz anders / genauso."
    ]
   },
   {
    "h": "Nachfragen (ÜB 11b)",
    "list": [
     "Hast du gewusst, dass …?",
     "Hast du auch schon gehört, dass …?",
     "Findest du auch interessant, dass …?"
    ]
   }
  ]
 },
 "r_kosenamen": {
  "id": "r_kosenamen",
  "title": "3. Gut gesagt: Kosenamen und Wohnung / Stadt beschreiben",
  "groups": [
   {
    "h": "Gut gesagt: Kosenamen (KB 11a)",
    "list": [
     "Maus → Mausi, Mäuschen",
     "Bär → Bärchen",
     "Hase → Hasilein"
    ]
   },
   {
    "h": "Eine Stadt präsentieren (ÜB 8b)",
    "list": [
     "… liegt in …",
     "… ist … Quadratkilometer groß. / Die Stadt hat … Einwohner.",
     "Der Architekt von … war … / … hat man von … bis … gebaut."
    ]
   }
  ]
 }
};
  const MODULES = [
 {
  "id": "mod1",
  "short": "1. Wohnformen & Wohnen",
  "title": "Modul 1 · Zusammen leben: Wohnformen & Wohnträume (KB S. 42–43 · ÜB S. 118–119)",
  "sub": "Verschiedene Wohnorte, Hörberichte der Bewohner/innen, Räume im Haus und Wohnträume",
  "tasks": [
   {
    "id": "kb_1a",
    "source": "KB",
    "badge": "KB 1a",
    "title": "Verschiedene Wohnorte (A–E): Was gefällt Ihnen?",
    "instruction": "Sehen Sie die Fotos an. Welcher Wohnort gefällt Ihnen am besten, welcher gefällt Ihnen nicht? Warum?",
    "images": [
     {
      "src": "assets/kap10/kb_1a_A_bauernhof.webp",
      "caption": "A · Bauernhof in den Bergen",
      "size": "sm"
     },
     {
      "src": "assets/kap10/kb_1a_B_tinyhouse.webp",
      "caption": "B · Tiny House am Stadtrand",
      "size": "sm"
     },
     {
      "src": "assets/kap10/kb_1a_C_hausboot.webp",
      "caption": "C · Hausboot auf dem Fluss",
      "size": "sm"
     },
     {
      "src": "assets/kap10/kb_1a_D_hallig.webp",
      "caption": "D · Hallig Südfall (Nordsee)",
      "size": "sm"
     },
     {
      "src": "assets/kap10/kb_1a_E_wagenburg.webp",
      "caption": "E · Wagenburg",
      "size": "sm"
     }
    ],
    "type": "writing",
    "promptText": "Mir gefällt … am besten, weil …\nAm wenigsten gefällt mir …, weil …",
    "solutionText": "KB 1a Lösungsvorschlag:\nMir gefällt das Haus in den Bergen (A) am besten, weil ich die Natur liebe. Am wenigsten gefällt mir der Bauwagen / die Wagenburg (E), das ist mir zu klein und zu chaotisch."
   },
   {
    "id": "kb_1b",
    "source": "KB",
    "badge": "KB 1b",
    "title": "Lesen Sie die Texte: Was ist besonders an den Wohnorten A–E?",
    "instruction": "Lesen Sie die Texte. Was ist besonders an den verschiedenen Wohnorten?",
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:12px;\">\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">A · Bauernhof Kraxner &amp; B · Sascha Polanski</div>\n          <div style=\"margin-bottom:8px;\"><strong>A (wo-uebernachten.com):</strong> Bauernhof Kraxner in Lahnenberg · auf 1.438 m Höhe, 6 km vom Dorf entfernt, mitten in der Natur mit vielen Kühen und anderen Tieren. 800 m zu den nächsten Nachbarn, vier Ferienwohnungen.</div>\n          <div><strong>B (Sascha Polanski, Ingenieur):</strong> „Ich habe überlegt: Was braucht man wirklich? Eigentlich nicht viel. Im Tiny House am Stadtrand mit ca. 30 Quadratmetern haben meine Freundin und ich alles, was wir brauchen. Und die Terrasse ist im Sommer unser Wohnzimmer.“</div>\n        </div>\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">C · Katharina Hansson, D · Hallig Südfall &amp; E · Daniela Haas</div>\n          <div style=\"margin-bottom:8px;\"><strong>C (Katharina Hansson, Designerin):</strong> „Unser Hausboot schaukelt so schön. Die Jahreszeiten sind auf dem Wasser besonders intensiv und die Luft ist immer frisch. Im Herbst sind die Bäume am Ufer zum Teil rot. Es ist wunderschön, wenn sich die Wolken und die Bäume im Wasser spiegeln!“</div>\n          <div style=\"margin-bottom:8px;\"><strong>D (Hallig Südfall):</strong> Insel im Wattenmeer (Nordsee) · Länge: 1,2 km, Breite: 620 m, Fläche: 0,56 km², Einwohner: 2.</div>\n          <div><strong>E (Daniela Haas, Studentin):</strong> „Hier leben 20 Erwachsene und sieben Kinder. Ich wohne allein in meinem Wagen, aber wir haben eine gemeinsame Küche. Dort treffen wir uns oft. Das Leben in der Wagenburg ist sehr einfach und deshalb auch oft anstrengend. Luxus gibt es hier nicht. Wenn es regnet, wird man eben ein bisschen nass.“</div>\n        </div>\n      </div>",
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
      "q": "1. Man ist mitten in der Natur und weit von den nächsten Nachbarn entfernt.",
      "ans": "A"
     },
     {
      "q": "2. Man braucht nur ca. 30 m² Platz und muss überlegen, was man besitzen will.",
      "ans": "B"
     },
     {
      "q": "3. Man erlebt die frische Luft, das Wasser und die Jahreszeiten besonders intensiv.",
      "ans": "C"
     },
     {
      "q": "4. Die Insel ist nur 0,56 km² groß und es wohnen dort nur zwei Einwohner.",
      "ans": "D"
     },
     {
      "q": "5. Das Leben ohne Luxus ist einfach und anstrengend, aber alle bilden eine Gemeinschaft.",
      "ans": "E"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "Bauernhof Kraxner"
     },
     {
      "k": "B",
      "txt": "Tiny House"
     },
     {
      "k": "C",
      "txt": "Hausboot"
     },
     {
      "k": "D",
      "txt": "Hallig Südfall"
     },
     {
      "k": "E",
      "txt": "Wagenburg"
     }
    ],
    "solutionText": "KB 1b: 1 A · 2 B · 3 C · 4 D · 5 E"
   },
   {
    "id": "kb_2a",
    "source": "KB",
    "badge": "KB 2a · 🎧 2.30–34",
    "title": "Die Meinungen der Bewohner/innen (1–5)",
    "instruction": "Die Meinungen der Bewohner/innen. Hören und notieren Sie: Wie ist das Leben dort? Welche anderen Personen sind für die Leute wichtig?",
    "stimulusHtml": "",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Insel — Wie ist das Leben?",
      "ans": "oft einsam, zu zweit",
      "alt": [
       "oft einsam",
       "einsam",
       "interessante Vögel"
      ]
     },
     {
      "pre": "1. Insel — Wichtige Personen:",
      "ans": "erwachsene Kinder, Kollegen",
      "alt": [
       "Kinder und Kollegen",
       "erwachsene Kinder in Kiel, Kollegen vom Nationalpark"
      ]
     },
     {
      "pre": "2. Hausboot — Wie ist das Leben?",
      "ans": "gemütlich, tolle Atmosphäre, im Winter etwas kalt",
      "alt": [
       "einfach gemütlich",
       "gemütlich, tolle Atmosphäre",
       "tolle Atmosphäre"
      ]
     },
     {
      "pre": "2. Hausboot — Wichtige Personen:",
      "ans": "Freunde",
      "alt": [
       "Freunde, die zu Besuch kommen",
       "Mitbewohner und Freunde"
      ]
     },
     {
      "pre": "3. Tiny House — Wie ist das Leben?",
      "ans": "genug Platz, gut organisieren, immer aufräumen",
      "alt": [
       "gut organisieren",
       "immer aufräumen",
       "man muss gut organisieren"
      ]
     },
     {
      "pre": "3. Tiny House — Wichtige Personen:",
      "ans": "seine Freundin",
      "alt": [
       "Freundin"
      ]
     },
     {
      "pre": "4. Bauernhof — Wie ist das Leben?",
      "ans": "weit weg, schön, nicht langweilig, viel Arbeit",
      "alt": [
       "schön, nicht langweilig, viel Arbeit",
       "viel Arbeit, nicht langweilig"
      ]
     },
     {
      "pre": "4. Bauernhof — Wichtige Personen:",
      "ans": "die Nachbarn",
      "alt": [
       "Nachbarn",
       "Familie und Nachbarn"
      ]
     },
     {
      "pre": "5. Wagenburg — Wie ist das Leben?",
      "ans": "einfach, schön, anstrengend, im Winter kalt, viel draußen",
      "alt": [
       "einfach, schön, anstrengend",
       "einfach und anstrengend"
      ]
     },
     {
      "pre": "5. Wagenburg — Wichtige Personen:",
      "ans": "Bewohner",
      "alt": [
       "die Bewohner",
       "Bewohner wie große Familie"
      ]
     }
    ],
    "solutionText": "KB 2a Offizielle Lösung:\n1. oft einsam, wohnen zu zweit, interessante Vögel · erwachsene Kinder (leben in Kiel), Kollegen vom Nationalpark\n2. einfach gemütlich, tolle Atmosphäre, im Winter etwas kalt · Freunde, die zu Besuch kommen\n3. genug Platz, man muss gut organisieren, immer aufräumen · seine Freundin\n4. weit weg, schön, nicht langweilig, viel Arbeit · die Nachbarn\n5. einfach, schön, anstrengend, im Winter kalt, viel draußen · Bewohner wie große Familie",
    "audioIds": [
     "kb_2_30",
     "kb_2_31",
     "kb_2_32",
     "kb_2_33",
     "kb_2_34"
    ]
   },
   {
    "id": "kb_2b",
    "source": "KB",
    "badge": "KB 2b",
    "title": "Wo möchten Sie gern wohnen? Warum?",
    "instruction": "Wo möchten Sie gern wohnen? Warum? Erzählen Sie.",
    "type": "writing",
    "promptText": "Ich möchte gern in einem Haus am Strand / in einer großen Stadt / … wohnen, weil …",
    "solutionText": "Beispiellösung (KB 2b): „Ich möchte gern in einer kleinen Wohnung im Stadtzentrum wohnen, weil man dort alles zu Fuß erreichen kann und viele Freunde in der Nähe sind.“"
   },
   {
    "id": "ub_1a",
    "source": "ÜB",
    "badge": "ÜB 1a",
    "title": "Was ist wo im Haus? (1–18)",
    "instruction": "Was ist wo? Notieren Sie die Nummern.",
    "images": [
     {
      "src": "assets/kap10/ub_1a_haus.webp",
      "caption": "Hausquerschnitt (1–18)",
      "size": "lg"
     }
    ],
    "exampleLine": "das Bad → 7",
    "type": "book-pair-2col",
    "items": [
     {
      "pre": "das Wohnzimmer",
      "post": "",
      "ans": "11"
     },
     {
      "pre": "das Schlafzimmer",
      "post": "",
      "ans": "3"
     },
     {
      "pre": "der Keller",
      "post": "",
      "ans": "18"
     },
     {
      "pre": "die Küche",
      "post": "",
      "ans": "13"
     },
     {
      "pre": "die Garage",
      "post": "",
      "ans": "14"
     },
     {
      "pre": "der Flur",
      "post": "",
      "ans": "5"
     },
     {
      "pre": "das Arbeitszimmer",
      "post": "",
      "ans": "2"
     },
     {
      "pre": "das Kinderzimmer",
      "post": "",
      "ans": "10"
     },
     {
      "pre": "der Balkon",
      "post": "",
      "ans": "15"
     },
     {
      "pre": "die Dusche",
      "post": "",
      "ans": "8"
     },
     {
      "pre": "die Tür",
      "post": "",
      "ans": "6"
     },
     {
      "pre": "der Garten",
      "post": "",
      "ans": "17",
      "alt": [
       "16"
      ]
     },
     {
      "pre": "das Fenster",
      "post": "",
      "ans": "4"
     },
     {
      "pre": "das Dach",
      "post": "",
      "ans": "1"
     },
     {
      "pre": "die Terrasse",
      "post": "",
      "ans": "16",
      "alt": [
       "17"
      ]
     },
     {
      "pre": "die Treppe",
      "post": "",
      "ans": "12"
     },
     {
      "pre": "die Toilette",
      "post": "",
      "ans": "9"
     }
    ],
    "solutionText": "ÜB 1a: 1 das Dach · 2 das Arbeitszimmer · 3 das Schlafzimmer · 4 das Fenster · 5 der Flur · 6 die Tür · 7 das Bad · 8 die Dusche · 9 die Toilette · 10 das Kinderzimmer · 11 das Wohnzimmer · 12 die Treppe · 13 die Küche · 14 die Garage · 15 der Balkon · 16 die Terrasse · 17 der Garten · 18 der Keller\n(16 und 17 kann man auf dem Bild auch umgekehrt sehen. Beides zählt.)"
   },
   {
    "id": "ub_1b",
    "source": "ÜB",
    "badge": "ÜB 1b",
    "title": "So wohne ich: Wörter ergänzen",
    "instruction": "So wohne ich. Ergänzen Sie.",
    "wordBank": [
     "Dorf",
     "Einwohner",
     "Gebäude",
     "Insel",
     "Nachbarn",
     "Quadratmeter",
     "Räume"
    ],
    "exampleLine": "1. Das Leben auf dem Bauernhof bedeutet viel Arbeit, aber es ist toll.",
    "type": "book-flow",
    "flowParts": [
     "2. In unserem Haus gibt es über 100 Wohnungen. Das ",
     {
      "num": "(2a)",
      "blank": 0
     },
     " ist sehr groß. Die meisten Leute sehe ich fast nie. Komisch, wenn man seine ",
     {
      "num": "(2b)",
      "blank": 1
     },
     " nicht kennt.\n",
     "3. In meiner Stadt gibt es 4 Millionen ",
     {
      "num": "(3)",
      "blank": 2
     },
     ". Es gibt Kinos, Restaurants, Theater und vieles mehr.\n",
     "4. Zum Einkaufen fahren wir mit dem Boot. Auf unserer kleinen ",
     {
      "num": "(4)",
      "blank": 3
     },
     " gibt es keinen Supermarkt.\n",
     "5. Unser Haus ist alt und groß. Wir haben hohe ",
     {
      "num": "(5)",
      "blank": 4
     },
     " und viel Platz. Das ist besonders für die Kinder schön.\n",
     "6. Ich möchte nicht in der Stadt leben. In unserem ",
     {
      "num": "(6)",
      "blank": 5
     },
     " wohnen nicht viele Leute. Jeder kennt jeden. Das finde ich gut.\n",
     "7. Meine Wohnung ist nicht groß, sie hat nur 38 ",
     {
      "num": "(7)",
      "blank": 6
     },
     ", aber mir gefällt das."
    ],
    "items": [
     {
      "ans": "Gebäude"
     },
     {
      "ans": "Nachbarn"
     },
     {
      "ans": "Einwohner"
     },
     {
      "ans": "Insel"
     },
     {
      "ans": "Räume"
     },
     {
      "ans": "Dorf"
     },
     {
      "ans": "Quadratmeter"
     }
    ],
    "solutionText": "ÜB 1b: 2. Gebäude, Nachbarn · 3. Einwohner · 4. Insel · 5. Räume · 6. Dorf · 7. Quadratmeter"
   },
   {
    "id": "ub_2a",
    "source": "ÜB",
    "badge": "ÜB 2a",
    "title": "Wohnträume: Was ist gut, was nicht so gut?",
    "instruction": "Lesen Sie den Text. Was finden die Personen gut, was nicht so gut? Markieren Sie.",
    "images": [
     {
      "src": "assets/kap10/ub_2a_fichtner.webp",
      "caption": "Henry Fichtner (Stadtrand)",
      "size": "sm"
     },
     {
      "src": "assets/kap10/ub_2a_paulsen.webp",
      "caption": "Anna Paulsen (Dorf)",
      "size": "sm"
     },
     {
      "src": "assets/kap10/ub_2a_ziegler.webp",
      "caption": "Jérôme Ziegler (Zentrum)",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:12px;\">\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Henry Fichtner &amp; Anna Paulsen</div>\n          <div style=\"margin-bottom:8px;\"><strong>Henry Fichtner (Stadtrand):</strong> „Uns gefällt das Leben am Stadtrand. Wir haben einen Garten und die Kinder können mit ihren Freunden draußen spielen. Wenn das Wetter gut ist, können wir auch auf der Terrasse essen. Hier leben viele Familien. Schön ist auch, dass wir einige Nachbarn gut kennen. Im Sommer grillen wir auch mal zusammen. Ein Nachteil ist, dass ich im Zentrum arbeite und jeden Tag 45 Minuten fahren muss. Wenn die Kinder größer sind, müssen sie leider auch ziemlich weit zur Schule fahren.“</div>\n          <div><strong>Anna Paulsen (Dorf):</strong> „Ich lebe gern auf dem Land. In unserem Dorf ist es sehr ruhig und ich mag das. Den Stress in der Stadt brauche ich nicht. Leider wohnen meine Kinder in der Stadt, 80 Kilometer entfernt. Jetzt sehen wir uns nicht mehr so oft, das ist schade. Und wenn ich mal ins Kino gehen will, dann muss ich fast eine Stunde fahren. Aber die Natur ist wichtig für mich und auf dem Land sind alle Jahreszeiten schön.“</div>\n        </div>\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Jérôme Ziegler</div>\n          <div><strong>Jérôme Ziegler (Zentrum):</strong> „Ich wohne mitten im Zentrum. Das ist toll, ich kann alles zu Fuß machen oder mit dem Fahrrad. Die Mieten sind hier natürlich viel höher als auf dem Land. Manchmal stört es mich auch, dass es viel Verkehr gibt und es so laut ist. Wichtig ist mir aber, dass ich keinen weiten Weg zur Arbeit habe. Manche Leute denken, dass man in der Stadt nur seine Freunde kennt. Aber das stimmt nicht, ich kenne meine Nachbarn ganz gut. Trotzdem weiß nicht jeder gleich alles über mich wie im Dorf.“</div>\n        </div>\n      </div>",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "gut",
     "nicht so gut"
    ],
    "rows": [
     {
      "label": "Henry: Garten, Terrasse & viele Familien/Nachbarn",
      "ans": "gut"
     },
     {
      "label": "Henry: jeden Tag 45 Minuten ins Zentrum fahren (und weiter Schulweg)",
      "ans": "nicht so gut"
     },
     {
      "label": "Anna: Ruhe auf dem Land, kein Stadtstress & Natur",
      "ans": "gut"
     },
     {
      "label": "Anna: Kinder wohnen 80 km entfernt & weiter Weg ins Kino",
      "ans": "nicht so gut"
     },
     {
      "label": "Jérôme: alles zu Fuß/mit Fahrrad & kurzer Arbeitsweg",
      "ans": "gut"
     },
     {
      "label": "Jérôme: hohe Mieten, viel Verkehr und Lärm",
      "ans": "nicht so gut"
     }
    ],
    "solutionText": "ÜB 2a:\n• Henry (+): Garten, draußen spielen, auf Terrasse essen, viele Familien, Nachbarn kennen/grillen | (–): 45 Min. Fahrt zur Arbeit, weiter Schulweg.\n• Anna (+): ruhig, kein Stress, Natur & alle Jahreszeiten | (–): Kinder 80 km entfernt, fast 1 Std. ins Kino fahren.\n• Jérôme (+): alles zu Fuß/mit Fahrrad, kurzer Arbeitsweg, Nachbarn kennen, Privatsphäre | (–): höhere Mieten, viel Verkehr & laut."
   },
   {
    "id": "ub_2b",
    "source": "ÜB",
    "badge": "ÜB 2b",
    "title": "Wohnträume: Richtig oder falsch? (1–9)",
    "instruction": "Lesen Sie den Text noch einmal. Sind die Sätze richtig oder falsch? Kreuzen Sie an.",
    "type": "tf",
    "items": [
     {
      "q": "1. Henry Fichtner wohnt gern am Stadtrand.",
      "ans": "richtig"
     },
     {
      "q": "2. Man weiß nicht viel über die Nachbarn.",
      "ans": "falsch"
     },
     {
      "q": "3. Henry Fichtners Weg zur Arbeit dauert nicht lang.",
      "ans": "falsch"
     },
     {
      "q": "4. Auf dem Dorf gibt es nicht so viel Stress wie in der Stadt.",
      "ans": "richtig"
     },
     {
      "q": "5. Die Kinder von Anna Paulsen wohnen auch auf dem Land.",
      "ans": "falsch"
     },
     {
      "q": "6. Anna Paulsen mag die Natur.",
      "ans": "richtig"
     },
     {
      "q": "7. Auch in der Stadt braucht man manchmal ein Auto.",
      "ans": "falsch"
     },
     {
      "q": "8. Manchmal möchte Jérôme Ziegler mehr Ruhe.",
      "ans": "richtig"
     },
     {
      "q": "9. Jérôme Ziegler hat nur wenig Kontakt zu seinen Nachbarn.",
      "ans": "falsch"
     }
    ],
    "solutionText": "ÜB 2b: 1 r · 2 f · 3 f · 4 r · 5 f · 6 r · 7 f · 8 r · 9 f"
   },
   {
    "id": "ub_2c",
    "source": "ÜB",
    "badge": "ÜB 2c",
    "title": "Interview zur Wohnsituation",
    "instruction": "Machen Sie ein Interview: Wo wohnt die Person (Stadt, Stadtrand, Land)? Was gefällt ihr, was nicht? Machen Sie Notizen und berichten Sie.",
    "type": "writing",
    "promptText": "Ich wohne / Mein Partner wohnt …\nMir gefällt besonders, dass …\nEin Nachteil ist, dass …",
    "solutionText": "Beispielbericht (ÜB 2c): „Lina wohnt am Stadtrand. Ihr gefällt besonders, dass es ruhig ist und sie einen kleinen Garten hat. Nicht so gut findet sie, dass der Weg zur Arbeit 40 Minuten dauert.“"
   }
  ]
 },
 {
  "id": "mod2",
  "short": "2. Meine Nachbarn",
  "title": "Modul 2 · Meine Nachbarn: Bitten, Beschwerden & Entschuldigungen (KB S. 44 · ÜB S. 120–121)",
  "sub": "Um einen Gefallen bitten, sich beschweren, sich entschuldigen und höflich reagieren",
  "tasks": [
   {
    "id": "kb_3a",
    "source": "KB",
    "badge": "KB 3a",
    "title": "Wie gut kennen Sie Ihre Nachbarn?",
    "instruction": "Wie gut kennen Sie Ihre Nachbarn? In welchen Situationen haben Sie Kontakt mit ihnen? Erzählen Sie.",
    "type": "writing",
    "promptText": "Ich kenne meine Nachbarn (sehr gut / ein bisschen / kaum). Manchmal …",
    "solutionText": "Beispiel (KB 3a): „Ich kenne meine Nachbarn ziemlich gut. Wir grüßen uns im Treppenhaus, nehmen Päckchen füreinander an und gießen im Urlaub die Blumen.“"
   },
   {
    "id": "kb_3b",
    "source": "KB",
    "badge": "KB 3b · 🎧 2.35–36",
    "title": "Welches Gespräch passt zu welcher Situation?",
    "instruction": "Hören Sie die Gespräche. Welches Gespräch passt zu welcher Situation?",
    "images": [
     {
      "src": "assets/kap10/kb_3b_A_blumen.webp",
      "caption": "Bild A · Frau Gromer & Herr Wolny",
      "size": "md"
     },
     {
      "src": "assets/kap10/kb_3b_B_party.webp",
      "caption": "Bild B · Frau Morena & Herr Olsen",
      "size": "md"
     }
    ],
    "type": "book-horizontal",
    "options": [
     "1",
     "2"
    ],
    "items": [
     {
      "label": "Bild A (Blumen)",
      "ans": "2"
     },
     {
      "label": "Bild B (laute Party)",
      "ans": "1"
     }
    ],
    "solutionText": "KB 3b: A → Gespräch 2 (2.36: Blumen gießen) · B → Gespräch 1 (2.35: laute Musik um Mitternacht)",
    "audioIds": [
     "kb_2_35",
     "kb_2_36"
    ]
   },
   {
    "id": "kb_3c",
    "source": "KB",
    "badge": "KB 3c · 🎧 2.35–36",
    "title": "Nachbarschaftsgespräche: Richtig oder falsch? (1–4)",
    "instruction": "Hören Sie die Gespräche noch einmal. Sind die Sätze richtig oder falsch? Kreuzen Sie an.",
    "type": "tf",
    "items": [
     {
      "q": "1. Frau Morena beschwert sich über den Lärm.",
      "ans": "richtig"
     },
     {
      "q": "2. Herr Olsen findet die laute Musik nicht in Ordnung.",
      "ans": "richtig"
     },
     {
      "q": "3. Herr Wolny gießt die Blumen von Frau Gromer, wenn sie im Urlaub ist.",
      "ans": "richtig"
     },
     {
      "q": "4. Frau Gromer bringt ihre Blumen in Herrn Wolnys Wohnung.",
      "ans": "falsch"
     }
    ],
    "solutionText": "KB 3c: 1 r · 2 r · 3 r · 4 f (Sie zeigt ihm die Blumen in der eigenen Wohnung.)",
    "audioIds": [
     "kb_2_35",
     "kb_2_36"
    ]
   },
   {
    "id": "kb_4a",
    "source": "KB",
    "badge": "KB 4a · 26–27",
    "title": "Auf eine Bitte reagieren oder sich entschuldigen",
    "redemittelId": "r_nachbarn",
    "instruction": "Um einen Gefallen bitten oder sich beschweren. Welche Reaktionen passen wo? Ordnen Sie zu.",
    "exampleLine": "Das tut mir leid. → sich entschuldigen",
    "type": "book-two-col",
    "options": [
     "auf eine Bitte reagieren",
     "sich entschuldigen"
    ],
    "items": [
     {
      "q": "1. Ja, gerne.",
      "ans": "auf eine Bitte reagieren"
     },
     {
      "q": "2. Das kommt nicht mehr vor.",
      "ans": "sich entschuldigen"
     },
     {
      "q": "3. Kein Problem!",
      "ans": "auf eine Bitte reagieren"
     },
     {
      "q": "4. Natürlich, das mache ich gern.",
      "ans": "auf eine Bitte reagieren"
     },
     {
      "q": "5. Entschuldigung.",
      "ans": "sich entschuldigen"
     },
     {
      "q": "6. Schade, das geht leider nicht.",
      "ans": "auf eine Bitte reagieren"
     },
     {
      "q": "7. Verzeihung.",
      "ans": "sich entschuldigen"
     }
    ],
    "rightCol": [
     {
      "k": "Bitte",
      "txt": "auf eine Bitte reagieren: Ja, gerne. · Kein Problem! · Natürlich, das mache ich gern. · Schade, das geht leider nicht."
     },
     {
      "k": "Entsch.",
      "txt": "sich entschuldigen: Das tut mir leid. · Das kommt nicht mehr vor. · Entschuldigung. · Verzeihung."
     }
    ],
    "solutionText": "KB 4a:\n• auf eine Bitte reagieren: Ja, gerne. · Kein Problem! · Natürlich, das mache ich gern. · Schade, das geht leider nicht.\n• sich entschuldigen: Das tut mir leid. · Das kommt nicht mehr vor. · Entschuldigung. · Verzeihung."
   },
   {
    "id": "kb_4b",
    "source": "KB",
    "badge": "KB 4b",
    "title": "Nachbarschaftssituationen 1A, 1B, 2A und 2B beschreiben",
    "redemittelId": "r_nachbarn",
    "instruction": "Ordnen Sie die Wörter zu und beschreiben Sie die Situationen 1A, 1B, 2A und 2B. Spielen Sie dann zu zweit.",
    "wordBank": [
     "der Hund",
     "der Müll",
     "geben",
     "ein Päckchen annehmen",
     "die Zwiebel",
     "abends abholen",
     "vor der Tür stehen",
     "bellen",
     "stinken"
    ],
    "images": [
     {
      "src": "assets/kap10/kb_4b_1A.webp",
      "caption": "1A · Zwiebel leihen",
      "size": "sm"
     },
     {
      "src": "assets/kap10/kb_4b_1B.webp",
      "caption": "1B · Müll vor der Tür",
      "size": "sm"
     },
     {
      "src": "assets/kap10/kb_4b_2A.webp",
      "caption": "2A · Päckchen annehmen",
      "size": "sm"
     },
     {
      "src": "assets/kap10/kb_4b_2B.webp",
      "caption": "2B · Hund auf dem Balkon",
      "size": "sm"
     }
    ],
    "type": "writing",
    "promptText": "1A: …\n1B: …\n2A: …\n2B: …",
    "solutionText": "KB 4b Offizielle Lösung:\n• 1A: Die Nachbarin leiht sich beim Nachbarn eine Zwiebel (geben / die Zwiebel).\n• 1B: Der Müll steht vor der Tür und stinkt (der Müll / vor der Tür stehen / stinken).\n• 2A: Die Nachbarin fragt, ob der Nachbar ein Päckchen annehmen kann. Sie kommt es abends abholen.\n• 2B: Der Hund bellt auf dem Balkon (der Hund / bellen).\n(Im Lösungsheft sind 1B und 2A vertauscht.)"
   },
   {
    "id": "ub_3",
    "source": "ÜB",
    "badge": "ÜB 3",
    "title": "Eine Mail über das Wochenende schreiben (Bilder A–D)",
    "instruction": "Sehen Sie die Bilder an und beschreiben Sie die Situation in einer Mail.",
    "images": [
     {
      "src": "assets/kap10/ub_3_nachbar.webp",
      "caption": "A–D · Die laute Party & Nachbar Dr. Müller",
      "size": "lg"
     }
    ],
    "type": "writing",
    "promptText": "Liebe Paula,\nich muss dir unbedingt vom Wochenende berichten. Am Samstag haben wir eine tolle Party gefeiert. Das war toll, denn … Plötzlich hat es geklingelt, weil … Aber dann … Lustig, oder? Ich hoffe, wir sehen uns bald!\nViele Grüße …",
    "solutionText": "ÜB 3 Beispielmail:\n„Liebe Paula, ich muss dir unbedingt vom Wochenende berichten. Am Samstag haben wir eine große Party gemacht. Das war toll, denn alle Freunde waren da und wir haben laut getanzt. Plötzlich hat Herr Dr. Müller im Pyjama geklingelt, weil es schon spät und die Musik zu laut war. Wir haben ihn sofort eingeladen und ihm ein Stück Kuchen gegeben. Am Ende hat Herr Dr. Müller sogar mitgetanzt! Lustig, oder? Viele Grüße …“"
   },
   {
    "id": "ub_4a",
    "source": "ÜB",
    "badge": "ÜB 4a · 🎧 2.26–28",
    "title": "Um welchen Gefallen bitten die Personen? (1–3)",
    "instruction": "Hören Sie die Gespräche. Um welchen Gefallen bitten die Personen? Kreuzen Sie an.",
    "stimulusHtml": "",
    "type": "choice",
    "items": [
     {
      "q": "1. Herr Steiner bittet Frau Seifert,",
      "opts": [
       "a dass sie der Firma Schelling den Schlüssel gibt.",
       "b dass sie mit der Firma Schelling in seine Wohnung geht."
      ],
      "ans": "b dass sie mit der Firma Schelling in seine Wohnung geht."
     },
     {
      "q": "2. Lena fragt ihren Nachbarn Stefan,",
      "opts": [
       "a ob er ihr bei einem Problem mit dem Auto helfen kann.",
       "b ob er eine Pflanze auf ihren Balkon bringen kann."
      ],
      "ans": "b ob er eine Pflanze auf ihren Balkon bringen kann."
     },
     {
      "q": "3. Frau Scholz möchte,",
      "opts": [
       "a dass Herr Baran die Post in ihre Wohnung legt.",
       "b dass Herr Baran jeden Abend das Licht in ihrer Wohnung ausmacht."
      ],
      "ans": "a dass Herr Baran die Post in ihre Wohnung legt."
     }
    ],
    "solutionText": "ÜB 4a: 1 b · 2 b · 3 a",
    "audioIds": [
     "ub_2_26",
     "ub_2_27",
     "ub_2_28"
    ]
   },
   {
    "id": "ub_4b",
    "source": "ÜB",
    "badge": "ÜB 4b · 🎧 2.26–28",
    "title": "In welchem Gespräch hören Sie das? (1–8)",
    "instruction": "Hören Sie noch einmal. In welchem Gespräch hören Sie das? Notieren Sie 1, 2 oder 3.",
    "stimulusHtml": "",
    "type": "book-two-col",
    "options": [
     "1",
     "2",
     "3"
    ],
    "items": [
     {
      "q": "1. Könnten Sie mir bitte einen Gefallen tun?",
      "ans": "3"
     },
     {
      "q": "2. Könntest du mir bitte kurz helfen?",
      "ans": "2"
     },
     {
      "q": "3. Ich wollte Sie auch fragen, ob …",
      "ans": "3"
     },
     {
      "q": "4. Ich hätte eine Bitte: …",
      "ans": "1"
     },
     {
      "q": "5. Aber das mache ich doch gern.",
      "ans": "1"
     },
     {
      "q": "6. Ja, gern. Was gibt’s?",
      "ans": "2"
     },
     {
      "q": "7. Ja, das geht gut!",
      "ans": "1"
     },
     {
      "q": "8. Natürlich, das mache ich gern.",
      "ans": "3"
     }
    ],
    "rightCol": [
     {
      "k": "1",
      "txt": "Gespräch 1 (Herr Steiner & Frau Seifert)"
     },
     {
      "k": "2",
      "txt": "Gespräch 2 (Lena & Stefan)"
     },
     {
      "k": "3",
      "txt": "Gespräch 3 (Frau Scholz & Herr Baran)"
     }
    ],
    "solutionText": "ÜB 4b: 1 → 3 · 2 → 2 · 3 → 3 · 4 → 1 · 5 → 1 · 6 → 2 · 7 → 1 · 8 → 3",
    "audioIds": [
     "ub_2_26",
     "ub_2_27",
     "ub_2_28"
    ]
   },
   {
    "id": "ub_4c",
    "source": "ÜB",
    "badge": "ÜB 4c · 🎧 2.29",
    "title": "Frau Sammer beschwert sich: Gespräch ordnen",
    "instruction": "Frau Sammer beschwert sich. Wählen Sie: A Hören Sie und ordnen Sie das Gespräch oder B ordnen Sie das Gespräch und hören Sie zur Kontrolle.",
    "audioId": "ub_2_29",
    "type": "book-order-dialog",
    "colsData": [
     {
      "heading": "Gespräch an der Haustür (○ Frau Sammer · ● Nachbar)",
      "lines": [
       {
        "fixedNum": "1.",
        "sp": "○",
        "txt": "Entschuldigen Sie, gestern war die Haustür die ganze Nacht offen."
       },
       {
        "itemIdx": 0,
        "sp": "●",
        "txt": "Ach, wir müssen die Haustür abschließen? Ab wie viel Uhr?",
        "ans": "2"
       },
       {
        "itemIdx": 1,
        "sp": "○",
        "txt": "Ja, ab acht Uhr soll die Haustür geschlossen sein. Hat man Ihnen das nicht gesagt?",
        "ans": "3"
       },
       {
        "itemIdx": 2,
        "sp": "●",
        "txt": "Nein. Das habe ich nicht gewusst. Warum muss die Tür dann zu sein?",
        "ans": "4"
       },
       {
        "itemIdx": 3,
        "sp": "○",
        "txt": "Das machen wir hier immer so. Man fühlt sich einfach sicherer, verstehen Sie?",
        "ans": "5"
       },
       {
        "itemIdx": 4,
        "sp": "●",
        "txt": "Ja, das kann ich gut verstehen. Tut mir leid.",
        "ans": "6"
       },
       {
        "itemIdx": 5,
        "sp": "○",
        "txt": "Kein Problem. Sie wohnen ja erst seit zwei Wochen hier, da kann man nicht alles wissen.",
        "ans": "7"
       }
      ]
     }
    ],
    "items": [
     {
      "ans": "2"
     },
     {
      "ans": "3"
     },
     {
      "ans": "4"
     },
     {
      "ans": "5"
     },
     {
      "ans": "6"
     },
     {
      "ans": "7"
     }
    ],
    "solutionText": "ÜB 4c Reihenfolge:\n1. Entschuldigen Sie, gestern war die Haustür die ganze Nacht offen.\n2. Ach, wir müssen die Haustür abschließen? Ab wie viel Uhr?\n3. Ja, ab acht Uhr soll die Haustür geschlossen sein. Hat man Ihnen das nicht gesagt?\n4. Nein. Das habe ich nicht gewusst. Warum muss die Tür dann zu sein?\n5. Das machen wir hier immer so. Man fühlt sich einfach sicherer, verstehen Sie?\n6. Ja, das kann ich gut verstehen. Tut mir leid.\n7. Kein Problem. Sie wohnen ja erst seit zwei Wochen hier, da kann man nicht alles wissen."
   },
   {
    "id": "ub_4d",
    "source": "ÜB",
    "badge": "ÜB 4d",
    "title": "Sich beschweren & sich entschuldigen: Passende Antworten",
    "instruction": "Lesen Sie die Dialoge. Welche Antwort passt? Kreuzen Sie an.",
    "redemittelId": "r_nachbarn",
    "type": "choice",
    "items": [
     {
      "q": "1. Ich finde es nicht gut, wenn du bis spät nachts Gitarre übst. Ich konnte gestern nicht schlafen.",
      "opts": [
       "a Natürlich, das mache ich gern.",
       "b Entschuldigung, das wollte ich nicht."
      ],
      "ans": "b Entschuldigung, das wollte ich nicht."
     },
     {
      "q": "2. Entschuldigung, hier dürfen keine Fahrräder stehen.",
      "opts": [
       "a Das habe ich nicht gewusst.",
       "b Schon okay."
      ],
      "ans": "a Das habe ich nicht gewusst."
     },
     {
      "q": "3. Es stört mich, wenn Ihr Hund den ganzen Tag bellt.",
      "opts": [
       "a Das tut mir leid.",
       "b Na gut, ist nicht so schlimm."
      ],
      "ans": "a Das tut mir leid."
     },
     {
      "q": "4. Sie grillen jeden Abend. Das geht nicht!",
      "opts": [
       "a Das finde ich nicht gut.",
       "b Das kommt nicht mehr vor."
      ],
      "ans": "b Das kommt nicht mehr vor."
     }
    ],
    "solutionText": "ÜB 4d: 1 b · 2 a · 3 a · 4 b"
   }
  ]
 },
 {
  "id": "mod3",
  "short": "3. Sommerfest & Präpositionen",
  "title": "Modul 3 · Das Sommerfest: Wechselpräpositionen Wo? & Wohin? (KB S. 45 · ÜB S. 121–122)",
  "sub": "Positionsverben (+ Dativ) vs. Richtungsverben (+ Akkusativ) rund um Fest und Aufräumen",
  "tasks": [
   {
    "id": "kb_5a",
    "source": "KB",
    "badge": "KB 5a",
    "title": "Der Aushang zum Sommerfest: Worum geht es?",
    "instruction": "Lesen Sie den Aushang. Worum geht es?",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;font-style:italic;\">\n        Hallo liebe Nachbarn!<br>\n        Endlich Juli! Zeit für unser Sommerfest am Samstag, den 18.7., ab 15 Uhr!<br>\n        Jeder kann etwas zum Essen oder Trinken mitbringen: Salat, Torte, Wasser, Bier, Wein …<br>\n        Wer hilft aufräumen? Der Hof ist noch schmutzig. Bitte melden bei Schmidt (3. Stock).\n      </div>",
    "type": "writing",
    "promptText": "Wann? …\nWas mitbringen? …\nWas muss man vorher machen & wer organisiert? …",
    "solutionText": "KB 5a Offizielle Lösung:\nAm 18.7. machen die Hausbewohner ab 15 Uhr ein Sommerfest. Essen und Trinken bringt jeder mit. Jemand muss den Hof aufräumen. Herr/Frau/Familie Schmidt im 3. Stock organisiert alles."
   },
   {
    "id": "kb_5b",
    "source": "KB",
    "badge": "KB 5b",
    "title": "Was ist wo im Hof? (Wechselpräpositionen + Dativ)",
    "grammarId": "g_wechselpraep",
    "instruction": "Sehen Sie das Bild an. Was ist wo im Hof? Sprechen Sie zu zweit. Allein: Ergänzen Sie die Sätze.",
    "images": [
     {
      "src": "assets/kap10/kb_5b_hof.webp",
      "caption": "Der Hof vor dem Aufräumen",
      "size": "lg"
     }
    ],
    "wordBank": [
     "auf dem",
     "an dem / am",
     "in der",
     "neben dem",
     "neben der",
     "unter dem",
     "vor der",
     "zwischen den"
    ],
    "exampleLine": "Der Müll steht neben der Garage. · Das Kissen liegt zwischen den Stühlen. · Ein Poster hängt am Gartenhaus.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Der Ball liegt",
      "post": "Garagendach (das Dach).",
      "ans": "auf dem"
     },
     {
      "pre": "2. Die Zeitungen liegen",
      "post": "Tisch (der Tisch).",
      "ans": "auf dem"
     },
     {
      "pre": "3. Die Tasse steht",
      "post": "Tisch (der Tisch).",
      "ans": "unter dem"
     },
     {
      "pre": "4. Ein Fahrrad steht",
      "post": "Garage (die Garage).",
      "ans": "vor der"
     },
     {
      "pre": "5. Ein anderes Fahrrad steht",
      "post": "Garage (die Garage).",
      "ans": "in der"
     },
     {
      "pre": "6. Der Blumentopf steht",
      "post": "Stuhl (der Stuhl).",
      "ans": "auf dem"
     },
     {
      "pre": "7. Die Flasche steht",
      "post": "Stühlen (die Stühle).",
      "ans": "zwischen den",
      "alt": [
       "neben dem Stuhl",
       "neben den Stühlen"
      ]
     },
     {
      "pre": "8. Das Spielzeugauto liegt",
      "post": "Bank (die Bank).",
      "ans": "auf der"
     }
    ],
    "solutionText": "KB 5b Beispiellösungen (Wo? + Dativ):\n1. auf dem · 2. auf dem · 3. unter dem · 4. vor der · 5. in der · 6. auf dem · 7. zwischen den (oder neben dem Stuhl) · 8. auf der"
   },
   {
    "id": "kb_5c",
    "source": "KB",
    "badge": "KB 5c",
    "title": "Die Nachbarn räumen den Hof auf (Richtungsverben + Akkusativ)",
    "grammarId": "g_wechselpraep",
    "instruction": "Die Nachbarn räumen den Hof auf. Welche Bilder passen zu den Sätzen in der Regel? Ergänzen Sie dann die Sätze zu den anderen Bildern. Den Grammatik-Clip 3 finden Sie bei den Medien.",
    "images": [
     {
      "src": "assets/kap10/kb_5c_aufraeumen.webp",
      "caption": "Bilder 1–9 · Aufräumen im Hof",
      "size": "lg"
     }
    ],
    "type": "cloze",
    "items": [
     {
      "pre": "Satz 1 („Sie stellen das Fahrrad in die Garage.“) → Bild Nr.:",
      "ans": "4"
     },
     {
      "pre": "Satz 2 („Sie legen das Kissen auf den Stuhl.“) → Bild Nr.:",
      "ans": "1"
     },
     {
      "pre": "Satz 3 („Sie hängen die Lampions in den Baum.“) → Bild Nr.:",
      "ans": "5"
     },
     {
      "pre": "Bild 2: Sie stellen den Roller",
      "post": "Baum (an/vor).",
      "ans": "an den",
      "alt": [
       "vor den"
      ]
     },
     {
      "pre": "Bild 3: Sie stellen die Kerze",
      "post": "Tisch.",
      "ans": "auf den"
     },
     {
      "pre": "Bild 6: Sie stellen die Tasse",
      "post": "Tisch.",
      "ans": "auf den"
     },
     {
      "pre": "Bild 7: Sie legen die Zeitungen",
      "post": "Bank.",
      "ans": "unter die"
     },
     {
      "pre": "Bild 8: Sie legen den Ball",
      "post": "Garage.",
      "ans": "vor die"
     },
     {
      "pre": "Bild 9: Sie stellen den Blumentopf",
      "post": "Tisch.",
      "ans": "neben den",
      "alt": [
       "unter den"
      ]
     }
    ],
    "solutionText": "KB 5c Offizielle Lösung:\nSatz 1 – Bild 4 · Satz 2 – Bild 1 · Satz 3 – Bild 5\n• Bild 2: Sie stellen den Roller an/vor den Baum.\n• Bild 3: Sie stellen die Kerze auf den Tisch.\n• Bild 6: Sie stellen die Tasse auf den Tisch.\n• Bild 7: Sie legen die Zeitung(en) unter die Bank.\n• Bild 8: Sie legen den Ball vor die Garage.\n• Bild 9: Sie stellen den Blumentopf neben den Tisch."
   },
   {
    "id": "kb_5d",
    "source": "KB",
    "badge": "KB 5d",
    "title": "Veränderungsspiel: Was wurde wohin gelegt oder gestellt?",
    "grammarId": "g_wechselpraep",
    "instruction": "Spielen Sie zu viert. Eine Person macht die Augen zu, die anderen verändern etwas auf dem Tisch. Die Person nennt die Veränderungen. Allein: Schreiben Sie drei Sätze.",
    "type": "writing",
    "promptText": "Beispiel: Ihr habt das Buch unter die Tasche gelegt.\n1. Ihr habt …\n2. Du hast …",
    "solutionText": "Beispielsätze (KB 5d): „Ihr habt den Stift neben das Heft gelegt. Ihr habt die Flasche auf den Stuhl gestellt.“"
   },
   {
    "id": "kb_5e",
    "source": "KB",
    "badge": "KB 5e",
    "title": "Ein Kursfest vorbereiten",
    "instruction": "Bereiten Sie ein Kursfest vor. Wer macht was (Essen und Trinken, Einladungen, Musik, Dekoration …)? Was stellen Sie im Kursraum wohin?",
    "type": "writing",
    "promptText": "Essen und Trinken: …\nDekoration (wohin?): …",
    "solutionText": "Beispielideen (KB 5e): „Wir hängen Lampions an die Decke und stellen Blumen auf den Tisch. Ich bringe Salat und Getränke mit.“"
   },
   {
    "id": "ub_5a",
    "source": "ÜB",
    "badge": "ÜB 5a",
    "title": "Grillparty bei Nico: Sätze den Bildern 1–6 zuordnen",
    "instruction": "Grillparty bei Nico. Schreiben Sie die Sätze zu den Bildern.",
    "images": [
     {
      "src": "assets/kap10/ub_5a_grillparty.webp",
      "caption": "Grillparty bei Nico (1–6)",
      "size": "lg"
     }
    ],
    "type": "matching",
    "options": [
     "Nico hängt eine Lampe an die Wand.",
     "Nico stellt Gläser auf den Tisch.",
     "Nico legt Fleisch auf den Grill.",
     "An der Wand hängt eine Lampe.",
     "Auf dem Tisch stehen Gläser.",
     "Auf dem Grill liegt Fleisch."
    ],
    "items": [
     {
      "q": "Bild 1 (Wohin?)",
      "ans": "Nico hängt eine Lampe an die Wand."
     },
     {
      "q": "Bild 2 (Wohin?)",
      "ans": "Nico stellt Gläser auf den Tisch."
     },
     {
      "q": "Bild 3 (Wohin?)",
      "ans": "Nico legt Fleisch auf den Grill."
     },
     {
      "q": "Bild 4 (Wo?)",
      "ans": "An der Wand hängt eine Lampe."
     },
     {
      "q": "Bild 5 (Wo?)",
      "ans": "Auf dem Tisch stehen Gläser."
     },
     {
      "q": "Bild 6 (Wo?)",
      "ans": "Auf dem Grill liegt Fleisch."
     }
    ],
    "solutionText": "ÜB 5a:\n1. Nico hängt eine Lampe an die Wand.\n2. Nico stellt Gläser auf den Tisch.\n3. Nico legt Fleisch auf den Grill.\n4. An der Wand hängt eine Lampe.\n5. Auf dem Tisch stehen Gläser.\n6. Auf dem Grill liegt Fleisch."
   },
   {
    "id": "ub_5b",
    "source": "ÜB",
    "badge": "ÜB 5b",
    "title": "Wohin? (Akkusativ) vs. Wo? (Dativ)",
    "grammarId": "g_wechselpraep",
    "instruction": "Ergänzen Sie die passende Präposition und den Artikel. Sätze 1–3: auf, in, über. Sätze 4–6: neben, unter, vor.",
    "wordBank": [
     "auf den",
     "auf dem",
     "in den",
     "im",
     "über dem",
     "neben den",
     "neben dem",
     "unter das",
     "unter dem",
     "vor die",
     "vor der"
    ],
    "exampleLine": "Wohin? 1. Hanna hängt ein Bild über das Bett (das).",
    "type": "book-pair-2col",
    "items": [
     {
      "pre": "Wohin? 2. Sie stellt die Blumen",
      "post": "Tisch (der).",
      "ans": "auf den"
     },
     {
      "pre": "Wo? 1. Das Bild hängt jetzt",
      "post": "Bett.",
      "ans": "über dem"
     },
     {
      "pre": "Wohin? 3. Wurst und Käse legt sie",
      "post": "Kühlschrank (der).",
      "ans": "in den"
     },
     {
      "pre": "Wo? 2. Die Blumen stehen",
      "post": "Tisch.",
      "ans": "auf dem"
     },
     {
      "pre": "Wohin? 4. Er stellt eine Flasche Wasser",
      "post": "Laptop (der).",
      "ans": "neben den"
     },
     {
      "pre": "Wo? 3. Wurst und Käse liegen",
      "post": "Kühlschrank.",
      "ans": "im",
      "alt": [
       "in dem"
      ]
     },
     {
      "pre": "Wohin? 5. Er legt die Zeitung",
      "post": "Bild (das).",
      "ans": "unter das"
     },
     {
      "pre": "Wo? 4. Die Flasche Wasser steht",
      "post": "Laptop.",
      "ans": "neben dem"
     },
     {
      "pre": "Wohin? 6. Simon stellt seine Schuhe",
      "post": "Tür (die).",
      "ans": "vor die"
     },
     {
      "pre": "Wo? 5. Die Zeitung liegt",
      "post": "Bild.",
      "ans": "unter dem"
     },
     {
      "pre": "Wo? 6. Simons Schuhe stehen",
      "post": "Tür.",
      "ans": "vor der"
     }
    ],
    "solutionText": "ÜB 5b:\nWohin?: 1. über das · 2. auf den · 3. in den · 4. neben den · 5. unter das · 6. vor die\nWo?: 1. über dem · 2. auf dem · 3. im · 4. neben dem · 5. unter dem · 6. vor der"
   },
   {
    "id": "ub_5c",
    "source": "ÜB",
    "badge": "ÜB 5c",
    "title": "Aufräumen nach der Party (1–6)",
    "grammarId": "g_wechselpraep",
    "instruction": "Aufräumen nach der Party. Wohin mit den Sachen? Ergänzen Sie Präposition und Artikel in der richtigen Form.",
    "type": "book-dialogue",
    "dialogueCols": [
     {
      "heading": "Dialog beim Aufräumen",
      "lines": [
       {
        "sp": "○",
        "parts": [
         "Wohin kommt der kleine Tisch?"
        ]
       },
       {
        "sp": "●",
        "parts": [
         "Stellt ihn ",
         {
          "num": "(1)",
          "blank": 0
         },
         " (auf, der) Balkon."
        ]
       },
       {
        "sp": "○",
        "parts": [
         "Und diese zwei Stühle?"
        ]
       },
       {
        "sp": "●",
        "parts": [
         "Stell sie bitte ",
         {
          "num": "(2a)",
          "blank": 1
         },
         " (zwischen, der) Schrank und ",
         {
          "num": "(2b)",
          "blank": 2
         },
         " (das) Sofa."
        ]
       },
       {
        "sp": "○",
        "parts": [
         "Die leeren Flaschen?"
        ]
       },
       {
        "sp": "●",
        "parts": [
         "Bring sie bitte ",
         {
          "num": "(3)",
          "blank": 3
         },
         " (in, der) Keller."
        ]
       },
       {
        "sp": "○",
        "parts": [
         "Was ist mit den Gläsern?"
        ]
       },
       {
        "sp": "●",
        "parts": [
         "Stell sie gleich ",
         {
          "num": "(4)",
          "blank": 4
         },
         " (in, die) Spülmaschine."
        ]
       },
       {
        "sp": "○",
        "parts": [
         "Und die schmutzigen Teller?"
        ]
       },
       {
        "sp": "●",
        "parts": [
         "Stell sie bitte ",
         {
          "num": "(5)",
          "blank": 5
         },
         " (neben, der) Herd."
        ]
       },
       {
        "sp": "○",
        "parts": [
         "Und wohin mit dem Müll?"
        ]
       },
       {
        "sp": "●",
        "parts": [
         "Sei so nett, wirf ihn bitte gleich ",
         {
          "num": "(6)",
          "blank": 6
         },
         " (in, die) Mülltonne."
        ]
       }
      ]
     }
    ],
    "items": [
     {
      "ans": "auf den"
     },
     {
      "ans": "zwischen den"
     },
     {
      "ans": "das"
     },
     {
      "ans": "in den"
     },
     {
      "ans": "in die"
     },
     {
      "ans": "neben den"
     },
     {
      "ans": "in die"
     }
    ],
    "solutionText": "ÜB 5c: 1. auf den · 2. zwischen den, das · 3. in den · 4. in die · 5. neben den · 6. in die"
   },
   {
    "id": "ub_5d",
    "source": "ÜB",
    "badge": "ÜB 5d",
    "title": "Eva räumt ihr Zimmer auf (1–6)",
    "grammarId": "g_wechselpraep",
    "instruction": "Eva räumt ihr Zimmer auf. Wohin kommen die Sachen? Ergänzen Sie.",
    "images": [
     {
      "src": "assets/kap10/ub_5d_zimmer.webp",
      "caption": "Evas Zimmer mit Pfeilen 1–6",
      "size": "lg"
     }
    ],
    "exampleLine": "1. Eva stellt den Laptop auf den Tisch.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Sie stellt die Pflanze",
      "post": ".",
      "ans": "auf das Fensterbrett",
      "alt": [
       "vor das Fenster",
       "an das Fenster",
       "vors Fenster",
       "ans Fenster",
       "auf die Fensterbank"
      ]
     },
     {
      "pre": "3. Das Handy legt sie",
      "post": ".",
      "ans": "zwischen die Bücher",
      "alt": [
       "ins Regal"
      ]
     },
     {
      "pre": "4. Sie stellt die Bücher",
      "post": ".",
      "ans": "ins Regal",
      "alt": [
       "in das Regal"
      ]
     },
     {
      "pre": "5. Die Jacke hängt sie",
      "post": ".",
      "ans": "an den Schrank"
     },
     {
      "pre": "6. Den Rucksack stellt sie",
      "post": ".",
      "ans": "neben den Stuhl",
      "alt": [
       "hinter den Stuhl",
       "an den Stuhl"
      ]
     }
    ],
    "solutionText": "ÜB 5d Offizielle Lösung:\n1. auf den Tisch · 2. vor/an das Fenster (Fensterbrett) · 3. zwischen die Bücher · 4. ins Regal · 5. an den Schrank · 6. hinter/neben/an den Stuhl"
   },
   {
    "id": "ub_5e",
    "source": "ÜB",
    "badge": "ÜB 5e",
    "title": "Eigene Sätze: Wohin? vs. Wo?",
    "grammarId": "g_wechselpraep",
    "instruction": "Schreiben Sie Sätze. A Wohin stellen/legen Sie diese Dinge? B Wo stehen/liegen diese Dinge bei Ihnen?",
    "type": "writing",
    "promptText": "A (Wohin?): 1. Meine Schuhe stelle ich … 2. Mein Handy … 3. Meinen Rucksack …\nB (Wo?): 1. Mein Fahrrad steht … 2. Mein Schlüssel … 3. Die Getränke …",
    "solutionText": "Beispiele (ÜB 5e): „Meine Schuhe stelle ich vor die Tür. Mein Handy lege ich auf den Tisch. Mein Fahrrad steht vor dem Haus. Mein Schlüssel liegt auf dem Schrank.“"
   }
  ]
 },
 {
  "id": "mod4",
  "short": "4. Zimmer frei · als & wenn",
  "title": "Modul 4 · Zimmer frei! als & wenn · Eine Stadt präsentieren (KB S. 46–47 · ÜB S. 123–125)",
  "sub": "Wohnungstausch, Nebensätze mit als/wenn, Stadtpräsentation Dresden und Satzakzent",
  "tasks": [
   {
    "id": "kb_6a",
    "source": "KB",
    "badge": "KB 6a",
    "title": "Umzug in eine andere Stadt: Was muss man machen?",
    "instruction": "Sie möchten in eine andere Stadt umziehen. Was müssen Sie machen? Sammeln Sie.",
    "type": "writing",
    "promptText": "Beispiel: sich anmelden, Kisten packen, …",
    "solutionText": "KB 6a Offizieller Lösungsvorschlag:\neine Wohnung suchen, Kisten packen, einen Umzugswagen mieten, sich anmelden, allen die neue Adresse mitteilen, einen Nachsendeantrag stellen, Helfer suchen …"
   },
   {
    "id": "kb_6b",
    "source": "KB",
    "badge": "KB 6b · 28",
    "title": "Veras Wohnungsanzeige: Welche Antwort (A, B oder C) passt?",
    "instruction": "Lesen Sie die Anzeige von Vera. Was hat sie vor? Welche Antwort ist für Vera interessant? Kreuzen Sie an.",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\">\n        <strong>Veras Anzeige:</strong> Voll möbliertes Zimmer, 18 qm in 3er-WG, 380 € / Monat (+ 80 € Nebenkosten). Suche Mieter/in von September–Februar, Heidelberg zentrale Lage – bin für ein Erasmus-Semester in Fribourg. Vera 0151 / 10322279\n      </div>\n      <div class=\"bk-dlg-cols\" style=\"margin-bottom:10px;\">\n        <div class=\"bk-dlg-col\"><div class=\"bk-dlg-col-head\">A · Leon</div>Kann ich das Zimmer bis 31.3. haben? Habe dann die letzte Prüfung.</div>\n        <div class=\"bk-dlg-col\"><div class=\"bk-dlg-col-head\">B · Melly</div>Gehe im September für ein halbes Jahr nach Heidelberg. Willst du meine Wohnung haben? Wohne 10 km außerhalb von Fribourg.</div>\n        <div class=\"bk-dlg-col\"><div class=\"bk-dlg-col-head\">C · Frankie</div>Suche schon lange in Heidelberg. Kann ich mit meiner Freundin einziehen?</div>\n      </div>",
    "type": "choice",
    "items": [
     {
      "q": "Welche Antwort passt genau zu Veras Anzeige (Zeitraum, 1 Person, Fribourg)?",
      "opts": [
       "A · Leon",
       "B · Melly",
       "C · Frankie"
      ],
      "ans": "B · Melly"
     }
    ],
    "solutionText": "KB 6b: B (Melly) — Sie sucht genau für ein halbes Jahr (ab September) in Heidelberg und bietet im Gegenzug ihre Wohnung in Fribourg an."
   },
   {
    "id": "kb_6c",
    "source": "KB",
    "badge": "KB 6c",
    "title": "Die Mails von Melly und Vera: Wo wohnen sie & welche Probleme hatten sie?",
    "instruction": "Lesen Sie die Mails. Wo wohnen Melly und Vera jetzt? Welche Probleme hatten sie?",
    "images": [
     {
      "src": "assets/kap10/kb_6c_heidelberg.webp",
      "caption": "Heidelberg (Neckar & Schloss)",
      "size": "sm"
     },
     {
      "src": "assets/kap10/kb_6c_fribourg.webp",
      "caption": "Fribourg (Schweiz)",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:12px;\">\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Mail 1 · Melly an Vera</div>\n          <div>„Hallo Vera, ich fühle mich sehr wohl in deinem Zimmer. Ich habe auch schon alle meine Sachen ausgepackt. Deine Mitbewohner Lena und Noah sind auch sehr nett. Als ich noch in Fribourg war, habe ich den Umzug gut vorbereitet: Kisten packen, meinen Job als Kellnerin kündigen, mich von den Freunden verabschieden … Als ich mich hier an der Uni anmelden wollte, hat mir ein Zeugnis gefehlt. Zum Glück konnte es meine Mutter mailen und jetzt habe ich die Zulassung zu Studium! Heute Abend hatten wir endlich das erste WG-Essen. Immer wenn ich Zeit hatte, waren Lena und Noah nicht zu Hause. Es war ein super Abend, wir haben uns lange unterhalten. Wie läuft es denn bei dir? Hast du noch Fragen? Liebe Grüße und ‚bonne chance‘ · Melly“</div>\n        </div>\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Mail 2 · Vera an Melly</div>\n          <div>„Hi Melly, mir gefällt es hier in Fribourg in deiner Wohnung auch sehr gut. Es ist alles etwas kleiner als in Heidelberg. Als ich das erste Mal im Zentrum war, habe ich mich trotzdem verirrt. Aber jetzt kenne ich mich schon gut aus. Und wenn ich Hilfe brauche, dann frage ich andere Studierende. Das klappt immer. Morgen muss ich mich noch offiziell in Fribourg anmelden. Ich bin schon gespannt, ob ich das auf Deutsch machen kann oder ob ich Französisch sprechen muss. Wenn ich in Heidelberg Französisch gesprochen habe, konnte ich das nicht gut. Aber das wird hier bestimmt besser. Im Briefkasten war übrigens noch Post für dich. Soll ich sie dir schicken? Herzliche Grüße · Vera“</div>\n        </div>\n      </div>",
    "type": "cloze",
    "items": [
     {
      "pre": "Melly wohnt jetzt in",
      "post": "(Stadt).",
      "ans": "Heidelberg"
     },
     {
      "pre": "Mellys Problem an der Uni: Ihr hat ein",
      "post": "gefehlt.",
      "ans": "Zeugnis"
     },
     {
      "pre": "Vera wohnt jetzt in",
      "post": "(Stadt).",
      "ans": "Fribourg"
     },
     {
      "pre": "Veras Problem am ersten Tag: Sie hat sich im Zentrum",
      "post": ".",
      "ans": "verirrt",
      "alt": [
       "verlaufen"
      ]
     },
     {
      "pre": "Veras Sprachproblem: Sie kann nicht so gut",
      "post": ".",
      "ans": "Französisch"
     }
    ],
    "solutionText": "KB 6c Offizielle Lösung:\nMelly wohnt jetzt in Heidelberg in Veras Zimmer. Ihr Problem ist, dass ein Zeugnis für die Anmeldung an der Uni in Heidelberg gefehlt hat.\nVera wohnt jetzt in Fribourg in Mellys Zimmer. Ihr Problem ist, dass sie sich am ersten Tag im Zentrum verlaufen/verirrt hat. Sie kann nicht so gut Französisch."
   },
   {
    "id": "kb_6d",
    "source": "KB",
    "badge": "KB 6d",
    "title": "Was passt zusammen? (1–5 → A–E)",
    "instruction": "Was passt zusammen? Lesen Sie die Mails noch einmal und ordnen Sie zu.",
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
      "q": "1. Melly hat ihren Umzug gut vorbereitet",
      "ans": "D"
     },
     {
      "q": "2. Als Melly ein Zeugnis gefehlt hat,",
      "ans": "A"
     },
     {
      "q": "3. Wenn Vera Fragen hat,",
      "ans": "E"
     },
     {
      "q": "4. Als Vera das erste Mal im Zentrum von Fribourg war,",
      "ans": "B"
     },
     {
      "q": "5. Wenn Vera Französisch sprechen musste,",
      "ans": "C"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "hat ihre Mutter es per Mail geschickt."
     },
     {
      "k": "B",
      "txt": "hat sie den Weg nicht mehr gefunden."
     },
     {
      "k": "C",
      "txt": "hatte sie früher oft Probleme."
     },
     {
      "k": "D",
      "txt": "und sich von ihren Freunden verabschiedet."
     },
     {
      "k": "E",
      "txt": "helfen ihr andere Studierende."
     }
    ],
    "solutionText": "KB 6d: 1 D · 2 A · 3 E · 4 B · 5 C"
   },
   {
    "id": "kb_7a",
    "source": "KB",
    "badge": "KB 7a",
    "title": "Grammatik entdecken: als oder wenn?",
    "grammarId": "g_als_wenn",
    "instruction": "als oder wenn? Lesen Sie die Sätze und kreuzen Sie an.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "früher: einmal",
     "früher: oft",
     "jetzt"
    ],
    "rows": [
     {
      "label": "1. Als Melly ein Zeugnis gefehlt hat, hat ihre Mutter es geschickt.",
      "ans": "früher: einmal"
     },
     {
      "label": "2. (Immer) Wenn Melly Zeit hatte, waren Lena und Noah nicht da.",
      "ans": "früher: oft"
     },
     {
      "label": "3. Wenn Vera Fragen hat, helfen ihr andere Studierende.",
      "ans": "jetzt"
     }
    ],
    "solutionText": "KB 7a: 1. früher, einmal (als) · 2. früher, oft (wenn) · 3. jetzt (wenn)"
   },
   {
    "id": "kb_7b",
    "source": "KB",
    "badge": "KB 7b",
    "title": "Sprachvergleich: als und wenn in Ihrer Sprache",
    "grammarId": "g_als_wenn",
    "instruction": "Schreiben Sie die Sätze aus 7a in Ihrer Sprache. Was ist anders, was ist gleich?",
    "type": "writing",
    "promptText": "Vergleich:\n1. …\n2. …\n3. …",
    "solutionText": "Hinweis (KB 7b): Viele Sprachen (z. B. Englisch „when“) unterscheiden nicht zwischen einmaliger Vergangenheit („als“) und mehrmaliger Vergangenheit / Gegenwart („wenn“)."
   },
   {
    "id": "kb_7c",
    "source": "KB",
    "badge": "KB 7c · 🎧 2.37",
    "title": "Melly erzählt: als oder wenn? (2–5)",
    "grammarId": "g_als_wenn",
    "audioId": "kb_2_37",
    "instruction": "Melly erzählt. Ergänzen Sie „als“ oder „wenn“. Hören Sie dann zur Kontrolle.",
    "wordBank": [
     "Als",
     "als",
     "Wenn",
     "wenn"
    ],
    "exampleLine": "1. Als Melly in die Schule gekommen ist, konnte sie nur Französisch.",
    "type": "book-pair-2col",
    "items": [
     {
      "pre": "2.",
      "post": "sie ihre Freundin getroffen hat, haben sie meistens Deutsch geredet.",
      "ans": "Wenn"
     },
     {
      "pre": "3.",
      "post": "Melly 14 Jahre alt war, hat sie die Schule gewechselt.",
      "ans": "Als"
     },
     {
      "pre": "4. Immer",
      "post": "sie traurig war, hat sie französische Musik gehört.",
      "ans": "wenn"
     },
     {
      "pre": "5.",
      "post": "sie das erste Mal in Heidelberg war, hat es ihr super gefallen.",
      "ans": "Als"
     }
    ],
    "solutionText": "KB 7c: 1. Als · 2. Wenn · 3. Als · 4. wenn · 5. Als"
   },
   {
    "id": "kb_7d",
    "source": "KB",
    "badge": "KB 7d",
    "title": "Über sich erzählen (als & wenn, 1–6)",
    "grammarId": "g_als_wenn",
    "instruction": "Erzählen Sie über sich. Schreiben Sie die Sätze weiter.",
    "type": "writing",
    "promptText": "1. Als ich ein Kind war, …\n2. Wenn ich allein zu Hause war, …\n3. Als ich das erste Mal in … war, …\n4. Wenn ich meine Großeltern besucht habe, …\n5. Als ich das erste Mal Geld verdient habe, …\n6. Wenn ich Ferien hatte, …",
    "solutionText": "KB 7d Offizieller Lösungsvorschlag:\n1. Als ich ein Kind war, habe ich viel im Garten gespielt.\n2. Wenn ich allein zu Hause war, hatte ich Angst.\n3. Als ich das erste Mal in Japan war, war ich begeistert.\n4. Wenn ich meine Großeltern besucht habe, habe ich immer zu viel Kuchen gegessen.\n5. Als ich das erste Mal Geld verdient habe, habe ich mir ein Handy gekauft.\n6. Wenn ich Ferien hatte, bin ich mit meinen Eltern nach Italien gefahren."
   },
   {
    "id": "kb_8",
    "source": "KB",
    "badge": "KB 8",
    "title": "Eine Stadt präsentieren: Heidelberg oder Fribourg",
    "instruction": "Eine Gruppe recherchiert Informationen zu Heidelberg, die andere zu Fribourg. Machen Sie ein Plakat und präsentieren Sie es: Einwohner, Lage, Sehenswürdigkeiten, Universität, Essen und Trinken …",
    "type": "writing",
    "promptText": "Stadt: Heidelberg / Fribourg\n• Lage & Einwohner: …\n• Sehenswürdigkeiten: …\n• Universität & Essen/Trinken: …",
    "solutionText": "Beispielnotizen (KB 8):\n• Heidelberg: liegt am Neckar in Baden-Württemberg, ca. 160.000 Einwohner; bekannt für das Heidelberger Schloss, die Alte Brücke und die älteste Universität Deutschlands (1386).\n• Fribourg (Freiburg im Üechtland): zweisprachige Universitätsstadt in der Schweiz (Französisch/Deutsch) an der Saane, mittelalterliche Altstadt mit berühmten Brücken."
   },
   {
    "id": "kb_9a",
    "source": "KB",
    "badge": "KB 9a · 🎧 2.38",
    "title": "Aussprache: Satzakzent in kurzen Sätzen",
    "grammarId": "g_diminutiv_akzent",
    "audioId": "kb_2_38",
    "instruction": "Aussprache: Satzakzent. Hören Sie und markieren Sie. Wo ist der Satzakzent?",
    "type": "choice",
    "items": [
     {
      "q": "1. Melly kommt aus der Schweiz.",
      "opts": [
       "Melly",
       "kommt",
       "Schweiz"
      ],
      "ans": "Schweiz"
     },
     {
      "q": "2. Melly und Vera sind Studentinnen.",
      "opts": [
       "Melly",
       "sind",
       "Studentinnen"
      ],
      "ans": "Studentinnen"
     },
     {
      "q": "3. Sie haben ihre Wohnungen getauscht.",
      "opts": [
       "haben",
       "Wohnungen",
       "getauscht"
      ],
      "ans": "Wohnungen"
     },
     {
      "q": "4. Vera vermisst ihre Freundinnen.",
      "opts": [
       "Vera",
       "vermisst",
       "Freundinnen"
      ],
      "ans": "Freundinnen"
     }
    ],
    "solutionText": "KB 9a: 1. Schweiz · 2. Studentinnen · 3. Wohnungen · 4. Freundinnen"
   },
   {
    "id": "kb_9b",
    "source": "KB",
    "badge": "KB 9b · 🎧 2.39",
    "title": "Aussprache: Pausen | und Satzakzente",
    "grammarId": "g_diminutiv_akzent",
    "audioId": "kb_2_39",
    "instruction": "Hören Sie und markieren Sie Pausen | und Satzakzente.",
    "exampleLine": "1. Melly hat vor einem MONAT | mit ihrem Studium in HEIdelberg begonnen.",
    "type": "choice",
    "items": [
     {
      "q": "2. Sie studiert an der Uni und arbeitet abends in einem Café.",
      "opts": [
       "Sie studiert an der UNI | und arbeitet ABends in einem Café.",
       "Sie studiert | an der Uni und arbeitet abends in einem Café."
      ],
      "ans": "Sie studiert an der UNI | und arbeitet ABends in einem Café."
     },
     {
      "q": "3. Vera hat sich in Fribourg verirrt und musste nach dem Weg fragen.",
      "opts": [
       "Vera hat sich in Fribourg verIRRT | und musste nach dem WEG fragen.",
       "Vera hat sich | in Fribourg verirrt und musste nach dem Weg fragen."
      ],
      "ans": "Vera hat sich in Fribourg verIRRT | und musste nach dem WEG fragen."
     },
     {
      "q": "4. Vera hat in der Schule nicht so gut Französisch gesprochen.",
      "opts": [
       "Vera hat in der SCHUle | NICHT so gut Französisch gesprochen.",
       "Vera hat in der Schule nicht | so gut Französisch gesprochen."
      ],
      "ans": "Vera hat in der SCHUle | NICHT so gut Französisch gesprochen."
     }
    ],
    "solutionText": "KB 9b (Akzente groß):\n2. Sie studiert an der UNI | und arbeitet ABends in einem Café.\n3. Vera hat sich in Fribourg verIRRT | und musste nach dem WEG fragen.\n4. Vera hat in der SCHUle | NICHT so gut Französisch gesprochen."
   },
   {
    "id": "kb_9c",
    "source": "KB",
    "badge": "KB 9c",
    "title": "Sätze aus 9a und 9b laut lesen",
    "instruction": "Lesen Sie die Sätze in 9a und b laut und achten Sie auf die Betonung.",
    "type": "writing",
    "promptText": "Meine Übungssätze mit Pause (|):\n1. …\n2. …",
    "solutionText": "Tipp (KB 9c): Lesen Sie die Sätze im Audio-Player von 9a/9b Zeile für Zeile nach und achten Sie auf den deutlichen Akzent pro Wortgruppe."
   },
   {
    "id": "ub_6a",
    "source": "ÜB",
    "badge": "ÜB 6a · 🎧 2.30",
    "title": "Annes Wohnungstausch: Wo und wie?",
    "audioId": "ub_2_30",
    "instruction": "Hören Sie. Wo und wie hat Anne Urlaub gemacht?",
    "type": "cloze",
    "items": [
     {
      "pre": "Wo?",
      "post": "",
      "ans": "in Sevilla, Spanien",
      "alt": [
       "in Sevilla",
       "Sevilla",
       "Spanien",
       "in Spanien"
      ]
     },
     {
      "pre": "Wie?",
      "post": "",
      "ans": "Wohnungstausch",
      "alt": [
       "mit Wohnungstausch",
       "durch Wohnungstausch"
      ]
     }
    ],
    "solutionText": "ÜB 6a: Wo? – in Sevilla, Spanien · Wie? – Wohnungstausch"
   },
   {
    "id": "ub_6b",
    "source": "ÜB",
    "badge": "ÜB 6b · 🎧 2.30",
    "title": "Annes Wohnungstausch: Richtig oder falsch? (1–6)",
    "audioId": "ub_2_30",
    "instruction": "Hören Sie noch einmal. Sind die Sätze richtig oder falsch? Kreuzen Sie an.",
    "type": "tf",
    "items": [
     {
      "q": "1. Die Wohnung war schön, aber leider am Stadtrand.",
      "ans": "falsch"
     },
     {
      "q": "2. Die spanische Familie hat die Katze gefüttert.",
      "ans": "richtig"
     },
     {
      "q": "3. Anne war es egal, dass ihre privaten Dinge in der Wohnung sind.",
      "ans": "falsch"
     },
     {
      "q": "4. Am Ende vom Urlaub hat Anne die Wohnung sauber gemacht.",
      "ans": "richtig"
     },
     {
      "q": "5. Sie haben beim Wohnungstausch eine nette Familie kennengelernt.",
      "ans": "richtig"
     },
     {
      "q": "6. Nächstes Jahr möchten sie Urlaub im Hotel machen.",
      "ans": "falsch"
     }
    ],
    "solutionText": "ÜB 6b: 1 f · 2 r · 3 f · 4 r · 5 r · 6 f"
   },
   {
    "id": "ub_6c",
    "source": "ÜB",
    "badge": "ÜB 6c",
    "title": "Möchten Sie Ihre Wohnung tauschen?",
    "instruction": "Möchten Sie Ihre Wohnung tauschen? Schreiben Sie mindestens vier Sätze.",
    "type": "writing",
    "promptText": "Tauschen? – Ja / Nein:\n1. …\n2. …\n3. …\n4. …",
    "solutionText": "ÜB 6c Lösungsmuster:\n• Ja: „Ich hätte gerne eine Wohnung in Lissabon, am liebsten im Zentrum. Ich möchte im Mai zwei Wochen bleiben und eine große, alte Wohnung finden.“\n• Nein: „Ich will nicht, dass fremde Leute in meiner Wohnung sind. Ich mache am liebsten am Meer Camping oder miete eine Ferienwohnung.“"
   },
   {
    "id": "ub_7a",
    "source": "ÜB",
    "badge": "ÜB 7a",
    "title": "Ein Mal passiert oder öfter? (1–6)",
    "grammarId": "g_als_wenn",
    "instruction": "Lesen Sie die Sätze. Ist das ein Mal passiert oder öfter? Kreuzen Sie an.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "ein Mal",
     "öfter"
    ],
    "rows": [
     {
      "label": "1. Ich bin letztes Jahr nach Hannover gezogen.",
      "ans": "ein Mal"
     },
     {
      "label": "2. Im Sommer habe ich abends Sport gemacht.",
      "ans": "öfter"
     },
     {
      "label": "3. Jeden Morgen bin ich zum Bäcker gegangen.",
      "ans": "öfter"
     },
     {
      "label": "4. Am Freitag habe ich meinen Schlüssel vergessen.",
      "ans": "ein Mal"
     },
     {
      "label": "5. An den Wochenenden habe ich meine Freunde besucht.",
      "ans": "öfter"
     },
     {
      "label": "6. Mit 16 Jahren wollte ich in einer großen Stadt leben.",
      "ans": "ein Mal"
     }
    ],
    "solutionText": "ÜB 7a: ein Mal: 1, 4, 6 · öfter: 2, 3, 5"
   },
   {
    "id": "ub_7b",
    "source": "ÜB",
    "badge": "ÜB 7b",
    "title": "als oder wenn ergänzen (1–6)",
    "grammarId": "g_als_wenn",
    "instruction": "Ergänzen Sie in den Sätzen „als“ oder „wenn“. Die Lösungen in 7a helfen.",
    "wordBank": [
     "Als",
     "Wenn"
    ],
    "type": "book-pair-2col",
    "items": [
     {
      "pre": "1.",
      "post": "ich letztes Jahr nach Hannover gezogen bin, war alles neu für mich.",
      "ans": "Als"
     },
     {
      "pre": "2.",
      "post": "ich im Sommer abends Sport gemacht habe, war ich immer gut gelaunt.",
      "ans": "Wenn"
     },
     {
      "pre": "3.",
      "post": "ich zum Bäcker gegangen bin, habe ich immer ein Croissant und Brötchen gekauft.",
      "ans": "Wenn"
     },
     {
      "pre": "4.",
      "post": "ich am Freitag meinen Schlüssel vergessen habe, hat mir mein Nachbar geholfen.",
      "ans": "Als"
     },
     {
      "pre": "5.",
      "post": "ich an den Wochenenden meine Freunde besucht habe, hatten wir viel Spaß.",
      "ans": "Wenn"
     },
     {
      "pre": "6.",
      "post": "ich 16 Jahre alt war, wollte ich in einer großen Stadt leben.",
      "ans": "Als"
     }
    ],
    "solutionText": "ÜB 7b: 1. Als · 2. Wenn · 3. Wenn · 4. Als · 5. Wenn · 6. Als"
   },
   {
    "id": "ub_7c",
    "source": "ÜB",
    "badge": "ÜB 7c",
    "title": "als oder wenn? Signalwörter beachten (1–5)",
    "grammarId": "g_als_wenn",
    "instruction": "als oder wenn? Achten Sie auf die Signalwörter und markieren Sie.",
    "type": "book-inline-choice",
    "dialogueLines": [
     {
      "sp": "1.",
      "parts": [
       {
        "pick": 0,
        "opts": [
         "Als",
         "Wenn"
        ]
       },
       " ich zum ersten Mal allein Urlaub gemacht habe, habe ich viele Leute kennengelernt."
      ]
     },
     {
      "sp": "2.",
      "parts": [
       "Immer ",
       {
        "pick": 1,
        "opts": [
         "als",
         "wenn"
        ]
       },
       " ich in Urlaub fahre, freue ich mich sehr."
      ]
     },
     {
      "sp": "3.",
      "parts": [
       "Es macht mir immer Spaß, ",
       {
        "pick": 2,
        "opts": [
         "als",
         "wenn"
        ]
       },
       " ich in ein anderes Land reise."
      ]
     },
     {
      "sp": "4.",
      "parts": [
       {
        "pick": 3,
        "opts": [
         "Als",
         "Wenn"
        ]
       },
       " ich letztes Jahr in den Osten Kanadas gefahren bin, habe ich nicht alles verstanden."
      ]
     },
     {
      "sp": "5.",
      "parts": [
       "Es war eine schöne Reise. ",
       {
        "pick": 4,
        "opts": [
         "Als",
         "Wenn"
        ]
       },
       " ich auf der Reise kleine Probleme hatte, hat mir meistens jemand geholfen."
      ]
     }
    ],
    "items": [
     {
      "ans": "Als"
     },
     {
      "ans": "wenn"
     },
     {
      "ans": "wenn"
     },
     {
      "ans": "Als"
     },
     {
      "ans": "Wenn"
     }
    ],
    "solutionText": "ÜB 7c: 1. Als · 2. wenn · 3. wenn · 4. Als · 5. Wenn"
   },
   {
    "id": "ub_7d",
    "source": "ÜB",
    "badge": "ÜB 7d",
    "title": "Sätze in der Vergangenheit mit als (Samuel)",
    "grammarId": "g_als_wenn",
    "instruction": "Schreiben Sie die Sätze in der Vergangenheit mit „als“. Achten Sie auf die Wortstellung.",
    "exampleLine": "1. Als Samuel in der Schule war, musste er viel lernen.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. seine Eltern / mit ihm / nach Berlin / ziehen /, // als / er / 16 Jahre alt / sein / . →",
      "ans": "Seine Eltern sind mit ihm nach Berlin gezogen, als er 16 Jahre alt war."
     },
     {
      "pre": "3. als / er / mit der Schule / fertig sein /, // eine Ausbildung / er / anfangen / . →",
      "ans": "Als er mit der Schule fertig war, hat er eine Ausbildung angefangen."
     },
     {
      "pre": "4. er / eine eigene Wohnung / finden /, // als / die Ausbildung / zu Ende sein / . →",
      "ans": "Er hat eine eigene Wohnung gefunden, als die Ausbildung zu Ende war."
     },
     {
      "pre": "5. als / er / 22 Jahre alt / sein /, // ein Chemiestudium / beginnen / . →",
      "ans": "Als er 22 Jahre alt war, hat er ein Chemiestudium begonnen."
     }
    ],
    "solutionText": "ÜB 7d:\n1. Als Samuel in der Schule war, musste er viel lernen.\n2. Seine Eltern sind mit ihm nach Berlin gezogen, als er 16 Jahre alt war.\n3. Als er mit der Schule fertig war, hat er eine Ausbildung angefangen.\n4. Er hat eine eigene Wohnung gefunden, als die Ausbildung zu Ende war.\n5. Als er 22 Jahre alt war, hat er ein Chemiestudium begonnen."
   },
   {
    "id": "ub_7e",
    "source": "ÜB",
    "badge": "ÜB 7e",
    "title": "Und Sie? Eigene Sätze mit Wenn ich … / Als ich …",
    "grammarId": "g_als_wenn",
    "instruction": "Und Sie? Schreiben Sie Sätze in der Vergangenheit.",
    "type": "writing",
    "promptText": "Wenn ich … (1. in einer neuen Stadt sein · 2. eine Frage haben · 3. etwas nicht verstehen)\nAls ich … (4. zum ersten Mal umziehen · 5. eine neue Adresse haben · 6. den Schlüssel verlieren)",
    "solutionText": "ÜB 7e Lösungsmuster:\n1. Wenn ich in einer neuen Stadt war, dann bin ich viel zu Fuß gegangen.\n2. Wenn ich eine Frage hatte, habe ich im Internet recherchiert.\n3. Wenn ich etwas nicht verstanden habe, dann habe ich nachgefragt.\n4. Als ich zum ersten Mal umgezogen bin, hatte ich noch kein Auto. Meine Freunde haben mir geholfen.\n5. Als ich eine neue Adresse hatte, habe ich eine Nachricht an alle geschickt.\n6. Als ich den Schlüssel verloren habe, musste ich den Schlüsselservice rufen."
   },
   {
    "id": "ub_8a",
    "source": "ÜB",
    "badge": "ÜB 8a",
    "title": "Wo liegt die Stadt Dresden?",
    "instruction": "Wo liegt die Stadt Dresden? Suchen Sie auf einer Deutschlandkarte.",
    "type": "cloze",
    "items": [
     {
      "pre": "Bundesland:",
      "post": "",
      "ans": "Sachsen"
     },
     {
      "pre": "Fluss:",
      "post": "",
      "ans": "Elbe",
      "alt": [
       "an der Elbe"
      ]
     }
    ],
    "solutionText": "ÜB 8a: Dresden ist die Landeshauptstadt von Sachsen und liegt im Osten Deutschlands an der Elbe."
   },
   {
    "id": "ub_8b",
    "source": "ÜB",
    "badge": "ÜB 8b",
    "title": "Plakat Dresden: Ausdrücke 1–12 zuordnen",
    "instruction": "Lesen Sie die Informationen über Dresden und die Ausdrücke auf Seite 125. Zu welchen Informationen auf dem Plakat passen sie? Notieren Sie die Nummern. Manchmal gibt es mehrere Möglichkeiten.",
    "images": [
     {
      "src": "assets/kap10/ub_8b_dresden.webp",
      "caption": "Plakat: Dresden (Semperoper, Kunsthofpassage, Neue Synagoge, Frauenkirche)",
      "size": "lg"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;font-size:13px;\">\n        <strong>Ausdrücke 1–12:</strong>\n        1. … hat … geplant. · 2. Das Gebäude hat … bekommen. · 3. … hat man von … bis … gebaut. · 4. Der Architekt von … war … · 5. Die … ist ein/e … · 6. Die Atmosphäre in der Kunsthofpassage ist … · 7. … ist … Quadratkilometer groß. · 8. Die Stadt hat … Einwohner. · 9. … liegt in … · 10. Es gibt hier … · 11. In der Kunsthofpassage kann man … verbinden. · 12. In … kann man viele … besuchen.\n      </div>",
    "exampleLine": "Dresden — Bundesland: Sachsen → 9",
    "type": "cloze",
    "items": [
     {
      "pre": "Dresden — Größe: 328,3 km²",
      "ans": "7"
     },
     {
      "pre": "Dresden — Einwohner: ca. 555.000",
      "ans": "8"
     },
     {
      "pre": "Semperoper — bekanntes Opernhaus",
      "ans": "5"
     },
     {
      "pre": "Semperoper — Architekt: Gottfried Semper",
      "ans": "1",
      "alt": [
       "4",
       "1, 4",
       "4, 1"
      ]
     },
     {
      "pre": "Kunsthofpassage — viele Restaurants und Cafés",
      "ans": "10",
      "alt": [
       "12",
       "10, 12"
      ]
     },
     {
      "pre": "Kunsthofpassage — Wohnen und Arbeiten",
      "ans": "11"
     },
     {
      "pre": "Kunsthofpassage — kreativ und bunt",
      "ans": "6"
     },
     {
      "pre": "Neue Synagoge — Bauzeit: 1998–2001",
      "ans": "3"
     },
     {
      "pre": "Neue Synagoge — modernes Gebäude",
      "ans": "5"
     },
     {
      "pre": "Neue Synagoge — 2002 Preis Beste Europäische Architektur",
      "ans": "2"
     },
     {
      "pre": "Frauenkirche — 1726 bis 1743 gebaut",
      "ans": "3"
     },
     {
      "pre": "Frauenkirche — Planung von Georg Bähr",
      "ans": "1"
     },
     {
      "pre": "Frauenkirche — viele Konzerte",
      "ans": "10",
      "alt": [
       "12",
       "10, 12"
      ]
     }
    ],
    "solutionText": "ÜB 8b Offizielle Lösung:\n• Dresden: Bundesland Sachsen 9 · Größe 7 · Einwohner 8\n• Semperoper: Opernhaus 5 · Architekt Semper 1, 4\n• Kunsthofpassage: Restaurants und Cafés 10, 12 · Wohnen und Arbeiten 11 · kreativ und bunt 6\n• Neue Synagoge: Bauzeit 3 · Gebäude 5 · Preis 2\n• Frauenkirche: gebaut 3 · Planung 1 · viele Konzerte 10, 12"
   },
   {
    "id": "ub_8c",
    "source": "ÜB",
    "badge": "ÜB 8c",
    "title": "Dresden im Kurs präsentieren",
    "instruction": "Arbeiten Sie zu zweit. Präsentieren Sie Dresden im Kurs. Allein: Schreiben Sie die Präsentation.",
    "type": "writing",
    "promptText": "Dresden liegt in Sachsen. Die Stadt ist … Quadratkilometer groß und hat …",
    "solutionText": "Beispielpräsentation (ÜB 8c): „Dresden liegt in Sachsen. Die Stadt ist 328,3 Quadratkilometer groß und hat ca. 555.000 Einwohner. Die Semperoper ist ein bekanntes Opernhaus, der Architekt war Gottfried Semper. Die Frauenkirche hat man von 1726 bis 1743 gebaut. Die Kunsthofpassage ist kreativ und bunt – dort kann man Wohnen und Arbeiten verbinden.“"
   },
   {
    "id": "ub_9a",
    "source": "ÜB",
    "badge": "ÜB 9a · 🎧 2.31",
    "title": "Aussprache: Satzakzent & längere Sätze",
    "audioId": "ub_2_31",
    "instruction": "Aussprache: Satzakzent. Hören Sie die Sätze und lesen Sie mit. Sprechen Sie dann nach.",
    "exampleLine": "1. Ich habe dieses Jahr | einen Wohnungstausch gemacht. (Akzente: dieses, Wohnungstausch)",
    "type": "choice",
    "items": [
     {
      "q": "2. Ich möchte nächstes Jahr | wieder einen Wohnungstausch machen.",
      "opts": [
       "nächstes + wieder",
       "Jahr + machen",
       "möchte + einen"
      ],
      "ans": "nächstes + wieder"
     },
     {
      "q": "3. Ich möchte nächstes Jahr mit den Kindern | einen Wohnungstausch in Spanien machen.",
      "opts": [
       "Kindern + Spanien",
       "möchte + machen",
       "Jahr + einen"
      ],
      "ans": "Kindern + Spanien"
     }
    ],
    "solutionText": "ÜB 9a: 1. dieses / Wohnungstausch · 2. nächstes / wieder · 3. Kindern / Spanien"
   },
   {
    "id": "ub_9b",
    "source": "ÜB",
    "badge": "ÜB 9b · 🎧 2.32",
    "title": "Aussprache: Satzakzente & Pausen markieren",
    "audioId": "ub_2_32",
    "instruction": "Hören Sie die Sätze und markieren Sie die Satzakzente. Sprechen Sie dann die Sätze.",
    "exampleLine": "1. Wir räumen heute die Wohnung auf. (Akzent: Wohnung)",
    "type": "choice",
    "items": [
     {
      "q": "2. Wir räumen heute Nachmittag die Wohnung auf.",
      "opts": [
       "Wir räumen heute Nachmittag | die Wohnung auf.",
       "Wir räumen | heute Nachmittag die Wohnung auf."
      ],
      "ans": "Wir räumen heute Nachmittag | die Wohnung auf."
     },
     {
      "q": "3. Wir haben heute Nachmittag die ganze Wohnung aufgeräumt.",
      "opts": [
       "Wir haben heute Nachmittag | die ganze Wohnung aufgeräumt.",
       "Wir haben heute | Nachmittag die ganze Wohnung aufgeräumt."
      ],
      "ans": "Wir haben heute Nachmittag | die ganze Wohnung aufgeräumt."
     },
     {
      "q": "4. Wir haben heute Nachmittag drei Stunden lang die ganze Wohnung aufgeräumt.",
      "opts": [
       "Wir haben heute Nachmittag | drei Stunden lang | die ganze Wohnung aufgeräumt.",
       "Wir haben heute Nachmittag drei Stunden | lang die ganze Wohnung aufgeräumt."
      ],
      "ans": "Wir haben heute Nachmittag | drei Stunden lang | die ganze Wohnung aufgeräumt."
     }
    ],
    "solutionText": "ÜB 9b (Akzente groß):\n1. Wir räumen heute die WOHNUNG auf.\n2. Wir räumen HEUTE Nachmittag | die WOHNUNG auf.\n3. Wir haben heute NACHMITTAG | die GANZE Wohnung aufgeräumt.\n4. Wir haben heute NACHMITTAG | drei STUNDEN lang | die GANZE Wohnung aufgeräumt."
   }
  ]
 },
 {
  "id": "mod5",
  "short": "5. Haustiere, WG & Rückblick",
  "title": "Modul 5 · Haustiere, Tiergeschichten, Netzwerk-WG & Rückblick (KB S. 48–51 · ÜB S. 125–129)",
  "sub": "Haustierstatistik, Textstil-Checkliste, Video-Szenen 26–28, Rückblick R1–R3 und Lernwortschatz",
  "tasks": [
   {
    "id": "kb_10a",
    "source": "KB",
    "badge": "KB 10a · 🎧 2.40",
    "title": "Ninas Telefonate: Was möchte sie? Was ist das Problem?",
    "audioId": "kb_2_40",
    "images": [
     {
      "src": "assets/kap10/kb_10a_katze.webp",
      "caption": "Junge Kätzchen suchen ein Zuhause",
      "size": "md"
     }
    ],
    "instruction": "Hören Sie die Gespräche. Was möchte Nina? Was ist das Problem?",
    "type": "choice",
    "items": [
     {
      "q": "Was möchte Nina und was passiert in den Gesprächen?",
      "opts": [
       "Ninas Katze hat Junge bekommen; sie sucht einen Platz für sie, aber keiner möchte ein Kätzchen nehmen.",
       "Nina sucht eine Katze für ihre Wohnung, aber ihre Freunde haben keine Zeit zu helfen.",
       "Ninas Katze ist weggelaufen und sie fragt ihre Nachbarn."
      ],
      "ans": "Ninas Katze hat Junge bekommen; sie sucht einen Platz für sie, aber keiner möchte ein Kätzchen nehmen."
     }
    ],
    "solutionText": "KB 10a: Ninas Katze hat Junge bekommen und sie sucht einen Platz für sie. Sie ruft Freunde an, aber keiner möchte ein Kätzchen nehmen."
   },
   {
    "id": "kb_10b",
    "source": "KB",
    "badge": "KB 10b · 🎧 2.40",
    "title": "Welche Gründe haben Anne, Tanja und Sven?",
    "audioId": "kb_2_40",
    "instruction": "Hören Sie noch einmal. Welche Gründe haben die Personen?",
    "type": "cloze",
    "items": [
     {
      "pre": "Anne:",
      "post": "",
      "ans": "viel unterwegs, Kätzchen wäre zu viel allein",
      "alt": [
       "viel unterwegs",
       "sie sind viel unterwegs",
       "Katze wäre zu viel allein"
      ]
     },
     {
      "pre": "Tanja:",
      "post": "",
      "ans": "Dirk hat eine Katzenallergie",
      "alt": [
       "Katzenallergie",
       "ihr Partner hat eine Katzenallergie"
      ]
     },
     {
      "pre": "Sven:",
      "post": "",
      "ans": "sein Vermieter erlaubt es nicht",
      "alt": [
       "der Vermieter erlaubt es nicht",
       "Vermieter erlaubt es nicht"
      ]
     }
    ],
    "solutionText": "KB 10b:\n• Anne: viel unterwegs, Kätzchen wäre zu viel allein\n• Tanja: Dirk hat eine Katzenallergie\n• Sven: sein Vermieter erlaubt es nicht"
   },
   {
    "id": "kb_10c",
    "source": "KB",
    "badge": "KB 10c",
    "title": "Nehmen Sie ein Kätzchen? (Rollenspiel)",
    "instruction": "Und Sie? Nehmen Sie ein Kätzchen? Warum (nicht)? Spielen Sie zu zweit ein Gespräch.",
    "type": "writing",
    "promptText": "Nina: Unsere Katze hat Junge bekommen! Möchtest du eins?\nIch: …",
    "solutionText": "Beispiel (KB 10c): „Oh, wie süß! Leider kann ich kein Kätzchen nehmen, weil meine Wohnung zu klein ist und ich den ganzen Tag arbeite.“"
   },
   {
    "id": "kb_10d",
    "source": "KB",
    "badge": "KB 10d",
    "title": "Haben oder hatten Sie Haustiere?",
    "instruction": "Haben/Hatten Sie Haustiere? Erzählen Sie.",
    "type": "writing",
    "promptText": "Ich habe / hatte einen Hund / eine Katze / … Sein/Ihr Name war …",
    "solutionText": "KB 10d Offizieller Lösungsvorschlag:\n„Ich hatte einen Hund. Sein Name war Alf. Er wurde 12 Jahre alt. Wir hatten viel Spaß mit ihm. Er war immer da, wenn ich traurig war. Wir hatten nie Probleme mit ihm. Leider war er die letzten zwei Jahre sehr krank und wir mussten oft zum Tierarzt.“"
   },
   {
    "id": "kb_11a",
    "source": "KB",
    "badge": "KB 11a · 🎧 2.41",
    "title": "Haustiere in Deutschland: Vermutungen (1–5)",
    "audioId": "kb_2_41",
    "redemittelId": "r_kosenamen",
    "instruction": "Haustiere. Was vermuten Sie? Kreuzen Sie an. „Gut gesagt: Kosenamen“ hören Sie in KB 2.41.",
    "type": "tf",
    "items": [
     {
      "q": "1. In Deutschland gibt es mehr Hunde als Katzen.",
      "ans": "falsch"
     },
     {
      "q": "2. Auch besondere Haustiere, z. B. Ratten, sind populär.",
      "ans": "richtig"
     },
     {
      "q": "3. Deutsche geben für Haustiere mehr als drei Milliarden Euro pro Jahr aus.",
      "ans": "richtig"
     },
     {
      "q": "4. Mehr Männer als Frauen haben Haustiere.",
      "ans": "falsch"
     },
     {
      "q": "5. 20 Prozent möchten kein Haustier haben.",
      "ans": "falsch"
     }
    ],
    "solutionText": "KB 11a / 11b: 1 f (14 Mio. Katzen vs. über 9 Mio. Hunde) · 2 r · 3 r (4,5 Milliarden Euro) · 4 f (Frauen haben häufiger Haustiere) · 5 f (nur 7 Prozent)."
   },
   {
    "id": "kb_11b",
    "source": "KB",
    "badge": "KB 11b",
    "title": "Lesetext: Haustiere sind in Deutschland populär",
    "instruction": "Lesen Sie den Text und kontrollieren Sie Ihre Vermutungen aus 11a. Ergänzen Sie dann die Zahlen.",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:12px;\">\n        <strong>Haustiere sind in Deutschland populär</strong><br>\n        In fast jedem zweiten Haushalt in Deutschland (45 %) gibt es ein oder mehrere Haustiere. Am beliebtesten sind Katzen und Hunde. In jedem fünften Haushalt lebt mindestens eine Katze. Es gibt 14 Millionen Katzen und über 9 Millionen Hunde. Dazu kommen „modische“ Haustiere wie Fische, Ratten oder Schweine. Haustiere machen Spaß, aber sie kosten auch viel Geld und Zeit. Jedes Jahr geben die Deutschen 4,5 Milliarden Euro für Tierarzt, Futter usw. aus.<br>\n        Es gibt verschiedene Gründe, warum die Menschen Haustiere haben: Sie helfen bei Stress, sind immer da und den Menschen treu. Und Kinder lieben sie einfach.<br>\n        Noch einige interessante Informationen: Frauen haben häufiger Haustiere als Männer. Nur 7 Prozent der Deutschen sagen, dass sie ganz sicher kein Haustier wollen. Die anderen können sich ein Haustier vorstellen, wenn ihre Lebenssituation anders ist (z. B. größere Wohnung, mehr Zeit).\n      </div>",
    "type": "cloze",
    "items": [
     {
      "pre": "Haushalte mit Haustier:",
      "post": "%",
      "ans": "45"
     },
     {
      "pre": "Anzahl der Katzen in Deutschland:",
      "post": "Millionen",
      "ans": "14"
     },
     {
      "pre": "Ausgaben pro Jahr:",
      "post": "Milliarden Euro",
      "ans": "4,5"
     },
     {
      "pre": "Sicher kein Haustier möchten nur:",
      "post": "%",
      "ans": "7"
     }
    ],
    "solutionText": "KB 11b: 45 % der Haushalte · 14 Millionen Katzen · 4,5 Milliarden Euro · nur 7 % wollen ganz sicher kein Haustier."
   },
   {
    "id": "kb_11c",
    "source": "KB",
    "badge": "KB 11c",
    "title": "Auf Informationen reagieren",
    "redemittelId": "r_reagieren",
    "instruction": "Welche Informationen haben Sie überrascht? Was kennen Sie auch? Sprechen Sie zu dritt.",
    "type": "writing",
    "promptText": "Mich hat überrascht, dass …\nIch habe nicht gewusst, dass …\nDas ist bei uns ganz anders / genauso: …",
    "solutionText": "Beispiele (KB 11c): „Ich habe nicht gewusst, dass die Deutschen 4,5 Milliarden Euro für Haustiere ausgeben. Mich hat überrascht, dass manche Leute auch Schweine oder Ratten als Haustiere halten.“"
   },
   {
    "id": "kb_11d",
    "source": "KB",
    "badge": "KB 11d",
    "title": "Haustiere in Ihrem Land recherchieren & vergleichen",
    "instruction": "Recherchieren Sie Informationen zu Haustieren in Ihrem Land und vergleichen Sie mit den Informationen in 11b. Präsentieren Sie drei interessante Ergebnisse.",
    "type": "writing",
    "promptText": "In meinem Land sind … am beliebtesten.\nIm Vergleich zu Deutschland …",
    "solutionText": "Tipp (KB 11d): Vergleichen Sie z. B. Anteil der Haushalte mit Haustieren, beliebteste Tierarten (Hund vs. Katze vs. Vogel) und Regeln in Mietwohnungen."
   },
   {
    "id": "kb_12a",
    "source": "KB",
    "badge": "KB 12a",
    "title": "Tiergeschichten (Pero): Welche Überschrift passt?",
    "instruction": "Wählen Sie einen Text und lesen Sie ihn. Welche Überschrift passt?",
    "images": [
     {
      "src": "assets/kap10/kb_12a_pero.webp",
      "caption": "Schäferhund Pero und seine Schafe",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:12px;\">\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Text A</div>\n          <div>Jens Nickel und seine Frau Ilse leben in der Nähe von Lüneburg auf einem schönen Bauernhof. Sie haben circa 700 Schafe und fünf Hunde. Vor ein paar Jahren hat der Bauer eine Anzeige in der Zeitung gesehen: „Wir suchen dringend einen guten Hund für unsere Schafe.“ Am Abend hat er mit seiner Frau Ilse geredet, ob das vielleicht ein guter Platz für ihren Hund Pero ist. Pero war nämlich gern allein. Ein paar Tage später sind sie nach Waldsee gefahren und haben den Bauernhof angesehen. Sie wollten sicher sein, dass ihr Hund ein schönes neues Zuhause bekommt. Pero hat sich sofort wohlgefühlt und ist dort geblieben. Aber nach einem Monat war er plötzlich weg. Der neue Besitzer war sehr besorgt und hat bei den Nickels angerufen. Als Jens Nickel zwei Wochen später zu seinen Schafen gegangen ist, war Pero da und sehr dünn. Er konnte es fast nicht glauben. Pero ist in 14 Tagen den ganzen Weg zurückgelaufen, der kürzeste Weg ist zumindest 320 km lang. „Wir geben nie mehr einen Hund her“, sagt Ilse Nickel. Und ihr Mann stimmt zu.</div>\n        </div>\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Text B</div>\n          <div>Ein Bauer in Waldsee hat einen Hund für seine Schafe gesucht. Er hat eine Anzeige in die Zeitung gesetzt. Der Bauer Jens Nickel wohnt in der Nähe von Lüneburg. Er hat 700 Schafe und fünf Hunde. Er hat die Anzeige in der Zeitung gesehen. Er hat mit seiner Frau gesprochen. Ihr Hund Pero war gern allein. Sie haben ihn zum Bauernhof in Waldsee gebracht und dort den Bauernhof angesehen. Es war ein schöner Ort. Pero ist gleich zu den Schafen gelaufen. Nach einem Monat war Pero weg. Die Nickels haben einen Anruf bekommen. Zwei Wochen später war Pero wieder zu Hause. Er ist mindestens 320 km gelaufen. Jetzt darf er für immer bei der Familie Nickel und ihren Schafen bleiben.</div>\n        </div>\n      </div>",
    "type": "book-two-col",
    "options": [
     "320 km in 14 Tagen",
     "Ein neues Zuhause"
    ],
    "items": [
     {
      "q": "Überschrift für Text A",
      "ans": "320 km in 14 Tagen"
     },
     {
      "q": "Überschrift für Text B",
      "ans": "Ein neues Zuhause"
     }
    ],
    "rightCol": [
     {
      "k": "1",
      "txt": "320 km in 14 Tagen"
     },
     {
      "k": "2",
      "txt": "Ein neues Zuhause"
     }
    ],
    "solutionText": "KB 12a: A → 320 km in 14 Tagen · B → Ein neues Zuhause"
   },
   {
    "id": "kb_12b",
    "source": "KB",
    "badge": "KB 12b",
    "title": "Checkliste „Texte besser schreiben“ (Text A vs. Text B)",
    "instruction": "Lesen Sie jetzt auch den anderen Text. Vergleichen Sie die beiden Texte mit der Checkliste. Was passt zu Text A, was zu Text B? Welcher Text hat den besseren Stil?",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "Text A",
     "Text B"
    ],
    "rows": [
     {
      "label": "1. Beginnen die Sätze unterschiedlich?",
      "ans": "Text A"
     },
     {
      "label": "2. Gibt es auch Nebensätze?",
      "ans": "Text A"
     },
     {
      "label": "3. Gibt es Wörter wie dann, später, plötzlich …?",
      "ans": "Text A"
     },
     {
      "label": "4. Gibt es viele Adjektive?",
      "ans": "Text A"
     }
    ],
    "solutionText": "KB 12b: 1 A · 2 A · 3 A · 4 A — Text A hat den besseren Stil, weil er abwechslungsreich gestaltet ist."
   },
   {
    "id": "kb_12c",
    "source": "KB",
    "badge": "KB 12c",
    "title": "Die Geschichte von Katze Lenny weiterschreiben",
    "instruction": "Lesen Sie den Textanfang. Wie geht die Geschichte weiter? Gibt es ein gutes Ende oder nicht? Sammeln Sie Ausdrücke und schreiben Sie die Geschichte fertig.",
    "type": "writing",
    "promptText": "Wir wohnen in einem schönen Altbau im dritten Stockwerk. In der Wohnung nebenan lebt Frau Netzer. Am Wochenende waren wir weg, deshalb ist Frau Netzer in unsere Wohnung gegangen und wollte unsere dicke Katze Lenny füttern. Als sie die Wohnungstür aufgemacht hat, ist Lenny blitzschnell weggelaufen. …",
    "solutionText": "Beispielende (KB 12c): „… Frau Netzer war total besorgt und hat uns sofort angerufen. Zum Glück haben wir im Hof gesucht und Lenny hat plötzlich unter dem Sofa im Gartenhaus gesessen – er wollte nur eine Maus fangen!“"
   },
   {
    "id": "kb_12d",
    "source": "KB",
    "badge": "KB 12d",
    "title": "Eigene Geschichte kontrollieren & verbessern",
    "instruction": "Lesen Sie Ihre Geschichte noch einmal und kontrollieren Sie mit der Checkliste aus 12b. Was können Sie verbessern?",
    "type": "writing",
    "promptText": "Was habe ich verbessert?\n• Satzanfänge / Zeitwörter: …\n• Nebensätze & Adjektive: …",
    "solutionText": "Tipp (KB 12d): Variieren Sie die Satzanfänge („Plötzlich …“, „Zum Glück …“, „Als wir …“), verbinden Sie kurze Sätze mit „weil/als/deshalb“ und ergänzen Sie anschauliche Adjektive."
   },
   {
    "id": "kb_12e",
    "source": "KB",
    "badge": "KB 12e",
    "title": "Partner-Feedback mit der Checkliste",
    "instruction": "Geben Sie Ihre Geschichte einem Partner / einer Partnerin. Er/Sie vergleicht mit der Checkliste. Hat er/sie noch Verbesserungsvorschläge?",
    "type": "writing",
    "promptText": "Gut gelungen: …\nVerbesserungsvorschlag: …",
    "solutionText": "Checkliste für Partner-Feedback: 1. Abwechslungsreiche Satzanfänge? 2. Nebensätze mit als/wenn/weil/dass? 3. Zeitmarker (plötzlich, später)? 4. Passende Adjektive?"
   },
   {
    "id": "kb_13a",
    "source": "KB",
    "badge": "KB 13a · Szene 26",
    "title": "Die Netzwerk-WG: Nach der WG-Party",
    "videoId": "vid_26",
    "images": [
     {
      "src": "assets/kap10/kb_13a_wg_party.webp",
      "caption": "Anna, Bea, Luca und Max am Morgen nach der Party",
      "size": "lg"
     }
    ],
    "instruction": "Nach der WG-Party. Sehen Sie die Fotos an. Was machen Anna, Bea, Luca und Max? Wie geht es ihnen? Was brauchen sie? Sammeln Sie.",
    "type": "writing",
    "promptText": "Anna und Bea …\nLuca …\nMax …",
    "solutionText": "KB 13a Vermutungen: Anna und Bea räumen den Tisch auf. Luca geht aus der Tür und bringt den Müll runter. Max hält eine Tüte in der Hand. Alle sehen müde aus."
   },
   {
    "id": "kb_13b",
    "source": "KB",
    "badge": "KB 13b · Szene 26",
    "title": "Szene 26: Was soll Luca einkaufen?",
    "videoId": "vid_26",
    "instruction": "Sehen Sie Szene 26. Waren Ihre Vermutungen in 13a richtig? Was soll Luca machen?",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Für Anna:",
      "post": "",
      "ans": "Bananen"
     },
     {
      "pre": "2. Für Bea:",
      "post": "",
      "ans": "Essiggurken"
     },
     {
      "pre": "3. Noch für Bea:",
      "post": "",
      "ans": "Tomatensaft"
     },
     {
      "pre": "4. Für Max:",
      "post": "",
      "ans": "sauren Hering",
      "alt": [
       "saurer Hering",
       "Hering"
      ]
     }
    ],
    "solutionText": "KB 13a–b Offizielle Lösung:\nSie räumen auf und Luca bringt den Müll runter. Sie sind müde und haben bei der Party zu viel (Alkohol) getrunken. Anna, Bea und Max sagen Luca, er soll Bananen, Essiggurken, Tomatensaft und sauren Hering einkaufen."
   },
   {
    "id": "kb_14a",
    "source": "KB",
    "badge": "KB 14a · Szene 27",
    "title": "Vor dem Aufzug: Einen Dialog schreiben",
    "videoId": "vid_27",
    "images": [
     {
      "src": "assets/kap10/kb_14a_aufzug.webp",
      "caption": "Luca und Nachbarin Frau Müller vor dem Aufzug",
      "size": "md"
     }
    ],
    "instruction": "Vor dem Aufzug. Sehen Sie Szene 27 ohne Ton. Was sagen Luca und Frau Müller? Schreiben und spielen Sie einen Dialog.",
    "type": "writing",
    "promptText": "Frau Müller: Guten Morgen. …\nLuca: Guten Morgen, Frau Müller. Es tut mir leid, …",
    "solutionText": "Beispieldialog (KB 14a): „Frau Müller: Guten Morgen. Ihre Party war gestern Nacht viel zu laut! Ich konnte nicht schlafen. — Luca: Es tut mir schrecklich leid, Frau Müller. Wir haben ein Abschiedsfest für Bea gefeiert.“"
   },
   {
    "id": "kb_14b",
    "source": "KB",
    "badge": "KB 14b · Szene 27",
    "title": "Vor dem Aufzug (mit Ton): Richtig oder falsch? (1–5)",
    "videoId": "vid_27",
    "instruction": "Sehen Sie die Szene jetzt mit Ton. Sind die Sätze richtig oder falsch? Kreuzen Sie an.",
    "type": "tf",
    "items": [
     {
      "q": "1. Frau Müller war gestern Nacht auf einem Fest.",
      "ans": "falsch"
     },
     {
      "q": "2. Frau Müller beschwert sich bei Luca über den Müll.",
      "ans": "falsch"
     },
     {
      "q": "3. Frau Müller möchte wissen, warum Bea weggeht.",
      "ans": "richtig"
     },
     {
      "q": "4. Luca bietet Frau Müller Kaffee und Kuchen an.",
      "ans": "richtig"
     },
     {
      "q": "5. Luca lädt Frau Müller zur nächsten WG-Party ein.",
      "ans": "falsch"
     }
    ],
    "solutionText": "KB 14b: 1 f · 2 f · 3 r · 4 r · 5 f"
   },
   {
    "id": "kb_15a",
    "source": "KB",
    "badge": "KB 15a · Szene 28",
    "title": "Das WG-Casting: Über welche Themen sprechen sie? (1–7)",
    "videoId": "vid_28",
    "images": [
     {
      "src": "assets/kap10/kb_15a_casting.webp",
      "caption": "Die WG beim Casting mit der Bewerberin",
      "size": "md"
     }
    ],
    "instruction": "Das WG-Casting. Sehen Sie Szene 28. Über welche Themen sprechen die WG und die Interessentin? Kreuzen Sie an.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "ja",
     "nein"
    ],
    "rows": [
     {
      "label": "1. … den Beruf und die Arbeit.",
      "ans": "nein"
     },
     {
      "label": "2. … das gemeinsame Kochen und Essen.",
      "ans": "ja"
     },
     {
      "label": "3. … die WG-Kasse.",
      "ans": "ja"
     },
     {
      "label": "4. … Aktivitäten in der Freizeit.",
      "ans": "nein"
     },
     {
      "label": "5. … Haustiere.",
      "ans": "ja"
     },
     {
      "label": "6. … das Putzen und Aufräumen.",
      "ans": "ja"
     },
     {
      "label": "7. … ihre Lieblingsmusik.",
      "ans": "nein"
     }
    ],
    "solutionText": "KB 15a: 2, 3, 5, 6 (ja) · 1, 4, 7 (nein)"
   },
   {
    "id": "kb_15b",
    "source": "KB",
    "badge": "KB 15b",
    "title": "Ein neuer Mitbewohner: Was ist für Sie besonders wichtig?",
    "instruction": "Ein neuer Mitbewohner / Eine neue Mitbewohnerin. Was ist für Sie besonders wichtig? Sprechen Sie in Gruppen.",
    "type": "writing",
    "promptText": "Für mich ist wichtig, dass mein Mitbewohner / meine Mitbewohnerin …",
    "solutionText": "Beispiel (KB 15b): „Für mich ist wichtig, dass alle zusammen aufräumen und einen Putzplan machen. Außerdem finde ich es schön, wenn man abends manchmal gemeinsam kocht.“"
   },
   {
    "id": "ub_10a",
    "source": "ÜB",
    "badge": "ÜB 10a",
    "title": "Homepage „Wer will mich?“: Ziel der Seite",
    "instruction": "Lesen Sie die Anzeigen. Was ist das Ziel dieser Homepage?",
    "images": [
     {
      "src": "assets/kap10/ub_10a_A_ginger.webp",
      "caption": "A · Ginger (Familienhund)",
      "size": "sm"
     },
     {
      "src": "assets/kap10/ub_10a_B_judy.webp",
      "caption": "B · Judy (Meerschweinchen)",
      "size": "sm"
     },
     {
      "src": "assets/kap10/ub_10a_C_minifant.webp",
      "caption": "C · Minifant (Schildkröte)",
      "size": "sm"
     },
     {
      "src": "assets/kap10/ub_10a_D_butzi.webp",
      "caption": "D · Butzi (Nymphensittich)",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:12px;\">\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Anzeigen A &amp; B</div>\n          <div style=\"margin-bottom:8px;\"><strong>A · Ginger:</strong> <em>Ginger</em> ist ein lieber Familienhund. Leider ist seine Besitzerin schwer krank, deshalb kann <em>Ginger</em> nicht mehr bei ihr bleiben. <em>Ginger</em> ist 5 Jahre alt. Suchen Sie einen kinderlieben, ruhigen Hund? <em>Ginger</em> wartet auf Sie!</div>\n          <div><strong>B · Judy:</strong> Unser Meerschweinchen <em>Judy</em> hat Junge bekommen! Nun suchen wir einen guten Platz für die süßen Kleinen.</div>\n        </div>\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Anzeigen C &amp; D</div>\n          <div style=\"margin-bottom:8px;\"><strong>C · Minifant:</strong> <em>Minifant</em> ist eine ältere Dame: Sie ist schon 17 Jahre alt, aber sie kann noch viel älter werden! Schildkröten kann man leicht pflegen. <em>Minifant</em> läuft gern frei in der Wohnung herum – und noch lieber in einem Garten.</div>\n          <div><strong>D · Butzi:</strong> Die Freundin von <em>Butzi</em> ist gestorben, <em>Butzi</em> ist aber nicht gern allein. Wir suchen ein neues Zuhause. Haben Sie schon einen Nymphensittich oder andere Vögel? Dann ist das der perfekte neue Platz.</div>\n        </div>\n      </div>",
    "type": "choice",
    "items": [
     {
      "q": "Was ist das Ziel der Homepage „Wer will mich?“?",
      "opts": [
       "1. Haustiere verkaufen",
       "2. ein neues Zuhause für Tiere finden",
       "3. über Haustiere informieren"
      ],
      "ans": "2. ein neues Zuhause für Tiere finden"
     }
    ],
    "solutionText": "ÜB 10a: 2 (ein neues Zuhause für Tiere finden)"
   },
   {
    "id": "ub_10b",
    "source": "ÜB",
    "badge": "ÜB 10b",
    "title": "Welches Tier aus 10a passt zu wem? (1–3)",
    "instruction": "Lesen Sie die Antworten auf der Webseite. Welches Tier aus 10a passt zu wem?",
    "type": "book-two-col",
    "options": [
     "A",
     "B",
     "C",
     "D"
    ],
    "items": [
     {
      "q": "1. Familie mit zwei Kindern (7 und 9 Jahre); Sohn hat Allergie gegen Tierhaare.",
      "ans": "C"
     },
     {
      "q": "2. Frau und Tochter (11) suchen ein liebes Haustier; Garten und gern Ausflüge.",
      "ans": "A"
     },
     {
      "q": "3. Kleine Wohnung, großes Herz; wollen zwei kleine Haustiere mit viel Liebe pflegen.",
      "ans": "B"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "Ginger (Familienhund)"
     },
     {
      "k": "B",
      "txt": "Judys junge Meerschweinchen"
     },
     {
      "k": "C",
      "txt": "Minifant (Schildkröte)"
     },
     {
      "k": "D",
      "txt": "Butzi (Nymphensittich)"
     }
    ],
    "solutionText": "ÜB 10b: 1 C (Schildkröte – keine Haare) · 2 A (Familienhund Ginger) · 3 B (zwei junge Meerschweinchen)"
   },
   {
    "id": "ub_11a",
    "source": "ÜB",
    "badge": "ÜB 11a",
    "title": "Haben Sie das gewusst? Tier-Fakten (1–5 → A–E)",
    "instruction": "Haben Sie das gewusst? Was passt zusammen? Vergleichen Sie Ihre Antworten.",
    "images": [
     {
      "src": "assets/kap10/ub_11a_elefant.webp",
      "caption": "Elefant mit Kalb",
      "size": "md"
     }
    ],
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
      "q": "1. Nur die Menschen",
      "ans": "E"
     },
     {
      "q": "2. Delphine",
      "ans": "D"
     },
     {
      "q": "3. Elefanten",
      "ans": "B"
     },
     {
      "q": "4. Krokodile",
      "ans": "C"
     },
     {
      "q": "5. Pferde",
      "ans": "A"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "können im Stehen schlafen."
     },
     {
      "k": "B",
      "txt": "essen 17 bis 19 Stunden täglich."
     },
     {
      "k": "C",
      "txt": "bekommen jedes Jahr neue Zähne."
     },
     {
      "k": "D",
      "txt": "können nicht rückwärts schwimmen."
     },
     {
      "k": "E",
      "txt": "können lächeln."
     }
    ],
    "solutionText": "ÜB 11a: 1 E · 2 D · 3 B · 4 C · 5 A"
   },
   {
    "id": "ub_11b",
    "source": "ÜB",
    "badge": "ÜB 11b",
    "title": "Elefanten-Fakten: Fragen stellen & reagieren",
    "redemittelId": "r_reagieren",
    "instruction": "Stellen Sie Fragen zu den Informationen links und reagieren Sie. Jede/r stellt drei Fragen.",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\">\n        <strong>Elefanten – Hast du das gewusst?</strong><br>\n        – in Deutschland leben über 200 Tiere · – Babys wiegen 75 bis 150 Kilo · – Elefanten trinken 70 bis 150 Liter Wasser pro Tag · – sie können 100 andere Elefanten an der Stimme unterscheiden · – sie bekommen 6 Mal im Leben neue Zähne · – sie schlafen ca. vier Stunden täglich\n      </div>",
    "type": "writing",
    "promptText": "Beispiel: Hast du gewusst, dass in Deutschland über 200 Elefanten leben? — Nein, das hat mich wirklich überrascht.\n1. …\n2. …\n3. …",
    "solutionText": "Beispiele (ÜB 11b): „Hast du auch schon gehört, dass Elefanten 70 bis 150 Liter Wasser pro Tag trinken?“ — „Nein, das habe ich nicht gewusst!“ / „Findest du auch interessant, dass sie nur ca. vier Stunden täglich schlafen?“ — „Ja, das ist für mich neu.“"
   },
   {
    "id": "ub_12a",
    "source": "ÜB",
    "badge": "ÜB 12a",
    "title": "Tiergeschichten: Katze Lina – Sätze ordnen (1–8)",
    "instruction": "Bringen Sie die Sätze in die richtige Reihenfolge.",
    "type": "book-order-dialog",
    "colsData": [
     {
      "heading": "Die Geschichte von Katze Lina (1–8)",
      "lines": [
       {
        "fixedNum": "1.",
        "sp": "•",
        "txt": "Die Katze Lina hat lange in einem Tierheim in Berlin gelebt."
       },
       {
        "itemIdx": 0,
        "sp": "•",
        "txt": "Das Tierheim war voll. Sie haben neue Besitzer für Katzen gesucht.",
        "ans": "2"
       },
       {
        "itemIdx": 1,
        "sp": "•",
        "txt": "Eine Familie hat Lina aus dem Tierheim geholt und nach Braunschweig mitgenommen.",
        "ans": "3"
       },
       {
        "itemIdx": 2,
        "sp": "•",
        "txt": "Aber nach zwei Monaten in Braunschweig ist Lina weggelaufen.",
        "ans": "4"
       },
       {
        "itemIdx": 3,
        "sp": "•",
        "txt": "Die Familie war traurig, sie konnte Lina nicht finden.",
        "ans": "5"
       },
       {
        "itemIdx": 4,
        "sp": "•",
        "txt": "17 Monate später war Lina wieder in Berlin: im Tierheim.",
        "ans": "6"
       },
       {
        "itemIdx": 5,
        "sp": "•",
        "txt": "Sie ist 240 km nach Berlin gelaufen!",
        "ans": "7"
       },
       {
        "itemIdx": 6,
        "sp": "•",
        "txt": "Als die Geschichte in der Zeitung war, haben sich viele Familien gemeldet. Lina lebt jetzt bei einer Familie in Berlin. Hoffentlich ist sie da glücklicher.",
        "ans": "8"
       }
      ]
     }
    ],
    "items": [
     {
      "ans": "2"
     },
     {
      "ans": "3"
     },
     {
      "ans": "4"
     },
     {
      "ans": "5"
     },
     {
      "ans": "6"
     },
     {
      "ans": "7"
     },
     {
      "ans": "8"
     }
    ],
    "solutionText": "ÜB 12a Reihenfolge:\n1. Die Katze Lina … · 2. Das Tierheim war … · 3. Eine Familie hat … · 4. Aber nach zwei Monaten … · 5. Die Familie war traurig, … · 6. 17 Monate später … · 7. Sie ist 240 km … · 8. Als die Geschichte …"
   },
   {
    "id": "ub_12b",
    "source": "ÜB",
    "badge": "ÜB 12b",
    "title": "Katze Lina: Geschichte mit Adjektiven und Nebensätzen schreiben",
    "instruction": "Schreiben Sie mit den Sätzen in 12a eine Geschichte. Verwenden Sie die Tipps.",
    "type": "writing",
    "promptText": "Die süße Katze Lina hat in einem großen Tierheim in Berlin gelebt. Aber das Tierheim war voll. Deshalb haben sie …",
    "solutionText": "Beispieltext (ÜB 12b): „Die süße Katze Lina hat lange in einem großen Tierheim in Berlin gelebt. Aber das Tierheim war voll, deshalb haben sie neue Besitzer gesucht. Eine nette Familie hat Lina geholt und mit nach Braunschweig genommen. Als sie zwei Monate dort war, ist Lina plötzlich weggelaufen. Die Familie war sehr traurig, weil sie Lina nicht finden konnte. 17 Monate später war die mutige Katze wieder in Berlin …“"
   },
   {
    "id": "ub_r1",
    "source": "ÜB",
    "badge": "ÜB R1",
    "title": "Rückblick R1: Sich beschweren und sich entschuldigen",
    "redemittelId": "r_nachbarn",
    "images": [
     {
      "src": "assets/kap10/ub_r1_party.webp",
      "caption": "ÜB R1 · Party um 0:15 Uhr und Nachbarin an der Tür",
      "size": "lg"
     }
    ],
    "instruction": "Arbeiten Sie zu zweit. Schreiben Sie ein Gespräch zu der Situation und spielen Sie es vor.",
    "type": "writing",
    "promptText": "Nachbarin: Entschuldigen Sie, es ist schon Viertel nach zwölf und …\nNachbar: …",
    "solutionText": "ÜB R1 Beispieldialog:\n• Nachbarin: „Entschuldigen Sie, es ist schon 0:15 Uhr und die Musik ist viel zu laut! Das geht wirklich nicht, ich muss morgen arbeiten.“\n• Nachbar: „Oh, das tut mir schrecklich leid! Ich habe gar nicht auf die Uhr gesehen. Ich mache die Musik sofort leiser. Das kommt nicht mehr vor.“"
   },
   {
    "id": "ub_r2",
    "source": "ÜB",
    "badge": "ÜB R2",
    "title": "Rückblick R2: Ortsangaben machen — Wohin kommt das? (1–6)",
    "grammarId": "g_wechselpraep",
    "instruction": "Wohin kommt das? Fragen und antworten Sie zu zweit.",
    "exampleLine": "1. der Müll – in, die Mülltonne – werfen → Wohin kommt der Müll? – Wirf ihn in die Mülltonne, bitte.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Wohin kommt der Müll? –",
      "post": "",
      "ans": "Wirf ihn in die Mülltonne, bitte.",
      "alt": [
       "Wirf ihn bitte in die Mülltonne."
      ]
     },
     {
      "pre": "2. Wohin kommen die Servietten? – (auf, der Tisch – legen)",
      "post": "",
      "ans": "Leg sie auf den Tisch, bitte.",
      "alt": [
       "Leg sie bitte auf den Tisch.",
       "Legen Sie sie auf den Tisch, bitte."
      ]
     },
     {
      "pre": "3. Wohin kommt der Stuhl? – (in, der Flur – stellen)",
      "post": "",
      "ans": "Stell ihn in den Flur, bitte.",
      "alt": [
       "Stell ihn bitte in den Flur.",
       "Stellen Sie ihn in den Flur, bitte."
      ]
     },
     {
      "pre": "4. Wohin kommt der Mantel? – (an, der Schrank – hängen)",
      "post": "",
      "ans": "Häng ihn an den Schrank, bitte.",
      "alt": [
       "Häng ihn bitte an den Schrank.",
       "Hängen Sie ihn an den Schrank, bitte."
      ]
     },
     {
      "pre": "5. Wohin kommt die Post? – (auf, der Schreibtisch – legen)",
      "post": "",
      "ans": "Leg sie auf den Schreibtisch, bitte.",
      "alt": [
       "Leg sie bitte auf den Schreibtisch.",
       "Legen Sie sie auf den Schreibtisch, bitte."
      ]
     },
     {
      "pre": "6. Wohin kommt das Buch? – (in, das Regal – stellen)",
      "post": "",
      "ans": "Stell es ins Regal, bitte.",
      "alt": [
       "Stell es in das Regal, bitte.",
       "Stellen Sie es ins Regal, bitte."
      ]
     }
    ],
    "solutionText": "ÜB R2 Offizielle Lösung:\n1. Wirf ihn in die Mülltonne, bitte.\n2. Leg sie auf den Tisch, bitte.\n3. Stell ihn in den Flur, bitte.\n4. Häng ihn an den Schrank, bitte.\n5. Leg sie auf den Schreibtisch, bitte.\n6. Stell es ins Regal, bitte."
   },
   {
    "id": "ub_r3",
    "source": "ÜB",
    "badge": "ÜB R3",
    "title": "Rückblick R3: Über Vergangenes berichten (als & wenn, 1–6)",
    "grammarId": "g_als_wenn",
    "instruction": "Ergänzen Sie die Sätze.",
    "type": "writing",
    "promptText": "1. Als ich sechs Jahre alt war, …\n2. Ich war glücklich, als …\n3. Immer wenn ich mit meinen Eltern in Urlaub war, …\n4. …, war ich zum ersten Mal in …\n5. …, musste ich immer lachen.\n6. …, habe ich Freunde gefragt.",
    "solutionText": "ÜB R3 Beispielantworten:\n1. Als ich sechs Jahre alt war, bin ich in die Schule gekommen.\n2. Ich war glücklich, als ich meine erste Wohnung gefunden habe.\n3. Immer wenn ich mit meinen Eltern in Urlaub war, sind wir gewandert.\n4. Als ich 18 war, war ich zum ersten Mal in Berlin.\n5. Wenn mein kleiner Bruder gesungen hat, musste ich immer lachen.\n6. Wenn ich Hilfe beim Umzug gebraucht habe, habe ich Freunde gefragt."
   },
   {
    "id": "ub_lws",
    "source": "ÜB",
    "badge": "ÜB LWS",
    "title": "Lernwortschatz (ÜB S. 129): Wörter sammeln & kurzen Text schreiben",
    "instruction": "Sammeln Sie zu jedem Bild fünf Wörter und Ausdrücke. Schreiben Sie dann zu einem Bild einen kurzen Text.",
    "images": [
     {
      "src": "assets/kap10/ub_lws_bilder.webp",
      "caption": "1. Küche · 2. Laute Musik / Nachbar · 3. Um einen Gefallen bitten",
      "size": "lg"
     }
    ],
    "type": "writing",
    "promptText": "Bild 1 (Küche): …\nBild 2 (Nachbar / Lärm): …\nBild 3 (Gefallen / Zwiebel): …\n\nKurzer Text zu einem Bild:\n…",
    "solutionText": "ÜB LWS Offizielles Lösungsmuster:\n• die Küche: kochen, essen, der Tisch, der Stuhl, der Teller, das Glas, spülen …\n• der Nachbar: eine Party feiern, laut, Musik, tanzen, der Nachbar, klingeln, sich beschweren, nicht schlafen können …\n• der Gefallen: der Nachbar, die Tür, bitten, die Bitte, ausleihen, die Zwiebel, geben, bekommen\n\nBeispieltext: „Wir kochen in der Küche und wir essen auch dort. Wir stellen Gläser und Teller auf den Tisch und nach dem Essen räumen wir auf. Heute spüle ich.“"
   }
  ]
 }
];
  const VOCAB_DATA = [
 {
  "id": "zuhause",
  "thema": "Wohnformen",
  "aufgabe": "12a",
  "type": "noun",
  "de": "das Zuhause, -",
  "speak": "das Zuhause",
  "en": "home",
  "ex": "Sie wollten sicher sein, dass ihr Hund ein schönes neues Zuhause bekommt.",
  "ar": "المسكن ، المأوى ، البيت"
 },
 {
  "id": "bauernhof",
  "thema": "Wohnformen",
  "aufgabe": "1a",
  "type": "noun",
  "de": "der Bauernhof, \"-e",
  "speak": "der Bauernhof, die Bauernhöfe",
  "en": "farm",
  "ex": "Das Leben auf dem Bauernhof bedeutet viel Arbeit, aber es ist toll.",
  "ar": "مزرعة (يكون بها غالبا حظائر لتربية الحيوانات)"
 },
 {
  "id": "ferienwohnung",
  "thema": "Wohnformen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Ferienwohnung, -en",
  "speak": "die Ferienwohnung, die Ferienwohnungen",
  "en": "vacation apartment",
  "ex": "Auf dem Bauernhof gibt es vier Ferienwohnungen.",
  "ar": "مسكن يتم تأجيره لقضاء أجازة أو عطلة"
 },
 {
  "id": "bauer",
  "thema": "Wohnformen",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Bauer, -n",
  "speak": "der Bauer, die Bauern",
  "en": "farmer (male)",
  "ex": "Der Bauer hat eine Anzeige in der Zeitung gesehen.",
  "ar": "الفلاح ، المُزارع"
 },
 {
  "id": "baeuerin",
  "thema": "Wohnformen",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Bäuerin, -nen",
  "speak": "die Bäuerin, die Bäuerinnen",
  "en": "farmer (female)",
  "ex": "Die Bäuerin kümmert sich jeden Tag um die Tiere.",
  "ar": "الفلاحة ، المُزارعة"
 },
 {
  "id": "mitten",
  "thema": "Wohnformen",
  "aufgabe": "1b",
  "type": "other",
  "de": "mitten (in + D.)",
  "speak": "mitten in der Natur",
  "en": "in the middle of",
  "ex": "Man lebt dort mitten in der Natur.",
  "ar": "فى المنتصف ، فى الوسط"
 },
 {
  "id": "einsam",
  "thema": "Wohnformen",
  "aufgabe": "2a",
  "type": "adj",
  "de": "einsam",
  "speak": "einsam",
  "en": "lonely / remote",
  "ex": "Auf der kleinen Insel ist es oft einsam.",
  "ar": "وحيد ، منعزل"
 },
 {
  "id": "stadtrand",
  "thema": "Wohnformen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "der Stadtrand, \"-er",
  "speak": "der Stadtrand, die Stadtränder",
  "en": "outskirts / edge of town",
  "ex": "Das Tiny House steht am Stadtrand.",
  "ar": "حافة المدينة ، طرف المدينة"
 },
 {
  "id": "ausserhalb",
  "thema": "Wohnformen",
  "aufgabe": "6b",
  "type": "other",
  "de": "außerhalb von (+ D.)",
  "speak": "außerhalb von",
  "en": "outside of",
  "ex": "Ich wohne 6 km außerhalb vom Dorf.",
  "ar": "خارج ، خارج نطاق"
 },
 {
  "id": "hausboot",
  "thema": "Wohnformen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "das Hausboot, -e",
  "speak": "das Hausboot, die Hausboote",
  "en": "houseboat",
  "ex": "Unser Hausboot ist einfach gemütlich.",
  "ar": "منزل عائم ، مركب كبير مصمم ليصبح منزل"
 },
 {
  "id": "hallig",
  "thema": "Wohnformen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Hallig, -en",
  "speak": "die Hallig, die Halligen",
  "en": "small marsh island (North Sea)",
  "ex": "Die Hallig Südfall liegt im Wattenmeer.",
  "ar": "جزيرة صغيرة غالبا ما تكون معرضة للغرق"
 },
 {
  "id": "wagenburg",
  "thema": "Wohnformen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Wagenburg, -en",
  "speak": "die Wagenburg, die Wagenburgen",
  "en": "trailer/wagon camp community",
  "ex": "Für mich ist die Wagenburg der ideale Wohnort.",
  "ar": "معسكر أو منطقة يسكن فيها الناس في عربات متنقلة"
 },
 {
  "id": "ufer",
  "thema": "Wohnformen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "das Ufer, -",
  "speak": "das Ufer, die Ufer",
  "en": "shore / bank",
  "ex": "Im Herbst sind die Bäume am Ufer zum Teil rot.",
  "ar": "ضفة النهر"
 },
 {
  "id": "schaukeln",
  "thema": "Wohnformen",
  "aufgabe": "1b",
  "type": "verb",
  "de": "schaukeln",
  "speak": "schaukeln",
  "en": "to rock / sway",
  "ex": "Das Hausboot schaukelt auf dem Wasser.",
  "ar": "يَتَأَرْجَح"
 },
 {
  "id": "nass",
  "thema": "Wohnformen",
  "aufgabe": "1b",
  "type": "adj",
  "de": "nass",
  "speak": "nass",
  "en": "wet",
  "ex": "Wenn es regnet, wird man in der Wagenburg ein bisschen nass.",
  "ar": "مبتل ، مُبلل"
 },
 {
  "id": "spiegeln",
  "thema": "Wohnformen",
  "aufgabe": "1b",
  "type": "verb",
  "de": "spiegeln (sich) (in + D.)",
  "speak": "sich spiegeln",
  "en": "to be reflected",
  "ex": "Die Wolken und Bäume spiegeln sich im Wasser.",
  "ar": "يعكس"
 },
 {
  "id": "einfach",
  "thema": "Wohnformen",
  "aufgabe": "1b",
  "type": "adj",
  "de": "einfach",
  "speak": "einfach",
  "en": "simple / plain",
  "ex": "Das Leben in der Wagenburg ist sehr einfach.",
  "ar": "بَسِيطٌ ، ببساطة (الحياة في معسكر للعربات المتنقلة بسيطة جداً)"
 },
 {
  "id": "luxus",
  "thema": "Wohnformen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "der Luxus (Sg.)",
  "speak": "der Luxus",
  "en": "luxury",
  "ex": "Luxus gibt es hier nicht.",
  "ar": "ترف ، رفاهية ، نعيم"
 },
 {
  "id": "gartenhaus",
  "thema": "Wohnformen",
  "aufgabe": "5b",
  "type": "noun",
  "de": "das Gartenhaus, \"-er",
  "speak": "das Gartenhaus, die Gartenhäuser",
  "en": "garden shed / summerhouse",
  "ex": "Ein Poster hängt am Gartenhaus.",
  "ar": "بيت صغير أو كوخ مع حديقة صالح للإقامة لمدة محدودة للاسترخاء أو في أيام العطلات"
 },
 {
  "id": "altbau",
  "thema": "Wohnformen",
  "aufgabe": "12c",
  "type": "noun",
  "de": "der Altbau, -ten",
  "speak": "der Altbau, die Altbauten",
  "en": "old building (pre-WWII style)",
  "ex": "Wir wohnen in einem schönen Altbau im dritten Stockwerk.",
  "ar": "المبنى القديم ، البناء القديم"
 },
 {
  "id": "stockwerk",
  "thema": "Wohnformen",
  "aufgabe": "12c",
  "type": "noun",
  "de": "das Stockwerk, -e",
  "speak": "das Stockwerk, die Stockwerke",
  "en": "floor / story",
  "ex": "Die Wohnung liegt im dritten Stockwerk.",
  "ar": "الطابق ، الدور"
 },
 {
  "id": "keller",
  "thema": "Wohnformen",
  "aufgabe": "1a ÜB",
  "type": "noun",
  "de": "der Keller, -",
  "speak": "der Keller, die Keller",
  "en": "basement / cellar",
  "ex": "Bring die leeren Flaschen bitte in den Keller.",
  "ar": "البدروم ، القبو"
 },
 {
  "id": "dach",
  "thema": "Wohnformen",
  "aufgabe": "1a ÜB",
  "type": "noun",
  "de": "das Dach, \"-er",
  "speak": "das Dach, die Dächer",
  "en": "roof",
  "ex": "Der Ball liegt auf dem Dach.",
  "ar": "السقف ، السطح العلوى"
 },
 {
  "id": "boden",
  "thema": "Wohnformen",
  "aufgabe": "5b",
  "type": "noun",
  "de": "der Boden, \"-",
  "speak": "der Boden, die Böden",
  "en": "floor / ground",
  "ex": "Das Kissen liegt auf dem Boden.",
  "ar": "الأرض ، الأرضية"
 },
 {
  "id": "wohnungstuer",
  "thema": "Wohnformen",
  "aufgabe": "12c",
  "type": "noun",
  "de": "die Wohnungstür, -en",
  "speak": "die Wohnungstür, die Wohnungstüren",
  "en": "apartment door",
  "ex": "Als sie die Wohnungstür aufgemacht hat, ist Lenny weggelaufen.",
  "ar": "باب الشقة السكنية"
 },
 {
  "id": "aushang",
  "thema": "Wohnformen",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Aushang, \"-e",
  "speak": "der Aushang, die Aushänge",
  "en": "notice / flyer posted on a board",
  "ex": "Lesen Sie den Aushang im Treppenhaus.",
  "ar": "المُلصق ، الإعلان"
 },
 {
  "id": "laenge",
  "thema": "Maße angeben",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Länge, -n",
  "speak": "die Länge, die Längen",
  "en": "length",
  "ex": "Die Insel hat eine Länge von 1,2 km.",
  "ar": "الطول"
 },
 {
  "id": "breite",
  "thema": "Maße angeben",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Breite, -n",
  "speak": "die Breite, die Breiten",
  "en": "width",
  "ex": "Die Breite der Hallig ist 620 m.",
  "ar": "العرض"
 },
 {
  "id": "hoehe",
  "thema": "Maße angeben",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Höhe, -n",
  "speak": "die Höhe, die Höhen",
  "en": "height / altitude",
  "ex": "Der Bauernhof liegt auf 1.438 m Höhe.",
  "ar": "الارتفاع"
 },
 {
  "id": "flaeche",
  "thema": "Maße angeben",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Fläche, -n",
  "speak": "die Fläche, die Flächen",
  "en": "area / surface",
  "ex": "Die Fläche beträgt 0,56 Quadratkilometer.",
  "ar": "مِسَاحَة"
 },
 {
  "id": "quadratmeter",
  "thema": "Maße angeben",
  "aufgabe": "1b",
  "type": "noun",
  "de": "der Quadratmeter, - (= qm / m²)",
  "speak": "der Quadratmeter, die Quadratmeter",
  "en": "square meter",
  "ex": "Das Tiny House hat ca. 30 Quadratmeter.",
  "ar": "متر مربع (= متر مربع / م2)"
 },
 {
  "id": "zeitraum",
  "thema": "Maße angeben",
  "aufgabe": "7c",
  "type": "noun",
  "de": "der Zeitraum, \"-e",
  "speak": "der Zeitraum, die Zeiträume",
  "en": "time period / span",
  "ex": "Auch ein längerer Zeitraum in der Vergangenheit steht mit als.",
  "ar": "المدة الزمنية"
 },
 {
  "id": "nebenan",
  "thema": "Nachbarn",
  "aufgabe": "12c",
  "type": "other",
  "de": "nebenan",
  "speak": "nebenan",
  "en": "next door",
  "ex": "In der Wohnung nebenan lebt Frau Netzer.",
  "ar": "مجاور ، بالجوار"
 },
 {
  "id": "giessen",
  "thema": "Nachbarn",
  "aufgabe": "3c",
  "type": "verb",
  "de": "gießen, er gießt, hat gegossen",
  "speak": "gießen, er gießt, hat gegossen",
  "en": "to water (plants)",
  "ex": "Herr Wolny gießt die Blumen von Frau Gromer.",
  "ar": "يروى ، يسقى"
 },
 {
  "id": "blumentopf",
  "thema": "Nachbarn",
  "aufgabe": "5b",
  "type": "noun",
  "de": "der Blumentopf, \"-e",
  "speak": "der Blumentopf, die Blumentöpfe",
  "en": "flowerpot",
  "ex": "Sie stellen den Blumentopf neben den Tisch.",
  "ar": "أصيص زرع ، مِزْهَرِيَّة ، قَصْرِية"
 },
 {
  "id": "briefkasten",
  "thema": "Nachbarn",
  "aufgabe": "6c",
  "type": "noun",
  "de": "der Briefkasten, \"-",
  "speak": "der Briefkasten, die Briefkästen",
  "en": "mailbox / letterbox",
  "ex": "Im Briefkasten war noch Post für dich.",
  "ar": "صندوق البريد"
 },
 {
  "id": "paeckchen",
  "thema": "Nachbarn",
  "aufgabe": "4b",
  "type": "noun",
  "de": "das Päckchen, -",
  "speak": "das Päckchen, die Päckchen",
  "en": "small parcel / package",
  "ex": "Könnten Sie bitte ein Päckchen für mich annehmen?",
  "ar": "عبوة صغيرة"
 },
 {
  "id": "auspacken",
  "thema": "Nachbarn",
  "aufgabe": "6c",
  "type": "verb",
  "de": "aus|packen",
  "speak": "auspacken",
  "en": "to unpack",
  "ex": "Ich habe auch schon alle meine Sachen ausgepackt.",
  "ar": "يُفْرِغَ المحتويات من ، يفتح"
 },
 {
  "id": "laerm",
  "thema": "Nachbarn",
  "aufgabe": "3c",
  "type": "noun",
  "de": "der Lärm (Sg.)",
  "speak": "der Lärm",
  "en": "noise",
  "ex": "Frau Morena beschwert sich über den Lärm.",
  "ar": "الضوضاء ، الصخب والضجيج"
 },
 {
  "id": "stinken",
  "thema": "Nachbarn",
  "aufgabe": "4b",
  "type": "verb",
  "de": "stinken, er stinkt, hat gestunken",
  "speak": "stinken, er stinkt, hat gestunken",
  "en": "to stink / smell bad",
  "ex": "Der Müll steht vor der Tür und stinkt.",
  "ar": "يصدر رائحة كريهة ، يفوح رائحة نتنة"
 },
 {
  "id": "verzeihung",
  "thema": "Nachbarn",
  "aufgabe": "4a",
  "type": "noun",
  "de": "die Verzeihung (Sg.)",
  "speak": "Verzeihung",
  "en": "pardon / excuse me",
  "ex": "Verzeihung, das tut mir leid!",
  "ar": "سَمَاحٌ ، عفو ، مَغْفِرَةَ (عفواً، أين أجد المزرعة؟)"
 },
 {
  "id": "vorkommen",
  "thema": "Nachbarn",
  "aufgabe": "4a",
  "type": "verb",
  "de": "vor|kommen, er kommt vor, ist vorgekommen",
  "speak": "vorkommen, er kommt vor, ist vorgekommen",
  "en": "to happen / occur",
  "ex": "Entschuldigung, das kommt nicht mehr vor.",
  "ar": "يحدث ، يقع ، يرد (عذراً، هذا الخطأ سوف لا يحدث بعد.)"
 },
 {
  "id": "sommerfest",
  "thema": "ein Fest vorbereiten",
  "aufgabe": "5a",
  "type": "noun",
  "de": "das Sommerfest, -e",
  "speak": "das Sommerfest, die Sommerfeste",
  "en": "summer party / festival",
  "ex": "Am 18.7. machen die Nachbarn ein Sommerfest.",
  "ar": "حفلة صيفية ، مهرجان صيفي",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "kursfest",
  "thema": "ein Fest vorbereiten",
  "aufgabe": "5e",
  "type": "noun",
  "de": "das Kursfest, -e",
  "speak": "das Kursfest, die Kursfeste",
  "en": "class party",
  "ex": "Wir bereiten zusammen ein Kursfest vor.",
  "ar": "حفلة فى الدورة التعليمية ، احتفال في الكورس"
 },
 {
  "id": "dekoration",
  "thema": "ein Fest vorbereiten",
  "aufgabe": "5e",
  "type": "noun",
  "de": "die Dekoration, -en",
  "speak": "die Dekoration, die Dekorationen",
  "en": "decoration",
  "ex": "Wer kümmert sich um Musik und Dekoration?",
  "ar": "زِينَة ، دِيكُور"
 },
 {
  "id": "torte",
  "thema": "ein Fest vorbereiten",
  "aufgabe": "5a",
  "type": "noun",
  "de": "die Torte, -n",
  "speak": "die Torte, die Torten",
  "en": "cake / tart",
  "ex": "Jeder kann Salat oder eine Torte mitbringen.",
  "ar": "تُورْتَة"
 },
 {
  "id": "wein",
  "thema": "ein Fest vorbereiten",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Wein, -e",
  "speak": "der Wein, die Weine",
  "en": "wine",
  "ex": "Wir bringen Wasser, Bier und Wein mit.",
  "ar": "النبيذ ، الخمر"
 },
 {
  "id": "poster",
  "thema": "ein Fest vorbereiten",
  "aufgabe": "5b",
  "type": "noun",
  "de": "das Poster, -",
  "speak": "das Poster, die Poster",
  "en": "poster",
  "ex": "Ein Poster hängt am Gartenhaus.",
  "ar": "البوستر ، المُلْصَقٌ"
 },
 {
  "id": "lampion",
  "thema": "ein Fest vorbereiten",
  "aufgabe": "5b",
  "type": "noun",
  "de": "der Lampion, -s",
  "speak": "der Lampion, die Lampions",
  "en": "paper lantern",
  "ex": "Sie hängen die Lampions in den Baum.",
  "ar": "فانوس لامبيون"
 },
 {
  "id": "kerze",
  "thema": "ein Fest vorbereiten",
  "aufgabe": "5b",
  "type": "noun",
  "de": "die Kerze, -n",
  "speak": "die Kerze, die Kerzen",
  "en": "candle",
  "ex": "Sie stellen die Kerze auf den Tisch.",
  "ar": "شمعة"
 },
 {
  "id": "spielzeug",
  "thema": "ein Fest vorbereiten",
  "aufgabe": "5b",
  "type": "noun",
  "de": "das Spielzeug, -e",
  "speak": "das Spielzeug, die Spielzeuge",
  "en": "toy",
  "ex": "Das Spielzeug liegt auf der Bank.",
  "ar": "اللُعبة"
 },
 {
  "id": "roller",
  "thema": "ein Fest vorbereiten",
  "aufgabe": "5b",
  "type": "noun",
  "de": "der Roller, -",
  "speak": "der Roller, die Roller",
  "en": "scooter",
  "ex": "Sie stellen den Roller an den Baum.",
  "ar": "سكوتر"
 },
 {
  "id": "kissen",
  "thema": "ein Fest vorbereiten",
  "aufgabe": "5b",
  "type": "noun",
  "de": "das Kissen, -",
  "speak": "das Kissen, die Kissen",
  "en": "cushion / pillow",
  "ex": "Das Kissen liegt zwischen den Stühlen.",
  "ar": "الوسادة ، المخدة"
 },
 {
  "id": "legen",
  "thema": "ein Fest vorbereiten",
  "aufgabe": "5c",
  "type": "verb",
  "de": "legen",
  "speak": "legen",
  "en": "to lay / put (horizontally)",
  "ex": "Sie legen das Kissen auf den Stuhl.",
  "ar": "يضَع"
 },
 {
  "id": "haengen_tr",
  "thema": "ein Fest vorbereiten",
  "aufgabe": "5c",
  "type": "verb",
  "de": "hängen (Wohin? · hat gehängt)",
  "speak": "hängen",
  "en": "to hang (something somewhere)",
  "ex": "Er hängt Lampions in den Baum.",
  "ar": "يعلق (أنت تعلق فوانيس اللامبيون على الشجرة.)"
 },
 {
  "id": "haengen_intr",
  "thema": "ein Fest vorbereiten",
  "aufgabe": "5b",
  "type": "verb",
  "de": "hängen, er hängt, hat gehangen (Wo?)",
  "speak": "hängen, er hängt, hat gehangen",
  "en": "to be hanging",
  "ex": "Das Poster hängt am Gartenhaus.",
  "ar": "عالق ، مُعلّق (البوستر معلق في سكن الحديقة.)"
 },
 {
  "id": "positionsverb",
  "thema": "ein Fest vorbereiten",
  "aufgabe": "5b",
  "type": "noun",
  "de": "das Positionsverb, -en",
  "speak": "das Positionsverb, die Positionsverben",
  "en": "positional verb (stehen/liegen/hängen)",
  "ex": "Positionsverben stehen mit Wo? + Dativ.",
  "ar": "فعل يدل على الموضع"
 },
 {
  "id": "richtungsverb",
  "thema": "ein Fest vorbereiten",
  "aufgabe": "5c",
  "type": "noun",
  "de": "das Richtungsverb, -en",
  "speak": "das Richtungsverb, die Richtungsverben",
  "en": "directional verb (stellen/legen/hängen)",
  "ex": "Richtungsverben stehen mit Wohin? + Akkusativ.",
  "ar": "أفعال الحركة"
 },
 {
  "id": "veraenderung",
  "thema": "ein Fest vorbereiten",
  "aufgabe": "5d",
  "type": "noun",
  "de": "die Veränderung, -en",
  "speak": "die Veränderung, die Veränderungen",
  "en": "change / alteration",
  "ex": "Die Person nennt die Veränderungen auf dem Tisch.",
  "ar": "تَغْيِيرٌ ، تَغَيُّر"
 },
 {
  "id": "mieter",
  "thema": "Zimmer tauschen",
  "aufgabe": "6b",
  "type": "noun",
  "de": "der Mieter, -",
  "speak": "der Mieter, die Mieter",
  "en": "tenant (male)",
  "ex": "Wir suchen einen netten Mieter von September bis Februar.",
  "ar": "مُسْتَأْجِرٌ"
 },
 {
  "id": "mieterin",
  "thema": "Zimmer tauschen",
  "aufgabe": "6b",
  "type": "noun",
  "de": "die Mieterin, -nen",
  "speak": "die Mieterin, die Mieterinnen",
  "en": "tenant (female)",
  "ex": "Suche Mieterin für mein Zimmer in Heidelberg.",
  "ar": "مُسْتَأْجِرٌة"
 },
 {
  "id": "mitbewohner",
  "thema": "Zimmer tauschen",
  "aufgabe": "6c",
  "type": "noun",
  "de": "der Mitbewohner, -",
  "speak": "der Mitbewohner, die Mitbewohner",
  "en": "flatmate / roommate (male)",
  "ex": "Deine Mitbewohner Lena und Noah sind sehr nett.",
  "ar": "زميل السكن"
 },
 {
  "id": "mitbewohnerin",
  "thema": "Zimmer tauschen",
  "aufgabe": "6c",
  "type": "noun",
  "de": "die Mitbewohnerin, -nen",
  "speak": "die Mitbewohnerin, die Mitbewohnerinnen",
  "en": "flatmate / roommate (female)",
  "ex": "Was ist für eine neue Mitbewohnerin besonders wichtig?",
  "ar": "زميلة السكن"
 },
 {
  "id": "moebliert",
  "thema": "Zimmer tauschen",
  "aufgabe": "6b",
  "type": "adj",
  "de": "möbliert",
  "speak": "möbliert",
  "en": "furnished",
  "ex": "Das Zimmer ist voll möbliert.",
  "ar": "مَفْرُوشٌ ، مؤثث"
 },
 {
  "id": "voll",
  "thema": "Zimmer tauschen",
  "aufgabe": "6b",
  "type": "adj",
  "de": "voll (voll möbliert)",
  "speak": "voll",
  "en": "fully / full",
  "ex": "Das Zimmer ist voll möbliert.",
  "ar": "ممتلئ ، حافل ؛ بالكامل ، تماما (الغرفة مفروشة تماما.)"
 },
 {
  "id": "nebenkosten",
  "thema": "Zimmer tauschen",
  "aufgabe": "6b",
  "type": "noun",
  "de": "die Nebenkosten (Pl.)",
  "speak": "die Nebenkosten",
  "en": "utilities / additional costs",
  "ex": "Die Miete beträgt 380 € plus 80 € Nebenkosten.",
  "ar": "التكاليف الإضافية"
 },
 {
  "id": "einziehen",
  "thema": "Zimmer tauschen",
  "aufgabe": "6b",
  "type": "verb",
  "de": "ein|ziehen, er zieht ein, ist eingezogen",
  "speak": "einziehen, er zieht ein, ist eingezogen",
  "en": "to move in",
  "ex": "Kann ich mit meiner Freundin einziehen?",
  "ar": "ينتقل الى مسكن ، يقيم"
 },
 {
  "id": "gespannt",
  "thema": "Zimmer tauschen",
  "aufgabe": "6c",
  "type": "adj",
  "de": "gespannt",
  "speak": "gespannt",
  "en": "curious / excited",
  "ex": "Ich bin schon gespannt, ob ich mich auf Deutsch anmelden kann.",
  "ar": "متوتر ، مشدود ؛ متشوق ، متلهف"
 },
 {
  "id": "auskennen",
  "thema": "Zimmer tauschen",
  "aufgabe": "6c",
  "type": "verb",
  "de": "aus|kennen (sich) (mit + D.), er kennt aus, hat ausgekannt",
  "speak": "sich auskennen, er kennt sich aus, hat sich ausgekannt",
  "en": "to know one's way around / be familiar with",
  "ex": "Jetzt kenne ich mich in Fribourg schon gut aus.",
  "ar": "ملم بموضوع ، على دراية"
 },
 {
  "id": "verirren",
  "thema": "Zimmer tauschen",
  "aufgabe": "6c",
  "type": "verb",
  "de": "verirren (sich)",
  "speak": "sich verirren",
  "en": "to get lost",
  "ex": "Am ersten Tag habe ich mich im Zentrum verirrt.",
  "ar": "يضل ، يضل الطريق ، يتوه"
 },
 {
  "id": "kuendigen",
  "thema": "Zimmer tauschen",
  "aufgabe": "6c",
  "type": "verb",
  "de": "kündigen (die Arbeit / die Wohnung kündigen)",
  "speak": "kündigen",
  "en": "to quit / give notice",
  "ex": "Ich musste meinen Job als Kellnerin kündigen.",
  "ar": "يفسخ ، ينهى (العقد ، الإشتراك)"
 },
 {
  "id": "haustier",
  "thema": "Tiere",
  "aufgabe": "10d",
  "type": "noun",
  "de": "das Haustier, -e",
  "speak": "das Haustier, die Haustiere",
  "en": "pet",
  "ex": "In fast jedem zweiten Haushalt gibt es Haustiere.",
  "ar": "حيوان منزلى"
 },
 {
  "id": "katze",
  "thema": "Tiere",
  "aufgabe": "10c",
  "type": "noun",
  "de": "die Katze, -n",
  "speak": "die Katze, die Katzen",
  "en": "cat",
  "ex": "Unsere Katze hat Junge bekommen.",
  "ar": "القطة"
 },
 {
  "id": "kaetzchen",
  "thema": "Tiere",
  "aufgabe": "10c",
  "type": "noun",
  "de": "das Kätzchen, -",
  "speak": "das Kätzchen, die Kätzchen",
  "en": "kitten",
  "ex": "So ein süßes kleines Kätzchen!",
  "ar": "القطة الصغيرة"
 },
 {
  "id": "bellen",
  "thema": "Tiere",
  "aufgabe": "4b",
  "type": "verb",
  "de": "bellen",
  "speak": "bellen",
  "en": "to bark",
  "ex": "Der Hund bellt laut auf dem Balkon.",
  "ar": "ينبح ، يعوى"
 },
 {
  "id": "vogel",
  "thema": "Tiere",
  "aufgabe": "11b",
  "type": "noun",
  "de": "der Vogel, \"-",
  "speak": "der Vogel, die Vögel",
  "en": "bird",
  "ex": "Für den Biologen auf der Insel sind die Vögel besonders interessant.",
  "ar": "العصفور ، الطائر"
 },
 {
  "id": "ratte",
  "thema": "Tiere",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Ratte, -n",
  "speak": "die Ratte, die Ratten",
  "en": "rat",
  "ex": "Auch besondere Haustiere wie Ratten sind populär.",
  "ar": "الجُرذ ، الفأر الكبير"
 },
 {
  "id": "maus",
  "thema": "Tiere",
  "aufgabe": "10c",
  "type": "noun",
  "de": "die Maus, \"-e",
  "speak": "die Maus, die Mäuse",
  "en": "mouse",
  "ex": "Eine Maus als Haustier? Das ist nichts für mich.",
  "ar": "الفأر (الفأر كحيوان منزلى؟ هذا لا يناسبنى.)"
 },
 {
  "id": "maeuschen",
  "thema": "Tiere",
  "aufgabe": "10c",
  "type": "noun",
  "de": "das Mäuschen, -",
  "speak": "das Mäuschen, die Mäuschen",
  "en": "little mouse (term of endearment)",
  "ex": "Mäuschen, jetzt komm doch endlich!",
  "ar": "الفأر الصغير"
 },
 {
  "id": "mausi",
  "thema": "Tiere",
  "aufgabe": "10c",
  "type": "noun",
  "de": "das Mausi, -s",
  "speak": "das Mausi",
  "en": "sweetie / little mouse (nickname)",
  "ex": "Mausi, komm zum Mittagessen!",
  "ar": "ماوسى (اسم دلع)"
 },
 {
  "id": "hase",
  "thema": "Tiere",
  "aufgabe": "10c",
  "type": "noun",
  "de": "der Hase, -n",
  "speak": "der Hase, die Hasen",
  "en": "hare / rabbit",
  "ex": "Mein Sohn wünscht sich einen kleinen Hasen.",
  "ar": "الأَرْنَبٌ"
 },
 {
  "id": "hasilein",
  "thema": "Tiere",
  "aufgabe": "10c",
  "type": "noun",
  "de": "das Hasilein (Sg.)",
  "speak": "das Hasilein",
  "en": "little bunny (term of endearment)",
  "ex": "Da bist du ja endlich, mein Hasilein!",
  "ar": "الأَرْنَبٌ الصغير"
 },
 {
  "id": "kuh",
  "thema": "Tiere",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Kuh, \"-e",
  "speak": "die Kuh, die Kühe",
  "en": "cow",
  "ex": "Auf dem Bauernhof leben viele Kühe.",
  "ar": "بَقَرة"
 },
 {
  "id": "schaf",
  "thema": "Tiere",
  "aufgabe": "12a",
  "type": "noun",
  "de": "das Schaf, -e",
  "speak": "das Schaf, die Schafe",
  "en": "sheep",
  "ex": "Jens und Ilse Nickel haben circa 700 Schafe.",
  "ar": "الخروف ، الغنم"
 },
 {
  "id": "schwein",
  "thema": "Tiere",
  "aufgabe": "11b",
  "type": "noun",
  "de": "das Schwein, -e",
  "speak": "das Schwein, die Schweine",
  "en": "pig",
  "ex": "Manche halten modische Haustiere wie Schweine.",
  "ar": "الخنزير"
 },
 {
  "id": "baer",
  "thema": "Tiere",
  "aufgabe": "10c",
  "type": "noun",
  "de": "der Bär, -en",
  "speak": "der Bär, die Bären",
  "en": "bear",
  "ex": "Der Bär ist ein großes Tier.",
  "ar": "الدُبّ"
 },
 {
  "id": "baerchen",
  "thema": "Tiere",
  "aufgabe": "10c",
  "type": "noun",
  "de": "das Bärchen, -",
  "speak": "das Bärchen, die Bärchen",
  "en": "little bear (term of endearment)",
  "ex": "Entschuldigung, Bärchen, es war so viel Verkehr!",
  "ar": "الدُبّ الصغير"
 },
 {
  "id": "kosename",
  "thema": "Tiere",
  "aufgabe": "10c",
  "type": "noun",
  "de": "der Kosename, -n",
  "speak": "der Kosename, die Kosenamen",
  "en": "pet name / term of endearment",
  "ex": "Tiernamen sind oft Kosenamen für Kinder und Partner.",
  "ar": "اسم الدلع"
 },
 {
  "id": "tiername",
  "thema": "Tiere",
  "aufgabe": "10c",
  "type": "noun",
  "de": "der Tiername, -n",
  "speak": "der Tiername, die Tiernamen",
  "en": "animal name",
  "ex": "Viele Kosenamen sind Tiernamen.",
  "ar": "اسم حيوان"
 },
 {
  "id": "besitzer",
  "thema": "Tiere",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Besitzer, -",
  "speak": "der Besitzer, die Besitzer",
  "en": "owner (male)",
  "ex": "Der neue Besitzer war sehr besorgt.",
  "ar": "المالك ، صاحب الشئ"
 },
 {
  "id": "besitzerin",
  "thema": "Tiere",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Besitzerin, -nen",
  "speak": "die Besitzerin, die Besitzerinnen",
  "en": "owner (female)",
  "ex": "Leider ist Gingers Besitzerin schwer krank.",
  "ar": "المالكة ، صاحبة الشئ"
 },
 {
  "id": "futter",
  "thema": "Tiere",
  "aufgabe": "11b",
  "type": "noun",
  "de": "das Futter (Sg.)",
  "speak": "das Futter",
  "en": "animal food / feed",
  "ex": "Die Deutschen geben viel Geld für Tierarzt und Futter aus.",
  "ar": "العلف ، طعام الحيوان"
 },
 {
  "id": "fuettern",
  "thema": "Tiere",
  "aufgabe": "12c",
  "type": "verb",
  "de": "füttern",
  "speak": "füttern",
  "en": "to feed (an animal)",
  "ex": "Frau Netzer wollte unsere Katze Lenny füttern.",
  "ar": "يعلف ، يُطعم الحيوان"
 },
 {
  "id": "dick",
  "thema": "Tiere",
  "aufgabe": "12c",
  "type": "adj",
  "de": "dick",
  "speak": "dick",
  "en": "fat / thick",
  "ex": "Viele Haustiere sind zu dick.",
  "ar": "سمين ، بدين ؛ سميك"
 },
 {
  "id": "duenn",
  "thema": "Tiere",
  "aufgabe": "12a",
  "type": "adj",
  "de": "dünn",
  "speak": "dünn",
  "en": "thin",
  "ex": "Nach dem langen Weg war der Hund Pero sehr dünn.",
  "ar": "رقيق ، نحيف"
 },
 {
  "id": "tierarzt",
  "thema": "Tiere",
  "aufgabe": "11b",
  "type": "noun",
  "de": "der Tierarzt, \"-e",
  "speak": "der Tierarzt, die Tierärzte",
  "en": "veterinarian (male)",
  "ex": "Wenn das Tier krank ist, geht man zum Tierarzt.",
  "ar": "طبيب بيطرى"
 },
 {
  "id": "tieraerztin",
  "thema": "Tiere",
  "aufgabe": "11b",
  "type": "noun",
  "de": "die Tierärztin, -nen",
  "speak": "die Tierärztin, die Tierärztinnen",
  "en": "veterinarian (female)",
  "ex": "Die Tierärztin untersucht den Hund.",
  "ar": "طبيبة بيطرية"
 },
 {
  "id": "tiergeschichte",
  "thema": "Tiere",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Tiergeschichte, -n",
  "speak": "die Tiergeschichte, die Tiergeschichten",
  "en": "animal story",
  "ex": "In der Zeitung stand eine spannende Tiergeschichte.",
  "ar": "قصة أشخاصها الحيوانات"
 },
 {
  "id": "modisch",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11b",
  "type": "adj",
  "de": "modisch",
  "speak": "modisch",
  "en": "trendy / fashionable",
  "ex": "Fische, Ratten oder Schweine sind modische Haustiere.",
  "ar": "مطابق للموضة"
 },
 {
  "id": "besorgt",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12a",
  "type": "adj",
  "de": "besorgt",
  "speak": "besorgt",
  "en": "worried",
  "ex": "Die Besitzer waren besorgt, als Pero weg war.",
  "ar": "قَلِق ، مهموم"
 },
 {
  "id": "blitzschnell",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12c",
  "type": "adj",
  "de": "blitzschnell",
  "speak": "blitzschnell",
  "en": "lightning-fast",
  "ex": "Lenny ist blitzschnell durch die Tür weggelaufen.",
  "ar": "بسرعة البرق"
 },
 {
  "id": "hergeben",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12a",
  "type": "verb",
  "de": "her|geben, er gibt her, hat hergegeben",
  "speak": "hergeben, er gibt her, hat hergegeben",
  "en": "to give away",
  "ex": "Wir geben nie mehr einen Hund her.",
  "ar": "يسلَّم ، يعطى"
 },
 {
  "id": "weglaufen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12c",
  "type": "verb",
  "de": "weg|laufen, er läuft weg, ist weggelaufen",
  "speak": "weglaufen, er läuft weg, ist weggelaufen",
  "en": "to run away",
  "ex": "Als die Tür aufging, ist die Katze weggelaufen.",
  "ar": "يفر ، يجرى بعيدا"
 },
 {
  "id": "zuruecklaufen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12a",
  "type": "verb",
  "de": "zurück|laufen, er läuft zurück, ist zurückgelaufen",
  "speak": "zurücklaufen, er läuft zurück, ist zurückgelaufen",
  "en": "to run back",
  "ex": "Pero ist in 14 Tagen 320 km zurückgelaufen.",
  "ar": "يعود سيرا"
 },
 {
  "id": "zulassung",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6c",
  "type": "noun",
  "de": "die Zulassung, -en",
  "speak": "die Zulassung, die Zulassungen",
  "en": "admission / approval",
  "ex": "Jetzt habe ich endlich die Zulassung zum Studium bekommen!",
  "ar": "الرخصة ، القبول ، التصريح"
 },
 {
  "id": "per",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6d",
  "type": "other",
  "de": "per",
  "speak": "per Mail",
  "en": "by / via",
  "ex": "Ihre Mutter hat das Zeugnis per Mail geschickt.",
  "ar": "بواسطة ، بـ (ارسل الشهادة بواسطة الايميل.)"
 },
 {
  "id": "intensiv",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b",
  "type": "adj",
  "de": "intensiv",
  "speak": "intensiv",
  "en": "intense / intensively",
  "ex": "Die Jahreszeiten sind auf dem Wasser besonders intensiv.",
  "ar": "مُكَثّف ، كَثِيفٌ"
 },
 {
  "id": "schmutzig",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "5a",
  "type": "adj",
  "de": "schmutzig",
  "speak": "schmutzig",
  "en": "dirty",
  "ex": "Der Hof ist vor dem Fest noch schmutzig.",
  "ar": "قذر ، وسخ ، متسخ"
 },
 {
  "id": "naemlich",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12a",
  "type": "other",
  "de": "nämlich",
  "speak": "nämlich",
  "en": "namely / because (you see)",
  "ex": "Der Hund war nämlich gern allein.",
  "ar": "تحديدا ، إذاً"
 },
 {
  "id": "nie_mehr",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12a",
  "type": "other",
  "de": "nie mehr",
  "speak": "nie mehr",
  "en": "never again",
  "ex": "Wir geben nie mehr einen Hund her.",
  "ar": "ابدا ، اطلاقا"
 },
 {
  "id": "zum_teil",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b",
  "type": "other",
  "de": "zum Teil (z. T.)",
  "speak": "zum Teil",
  "en": "partly / in part",
  "ex": "Im Herbst sind die Bäume zum Teil rot.",
  "ar": "جُزْئِيًّا"
 },
 {
  "id": "zumindest",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12a",
  "type": "other",
  "de": "zumindest",
  "speak": "zumindest",
  "en": "at least",
  "ex": "Der kürzeste Weg ist zumindest 320 km lang.",
  "ar": "على الأقل"
 },
 {
  "id": "als",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6c",
  "type": "other",
  "de": "als",
  "speak": "als",
  "en": "when (past single event)",
  "ex": "Als ich 14 Jahre alt war, habe ich die Schule gewechselt.",
  "ar": "عندما (عندما كنت في الرابعة عشر من عمرى، …)"
 },
 {
  "id": "immer_wenn",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6c",
  "type": "other",
  "de": "immer wenn",
  "speak": "immer wenn",
  "en": "whenever",
  "ex": "Immer wenn ich Zeit hatte, waren sie nicht da.",
  "ar": "دائما عندما"
 },
 {
  "id": "einmalig",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7c",
  "type": "adj",
  "de": "einmalig",
  "speak": "einmalig",
  "en": "one-time / unique",
  "ex": "„als“ gilt für einmalige Ereignisse in der Vergangenheit.",
  "ar": "فريد ، منقطع النظير ؛ لمرة واحدة"
 },
 {
  "id": "mehrmalig",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "kurz und klar",
  "type": "adj",
  "de": "mehrmalig",
  "speak": "mehrmalig",
  "en": "repeated / multiple",
  "ex": "Für mehrmalige Ereignisse in der Vergangenheit verwendet man wenn.",
  "ar": "متكرر ، أكثر من مرة"
 },
 {
  "id": "gelten",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7c",
  "type": "verb",
  "de": "gelten, er gilt, hat gegolten",
  "speak": "gelten, er gilt, hat gegolten",
  "en": "to apply / be valid",
  "ex": "Diese Regel gilt nur in der Vergangenheit.",
  "ar": "يسرى ، ينطبق على"
 },
 {
  "id": "eben",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b",
  "type": "other",
  "de": "eben",
  "speak": "eben",
  "en": "simply / just",
  "ex": "Wenn es regnet, wird man eben ein bisschen nass.",
  "ar": "مُسْتَو ، مُسَطّحٌ ، مُمَهَّدٌ ؛ حقاً"
 },
 {
  "id": "vergangenheit",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "kurz und klar",
  "type": "noun",
  "de": "die Vergangenheit (Sg.)",
  "speak": "die Vergangenheit",
  "en": "the past",
  "ex": "Nebensätze mit als gibt es nur in der Vergangenheit.",
  "ar": "الماضى"
 },
 {
  "id": "stil",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12b",
  "type": "noun",
  "de": "der Stil, -e",
  "speak": "der Stil, die Stile",
  "en": "style",
  "ex": "Text A hat den besseren Stil.",
  "ar": "الأسلوب"
 },
 {
  "id": "checkliste",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12b",
  "type": "noun",
  "de": "die Checkliste, -n",
  "speak": "die Checkliste, die Checklisten",
  "en": "checklist",
  "ex": "Kontrollieren Sie Ihren Text mit der Checkliste.",
  "ar": "قائمة الفحص ، قائمة المراجعة"
 },
 {
  "id": "verbessern",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12d",
  "type": "verb",
  "de": "verbessern",
  "speak": "verbessern",
  "en": "to improve / correct",
  "ex": "Was können Sie in Ihrer Geschichte verbessern?",
  "ar": "يُحسّن"
 },
 {
  "id": "verbesserungsvorschlag",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12e",
  "type": "noun",
  "de": "der Verbesserungsvorschlag, \"-e",
  "speak": "der Verbesserungsvorschlag, die Verbesserungsvorschläge",
  "en": "suggestion for improvement",
  "ex": "Hat Ihre Partnerin noch Verbesserungsvorschläge?",
  "ar": "اقتراح للتحسين"
 },
 {
  "id": "textanfang",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12c",
  "type": "noun",
  "de": "der Textanfang, \"-e",
  "speak": "der Textanfang, die Textanfänge",
  "en": "beginning of a text",
  "ex": "Lesen Sie den Textanfang über Katze Lenny.",
  "ar": "بداية النص"
 },
 {
  "id": "satzakzent",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "der Satzakzent, -e",
  "speak": "der Satzakzent, die Satzakzente",
  "en": "sentence stress / intonation",
  "ex": "Wo liegt der Satzakzent in diesem Satz?",
  "ar": "نبرة أو نغمة الجملة"
 },
 {
  "id": "akzent",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9b",
  "type": "noun",
  "de": "der Akzent, -e",
  "speak": "der Akzent, die Akzente",
  "en": "stress / accent",
  "ex": "Jede Wortgruppe hat einen Akzent.",
  "ar": "النبرة ، اللكنة"
 },
 {
  "id": "lebenssituation",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11b",
  "type": "noun",
  "de": "die Lebenssituation, -en",
  "speak": "die Lebenssituation, die Lebenssituationen",
  "en": "life situation",
  "ex": "Wenn ihre Lebenssituation anders ist, möchten viele ein Haustier.",
  "ar": "ظروف الحياة ، الحالة المعيشية"
 },
 {
  "id": "vermutung",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11b",
  "type": "noun",
  "de": "die Vermutung, -en",
  "speak": "die Vermutung, die Vermutungen",
  "en": "guess / assumption",
  "ex": "Kontrollieren Sie Ihre Vermutungen mit dem Lesetext.",
  "ar": "الظن ، التخمين ، الإفتراض"
 }
];
  const PAGE_MAP = {"kb_1a": 42, "kb_1b": 42, "kb_2a": 43, "kb_2b": 43, "kb_3a": 44, "kb_3b": 44, "kb_3c": 44, "kb_4a": 44, "kb_4b": 44, "kb_5a": 45, "kb_5b": 45, "kb_5c": 45, "kb_5d": 45, "kb_5e": 45, "kb_6a": 46, "kb_6b": 46, "kb_6c": 46, "kb_6d": 47, "kb_7a": 47, "kb_7b": 47, "kb_7c": 47, "kb_7d": 47, "kb_8": 47, "kb_9a": 47, "kb_9b": 47, "kb_9c": 47, "kb_10a": 48, "kb_10b": 48, "kb_10c": 48, "kb_10d": 48, "kb_11a": 48, "kb_11b": 48, "kb_11c": 48, "kb_11d": 48, "kb_12a": 49, "kb_12b": 49, "kb_12c": 49, "kb_12d": 49, "kb_12e": 49, "kb_13a": 50, "kb_13b": 50, "kb_14a": 50, "kb_14b": 50, "kb_15a": 50, "kb_15b": 50, "ub_1a": 118, "ub_1b": 118, "ub_2a": 119, "ub_2b": 119, "ub_2c": 119, "ub_3": 120, "ub_4a": 120, "ub_4b": 120, "ub_4c": 120, "ub_4d": 121, "ub_5a": 121, "ub_5b": 121, "ub_5c": 122, "ub_5d": 122, "ub_5e": 122, "ub_6a": 123, "ub_6b": 123, "ub_6c": 123, "ub_7a": 123, "ub_7b": 123, "ub_7c": 123, "ub_7d": 124, "ub_7e": 124, "ub_8a": 124, "ub_8b": 124, "ub_8c": 125, "ub_9a": 125, "ub_9b": 125, "ub_10a": 125, "ub_10b": 125, "ub_11a": 126, "ub_11b": 126, "ub_12a": 126, "ub_12b": 126, "ub_r1": 127, "ub_r2": 127, "ub_r3": 127, "ub_lws": 129};
  const tasksById = {};
  const allTasks = [];
  MODULES.forEach(mod => {
    mod.tasks.forEach(t => { t.moduleId = mod.id; t.moduleShort = mod.short; t.bookPage = PAGE_MAP[t.id] || null; tasksById[t.id] = t; allTasks.push(t); });
  });
  const kbPages = [
 {
  "page": 42,
  "word": "zweiundvierzig",
  "side": "even",
  "topic": "Zusammen leben",
  "tasks": [
   "kb_1a",
   "kb_1b"
  ],
  "img": "assets/kap10_v2/bg/kb42.webp"
 },
 {
  "page": 43,
  "word": "dreiundvierzig",
  "side": "odd",
  "topic": "Zusammen leben",
  "tasks": [
   "kb_2a",
   "kb_2b"
  ],
  "img": "assets/kap10_v2/bg/kb43.webp"
 },
 {
  "page": 44,
  "word": "vierundvierzig",
  "side": "even",
  "topic": "Meine Nachbarn",
  "tasks": [
   "kb_3a",
   "kb_3b",
   "kb_3c",
   "kb_4a",
   "kb_4b"
  ],
  "img": "assets/kap10_v2/bg/kb44.webp"
 },
 {
  "page": 45,
  "word": "fünfundvierzig",
  "side": "odd",
  "topic": "Das Sommerfest",
  "tasks": [
   "kb_5a",
   "kb_5b",
   "kb_5c",
   "kb_5d",
   "kb_5e"
  ],
  "img": "assets/kap10_v2/bg/kb45.webp"
 },
 {
  "page": 46,
  "word": "sechsundvierzig",
  "side": "even",
  "topic": "Zimmer frei!",
  "tasks": [
   "kb_6a",
   "kb_6b",
   "kb_6c"
  ],
  "img": "assets/kap10_v2/bg/kb46.webp"
 },
 {
  "page": 47,
  "word": "siebenundvierzig",
  "side": "odd",
  "topic": "Zimmer frei!",
  "tasks": [
   "kb_6d",
   "kb_7a",
   "kb_7b",
   "kb_7c",
   "kb_7d",
   "kb_8",
   "kb_9a",
   "kb_9b",
   "kb_9c"
  ],
  "img": "assets/kap10_v2/bg/kb47.webp"
 },
 {
  "page": 48,
  "word": "achtundvierzig",
  "side": "even",
  "topic": "Die Deutschen und ihre Haustiere",
  "tasks": [
   "kb_10a",
   "kb_10b",
   "kb_10c",
   "kb_10d",
   "kb_11a",
   "kb_11b",
   "kb_11c",
   "kb_11d"
  ],
  "img": "assets/kap10_v2/bg/kb48.webp"
 },
 {
  "page": 49,
  "word": "neunundvierzig",
  "side": "odd",
  "topic": "Tiergeschichten",
  "tasks": [
   "kb_12a",
   "kb_12b",
   "kb_12c",
   "kb_12d",
   "kb_12e"
  ],
  "img": "assets/kap10_v2/bg/kb49.webp"
 },
 {
  "page": 50,
  "word": "fünfzig",
  "side": "even",
  "topic": "Die Netzwerk-WG",
  "tasks": [
   "kb_13a",
   "kb_13b",
   "kb_14a",
   "kb_14b",
   "kb_15a",
   "kb_15b"
  ],
  "img": "assets/kap10_v2/bg/kb50.webp"
 },
 {
  "page": 51,
  "word": "einundfünfzig",
  "side": "odd",
  "topic": "Kurz und klar",
  "tasks": [],
  "img": "assets/kap10_v2/bg/kb51.webp"
 }
];
  const ubPages = [
 {
  "page": 118,
  "word": "einhundertachtzehn",
  "side": "even",
  "topic": "Zusammen leben",
  "tasks": [
   "ub_1a",
   "ub_1b"
  ],
  "img": "assets/kap10_v2/bg/ub118.webp"
 },
 {
  "page": 119,
  "word": "einhundertneunzehn",
  "side": "odd",
  "topic": "Wohnträume",
  "tasks": [
   "ub_2a",
   "ub_2b",
   "ub_2c"
  ],
  "img": "assets/kap10_v2/bg/ub119.webp"
 },
 {
  "page": 120,
  "word": "einhundertzwanzig",
  "side": "even",
  "topic": "Meine Nachbarn",
  "tasks": [
   "ub_3",
   "ub_4a",
   "ub_4b",
   "ub_4c"
  ],
  "img": "assets/kap10_v2/bg/ub120.webp"
 },
 {
  "page": 121,
  "word": "einhunderteinundzwanzig",
  "side": "odd",
  "topic": "Das Sommerfest",
  "tasks": [
   "ub_4d",
   "ub_5a",
   "ub_5b"
  ],
  "img": "assets/kap10_v2/bg/ub121.webp"
 },
 {
  "page": 122,
  "word": "einhundertzweiundzwanzig",
  "side": "even",
  "topic": "Das Sommerfest",
  "tasks": [
   "ub_5c",
   "ub_5d",
   "ub_5e"
  ],
  "img": "assets/kap10_v2/bg/ub122.webp"
 },
 {
  "page": 123,
  "word": "einhundertdreiundzwanzig",
  "side": "odd",
  "topic": "Zimmer frei!",
  "tasks": [
   "ub_6a",
   "ub_6b",
   "ub_6c",
   "ub_7a",
   "ub_7b",
   "ub_7c"
  ],
  "img": "assets/kap10_v2/bg/ub123.webp"
 },
 {
  "page": 124,
  "word": "einhundertvierundzwanzig",
  "side": "even",
  "topic": "als · Dresden",
  "tasks": [
   "ub_7d",
   "ub_7e",
   "ub_8a",
   "ub_8b"
  ],
  "img": "assets/kap10_v2/bg/ub124.webp"
 },
 {
  "page": 125,
  "word": "einhundertfünfundzwanzig",
  "side": "odd",
  "topic": "Aussprache · Haustiere",
  "tasks": [
   "ub_8c",
   "ub_9a",
   "ub_9b",
   "ub_10a",
   "ub_10b"
  ],
  "img": "assets/kap10_v2/bg/ub125.webp"
 },
 {
  "page": 126,
  "word": "einhundertsechsundzwanzig",
  "side": "even",
  "topic": "Tiergeschichten",
  "tasks": [
   "ub_11a",
   "ub_11b",
   "ub_12a",
   "ub_12b"
  ],
  "img": "assets/kap10_v2/bg/ub126.webp"
 },
 {
  "page": 127,
  "word": "einhundertsiebenundzwanzig",
  "side": "odd",
  "topic": "Das kann ich nach Kapitel 10",
  "tasks": [
   "ub_r1",
   "ub_r2",
   "ub_r3"
  ],
  "img": "assets/kap10_v2/bg/ub127.webp"
 },
 {
  "page": 128,
  "word": "einhundertachtundzwanzig",
  "side": "even",
  "topic": "Lernwortschatz",
  "tasks": [],
  "img": "assets/kap10_v2/bg/ub128.webp"
 },
 {
  "page": 129,
  "word": "einhundertneunundzwanzig",
  "side": "odd",
  "topic": "Lernwortschatz",
  "tasks": [
   "ub_lws"
  ],
  "img": "assets/kap10_v2/bg/ub129.webp"
 }
];
  window.BOOK_CHAPTER_DATA = {
    config: CHAPTER_CONFIG, audioTracks: AUDIO_TRACKS, videoScenes: VIDEO_SCENES,
    grammarCards: GRAMMAR_CARDS, redemittelCards: REDEMITTEL_CARDS, modules: MODULES,
    tasksById, allTasks, vocabData: VOCAB_DATA, onlineExercises: ONLINE_EXERCISES,
    extraMedia: EXTRA_MEDIA, kbPages, ubPages
  };
})();
