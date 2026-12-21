/* Netzwerk neu A2 · Kapitel 6 "Arbeitswelten" — chapter data (v2 engine). Same task ids and storage key as the classic "Kapitel 6.html". */
(() => {
  "use strict";
  const CHAPTER_CONFIG = {
 "nr": 6,
 "title": "Arbeitswelten",
 "storageKey": "netzwerk_interactive_kap6_v1",
 "backupName": "netzwerk_neu_a2_kapitel6_backup.json",
 "mediaSubtitle": "9 Kursbuch-Tracks (MP3 + Transkripte), 11 Übungsbuch-Tracks (MP3 + Transkripte), 2 Netzwerk-WG-Szenen & 1 Redemittelclip",
 "kbAudioTitle": "Kursbuch Audio-Tracks (KB 1.52 – 1.60)",
 "kbAudioSub": "Original Klett Audios direkt integriert · Klick auf Transkript-Zeile liest vor",
 "ubAudioTitle": "Übungsbuch Audio-Tracks (ÜB 1.46 – 1.56)",
 "ubAudioSub": "Original Klett Audios direkt integriert · Klick auf Transkript-Zeile liest vor",
 "videoTitle": "Die Netzwerk-WG (Szenen 14–15) & Redemittelclip R2",
 "kkSub": "Alle Strukturen und Wendungen aus Kursbuch S. 71 & Übungsbuch R1–R3 auf einen Blick",
 "vocabSub": "Offizieller Lernwortschatz (ÜB S. 152–153) & Kapitelwortschatz nach 7 Themenbereichen",
 "canDoItems": [
  {
   "id": "c1",
   "txt": "Ich kann Gespräche über Arbeit und Freizeit verstehen und führen (KB 1–2; ÜB 1–2)."
  },
  {
   "id": "c2",
   "txt": "Ich kann Situationen am Bahnhof beschreiben, Durchsagen verstehen und am Fahrkartenschalter ein Ticket kaufen (KB 3–4; ÜB 3–4)."
  },
  {
   "id": "c3",
   "txt": "Ich kann Informationen über Freizeitangebote verstehen, darüber sprechen und Adjektive nach unbestimmtem Artikel, kein- und mein-/dein- richtig beugen (KB 5–6; ÜB 5–6)."
  },
  {
   "id": "c4",
   "txt": "Ich kann Informationen über Menschen, Berufe und Berufswechsel verstehen sowie Veränderungen mit „werden“ (Präsens, Präteritum, Perfekt) beschreiben (KB 7–9; ÜB 7–9, R2)."
  },
  {
   "id": "c5",
   "txt": "Ich kann Telefongespräche vorbereiten, höflich telefonieren, Nachrichten hinterlassen und m/n am Wortende deutlich aussprechen (KB 10–12; ÜB 10–12, R3)."
  },
  {
   "id": "c6",
   "txt": "Ich kann Texte über die moderne Arbeitswelt erschließen und wichtige Informationen daraus weitergeben (KB 13; ÜB 13)."
  }
 ],
 "coverTopic": "Auftakt: Arbeitswelten",
 "pageImages": true,
 "specialPages": {
  "kurzKlar": {
   "src": "KB",
   "page": 71
  },
  "rueckblick": {
   "src": "UB",
   "page": 151
  },
  "lernwortschatz": {
   "src": "UB",
   "pages": [
    152,
    153
   ]
  }
 }
};
  const AUDIO_TRACKS = {
 "kb_1_52": {
  "id": "kb_1_52",
  "code": "KB 1.52",
  "title": "Ella und Samuel sprechen über ihre Arbeit (KB 2a–b)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-052.mp3",
  "transcript": [
   {
    "sp": "Ella (○)",
    "txt": "Du hast ja noch gar nichts von der Fahrt nach Köln erzählt. Wie war’s mit deiner Klasse?"
   },
   {
    "sp": "Samuel (●)",
    "txt": "Es war anstrengend, aber gut. Ich bin ja gern mit den Schülern unterwegs, es ist so anders als in der Schule. Aber vorher muss man alles organisieren …"
   },
   {
    "sp": "Ella (○)",
    "txt": "Ich weiß, das machst du nicht gern. Du bist lieber in der Klasse."
   },
   {
    "sp": "Samuel (●)",
    "txt": "In der Klasse und draußen. Am liebsten mache ich mit den Schülern Projekte. Das macht ihnen Spaß, sie arbeiten selbst und ich kann sie beraten. Da lernen sie auch am meisten. Aber …"
   },
   {
    "sp": "Ella (○)",
    "txt": "Aber was?"
   },
   {
    "sp": "Samuel (●)",
    "txt": "Die Schule beginnt viel zu früh am Morgen. Um 8:00 Uhr sind die Schüler noch nicht wach. Das ist einfach blöd, für die Schüler und die Lehrer. Aber wenigstens muss ich meistens nicht am Wochenende arbeiten wie du."
   },
   {
    "sp": "Ella (○)",
    "txt": "Na ja, der letzte Monat war schon stressig. Diese Baustelle ist einfach schwierig, aber das Haus muss in drei Monaten fertig sein. Ich muss da die Termine einhalten. Das nervt manchmal, klar, aber es ist einfach so."
   },
   {
    "sp": "Samuel (●)",
    "txt": "Letzten Samstag hast du den ganzen Tag gearbeitet. Das finde ich immer schade."
   },
   {
    "sp": "Ella (○)",
    "txt": "Das passiert nicht oft, das finde ich überhaupt nicht schlimm. Ich kann ja dann an einem anderen Tag später beginnen oder ganz frei machen."
   },
   {
    "sp": "Samuel (●)",
    "txt": "Du schon, aber ich nicht. Wir haben so wenig Zeit zusammen."
   },
   {
    "sp": "Ella (○)",
    "txt": "Wenn dieses Haus fertig ist, dann wird es wieder besser. Und wir haben den Urlaub. Ich kann dieses Jahr drei Wochen am Stück freimachen und habe dann immer noch zwei Wochen in diesem Jahr. Na ja, deine Ferien sind natürlich länger."
   },
   {
    "sp": "Samuel (●)",
    "txt": "Ist ja schon gut. Ich weiß ja, dass alle denken, wir Lehrer haben zu viel Urlaub und Ferien."
   },
   {
    "sp": "Ella (○)",
    "txt": "Egal, ich wollte dich nur ein bisschen ärgern. Und ich mag meinen Job ja, aber ich mag es einfach nicht, wenn ich auf einer Baustelle die Arbeit von anderen kontrollieren muss. Das ist mega stressig, da gibt es oft Probleme. Zu den Behörden gehen und verhandeln, das braucht Zeit und Geduld. Das macht mir eigentlich Spaß."
   },
   {
    "sp": "Samuel (●)",
    "txt": "Du, sag mal, wann …"
   }
  ]
 },
 "kb_1_53": {
  "id": "kb_1_53",
  "code": "KB 1.53",
  "title": "David und Andreas am Bahnhof (KB 3a–b)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-053.mp3",
  "transcript": [
   {
    "sp": "David (○)",
    "txt": "Wir dürfen den Zug nach Wiesbaden nicht verpassen, die Firma Berg ist ein wichtiger Kunde. Hast du die Fahrkarten gekauft?"
   },
   {
    "sp": "Andreas (●)",
    "txt": "Puh, das habe ich komplett vergessen. Ich habe gestern nur an der Präsentation gearbeitet und nicht mehr an die Fahrkarten gedacht."
   },
   {
    "sp": "David (○)",
    "txt": "Du hast doch die App. Kauf schnell die Karten und reservier uns zwei Sitzplätze. Die Züge sind immer sehr voll."
   },
   {
    "sp": "Andreas (●)",
    "txt": "Mist, mein Akku ist fast leer. Komm, wir kaufen sie am Automaten."
   },
   {
    "sp": "David (○)",
    "txt": "Oje, bei den Automaten stehen aber viele Leute."
   },
   {
    "sp": "Andreas (●)",
    "txt": "Schau, am Schalter ist nichts los. Und ich schreibe noch schnell Isa, dass ich heute Abend nicht da bin und erst morgen wieder nach Hause komme. Ich habe es ihr heute Morgen nicht gesagt."
   },
   {
    "sp": "David (○)",
    "txt": "Hast du auch vergessen, wohin wir heute fahren?"
   },
   {
    "sp": "Andreas (●)",
    "txt": "Ich glaube, zur Firma Wiesbaden in Berg."
   },
   {
    "sp": "David (○)",
    "txt": "Haha. Oh, wir sind ja schon dran."
   }
  ]
 },
 "kb_1_54": {
  "id": "kb_1_54",
  "code": "KB 1.54",
  "title": "Fahrkarten kaufen am Schalter (KB 3c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-054.mp3",
  "transcript": [
   {
    "sp": "Schalter (△)",
    "txt": "Guten Morgen."
   },
   {
    "sp": "David (○)",
    "txt": "Guten Morgen, zwei Fahrkarten nach Wiesbaden, bitte."
   },
   {
    "sp": "Schalter (△)",
    "txt": "Gerne. Wann möchten Sie fahren?"
   },
   {
    "sp": "David (○)",
    "txt": "Jetzt gleich, um halb 10."
   },
   {
    "sp": "Schalter (△)",
    "txt": "Der nächste Zug fährt um 9:37 Uhr auf Gleis 5. Einfach oder hin und zurück?"
   },
   {
    "sp": "David (○)",
    "txt": "Hin und zurück, bitte. Fährt der Zug direkt oder müssen wir umsteigen?"
   },
   {
    "sp": "Schalter (△)",
    "txt": "Sie müssen in Mannheim umsteigen, um 11:33 Uhr kommen Sie in Wiesbaden an. Und wann möchten Sie zurückfahren?"
   },
   {
    "sp": "David (○)",
    "txt": "Morgen, am besten so um neun."
   },
   {
    "sp": "Schalter (△)",
    "txt": "9:02 Uhr? Ankunft in Stuttgart 11:08 Uhr, umsteigen in Frankfurt."
   },
   {
    "sp": "David (○)",
    "txt": "Ja, das ist gut."
   },
   {
    "sp": "Schalter (△)",
    "txt": "Möchten Sie auch Plätze reservieren?"
   },
   {
    "sp": "David (○)",
    "txt": "Ja, bitte."
   },
   {
    "sp": "Schalter (△)",
    "txt": "Fahren Sie erste oder zweite Klasse?"
   },
   {
    "sp": "David (○)",
    "txt": "Zweite Klasse."
   },
   {
    "sp": "Schalter (△)",
    "txt": "Wo möchten Sie sitzen? Gang oder Fenster?"
   },
   {
    "sp": "David (○)",
    "txt": "Zwei Plätze nebeneinander, bitte."
   },
   {
    "sp": "Schalter (△)",
    "txt": "Gut. Haben Sie beide eine BahnCard?"
   },
   {
    "sp": "David (○)",
    "txt": "Ich habe keine. Und du, Andreas?"
   },
   {
    "sp": "Andreas (●)",
    "txt": "Ich auch nicht."
   },
   {
    "sp": "Schalter (△)",
    "txt": "Das macht dann 204 Euro für beide. Zahlen Sie mit Kreditkarte?"
   },
   {
    "sp": "David (○)",
    "txt": "Ja, bitte."
   },
   {
    "sp": "Schalter (△)",
    "txt": "Hier sind Ihre Tickets … und der Beleg. Vielen Dank und eine gute Reise."
   },
   {
    "sp": "David (○)",
    "txt": "Danke. Auf Wiedersehen. Jetzt aber schnell zum Zug."
   },
   {
    "sp": "Andreas (●)",
    "txt": "Kein Stress. Wir haben noch drei Minuten."
   }
  ]
 },
 "kb_1_55": {
  "id": "kb_1_55",
  "code": "KB 1.55",
  "title": "Das Abend-Programm in Wiesbaden (KB 5b)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-055.mp3",
  "transcript": [
   {
    "sp": "David (○)",
    "txt": "So, endlich Feierabend."
   },
   {
    "sp": "Andreas (●)",
    "txt": "Das ist doch gut gelaufen heute, oder?"
   },
   {
    "sp": "David (○)",
    "txt": "Ja, ich bin ziemlich zufrieden. Und jetzt gehen wir erst mal zum Hotel."
   },
   {
    "sp": "Andreas (●)",
    "txt": "Ja, find‘ ich gut. Aber schauen wir doch mal, was hier heute Abend so los ist."
   },
   {
    "sp": "David (○)",
    "txt": "Also, was ist los in Wiesbaden … Hier, r(h)eintheater Wiesbaden, Der Besuch der alten Dame."
   },
   {
    "sp": "Andreas (●)",
    "txt": "Hä? Was ist das?"
   },
   {
    "sp": "David (○)",
    "txt": "Wie? Das kennst du nicht? Ein Theaterstück von Friedrich Dürrenmatt. Kennst du den etwa auch nicht?"
   },
   {
    "sp": "Andreas (●)",
    "txt": "Doch, den Namen hab‘ ich schon mal gehört. Aber heute Abend ins Theater? Nee, David, also wirklich nicht. Wir können doch ein bisschen Sport machen. Ich such‘ mal ein Fitness-Studio. Hier, das sieht doch nicht schlecht aus: Fit plus, auch für Tagesgäste, und hier schreiben sie „professionelle Trainer“."
   },
   {
    "sp": "David (○)",
    "txt": "Aber das sagen doch alle Studios. Ich bin wirklich zu müde für Sport. Da mache ich lieber noch ein bisschen Kultur. Wir können doch mal in eine Ausstellung gehen, Deutsche Malerei von Max Ernst bis Gerhard Richter."
   },
   {
    "sp": "Andreas (●)",
    "txt": "Geöffnet von 10 bis 17 Uhr! Die haben schon geschlossen. Hm, dann eher ein Konzert. Ah, hier, schau mal, Konzerte, Musik, Namika und ihre Band. Das klingt gar nicht schlecht. Vielleicht gibt es noch Tickets."
   },
   {
    "sp": "David (○)",
    "txt": "Namika? Nee, die mag ich nicht. Wollen wir nicht einfach nur was essen gehen?"
   },
   {
    "sp": "Andreas (●)",
    "txt": "Na gut, gehen wir erst mal essen. Restaurants gibt‘s ja genug. Und dann gehen wir in einen Club."
   },
   {
    "sp": "David (○)",
    "txt": "Ja, das machen wir. Ich hab‘ auch schon eine Idee."
   }
  ]
 },
 "kb_1_56": {
  "id": "kb_1_56",
  "code": "KB 1.56",
  "title": "Phonetik: m oder n am Wortende? (KB 10a)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-056.mp3",
  "transcript": [
   {
    "sp": "1–7",
    "txt": "einem – ihren – dem – einen – unseren – im – deinem"
   }
  ]
 },
 "kb_1_57": {
  "id": "kb_1_57",
  "code": "KB 1.57",
  "title": "Phonetik: Sätze mit m und n nachsprechen (KB 10b)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-057.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Der Mann von Marlies hilft im Geschäft mit."
   },
   {
    "sp": "2.",
    "txt": "Manchmal fährt Marlies mit dem Auto nach Memmingen."
   },
   {
    "sp": "3.",
    "txt": "Mit seinem neuen Lastwagen fährt Markus in andere Länder."
   },
   {
    "sp": "4.",
    "txt": "Seinen schönen Lastwagen möchte er nicht mehr gegen den alten Job tauschen."
   }
  ]
 },
 "kb_1_58": {
  "id": "kb_1_58",
  "code": "KB 1.58",
  "title": "Telefongespräch 1: Lars Lindner bei Firma IT Perfekt (KB 12a)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-058.mp3",
  "transcript": [
   {
    "sp": "Christina Mönch (○)",
    "txt": "Firma IT Perfekt, mein Name ist Christina Mönch. Was kann ich für Sie tun?"
   },
   {
    "sp": "Lars Lindner (●)",
    "txt": "Äh ja, hallo, kann ich Herrn Weis sprechen?"
   },
   {
    "sp": "Christina Mönch (○)",
    "txt": "Wie ist denn Ihr Name, bitte?"
   },
   {
    "sp": "Lars Lindner (●)",
    "txt": "Lindner, Lars Lindner."
   },
   {
    "sp": "Christina Mönch (○)",
    "txt": "Einen Moment, bitte. Ich verbinde. Tut mir leid, Herr Lindner, Herr Weis ist heute krank."
   },
   {
    "sp": "Lars Lindner (●)",
    "txt": "Ach so."
   },
   {
    "sp": "Christina Mönch (○)",
    "txt": "Kann ich Ihnen vielleicht weiterhelfen?"
   },
   {
    "sp": "Lars Lindner (●)",
    "txt": "Ah ja, also, wir haben hier ein Computerproblem im Laden. Du, Manni, sag mal, was ist noch mal mit den Computern los?"
   },
   {
    "sp": "Manni (△)",
    "txt": "Das Rechnungsprogramm läuft nicht auf den neuen Computern."
   },
   {
    "sp": "Lars Lindner (●)",
    "txt": "Ja, also, das Rechnungsprogramm läuft nicht auf den neuen Computern. Herr Weis hat gesagt, er kommt vorbei, wenn es Probleme gibt. Aber jetzt ist er ja nicht da!"
   },
   {
    "sp": "Christina Mönch (○)",
    "txt": "Gut, dann gebe ich Ihnen jetzt mal die Telefonnummer von einem anderen Kollegen im Außendienst."
   },
   {
    "sp": "Lars Lindner (●)",
    "txt": "Ja, in Ordnung."
   },
   {
    "sp": "Christina Mönch (○)",
    "txt": "Haben Sie etwas zu schreiben?"
   },
   {
    "sp": "Lars Lindner (●)",
    "txt": "Äh, Moment, gleich. So, jetzt."
   },
   {
    "sp": "Christina Mönch (○)",
    "txt": "Also, die Nummer von Herrn Petri ist 0162 – 901 301 492. Er kann sicher auch …"
   },
   {
    "sp": "Lars Lindner (●)",
    "txt": "Ja, ja, hab‘ ich notiert. Also, tschüs."
   },
   {
    "sp": "Christina Mönch (○)",
    "txt": "Wiederhören."
   }
  ]
 },
 "kb_1_59": {
  "id": "kb_1_59",
  "code": "KB 1.59",
  "title": "Telefongespräch 2: Sascha Klein bei Firma IT Perfekt (KB 12a)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-059.mp3",
  "transcript": [
   {
    "sp": "Christina Mönch (○)",
    "txt": "Firma IT Perfekt, mein Name ist Christina Mönch. Was kann ich für Sie tun?"
   },
   {
    "sp": "Sascha Klein (●)",
    "txt": "Ja, guten Tag. Mein Name ist Sascha Klein. Kann ich bitte mit Herrn Weis sprechen?"
   },
   {
    "sp": "Christina Mönch (○)",
    "txt": "Einen Moment, ich verbinde. Tut mir leid, Herr Klein, Herr Weis ist heute krank. Kann ich Ihnen vielleicht weiterhelfen?"
   },
   {
    "sp": "Sascha Klein (●)",
    "txt": "Ja, also gut. Wir haben hier bei uns im Laden ein Problem mit der neuen Computeranlage. Herr Weis hat gesagt, er kann vorbeikommen, wenn es Probleme gibt."
   },
   {
    "sp": "Christina Mönch (○)",
    "txt": "Gut, dann gebe ich Ihnen jetzt mal die Telefonnummer von einem anderen Kollegen im Außendienst. Haben Sie etwas zu schreiben?"
   },
   {
    "sp": "Sascha Klein (●)",
    "txt": "Äh, ja."
   },
   {
    "sp": "Christina Mönch (○)",
    "txt": "Also, die Nummer von Herrn Petri ist 0162 – 901 301 492. Er kann sicher auch noch heute bei Ihnen vorbeikommen und das Problem dann hoffentlich lösen."
   },
   {
    "sp": "Sascha Klein (●)",
    "txt": "Sehr gut. Ich wiederhole noch mal die Nummer: 0162 – 901 301 492."
   },
   {
    "sp": "Christina Mönch (○)",
    "txt": "Ja, genau."
   },
   {
    "sp": "Sascha Klein (●)",
    "txt": "Super, vielen Dank."
   },
   {
    "sp": "Christina Mönch (○)",
    "txt": "Gerne. Auf Wiederhören."
   },
   {
    "sp": "Sascha Klein (●)",
    "txt": "Auf Wiederhören."
   }
  ]
 },
 "kb_1_60": {
  "id": "kb_1_60",
  "code": "KB 1.60",
  "title": "Gut gesagt: Rückmeldung geben (KB 12b)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-060.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Ach so!"
   },
   {
    "sp": "2.",
    "txt": "Ja, in Ordnung."
   },
   {
    "sp": "3.",
    "txt": "Ah, ja."
   },
   {
    "sp": "4.",
    "txt": "Also gut."
   }
  ]
 },
 "ub_1_46": {
  "id": "ub_1_46",
  "code": "ÜB 1.46",
  "title": "Berichte von der Arbeit A: Claudia Span, Polizistin (ÜB 2)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-046.mp3",
  "transcript": [
   {
    "sp": "Claudia Span",
    "txt": "Ich bin Polizistin in einer kleinen Stadt, in Meisenheim. Da kenne ich viele Leute. Das macht die Arbeit manchmal leichter: Man kann besser miteinander reden. Ich muss auch oft in der Nacht arbeiten. Das gehört zu meinem Beruf, aber ich finde es immer anstrengend. Und am Wochenende, da muss ich auch oft arbeiten. Das ist nicht so gut, weil mein Partner immer nur am Wochenende frei hat. Dann fehlt uns die gemeinsame Freizeit, wir können nichts zusammen machen. Die Menschen brauchen die Polizei, wenn es Probleme gibt. Ich finde es schön, wenn ich helfen und das Problem lösen kann. Das ist aber nicht immer möglich."
   }
  ]
 },
 "ub_1_47": {
  "id": "ub_1_47",
  "code": "ÜB 1.47",
  "title": "Berichte von der Arbeit B: Matthias Koch, Taxifahrer (ÜB 2)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-047.mp3",
  "transcript": [
   {
    "sp": "Matthias Koch",
    "txt": "Ich fahre Taxi. Seit fast 20 Jahren bin ich Taxifahrer. Seit fünf Jahren fahre ich nur noch in der Nacht. Das finde ich besser, weil da viel weniger Verkehr in der Stadt ist. Die meisten Kunden wollen einfach nach Hause. Aber manche Kunden erzählen zu viel über private Dinge und Probleme. Das mag ich nicht so gern. Natürlich muss ich auch oft warten. In der Zeit kann ich viel lesen, aber beim Warten verdiene ich auch kein Geld. Zu viel Warten ist dann ein Problem. Ich fahre in meinem Beruf circa 80.000 Kilometer pro Jahr. In meiner Freizeit fahre ich nur Auto, wenn es nicht anders geht. Da fahre ich viel lieber mit dem Fahrrad. Da bin ich draußen und bewege mich. Das tut mir gut."
   }
  ]
 },
 "ub_1_48": {
  "id": "ub_1_48",
  "code": "ÜB 1.48",
  "title": "Vier Durchsagen am Bahnhof und im Bus/Zug (ÜB 3c)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-048.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Liebe Fahrgäste, wir kommen in wenigen Minuten im Hauptbahnhof München auf Gleis 14 an. Dieser Zug fährt weiter nach Stuttgart. Eine Information für Fahrgäste nach Nürnberg: Der Regional Express 4006 nach Nürnberg fährt heute nicht von Gleis 17, sondern von Gleis 24. Vielen Dank!"
   },
   {
    "sp": "2.",
    "txt": "Liebe Fahrgäste, Sie sind im Bus F zum Flughafen. Auf der Strecke gibt es eine Baustelle, deshalb hält der Bus nicht an den Haltestellen Zoo und Sieberstraße. Wenn Sie zum Zoo oder zur Sieberstraße wollen, steigen Sie an der Haltestelle Neudorf in den Bus M um. Nächste Haltestelle: Neuberg West."
   },
   {
    "sp": "3.",
    "txt": "Sehr geehrte Fahrgäste! Wir können Ihnen heute leider keine warmen Gerichte anbieten. Unser Bordrestaurant ist geschlossen, wir haben technische Probleme. Unser Personal bringt Ihnen aber gerne Tee, Kaffee oder Mineralwasser zu Ihren Plätzen. Sie können bei unserem Personal auch Kuchen, Kekse oder Schokolade kaufen. Wir bitten um Ihr Verständnis."
   },
   {
    "sp": "4.",
    "txt": "Eine wichtige Durchsage für alle Fahrgäste nach Köln: Der ICE 1343, planmäßige Abfahrt um 13 Uhr 47, fährt heute nicht. Bitte gehen Sie zu Gleis 12 und nehmen Sie den ICE 1427 um 14 Uhr 13. Achtung, der Regionalzug 134 aus Köln, Ankunft 14:02, ist ca. 15 Minuten verspätet. Wir bitten um Ihr Verständnis."
   }
  ]
 },
 "ub_1_49": {
  "id": "ub_1_49",
  "code": "ÜB 1.49",
  "title": "Interview 1: Vera Lingen, Laborantin (ÜB 7b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-049.mp3",
  "transcript": [
   {
    "sp": "Interviewer (○)",
    "txt": "Immer mehr Menschen wechseln ihren Beruf, weil sie müssen oder weil sie wollen. Wir haben mit vier Personen gesprochen. Frau Lingen, Sie sind Laborantin. Sind Sie zufrieden mit Ihrem Beruf?"
   },
   {
    "sp": "Vera Lingen (●)",
    "txt": "Ja, eigentlich schon. Ich arbeite nur Teilzeit, 25 Stunden pro Woche, denn ich habe einen kleinen Sohn."
   },
   {
    "sp": "Interviewer (○)",
    "txt": "Was gefällt Ihnen an Ihrer Arbeit?"
   },
   {
    "sp": "Vera Lingen (●)",
    "txt": "Ich arbeite in einem neuen Labor mit netten Kolleginnen. Die Labors sind hell und schön. Manchmal gibt es interessante Aufgaben. Aber viele Tests sind immer gleich, das ist ein bisschen langweilig."
   },
   {
    "sp": "Interviewer (○)",
    "txt": "Möchten Sie den Beruf wechseln?"
   },
   {
    "sp": "Vera Lingen (●)",
    "txt": "Ich glaube schon. Ich möchte später wieder ganztags arbeiten und dann muss die Arbeit interessanter sein."
   },
   {
    "sp": "Interviewer (○)",
    "txt": "Haben Sie schon eine Idee?"
   },
   {
    "sp": "Vera Lingen (●)",
    "txt": "Ich habe viele Ideen, zu viele."
   },
   {
    "sp": "Interviewer (○)",
    "txt": "Vielen Dank, Frau Lingen."
   }
  ]
 },
 "ub_1_50": {
  "id": "ub_1_50",
  "code": "ÜB 1.50",
  "title": "Interview 2: Alex Graf, Fahrradkurier (ÜB 7b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-050.mp3",
  "transcript": [
   {
    "sp": "Interviewer (○)",
    "txt": "Jetzt spreche ich mit Herrn Graf. Können Sie sich bitte kurz vorstellen, Herr Graf?"
   },
   {
    "sp": "Alex Graf (●)",
    "txt": "Also, ich heiße Alex Graf und bin Fahrradkurier."
   },
   {
    "sp": "Interviewer (○)",
    "txt": "Ist das nicht anstrengend?"
   },
   {
    "sp": "Alex Graf (●)",
    "txt": "Ja, man muss schon fit sein, wenn man gut verdienen will. Aber ich mache ja jeden Tag Sport bei meiner Arbeit, da brauche ich kein extra Training mehr."
   },
   {
    "sp": "Interviewer (○)",
    "txt": "Wie viele Kilometer fahren Sie an einem Tag?"
   },
   {
    "sp": "Alex Graf (●)",
    "txt": "Zwischen 80 und 100 Kilometer durch die Stadt, das macht im Jahr so 22.000 Kilometer."
   },
   {
    "sp": "Interviewer (○)",
    "txt": "Das ist aber viel."
   },
   {
    "sp": "Alex Graf (●)",
    "txt": "Ja, schon. Ich verdiene ja nur gut, wenn ich viele Fahrten mache. Und ich brauche das Geld."
   },
   {
    "sp": "Interviewer (○)",
    "txt": "Wollen Sie nicht etwas anderes machen?"
   },
   {
    "sp": "Alex Graf (●)",
    "txt": "Ja, das fragen mich immer mehr Leute, weil ich schon ein bisschen älter bin. Wenn ich mal keine Lust mehr habe, dann mache ich etwas anderes. Ich habe eine Ausbildung zum Elektriker. Vielleicht arbeite ich wieder in dem Bereich. Aber wann? Das weiß ich nicht."
   },
   {
    "sp": "Interviewer (○)",
    "txt": "Noch eine letzte Frage: Ist Ihre Arbeit gefährlich?"
   },
   {
    "sp": "Alex Graf (●)",
    "txt": "Na ja, schon ein bisschen, es muss ja immer schnell gehen. Aber ich hatte noch keinen schweren Unfall."
   },
   {
    "sp": "Interviewer (○)",
    "txt": "Toi, toi, toi, dass das so bleibt, Herr Graf. Vielen Dank."
   }
  ]
 },
 "ub_1_51": {
  "id": "ub_1_51",
  "code": "ÜB 1.51",
  "title": "Interview 3: Mila Prokopic, Köchin (ÜB 7b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-051.mp3",
  "transcript": [
   {
    "sp": "Interviewer (○)",
    "txt": "Bei mir ist auch Frau Mila Prokopic. Was machen Sie beruflich, Frau Prokopic?"
   },
   {
    "sp": "Mila Prokopic (●)",
    "txt": "Ich arbeite im Restaurant Adria als Köchin."
   },
   {
    "sp": "Interviewer (○)",
    "txt": "Haben Sie diesen Beruf gelernt?"
   },
   {
    "sp": "Mila Prokopic (●)",
    "txt": "Ja, aber das ist schon mein zweiter Beruf. Zuerst habe ich eine Lehre als Friseurin gemacht und auch 10 Jahre lang als Friseurin gearbeitet. Aber da habe ich sehr schlecht verdient. Und dann habe ich Köchin gelernt."
   },
   {
    "sp": "Interviewer (○)",
    "txt": "Was gefällt Ihnen bei Ihrer Arbeit als Köchin?"
   },
   {
    "sp": "Mila Prokopic (●)",
    "txt": "Ich freue mich, wenn die Gäste einen schönen Abend haben und ihnen das Essen schmeckt."
   },
   {
    "sp": "Interviewer (○)",
    "txt": "Arbeiten Sie gern in Ihrem Restaurant?"
   },
   {
    "sp": "Mila Prokopic (●)",
    "txt": "Ja, sehr gern. Die Chefin ist nett und die Kolleginnen und Kollegen auch. Wir sind einfach ein gutes Team."
   },
   {
    "sp": "Interviewer (○)",
    "txt": "Danke, Frau Prokopic."
   }
  ]
 },
 "ub_1_52": {
  "id": "ub_1_52",
  "code": "ÜB 1.52",
  "title": "Interview 4: Stefan Richter, Lehrer (ÜB 7b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-052.mp3",
  "transcript": [
   {
    "sp": "Interviewer (○)",
    "txt": "Zum Schluss spreche ich noch mit Stefan Richter. Was machen Sie denn beruflich, Herr Richter?"
   },
   {
    "sp": "Stefan Richter (●)",
    "txt": "Ich bin Lehrer an einer Grundschule, seit 5 Jahren."
   },
   {
    "sp": "Interviewer (○)",
    "txt": "Warum sind Sie Lehrer geworden?"
   },
   {
    "sp": "Stefan Richter (●)",
    "txt": "Ganz einfach, ich mag Kinder, ich arbeite sehr gern mit kleinen Kindern. Deshalb bin ich auch an einer Grundschule."
   },
   {
    "sp": "Interviewer (○)",
    "txt": "Wie lange sind Sie denn täglich in der Schule?"
   },
   {
    "sp": "Stefan Richter (●)",
    "txt": "Na ja, ich muss in der Woche 28 Unterrichtsstunden geben. Und ich muss natürlich Texte korrigieren und den Unterricht vorbereiten. Das mache ich manchmal zu Hause, manchmal in der Schule. Nachmittags gebe ich manchmal auch einen Extra-Kurs. In diesem Jahr einen Theaterkurs. Ich bin also an einem Tag circa fünf Stunden in der Schule, an anderen Tagen vielleicht acht Stunden."
   },
   {
    "sp": "Interviewer (○)",
    "txt": "Dann wünsche ich Ihnen weiter viel Spaß bei Ihrer Arbeit, Herr Richter. Vielen Dank."
   }
  ]
 },
 "ub_1_53": {
  "id": "ub_1_53",
  "code": "ÜB 1.53",
  "title": "Aussprache: m oder n am Wortende? (ÜB 10a)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-053.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Frau Hansen muss ihren Kunden bei einem Termin alles erklären."
   },
   {
    "sp": "2.",
    "txt": "Herr Dahlen fährt mit seinem neuen Auto in diesem Jahr nach Husum."
   },
   {
    "sp": "3.",
    "txt": "Frau Klem liebt den warmen Sommer, in den kalten Wintermonaten lebt sie im Süden."
   },
   {
    "sp": "4.",
    "txt": "Selim fährt mit seinem Freund Achim zu seinem Onkel Hassan nach Aachen."
   }
  ]
 },
 "ub_1_54": {
  "id": "ub_1_54",
  "code": "ÜB 1.54",
  "title": "Aussprache: Hören und nachsprechen (ÜB 10b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-054.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Frau Hansen muss ihren Kunden bei einem Termin alles erklären."
   },
   {
    "sp": "2.",
    "txt": "Herr Dahlen fährt mit seinem neuen Auto in diesem Jahr nach Husum."
   },
   {
    "sp": "3.",
    "txt": "Frau Klem liebt den warmen Sommer, in den kalten Wintermonaten lebt sie im Süden."
   },
   {
    "sp": "4.",
    "txt": "Selim fährt mit seinem Freund Achim zu seinem Onkel Hassan nach Aachen."
   }
  ]
 },
 "ub_1_55": {
  "id": "ub_1_55",
  "code": "ÜB 1.55",
  "title": "Telefongespräche mitsprechen (ÜB 12b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-055.mp3",
  "transcript": [
   {
    "sp": "Gespräch 1 (Firma Köhne)",
    "txt": "Firma Köhne, Sie sprechen mit David Achner. Was kann ich für Sie tun? — Frau Wenger ist gerade nicht am Platz. Kann ich etwas ausrichten? — Ab zwei ist sie bestimmt wieder in ihrem Büro. — Aber gern. Also 0224, 83 vierzehn zwölf. Und die Durchwahl ist 42 24. — Gern, Frau Kuhn. Auf Wiederhören."
   },
   {
    "sp": "Gespräch 2 (Buchhandlung Parnass)",
    "txt": "Guten Tag, Buchhandlung Parnass, Rima. — Tut mir leid, Herr Felder ist außer Haus. Möchten Sie eine Nachricht hinterlassen? — Okay, er soll Sie morgen zurückrufen. — Das richte ich gern aus, Herr Nowak."
   }
  ]
 },
 "ub_1_56": {
  "id": "ub_1_56",
  "code": "ÜB 1.56",
  "title": "Rückblick R3: Telefongespräch bei Firma Scholz (ÜB R3)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-056.mp3",
  "transcript": [
   {
    "sp": "Maria Scholz (○)",
    "txt": "Firma Scholz, Maria Scholz am Apparat."
   },
   {
    "sp": "Herr Jeschke (●)",
    "txt": "Guten Tag, hier ist Jeschke."
   },
   {
    "sp": "Maria Scholz (○)",
    "txt": "Guten Tag, Herr Jeschke, was kann ich für Sie tun?"
   },
   {
    "sp": "Herr Jeschke (●)",
    "txt": "Können Sie mich mit Herrn Mendes verbinden?"
   },
   {
    "sp": "Maria Scholz (○)",
    "txt": "Tut mir leid, Herr Mendes ist heute außer Haus."
   },
   {
    "sp": "Herr Jeschke (●)",
    "txt": "Wann ist er denn wieder zu sprechen?"
   },
   {
    "sp": "Maria Scholz (○)",
    "txt": "Sie können ihn morgen ab 9 Uhr erreichen. Kann ich etwas ausrichten?"
   },
   {
    "sp": "Herr Jeschke (●)",
    "txt": "Nein, danke. Aber können Sie mir bitte die Durchwahl geben?"
   },
   {
    "sp": "Maria Scholz (○)",
    "txt": "Ja, gern. Die Durchwahl ist 509."
   },
   {
    "sp": "Herr Jeschke (●)",
    "txt": "Danke schön. Tschüs."
   },
   {
    "sp": "Maria Scholz (○)",
    "txt": "Auf Wiederhören."
   }
  ]
 }
};
  const VIDEO_SCENES = [
 {
  "id": "vid_14",
  "nr": 14,
  "title": "Wann fahren wir? · Szenen 14–15",
  "ref": "KB 14a–b",
  "lines": [
   {
    "sp": "Bea",
    "txt": "Wann fahren wir denn? Am Freitag nach dem Frühstück, oder?"
   },
   {
    "sp": "Anna",
    "txt": "Ja, gut. Buchen wir gleich den Zug? Vielleicht bekommen wir noch einen Sparpreis."
   },
   {
    "sp": "Bea",
    "txt": "Da, Abfahrt 10:55 Uhr, dann sind wir schon um 12:52 Uhr dort. Das geht schnell, ein ICE."
   },
   {
    "sp": "Anna",
    "txt": "Und der Preis?"
   },
   {
    "sp": "Bea",
    "txt": "Moment … 82 Euro 20."
   },
   {
    "sp": "Anna",
    "txt": "Puh, das ist aber teuer. Ist das wenigstens der Preis für hin und zurück?"
   },
   {
    "sp": "Bea",
    "txt": "Nee, das ist nur die Hinfahrt. Und da ist noch nicht mal die Reservierung für einen Sitzplatz dabei. Nein, das ist viel zu teuer."
   },
   {
    "sp": "Anna",
    "txt": "Gibt es nicht das Bayern-Ticket? 32 Euro für zwei Personen."
   },
   {
    "sp": "Bea",
    "txt": "Ja. Ja, aber da dürfen wir nicht mit dem ICE fahren. Ich such mal. Bayernticket für zwei Personen nach Würzburg … Da, Abfahrt 11:00 Uhr, umsteigen in Nürnberg … Ankunft in Würzburg um 14:16 Uhr."
   },
   {
    "sp": "Anna",
    "txt": "Und wir müssen nur einmal umsteigen?"
   },
   {
    "sp": "Bea",
    "txt": "Ja. Das ist doch gut, oder?"
   },
   {
    "sp": "Anna",
    "txt": "Ja, den nehmen wir. Da müssen wir auch nicht reservieren. Mit dem Zug fährt doch kein Mensch."
   },
   {
    "sp": "Bea",
    "txt": "Hoffen wir mal."
   },
   {
    "sp": "Luca",
    "txt": "Wohin fahrt ihr?"
   },
   {
    "sp": "Bea",
    "txt": "Nach Würzburg. Wir machen uns ein schönes langes Wochenende."
   },
   {
    "sp": "Luca",
    "txt": "Gute Idee! Würzburg ist sehr schön."
   },
   {
    "sp": "Anna",
    "txt": "Kennst du Würzburg?"
   },
   {
    "sp": "Luca",
    "txt": "Ja, eine Freundin von mir, Rosalia, wohnt dort. Ich war schon oft dort."
   },
   {
    "sp": "Anna",
    "txt": "Oh, Luca hat eine Freundin in Würzburg …"
   },
   {
    "sp": "Luca",
    "txt": "Ich habe bei Rosalia einen Kurs in Gebärdensprache besucht. Rosalia ist gehörlos, sie hört nichts."
   },
   {
    "sp": "Bea",
    "txt": "Und was bedeutet das?"
   },
   {
    "sp": "Luca",
    "txt": "Ist doch klar! „Rosalia“ und „Gebärdensprache“."
   },
   {
    "sp": "Bea",
    "txt": "Das ist ja interessant."
   },
   {
    "sp": "Luca",
    "txt": "Ja. Ihr könnt sicherlich einen Schnupperkurs bei ihr besuchen."
   },
   {
    "sp": "Anna",
    "txt": "Au ja."
   },
   {
    "sp": "Luca",
    "txt": "Geh doch mal auf www rosalia minus …"
   }
  ],
  "src": "assets/videos/NWn_A2_Film_014-015_UT.mp4",
  "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1055toc20222&type=video&assetPage=70"
 },
 {
  "id": "vid_15",
  "nr": 15,
  "title": "Der Schnupperkurs",
  "ref": "KB 15a–b",
  "lines": [
   {
    "sp": "Anna",
    "txt": "Ich klingel mal."
   },
   {
    "sp": "Bea",
    "txt": "Wie soll das gehen? Rosalia hört ja nichts."
   },
   {
    "sp": "Anna",
    "txt": "Hallo!"
   },
   {
    "sp": "Anna",
    "txt": "Ah, Tee."
   },
   {
    "sp": "Bea",
    "txt": "Tee."
   },
   {
    "sp": "Bea",
    "txt": "Teller."
   },
   {
    "sp": "Anna",
    "txt": "Teller."
   },
   {
    "sp": "Anna",
    "txt": "A, B, C, D, E."
   },
   {
    "sp": "Bea",
    "txt": "F, G, H, I, J."
   },
   {
    "sp": "Anna & Bea",
    "txt": "K, L, M, N, O, P, Q, R, S."
   },
   {
    "sp": "Anna",
    "txt": "T, U, V, W."
   },
   {
    "sp": "Bea",
    "txt": "X, Y, Z."
   },
   {
    "sp": "Anna",
    "txt": "Rosalia. Anna. A – N, ah, Doppel-N, A."
   },
   {
    "sp": "Bea",
    "txt": "Bea."
   },
   {
    "sp": "Anna",
    "txt": "München."
   },
   {
    "sp": "Bea",
    "txt": "Bremen. Ah, ich arbeite in einer Film-Agentur. Film-Agentur."
   },
   {
    "sp": "Anna",
    "txt": "Ich mache ein Praktikum im Ingenieur-Büro. Praktikum. Ingenieur-Büro."
   },
   {
    "sp": "Bea",
    "txt": "Was machst du? Hast du das verstanden?"
   },
   {
    "sp": "Anna",
    "txt": "Okay. Ja."
   },
   {
    "sp": "Rosalia",
    "txt": "Ich bin Industrie-Kauffrau. Ich gebe Bestellungen im Computer ein."
   },
   {
    "sp": "Anna",
    "txt": "Ah, okay. Und wie kommunizierst du mit deinen Kolleginnen und Kollegen?"
   },
   {
    "sp": "Rosalia",
    "txt": "Ich schreibe oder spreche oder telefoniere über Vermittlungsstellen."
   },
   {
    "sp": "Bea",
    "txt": "Vielen Dank."
   },
   {
    "sp": "Anna",
    "txt": "Es war toll!"
   },
   {
    "sp": "Bea & Anna",
    "txt": "Tschüs."
   }
  ],
  "src": "assets/videos/NWn_A2_Film_015_UT.mp4",
  "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1054toc20221&type=video&assetPage=67"
 },
 {
  "id": "vid_16",
  "nr": 16,
  "title": "Das Finger-Alphabet",
  "ref": "KB 16a",
  "lines": [],
  "src": "assets/videos/NWn_A2_Film_016_UT.mp4",
  "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1056toc20223&type=video&assetPage=70"
 },
 {
  "id": "vid_rc6",
  "nr": "R2 (Redemittelclip)",
  "title": "telefonieren",
  "ref": "KB 12b",
  "lines": [
   {
    "sp": "Bea",
    "txt": "Agentur „Immer im Bild“, guten Tag. Sie sprechen mit Bea Kretschmar."
   },
   {
    "sp": "Jan",
    "txt": "Guten Tag, hier ist Jan Pohl. Ich habe eine Frage zu Ihrer Anzeige im Tagblatt."
   },
   {
    "sp": "Bea",
    "txt": "Tut mir leid, Herr Pohl. Da kann ich Ihnen leider nicht helfen. Sie müssen mit Frau Schwarz sprechen."
   },
   {
    "sp": "Jan",
    "txt": "Danke. Können Sie mich mit Frau Schwarz verbinden?"
   },
   {
    "sp": "Bea",
    "txt": "Ja, einen Moment. Tut mir leid, Herr Pohl. Frau Schwarz ist heute unterwegs. Möchten Sie eine Nachricht hinterlassen?"
   },
   {
    "sp": "Jan",
    "txt": "Nein, danke. Ist Frau Schwarz morgen da?"
   },
   {
    "sp": "Bea",
    "txt": "Ja, morgen Vormittag ist sie da. Ich kann Ihnen auch die Durchwahl geben: 77 84."
   },
   {
    "sp": "Jan",
    "txt": "77 84, vielen Dank. Dann rufe ich morgen Vormittag an."
   },
   {
    "sp": "Bea",
    "txt": "Bitte gern. Auf Wiederhören."
   },
   {
    "sp": "Jan",
    "txt": "Auf Wiederhören."
   }
  ],
  "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1062toc20229&type=video&assetPage=68"
 }
];
  const ONLINE_EXERCISES = [
 {
  "id": "ou_1",
  "nr": 1,
  "kbRef": "KB 4b",
  "kbPage": 64,
  "taskId": "kb_4b",
  "title": "Am Fahrkartenschalter",
  "instruction": "Welches Wort passt? Ergänzen Sie.",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k06/",
  "answers": [
   "Zug",
   "Gleis",
   "umsteigen",
   "zurück",
   "reservieren",
   "Fenster"
  ],
  "wordBank": [
   "Fenster",
   "Gleis",
   "Zug",
   "reservieren",
   "umsteigen",
   "zurück"
  ],
  "paragraphs": [
   "Wann fährt der nächste {{0}} nach Bremen?",
   "Von welchem {{1}} fährt er ab?",
   "Muss ich in Hamburg {{2}}?",
   "Hin und {{3}}, bitte.",
   "Ich möchte einen Sitzplatz {{4}}.",
   "Am Gang oder am {{5}}?"
  ]
 },
 {
  "id": "ou_2",
  "nr": 2,
  "kbRef": "KB 5b",
  "kbPage": 65,
  "taskId": "kb_5b",
  "title": "Das Abendprogramm",
  "instruction": "Welches Wort passt? Ergänzen Sie.",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k06/",
  "answers": [
   "Fitness-Studio",
   "Konzert",
   "Restaurant",
   "Theater",
   "Ausstellung"
  ],
  "wordBank": [
   "Ausstellung",
   "Fitness-Studio",
   "Konzert",
   "Restaurant",
   "Theater"
  ],
  "paragraphs": [
   "Dort trainiere ich mit einem Trainer. {{0}}",
   "Eine Band spielt live. {{1}}",
   "Dort esse ich mit Freunden. {{2}}",
   "Auf der Bühne spielen Schauspieler. {{3}}",
   "Dort sehe ich Bilder von Künstlern. {{4}}"
  ]
 },
 {
  "id": "ou_3",
  "nr": 3,
  "kbRef": "KB 5c",
  "kbPage": 65,
  "taskId": "kb_5c",
  "title": "Adjektive im Satz",
  "instruction": "Welches Wort passt? Ergänzen Sie.",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k06/",
  "answers": [
   "bekannter",
   "elegantes",
   "schönen",
   "tollen",
   "professionelle",
   "günstigen",
   "aktuelle"
  ],
  "wordBank": [
   "aktuelle",
   "bekannter",
   "elegantes",
   "günstigen",
   "professionelle",
   "schönen",
   "tollen"
  ],
  "paragraphs": [
   "Das ist ein {{0}} Klassiker.",
   "Wir suchen ein {{1}} Restaurant.",
   "Ich wünsche dir einen {{2}} Abend.",
   "Wir hören Musik von einer {{3}} Band.",
   "Hier arbeiten {{4}} Trainer.",
   "Es gibt Karten zu {{5}} Preisen.",
   "Wo finde ich {{6}} Informationen?"
  ]
 },
 {
  "id": "ou_4",
  "nr": 4,
  "kbRef": "KB 8b",
  "kbPage": 67,
  "taskId": "kb_8b",
  "title": "Formen von werden",
  "instruction": "Welches Wort passt? Ergänzen Sie.",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k06/",
  "answers": [
   "werde",
   "wirst",
   "wird",
   "werdet",
   "werden",
   "wurde",
   "geworden"
  ],
  "wordBank": [
   "geworden",
   "werde",
   "werden",
   "werdet",
   "wird",
   "wirst",
   "wurde"
  ],
  "paragraphs": [
   "Ich {{0}} bald dreißig.",
   "Wann {{1}} du fertig?",
   "Er {{2}} Onkel.",
   "Ihr {{3}} immer besser.",
   "Meine Geschwister {{4}} Ärzte.",
   "Marlies {{5}} damals arbeitslos.",
   "Markus ist Fernfahrer {{6}}."
  ]
 }
];
  const EXTRA_MEDIA = {
 "clipsOverview": [
  {
   "vidId": "vid_14",
   "label": "Video 14",
   "title": "Wann fahren wir? · Szenen 14–15",
   "kbRef": "KB 3c · 14a–b",
   "src": "KB",
   "page": 64,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1053toc20220&type=video&assetPage=64",
   "duration": "02:26"
  },
  {
   "vidId": "vid_15",
   "label": "Video 15",
   "title": "Der Schnupperkurs",
   "kbRef": "KB 9a · 15a–b",
   "src": "KB",
   "page": 67,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1054toc20221&type=video&assetPage=67",
   "duration": "04:38"
  },
  {
   "vidId": "vid_14",
   "label": "Video 14–15",
   "title": "Wann fahren wir? · Der Schnupperkurs",
   "kbRef": "KB 14–15",
   "src": "KB",
   "page": 70,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1055toc20222&type=video&assetPage=70",
   "duration": "06:55"
  },
  {
   "vidId": "vid_16",
   "label": "Video 16",
   "title": "Das Finger-Alphabet",
   "kbRef": "KB 16a",
   "src": "KB",
   "page": 70,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1056toc20223&type=video&assetPage=70",
   "duration": "01:00"
  },
  {
   "vidId": "vid_rc6",
   "label": "Redemittel-Clip 02",
   "title": "telefonieren",
   "kbRef": "KB 12b",
   "src": "KB",
   "page": 68,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1062toc20229&type=video&assetPage=68",
   "duration": "01:11",
   "inPdf": true
  }
 ],
 "wortschatzModules": [
  {
   "id": "ws_1950toc20181",
   "title": "Wortschatz üben · KB 1a",
   "detail": "Klett Flipquiz auf Allango",
   "src": "KB",
   "page": 62,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1950toc20181&type=html&assetPage=62"
  },
  {
   "id": "ws_1958toc20189",
   "title": "Wortschatz üben · ÜB 3a",
   "detail": "Klett Flipquiz auf Allango",
   "src": "UB",
   "page": 143,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1958toc20189&type=html&assetPage=143"
  }
 ],
 "klettDecks": [],
 "verlagsliste": {
  "title": "Arbeitswelten",
  "subtitle": "Onlineübungen 1–4",
  "linkTitle": "KB 4b · 5b · 5c · 8b",
  "linkUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k06/",
  "allangoListUrl": "https://www.allango.net/lists/detail/allango/a4666033-1703-4cb9-8151-fa7593f23ebe?shared=true"
 }
};
  const GRAMMAR_CARDS = {
 "g_adj_unbest": {
  "id": "g_adj_unbest",
  "title": "1. Adjektive nach dem unbestimmten Artikel",
  "subtitle": "KB S. 65 & S. 71 — Nominativ, Akkusativ, Dativ + Plural",
  "headers": [
   "Kasus",
   "der (mask.)",
   "das (neutr.)",
   "die (fem.)",
   "die (Plural ohne Artikel)"
  ],
  "rows": [
   [
    "Nominativ",
    "ein schöner Abend",
    "ein aktuelles Thema",
    "eine große Sängerin",
    "günstige Preise"
   ],
   [
    "Akkusativ",
    "einen schönen Abend",
    "ein aktuelles Thema",
    "eine große Sängerin",
    "günstige Preise"
   ],
   [
    "Dativ",
    "einem schönen Abend",
    "einem aktuellen Thema",
    "einer großen Sängerin",
    "günstigen Preisen"
   ]
  ],
  "notes": [
   "Im Nominativ und Akkusativ sieht man das Genus direkt an der Adjektivendung (-er / -es / -e), außer beim maskulinen Akkusativ (einen schönen).",
   "Im Dativ steht im Singular immer -en (einem schönen, einer großen) und im Plural ebenfalls -en (günstigen Preisen)."
  ],
  "anhang": [
   {
    "page": 165,
    "img": "assets/kap6_v2/anhang/Anhang_S165.webp"
   }
  ]
 },
 "g_adj_kein_poss": {
  "id": "g_adj_kein_poss",
  "title": "2. Adjektive nach kein- und mein-, dein-, ...",
  "subtitle": "KB S. 71 · ÜB S. 146 — Possessivartikel & Negationsartikel",
  "headers": [
   "Numerus",
   "Regel",
   "Beispielsatz"
  ],
  "rows": [
   [
    "Singular",
    "wie nach dem unbestimmten Artikel",
    "Das ist ein / kein / sein schönes Restaurant. · Hast du meinen kurzen Text gelesen?"
   ],
   [
    "Plural",
    "nach einem Artikelwort immer -en",
    "Das sind die / keine / unsere günstigen Preise. · Im Wagen sind keine freien Plätze mehr."
   ]
  ],
  "notes": [
   "Merke für den Plural: ohne Artikelwort (günstige Preise), aber mit Artikelwort (keine/meine/die günstigen Preise) immer -en!"
  ],
  "anhang": [
   {
    "page": 164,
    "img": "assets/kap6_v2/anhang/Anhang_S164.webp"
   },
   {
    "page": 165,
    "img": "assets/kap6_v2/anhang/Anhang_S165.webp"
   }
  ]
 },
 "g_werden": {
  "id": "g_werden",
  "title": "3. Das Verb „werden“ (Formen & Verwendung)",
  "subtitle": "KB S. 67 & S. 71 — Präsens, Präteritum & Perfekt",
  "headers": [
   "Person",
   "Präsens",
   "Präteritum",
   "Perfekt (mit sein!)"
  ],
  "rows": [
   [
    "ich",
    "werde",
    "wurde",
    "bin geworden"
   ],
   [
    "du",
    "wirst",
    "wurdest",
    "bist geworden"
   ],
   [
    "er / es / sie",
    "wird",
    "wurde",
    "ist geworden"
   ],
   [
    "wir",
    "werden",
    "wurden",
    "sind geworden"
   ],
   [
    "ihr",
    "werdet",
    "wurdet",
    "seid geworden"
   ],
   [
    "sie / Sie",
    "werden",
    "wurden",
    "sind geworden"
   ]
  ],
  "notes": [
   "Verwendung 1 · werden + Nomen: Er wird Fernfahrer.",
   "Verwendung 2 · werden + Adjektiv: Sie wird arbeitslos. / Es wird kälter.",
   "Verwendung 3 · werden + Altersangabe: Sie wird 45 (Jahre alt)."
  ],
  "anhang": [
   {
    "page": 161,
    "img": "assets/kap6_v2/anhang/Anhang_S161.webp"
   }
  ]
 }
};
  const REDEMITTEL_CARDS = {
 "r_schalter": {
  "id": "r_schalter",
  "title": "1. Ein Gespräch am Fahrkartenschalter führen (KB 4b, S. 71)",
  "groups": [
   {
    "h": "Fahrgast",
    "list": [
     "Wann fährt der nächste Zug nach …?",
     "Eine Fahrkarte nach …, bitte.",
     "Jetzt. / Morgen Mittag. / Am 12. vormittags.",
     "Einfach, bitte. / Hin und zurück.",
     "Muss ich umsteigen?",
     "Wann komme ich in … an?",
     "Zweite. / Zweite Klasse.",
     "Ja, am Gang/Fenster, bitte. / Bitte zwei Plätze nebeneinander.",
     "Ja, hier ist sie. / Nein.",
     "Was kostet die Fahrkarte nach …?"
    ]
   },
   {
    "h": "Bahn-Mitarbeiter/in",
    "list": [
     "Der nächste Zug fährt um … von Gleis …",
     "Wann möchten Sie fahren?",
     "Einfach oder hin und zurück?",
     "Ja, Sie müssen in … umsteigen. / Nein, der Zug fährt direkt nach …",
     "Sie kommen um … an. / Ankunft ist um …",
     "Möchten Sie erste oder zweite Klasse fahren?",
     "Möchten Sie einen Platz reservieren? / Wo möchten Sie sitzen: Gang oder Fenster?",
     "Haben Sie eine BahnCard?",
     "… Euro. / Das macht … Euro."
    ]
   }
  ]
 },
 "r_telefon": {
  "id": "r_telefon",
  "title": "2. Telefonieren & Rückmeldung geben (KB 12b, S. 71)",
  "groups": [
   {
    "h": "Anrufer/in",
    "list": [
     "Kann ich bitte mit Herrn/Frau … sprechen?",
     "Können Sie mich bitte mit Herrn/Frau … verbinden?",
     "Kann ich eine Nachricht für Herrn/Frau … hinterlassen?",
     "Können Sie mir bitte die Durchwahl geben?",
     "Mit wem kann ich denn sprechen?"
    ]
   },
   {
    "h": "Firma",
    "list": [
     "Herr/Frau … ist gerade nicht am Platz.",
     "Herr/Frau … ist unterwegs / außer Haus.",
     "Möchten Sie eine Nachricht hinterlassen?",
     "Können Sie später noch einmal anrufen?",
     "Kann Herr/Frau … Sie zurückrufen?",
     "Die Durchwahl ist …",
     "Ich gebe Ihnen die Nummer von …"
    ]
   },
   {
    "h": "Gut gesagt: Rückmeldung geben (KB 12b)",
    "list": [
     "Ach so!",
     "Ja, in Ordnung.",
     "Ah, ja.",
     "Also gut."
    ]
   }
  ]
 },
 "r_abend": {
  "id": "r_abend",
  "title": "3. Freizeitangebote, Berufe & Entscheidungen kommentieren (KB 6, 7c, 9a)",
  "groups": [
   {
    "h": "Tipps am Kursort erfragen (KB 6)",
    "list": [
     "Wo ist …? / Ich suche …",
     "Kannst du mir … empfehlen?",
     "Gibt es hier …? / Kennst du …?"
    ]
   },
   {
    "h": "Berufe & Entscheidungen kommentieren (KB 7c, 9a)",
    "list": [
     "Ich finde komisch/super/…, dass …",
     "Ich kann gut/nicht verstehen, wenn …",
     "Ich denke, das ist eine/keine gute Entscheidung.",
     "Ich wollte schon immer … werden. Ich finde den Beruf toll, weil …"
    ]
   }
  ]
 }
};
  const MODULES = [
 {
  "id": "mod1",
  "short": "1. Arbeitsalltag",
  "title": "Modul 1 · Arbeitswelten: Einstieg & Arbeitsalltag (KB S. 62–63 · ÜB S. 142)",
  "sub": "Über Arbeit und Freizeit sprechen, Tätigkeiten zuordnen & Berichte verstehen",
  "tasks": [
   {
    "id": "kb_1a",
    "source": "KB",
    "badge": "KB 1a",
    "title": "Was machen Ella und Samuel? Welche Berufe haben sie?",
    "instruction": "Betrachten Sie alle 12 Bilder aus der Woche von Ella und Samuel. Beschreiben Sie, was beide tun und welche Berufe sie haben.",
    "images": [
     {
      "src": "assets/kap6/kb_1a_sa.webp",
      "caption": "Ella · SA 10:00",
      "size": "sm"
     },
     {
      "src": "assets/kap6/kb_1a_so.webp",
      "caption": "Ella · SO 20:00",
      "size": "sm"
     },
     {
      "src": "assets/kap6/kb_1a_mo.webp",
      "caption": "Ella · MO 08:00",
      "size": "sm"
     },
     {
      "src": "assets/kap6/kb_1a_di.webp",
      "caption": "Ella · DI 22:00",
      "size": "sm"
     },
     {
      "src": "assets/kap6/kb_1a_mi.webp",
      "caption": "Ella · MI 18:00",
      "size": "sm"
     },
     {
      "src": "assets/kap6/kb_1a_fr.webp",
      "caption": "Ella · FR 17:00",
      "size": "sm"
     },
     {
      "src": "assets/kap6/kb_1a_fruehstueck.webp",
      "caption": "Samuel · Frühstück",
      "size": "sm"
     },
     {
      "src": "assets/kap6/kb_1a_korrigieren.webp",
      "caption": "Samuel · Hefte korrigieren",
      "size": "sm"
     },
     {
      "src": "assets/kap6/kb_1a_klasse.webp",
      "caption": "Samuel · Unterricht",
      "size": "sm"
     },
     {
      "src": "assets/kap6/kb_1a_kneipe.webp",
      "caption": "Samuel · Kneipe",
      "size": "sm"
     },
     {
      "src": "assets/kap6/kb_1a_koeln.webp",
      "caption": "Samuel · Klassenfahrt Köln",
      "size": "sm"
     },
     {
      "src": "assets/kap6/kb_1a_tuer.webp",
      "caption": "Samuel · Nach Hause",
      "size": "sm"
     }
    ],
    "type": "writing",
    "promptText": "Ella ist Architektin. Am Samstag arbeitet sie auf der Baustelle ...\nSamuel ist Lehrer. Er ...",
    "solutionText": "KB 1a:\n• Ella (Architektin): Sie arbeitet auf der Baustelle und baut ein Haus, isst mit Freunden, geht morgens ins Bad, kommt zu spät in die Bar, arbeitet am Computer im Büro, trainiert mit dem Fahrrad / fährt Rad.\n• Samuel (Lehrer): Er frühstückt, korrigiert Arbeiten/Aufgaben, unterrichtet, trinkt ein Bier in der Kneipe, macht mit den Schülern eine Klassenfahrt (nach Köln), kommt nach Hause und schließt die Tür auf."
   },
   {
    "id": "kb_1b",
    "source": "KB",
    "badge": "KB 1b",
    "title": "Zu welchem Tag passen die Nachrichten?",
    "instruction": "Ordnen Sie den sechs Zeitpunkten aus Ellas Woche die passende SMS-Nachricht (1–6) zu.",
    "type": "book-two-col",
    "options": [
     "1",
     "2",
     "3",
     "4",
     "5",
     "6"
    ],
    "rightCol": [
     {
      "k": "1",
      "txt": "Kann leider nicht kommen, muss noch korrigieren. Das muss heute fertig werden. Euch einen schönen Abend!"
     },
     {
      "k": "2",
      "txt": "Das ist eine Baustelle! 😠 Hier klappt gar nichts. Denke, dass ich am späten Nachmittag zu Hause bin. Bis dann!"
     },
     {
      "k": "3",
      "txt": "Bin schon auf der Rückfahrt. Das neue Fahrrad ist super! Freu mich auf ein schönes Wochenende mit dir! Habe keine Arbeit mit nach Hause genommen."
     },
     {
      "k": "4",
      "txt": "Wann kommst du? Beeil dich, wir warten. Dein Bier wird warm."
     },
     {
      "k": "5",
      "txt": "Guten Morgen! Bin heute bis 5 in der Schule."
     },
     {
      "k": "6",
      "txt": "Wie läuft’s in Köln? Kein Ärger mit den Schülern? Bin noch im Büro, viel Arbeit auf meiner Lieblingsbaustelle. 😊"
     }
    ],
    "items": [
     {
      "q": "SA 10:00",
      "ans": "2"
     },
     {
      "q": "SO 20:00",
      "ans": "1"
     },
     {
      "q": "MO 08:00",
      "ans": "5"
     },
     {
      "q": "DI 22:00",
      "ans": "4"
     },
     {
      "q": "MI 18:00",
      "ans": "6"
     },
     {
      "q": "FR 17:00",
      "ans": "3"
     }
    ],
    "solutionText": "KB 1b Reihenfolge: SA 10:00 → 2 · SO 20:00 → 1 · MO 08:00 → 5 · DI 22:00 → 4 · MI 18:00 → 6 · FR 17:00 → 3 (2 – 1 – 5 – 4 – 6 – 3)."
   },
   {
    "id": "kb_2a",
    "source": "KB",
    "badge": "KB 2a · 🎧 1.52",
    "title": "Welche Tätigkeit passt zu wem? (Ella oder Samuel)",
    "audioId": "kb_1_52",
    "instruction": "Hören Sie das Gespräch von Ella und Samuel (Track 1.52) und ordnen Sie jede Tätigkeit E (Ella) oder S (Samuel) zu.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "E (Ella)",
     "S (Samuel)"
    ],
    "rows": [
     {
      "label": "1. Projekte machen",
      "ans": "S (Samuel)"
     },
     {
      "label": "2. viel am Wochenende arbeiten",
      "ans": "E (Ella)"
     },
     {
      "label": "3. Dinge organisieren",
      "ans": "S (Samuel)"
     },
     {
      "label": "4. Termine einhalten",
      "ans": "E (Ella)"
     },
     {
      "label": "5. andere kontrollieren",
      "ans": "E (Ella)"
     },
     {
      "label": "6. andere beraten",
      "ans": "S (Samuel)"
     },
     {
      "label": "7. morgens früh beginnen",
      "ans": "S (Samuel)"
     },
     {
      "label": "8. zu Behörden gehen",
      "ans": "E (Ella)"
     }
    ],
    "solutionText": "KB 2a: S (Samuel): 1, 3, 6, 7 · E (Ella): 2, 4, 5, 8."
   },
   {
    "id": "kb_2b",
    "source": "KB",
    "badge": "KB 2b · 🎧 1.52",
    "title": "Was machen Ella und Samuel gern (+), was nicht gern (-)?",
    "audioId": "kb_1_52",
    "instruction": "Hören Sie Track 1.52 noch einmal und entscheiden Sie für alle 8 Tätigkeiten: gern (+) oder nicht gern (-)?",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "+",
     "-"
    ],
    "rows": [
     {
      "label": "1. Projekte machen (Samuel)",
      "ans": "+"
     },
     {
      "label": "2. viel am Wochenende arbeiten (Ella)",
      "ans": "+"
     },
     {
      "label": "3. Dinge organisieren (Samuel)",
      "ans": "-"
     },
     {
      "label": "4. Termine einhalten (Ella)",
      "ans": "-"
     },
     {
      "label": "5. andere kontrollieren (Ella)",
      "ans": "-"
     },
     {
      "label": "6. andere beraten (Samuel)",
      "ans": "+"
     },
     {
      "label": "7. morgens früh beginnen (Samuel)",
      "ans": "-"
     },
     {
      "label": "8. zu Behörden gehen (Ella)",
      "ans": "+"
     }
    ],
    "solutionText": "KB 2b:\n• Samuel macht gern Projekte (+) und berät andere gern (+). Er organisiert nicht gern Dinge (-) und beginnt nicht gern morgens früh (-).\n• Ella arbeitet gern / findet es nicht schlimm am Wochenende (+), geht gern zu Behörden (+). Sie mag es nicht gern, dass sie Termine einhalten (-) und andere kontrollieren (-) muss."
   },
   {
    "id": "kb_2c",
    "source": "KB",
    "badge": "KB 2c",
    "title": "Welche Tätigkeiten machen Sie gern (+), welche nicht gern (-)?",
    "instruction": "Notieren Sie mindestens fünf Tätigkeiten aus Ihrem Alltag oder Beruf mit + (gern) und - (nicht gern).",
    "type": "writing",
    "promptText": "+ Vokabeln lernen, mit Freunden sprechen, ...\n- Mails schreiben, früh aufstehen, ...",
    "solutionText": "KB 2c Beispiel: + Projekte planen, im Team arbeiten, neue Kunden beraten · - lange Protokolle schreiben, Überstunden machen, früh aufstehen."
   },
   {
    "id": "ub_1a",
    "source": "ÜB",
    "badge": "ÜB 1a",
    "title": "Die Woche von Ella und Samuel: Arbeit oder Freizeit?",
    "images": [
     {
      "src": "assets/kap6/ub_1a_arbeit.webp",
      "caption": "Arbeit",
      "size": "sm"
     },
     {
      "src": "assets/kap6/ub_1a_freizeit.webp",
      "caption": "Freizeit",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\"><strong>Wortkasten:</strong> das Abendessen · die Tests von Schülern · eine Baustelle · Rad · in einer Besprechung · mit Freunden in eine Kneipe · mit Schülern einen Ausflug · am Wochenende | gehen · kochen · kontrollieren · korrigieren · später aufstehen · machen · fahren · sein</div>",
    "instruction": "Ordnen Sie die acht Ausdrücke den Bereichen „Arbeit“ oder „Freizeit“ zu.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "Arbeit",
     "Freizeit"
    ],
    "rows": [
     {
      "label": "1. die Tests von Schülern korrigieren (Beispiel)",
      "ans": "Arbeit"
     },
     {
      "label": "2. eine Baustelle kontrollieren",
      "ans": "Arbeit"
     },
     {
      "label": "3. in einer Besprechung sein",
      "ans": "Arbeit"
     },
     {
      "label": "4. mit Schülern einen Ausflug machen",
      "ans": "Arbeit"
     },
     {
      "label": "5. das Abendessen kochen",
      "ans": "Freizeit"
     },
     {
      "label": "6. Rad fahren",
      "ans": "Freizeit"
     },
     {
      "label": "7. mit Freunden in eine Kneipe gehen",
      "ans": "Freizeit"
     },
     {
      "label": "8. am Wochenende später aufstehen",
      "ans": "Freizeit"
     }
    ],
    "solutionText": "ÜB 1a:\n• Arbeit: die Tests von Schülern korrigieren, eine Baustelle kontrollieren, in einer Besprechung sein, mit Schülern einen Ausflug machen.\n• Freizeit: das Abendessen kochen, Rad fahren, mit Freunden in eine Kneipe gehen, am Wochenende später aufstehen."
   },
   {
    "id": "ub_1b",
    "source": "ÜB",
    "badge": "ÜB 1b",
    "title": "Was sagen die Personen über ihre Arbeit?",
    "instruction": "Ordnen Sie die Aussagen 1–5 den passenden Fortsetzungen A–E zu.",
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
      "txt": "Ich kann das auch nach der Arbeit nicht vergessen. Ich muss eine neue Stelle suchen."
     },
     {
      "k": "B",
      "txt": "Das mag ich nicht. Nach der Arbeit sind nur Familie und Freunde wichtig."
     },
     {
      "k": "C",
      "txt": "Das Wochenende brauche ich für mich und meine Freunde."
     },
     {
      "k": "D",
      "txt": "Aber man verdient leider sehr wenig. Schade."
     },
     {
      "k": "E",
      "txt": "Ich habe dann in der nächsten Woche ein paar Tage frei, wenn alle anderen arbeiten."
     }
    ],
    "items": [
     {
      "q": "1. Montagmorgen bis Freitagmittag: Das ist meine Arbeitswoche.",
      "ans": "C"
     },
     {
      "q": "2. Ich muss oft am Wochenende arbeiten. Aber das ist mir egal.",
      "ans": "E"
     },
     {
      "q": "3. Ein paar Freunde sprechen auch in der Freizeit immer von der Arbeit.",
      "ans": "B"
     },
     {
      "q": "4. Ich arbeite sehr gern in meinem Beruf, die Arbeit macht mir Spaß.",
      "ans": "D"
     },
     {
      "q": "5. Mein Beruf gefällt mir, aber ich habe immer Probleme mit dem Chef.",
      "ans": "A"
     }
    ],
    "solutionText": "ÜB 1b: 1 C · 2 E · 3 B · 4 D · 5 A."
   },
   {
    "id": "ub_2",
    "source": "ÜB",
    "badge": "ÜB 2 · 🎧 1.46–47",
    "title": "Zwei Personen berichten von ihrer Arbeit (+ / -)",
    "audioId": "ub_1_46",
    "audioId2": "ub_1_47",
    "instruction": "Hören Sie Claudia Span (1.46) und Matthias Koch (1.47). Was finden sie gut (+), was nicht (-)?",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "+",
     "-"
    ],
    "rows": [
     {
      "label": "A1. Frau Span arbeitet in einer kleinen Stadt.",
      "ans": "+"
     },
     {
      "label": "A2. Sie arbeitet oft in der Nacht.",
      "ans": "-"
     },
     {
      "label": "A3. Sie arbeitet auch oft am Wochenende.",
      "ans": "-"
     },
     {
      "label": "A4. Die Menschen brauchen die Polizei, wenn es Probleme gibt.",
      "ans": "+"
     },
     {
      "label": "B5. Herr Koch arbeitet in der Nacht.",
      "ans": "+"
     },
     {
      "label": "B6. Einige Kunden reden gern und erzählen viel.",
      "ans": "-"
     },
     {
      "label": "B7. Herr Koch muss oft warten.",
      "ans": "-"
     },
     {
      "label": "B8. In seiner Freizeit fährt er mit dem Fahrrad.",
      "ans": "+"
     }
    ],
    "solutionText": "ÜB 2: A (Claudia Span): 1 +, 2 -, 3 -, 4 + · B (Matthias Koch): 5 +, 6 -, 7 -, 8 +.",
    "audioIds": [
     "ub_1_46",
     "ub_1_47"
    ]
   }
  ]
 },
 {
  "id": "mod2",
  "short": "2. Auf Geschäftsreise",
  "title": "Modul 2 · Auf Geschäftsreise: Bahnhof & Fahrkartenschalter (KB S. 64 · ÜB S. 143–145)",
  "sub": "Situationen am Bahnhof beschreiben, Durchsagen verstehen & Fahrkarten kaufen",
  "tasks": [
   {
    "id": "kb_3a",
    "source": "KB",
    "badge": "KB 3a · 🎧 1.53",
    "title": "David und Andreas: Wo sind sie und was wollen sie machen?",
    "audioId": "kb_1_53",
    "instruction": "Hören Sie Track 1.53 und wählen Sie die richtigen Antworten aus.",
    "type": "choice",
    "items": [
     {
      "q": "1. Wo sind David und Andreas?",
      "opts": [
       "Am Bahnhof.",
       "Im Büro bei der Firma Berg.",
       "Im Zug nach Frankfurt."
      ],
      "ans": "Am Bahnhof."
     },
     {
      "q": "2. Was wollen sie machen?",
      "opts": [
       "Sie wollen eine Fahrkarte für den Zug nach Wiesbaden kaufen und Sitzplätze reservieren.",
       "Sie wollen ihr Handy am Automaten aufladen.",
       "Sie wollen einen Flug nach Wiesbaden buchen."
      ],
      "ans": "Sie wollen eine Fahrkarte für den Zug nach Wiesbaden kaufen und Sitzplätze reservieren."
     }
    ],
    "solutionText": "KB 3a: David und Andreas sind am Bahnhof; sie wollen eine Fahrkarte für den Zug nach Wiesbaden kaufen und Sitzplätze reservieren."
   },
   {
    "id": "kb_3b",
    "source": "KB",
    "badge": "KB 3b · 🎧 1.53",
    "title": "Nachricht an Isa ergänzen",
    "audioId": "kb_1_53",
    "instruction": "Hören Sie das Gespräch (Track 1.53) noch einmal und ergänzen Sie Andreas’ Nachricht an Isa.",
    "type": "book-flow",
    "flowParts": [
     "Isa, ich kann ",
     {
      "num": "(1)",
      "blank": 0
     },
     " leider nicht kommen, ich muss mit David nach Wiesbaden ",
     {
      "num": "(2)",
      "blank": 1
     },
     ". Wichtige ",
     {
      "num": "(3)",
      "blank": 2
     },
     "! Ich komme ",
     {
      "num": "(4)",
      "blank": 3
     },
     " zurück und rufe dich an. Tut mir leid, Andreas"
    ],
    "items": [
     {
      "ans": "heute Abend"
     },
     {
      "ans": "fahren"
     },
     {
      "ans": "Präsentation",
      "alt": [
       "Kunden",
       "Firma",
       "Präsentation/Kunden/Firma"
      ]
     },
     {
      "ans": "morgen"
     }
    ],
    "solutionText": "KB 3b: 1 heute Abend · 2 fahren · 3 Präsentation / Kunden / Firma · 4 morgen."
   },
   {
    "id": "kb_3c",
    "source": "KB",
    "badge": "KB 3c · 🎧 1.54",
    "title": "Fahrkarten kaufen: Richtig oder falsch?",
    "audioId": "kb_1_54",
    "images": [
     {
      "src": "assets/kap6/kb_3c_schalter.webp",
      "caption": "KB 3c · David und Andreas am Fahrkartenschalter",
      "size": "md"
     }
    ],
    "instruction": "Hören Sie das Gespräch am Schalter (Track 1.54). Entscheiden Sie: richtig oder falsch? (Korrigieren Sie falsche Sätze im Kopf/in den Hinweisen.)",
    "type": "tf",
    "items": [
     {
      "q": "1. David und Andreas wollen Fahrkarten für die Hin- und Rückfahrt kaufen.",
      "ans": "richtig"
     },
     {
      "q": "2. Sie müssen heute in Frankfurt umsteigen.",
      "ans": "falsch"
     },
     {
      "q": "3. In Wiesbaden kommen sie um kurz nach halb zwölf an.",
      "ans": "richtig"
     },
     {
      "q": "4. David hat eine BahnCard.",
      "ans": "falsch"
     },
     {
      "q": "5. David bezahlt die Fahrkarten für beide.",
      "ans": "richtig"
     }
    ],
    "solutionText": "KB 3c: richtig: 1, 3, 5 · falsch: 2 (Sie müssen heute in Mannheim umsteigen; in Frankfurt erst auf der Rückfahrt), 4 (David und Andreas haben beide keine BahnCard)."
   },
   {
    "id": "kb_4a",
    "source": "KB",
    "badge": "KB 4a",
    "title": "Mit dem Zug nach ... (Zugverbindung recherchieren)",
    "instruction": "Wählen Sie zwei Städte in Deutschland, Österreich oder der Schweiz und notieren Sie Zugverbindung, Umstiege, Fahrzeit und Preis.",
    "type": "writing",
    "promptText": "Strecke: z. B. München – Wien\nAbfahrt: ... | Ankunft: ... | Umsteigen in: ... | Preis: ...",
    "solutionText": "KB 4a Beispiel: München Hbf ab 09:28 (RJX 63, direkt) → Wien Hbf an 13:30 · 2. Klasse ab ca. 39,90 € Sparpreis."
   },
   {
    "id": "kb_4b",
    "source": "KB",
    "badge": "KB 4b",
    "title": "Am Fahrkartenschalter: Ein Gespräch schreiben",
    "redemittelId": "r_schalter",
    "instruction": "Schreiben Sie ein Gespräch am Fahrkartenschalter mit Ihren Informationen aus 4a. Nutzen Sie die Redemittel.",
    "stimulusHtml": "<div class=\"two-col-ref\">\n        <div><strong>Fahrgast:</strong> Wann fährt der nächste Zug nach …? · Eine Fahrkarte nach …, bitte. · Einfach / Hin und zurück. · Muss ich umsteigen? · Wann komme ich an? · Zweite Klasse, Fenster/Gang, zwei Plätze nebeneinander. · Was kostet die Fahrkarte?</div>\n        <div><strong>Bahn-Mitarbeiter/in:</strong> Der nächste Zug fährt um … von Gleis … · Einfach oder hin und zurück? · Sie müssen in … umsteigen / fährt direkt. · Erste oder zweite Klasse? · Platz reservieren? Gang oder Fenster? · Haben Sie eine BahnCard? · Das macht … Euro.</div>\n      </div>",
    "type": "writing",
    "promptText": "Bahn-Mitarbeiter/in: Guten Tag! Was kann ich für Sie tun?\nFahrgast: Guten Tag, ...",
    "solutionText": "KB 4b Musterdialog:\nMitarbeiter/in: Guten Tag! Was kann ich für Sie tun?\nFahrgast: Eine Fahrkarte nach Wien, bitte. Wann fährt der nächste Zug?\nMitarbeiter/in: Um 11:30 Uhr von Gleis 7. Einfach oder hin und zurück?\nFahrgast: Hin und zurück, zweite Klasse. Muss ich umsteigen?\nMitarbeiter/in: Nein, der Zug fährt direkt. Möchten Sie einen Platz reservieren? Gang oder Fenster?\nFahrgast: Ja, am Fenster, bitte. Was kostet das?\nMitarbeiter/in: Haben Sie eine BahnCard?\nFahrgast: Nein.\nMitarbeiter/in: Das macht dann 98 Euro."
   },
   {
    "id": "ub_3a",
    "source": "ÜB",
    "badge": "ÜB 3a",
    "title": "In der Bahnhofshalle: Wörter 1–7 im Bild zuordnen",
    "images": [
     {
      "src": "assets/kap6/ub_3a_bahnhof.webp",
      "caption": "ÜB 3a · In der Bahnhofshalle (7 grüne Kästchen)",
      "size": "lg"
     }
    ],
    "instruction": "Sehen Sie das Bild an und ordnen Sie jedem der sieben Wörter (1–7) die richtige Position im Bild zu.",
    "type": "book-two-col",
    "options": [
     "1",
     "2",
     "3",
     "4",
     "5",
     "6",
     "7"
    ],
    "rightCol": [
     {
      "k": "1",
      "txt": "die Fahrkarte"
     },
     {
      "k": "2",
      "txt": "das Gepäck"
     },
     {
      "k": "3",
      "txt": "der Koffer"
     },
     {
      "k": "4",
      "txt": "der Zug / die Bahn"
     },
     {
      "k": "5",
      "txt": "das Schild"
     },
     {
      "k": "6",
      "txt": "der Fahrgast"
     },
     {
      "k": "7",
      "txt": "der Schaffner / die Schaffnerin"
     }
    ],
    "items": [
     {
      "q": "Kästchen oben auf der Anzeigetafel (Reisezentrum / Ausgang):",
      "ans": "5"
     },
     {
      "q": "Kästchen am Gleis 9 (auf dem Fahrzeug):",
      "ans": "4"
     },
     {
      "q": "Kästchen zwischen Gleis 8 und 7 (links, Person mit Fragezeichen):",
      "ans": "6"
     },
     {
      "q": "Kästchen zwischen Gleis 8 und 7 (rechts, Person mit Mütze/Uniform):",
      "ans": "7"
     },
     {
      "q": "Kästchen unten links (bei der Frau mit Ticket in der Hand):",
      "ans": "1"
     },
     {
      "q": "Kästchen unten Mitte (neben dem großen Rollkoffer):",
      "ans": "3"
     },
     {
      "q": "Kästchen unten rechts (auf dem Gepäckwagen):",
      "ans": "2"
     }
    ],
    "solutionText": "ÜB 3a: oben Tafel = 5 (das Schild) · Gleis 9 = 4 (der Zug / die Bahn) · Gleis 8/7 links = 6 (der Fahrgast) · Gleis 8/7 rechts = 7 (der Schaffner / die Schaffnerin) · unten links = 1 (die Fahrkarte) · unten Mitte = 3 (der Koffer) · unten rechts = 2 (das Gepäck)."
   },
   {
    "id": "ub_3b",
    "source": "ÜB",
    "badge": "ÜB 3b",
    "title": "Sätze über die Bahnhofshalle schreiben",
    "instruction": "Schreiben Sie vollständige Sätze mit den Wörtern. Beginnen Sie jeden Satz mit den unterstrichenen Wörtern.",
    "exampleLine": "1. fahren / mit der Bahn / viele Leute → Viele Leute fahren mit der Bahn.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. ein Mann (Start) / eine Fahrkarte / am Schalter / kaufen: ",
      "ans": "Ein Mann kauft am Schalter eine Fahrkarte.",
      "alt": [
       "Ein Mann kauft eine Fahrkarte am Schalter.",
       "Ein Mann kauft am Schalter eine Fahrkarte",
       "Ein Mann kauft eine Fahrkarte am Schalter"
      ]
     },
     {
      "pre": "3. hinter dem Mann am Schalter (Start) / warten / eine Frau: ",
      "ans": "Hinter dem Mann am Schalter wartet eine Frau.",
      "alt": [
       "Hinter dem Mann am Schalter wartet eine Frau"
      ]
     },
     {
      "pre": "4. auf den Stühlen (Start) / ein paar Personen / sitzen / warten / und: ",
      "ans": "Auf den Stühlen sitzen ein paar Personen und warten.",
      "alt": [
       "Auf den Stühlen sitzen ein paar Personen und warten"
      ]
     },
     {
      "pre": "5. ein Mann (Start) / einen Rucksack / tragen: ",
      "ans": "Ein Mann trägt einen Rucksack.",
      "alt": [
       "Ein Mann trägt einen Rucksack"
      ]
     },
     {
      "pre": "6. links (Start) / eine Frau / sehen / auf den Fahrplan: ",
      "ans": "Links sieht eine Frau auf den Fahrplan.",
      "alt": [
       "Links sieht eine Frau auf den Fahrplan"
      ]
     },
     {
      "pre": "7. rechts (Start) / etwas / auf dem Stadtplan / zwei Personen / suchen: ",
      "ans": "Rechts suchen zwei Personen etwas auf dem Stadtplan.",
      "alt": [
       "Rechts suchen zwei Personen auf dem Stadtplan etwas.",
       "Rechts suchen zwei Personen etwas auf dem Stadtplan"
      ]
     }
    ],
    "solutionText": "ÜB 3b:\n2. Ein Mann kauft am Schalter eine Fahrkarte. / Ein Mann kauft eine Fahrkarte am Schalter.\n3. Hinter dem Mann am Schalter wartet eine Frau.\n4. Auf den Stühlen sitzen ein paar Personen und warten.\n5. Ein Mann trägt einen Rucksack.\n6. Links sieht eine Frau auf den Fahrplan.\n7. Rechts suchen zwei Personen etwas auf dem Stadtplan."
   },
   {
    "id": "ub_3c",
    "source": "ÜB",
    "badge": "ÜB 3c · 🎧 1.48",
    "title": "Vier Durchsagen verstehen",
    "audioId": "ub_1_48",
    "instruction": "Hören Sie die vier Durchsagen (Track ÜB 1.48). Was ist richtig: a, b oder c?",
    "type": "choice",
    "items": [
     {
      "q": "1. Wo fährt der Zug nach Nürnberg ab?",
      "opts": [
       "a Auf Gleis 14.",
       "b Auf Gleis 17.",
       "c Auf Gleis 24."
      ],
      "ans": "c Auf Gleis 24."
     },
     {
      "q": "2. Wo muss man zum Zoo umsteigen?",
      "opts": [
       "a An der Haltestelle Flughafen.",
       "b An der Haltestelle Neudorf.",
       "c An der Haltestelle Neuberg West."
      ],
      "ans": "b An der Haltestelle Neudorf."
     },
     {
      "q": "3. Was gibt es in diesem Zug nicht?",
      "opts": [
       "a Kalte und warme Getränke.",
       "b Süßigkeiten.",
       "c Warmes Essen."
      ],
      "ans": "c Warmes Essen."
     },
     {
      "q": "4. Welchen Zug sollen die Fahrgäste nach Köln nehmen?",
      "opts": [
       "a Den ICE 1343.",
       "b Den ICE 1427.",
       "c Den Regionalzug 134."
      ],
      "ans": "b Den ICE 1427."
     }
    ],
    "solutionText": "ÜB 3c: 1 c (Gleis 24) · 2 b (Neudorf) · 3 c (Warmes Essen) · 4 b (Den ICE 1427)."
   },
   {
    "id": "ub_4a",
    "source": "ÜB",
    "badge": "ÜB 4a",
    "title": "Am Fahrkartenschalter: Was passt zusammen?",
    "redemittelId": "r_schalter",
    "instruction": "Ordnen Sie den Sätzen 1–5 die passenden Antworten A–E zu.",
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
      "txt": "● Wo möchten Sie sitzen: Gang oder Fenster?"
     },
     {
      "k": "B",
      "txt": "○ Hin und zurück, bitte."
     },
     {
      "k": "C",
      "txt": "● Um 15:22 Uhr von Gleis 3."
     },
     {
      "k": "D",
      "txt": "● Um 20:50 Uhr sind Sie dort."
     },
     {
      "k": "E",
      "txt": "● Ja, bei der Hinfahrt in Hamburg und bei der Rückfahrt in Hannover."
     }
    ],
    "items": [
     {
      "q": "1. ○ Wann fährt der nächste Zug nach Bremen?",
      "ans": "C"
     },
     {
      "q": "2. ○ Wann komme ich in Bremen an?",
      "ans": "D"
     },
     {
      "q": "3. ● Einfach oder hin und zurück?",
      "ans": "B"
     },
     {
      "q": "4. ○ Muss ich umsteigen?",
      "ans": "E"
     },
     {
      "q": "5. ○ Ich möchte einen Sitzplatz reservieren.",
      "ans": "A"
     }
    ],
    "solutionText": "ÜB 4a: 1 C · 2 D · 3 B · 4 E · 5 A."
   },
   {
    "id": "ub_4b",
    "source": "ÜB",
    "badge": "ÜB 4b",
    "title": "Reiseverbindung und Reservierung lesen",
    "instruction": "Lesen Sie die Reiseverbindung (Hinfahrt am 21.06. & Rückfahrt am 24.06.) und beantworten Sie alle Fragen.",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\">\n        <strong>Ihre Reiseverbindung und Reservierung Hinfahrt am 21.06.</strong><br>\n        • Berlin Hbf (tief) ab 12:38 (Gl. 7) → Hamburg Hbf an 14:21 (Gl. 8) | ICE 802 | 1 Sitzplatz, Wg. 7, Pl. 61, Fenster<br>\n        • Hamburg Hbf ab 14:50 (Gl. 14) → Bremen Hbf an 15:46 (Gl. 9) | IC 2407<br><br>\n        <strong>Ihre Reiseverbindung und Reservierung Rückfahrt am 24.06.</strong><br>\n        • Bremen Hbf ab 16:09 (Gl. 1) → Hannover Hbf an 17:13 (Gl. 10) | IC 2433<br>\n        • Hannover Hbf ab 17:31 (Gl. 9) → Berlin Hbf (tief) an 19:05 (Gl. 5) | ICE 651 | 1 Sitzplatz, Wg. 6, Pl. 71, Gang<br><br>\n        <em>Abkürzungen:</em> Hbf = Hauptbahnhof · Wg. = Wagen · Pl. = Platz\n      </div>",
    "type": "cloze",
    "items": [
     {
      "pre": "Hinfahrt — 1. Wohin fährt die Person?",
      "ans": "nach Bremen",
      "alt": [
       "Bremen"
      ]
     },
     {
      "pre": "Hinfahrt — 2. Wann fährt der Zug ab?",
      "ans": "12:38",
      "alt": [
       "12:38 Uhr",
       "um 12:38 Uhr",
       "12.38"
      ]
     },
     {
      "pre": "Hinfahrt — 3. Wann kommt die Person an?",
      "ans": "15:46",
      "alt": [
       "15:46 Uhr",
       "um 15:46 Uhr",
       "15.46"
      ]
     },
     {
      "pre": "Hinfahrt — 4. Welchen Sitzplatz hat die Person?",
      "ans": "Wg. 7, Pl. 61, Fenster",
      "alt": [
       "Wagen 7, Platz 61, Fenster",
       "Wg 7, Pl 61, Fenster"
      ]
     },
     {
      "pre": "Hinfahrt — 5. Muss die Person umsteigen? Wenn ja, wo?",
      "ans": "Ja, in Hamburg",
      "alt": [
       "Hamburg",
       "in Hamburg",
       "Ja, Hamburg"
      ]
     },
     {
      "pre": "Rückfahrt — 1. Wohin fährt die Person?",
      "ans": "nach Berlin",
      "alt": [
       "Berlin"
      ]
     },
     {
      "pre": "Rückfahrt — 2. Wann fährt der Zug ab?",
      "ans": "16:09",
      "alt": [
       "16:09 Uhr",
       "um 16:09 Uhr",
       "16.09"
      ]
     },
     {
      "pre": "Rückfahrt — 3. Wann kommt die Person an?",
      "ans": "19:05",
      "alt": [
       "19:05 Uhr",
       "um 19:05 Uhr",
       "19.05"
      ]
     },
     {
      "pre": "Rückfahrt — 4. Welchen Sitzplatz hat die Person?",
      "ans": "Wg. 6, Pl. 71, Gang",
      "alt": [
       "Wagen 6, Platz 71, Gang",
       "Wg 6, Pl 71, Gang"
      ]
     },
     {
      "pre": "Rückfahrt — 5. Muss die Person umsteigen? Wenn ja, wo?",
      "ans": "Ja, in Hannover",
      "alt": [
       "Hannover",
       "in Hannover",
       "Ja, Hannover"
      ]
     }
    ],
    "solutionText": "ÜB 4b:\n• Hinfahrt: 1. nach Bremen · 2. 12:38 · 3. 15:46 · 4. Wg. 7, Pl. 61, Fenster · 5. (Ja, in) Hamburg.\n• Rückfahrt: 1. nach Berlin · 2. 16:09 · 3. 19:05 · 4. Wg. 6, Pl. 71, Gang · 5. (Ja, in) Hannover."
   },
   {
    "id": "ub_4c",
    "source": "ÜB",
    "badge": "ÜB 4c",
    "title": "Rollenspiel am Fahrkartenschalter (Dresden / Frankfurt)",
    "redemittelId": "r_schalter",
    "instruction": "Wählen Sie Situation 1 (Dresden) oder Situation 2 (Frankfurt) und schreiben Sie das Gespräch zwischen Fahrgast und Bahn-Mitarbeiter/in.",
    "stimulusHtml": "<div class=\"two-col-ref\">\n        <div><strong>1A (Fahrgast):</strong> Samstagnachmittag nach Dresden; Preis &amp; Verbindung (direkt / mit Umsteigen?) erfragen; gern am Fenster sitzen.<br><strong>1B (Bahn-Mitarbeiter/in):</strong> Züge nach Dresden um 15:10, 16:10, 17:10 Uhr; Umsteigen in Leipzig; Reservierungswünsche fragen; einfach 69,- €.</div>\n        <div><strong>2A (Bahn-Mitarbeiter/in):</strong> Züge nach Frankfurt um 18:20, 18:50, 19:20 Uhr; direkt (nicht umsteigen); Reservierungswünsche fragen; einfach 45,- €.<br><strong>2B (Fahrgast):</strong> Mittwoch nach 18 Uhr nach Frankfurt; Preis &amp; Umsteigen erfragen; gern am Gang sitzen.</div>\n      </div>",
    "type": "writing",
    "promptText": "Fahrgast: Guten Tag, ich möchte am ...\nBahn-Mitarbeiter/in: Gern! Es gibt Züge um ...",
    "solutionText": "ÜB 4c Musterdialog (Dresden): Fahrgast: Ich möchte am Samstagnachmittag nach Dresden fahren. Wann fahren die Züge und muss ich umsteigen? — Bahn: Es fahren Züge um 15:10, 16:10 und 17:10 Uhr, Sie müssen in Leipzig umsteigen. Eine einfache Fahrkarte kostet 69 Euro. Möchten Sie einen Platz reservieren? — Fahrgast: Ja, gern am Fenster, bitte."
   }
  ]
 },
 {
  "id": "mod3",
  "short": "3. Abend-Programm & Adjektive",
  "title": "Modul 3 · Das Abend-Programm & Adjektive nach unbestimmtem Artikel (KB S. 65 · ÜB S. 145–147)",
  "sub": "Freizeitangebote vergleichen, Adjektivendungen (ein-, kein-, mein-) im Nom./Akk./Dat.",
  "tasks": [
   {
    "id": "kb_5a",
    "source": "KB",
    "badge": "KB 5a",
    "title": "Ein Abend in Wiesbaden: Angebote den Kategorien zuordnen",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\">\n        <strong>Willkommen in Wiesbaden! — Hier finden Sie aktuelle Informationen über das Stadtprogramm</strong><br>\n        <strong>[A] NAMIKA IN WIESBADEN:</strong> Die Musikerin kommt mit einer tollen Band und mit einem neuen Album. Erleben Sie eine große Sängerin mit ihren neuen Liedern. (www.musik-baden.de)<br>\n        <strong>[B] Trattoria Callas:</strong> Sie suchen ein elegantes Restaurant für einen schönen Abend? Dann sind Sie bei uns genau richtig. Trattoria Callas am Luisenplatz 45.<br>\n        <strong>[C] Fit plus:</strong> Ein modernes Studio wartet mit günstigen Preisen auf Sie! Auch Tagesgäste sind willkommen. Professionelle Trainer/innen erwarten Sie! täglich geöffnet, auch an Feiertagen.<br>\n        <strong>[D] Friedrich Dürrenmatt: Der Besuch der alten Dame:</strong> Ein bekannter Klassiker mit einem aktuellen Thema kommt auf die Bühne! Das r(h)eintheater lädt zu einem schönen Abend ein. 20:00 Uhr, Tickets 17 Euro, Ermäßigung für Schüler und Studenten.\n      </div>",
    "instruction": "Welche Angebote (A, B, C, D oder – für kein Angebot) gibt es zu den fünf Kategorien?",
    "type": "book-pair-2col",
    "wordBank": [
     "A",
     "B",
     "C",
     "D",
     "–"
    ],
    "items": [
     {
      "pre": "Essen und Trinken:",
      "post": "",
      "ans": "B"
     },
     {
      "pre": "Sport:",
      "post": "",
      "ans": "C"
     },
     {
      "pre": "Theater:",
      "post": "",
      "ans": "D"
     },
     {
      "pre": "Museum:",
      "post": "",
      "ans": "–",
      "alt": [
       "-",
       "kein Angebot"
      ]
     },
     {
      "pre": "Konzert:",
      "post": "",
      "ans": "A"
     }
    ],
    "solutionText": "KB 5a: Essen und Trinken: B · Sport: C · Theater: D · Museum: – (ein Angebot für einen Museumsbesuch gibt es nicht) · Konzert: A."
   },
   {
    "id": "kb_5b",
    "source": "KB",
    "badge": "KB 5b · 🎧 1.55",
    "title": "Was möchten David und Andreas machen? Wofür entscheiden sie sich?",
    "audioId": "kb_1_55",
    "instruction": "Hören Sie das Gespräch (Track 1.55) und ergänzen Sie die Wünsche und die Entscheidung.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. David möchte:",
      "ans": "Theater, Ausstellung",
      "alt": [
       "Theater und Ausstellung",
       "ins Theater, in eine Ausstellung",
       "Theater, Ausstellung (Kultur)"
      ]
     },
     {
      "pre": "2. Andreas möchte:",
      "ans": "Fitness-Studio, Konzert",
      "alt": [
       "Fitnessstudio, Konzert",
       "Sport, Konzert",
       "Fitness-Studio und Konzert"
      ]
     },
     {
      "pre": "3. Sie entscheiden sich für:",
      "ans": "ein Restaurant",
      "alt": [
       "essen gehen",
       "Restaurant",
       "ein Restaurant (und danach in einen Club)"
      ]
     }
    ],
    "solutionText": "KB 5b: David: Theater, Ausstellung · Andreas: Fitness-Studio, Konzert. Sie entscheiden sich für ein Restaurant (und danach einen Club)."
   },
   {
    "id": "kb_5c",
    "source": "KB",
    "badge": "KB 5c",
    "title": "Grammatik entdecken: Adjektive nach dem unbestimmten Artikel",
    "grammarId": "g_adj_unbest",
    "instruction": "Lesen Sie die Anzeigen in 5a noch einmal und ergänzen Sie die fehlenden Adjektivendungen in der Tabelle.",
    "type": "book-flow",
    "flowParts": [
     "Nominativ:  der: ein bekannt",
     {
      "num": "(1)",
      "blank": 0
     },
     " Klassiker · das: ein modern",
     {
      "num": "(2)",
      "blank": 1
     },
     " Studio · die: eine große Sängerin · Pl.: professionell",
     {
      "num": "(3)",
      "blank": 2
     },
     " Trainer\n\n",
     "Akkusativ:  der: einen schön",
     {
      "num": "(4)",
      "blank": 3
     },
     " Abend · das: ein elegant",
     {
      "num": "(5)",
      "blank": 4
     },
     " Restaurant · die: eine groß",
     {
      "num": "(6)",
      "blank": 5
     },
     " Sängerin · Pl.: aktuell",
     {
      "num": "(7)",
      "blank": 6
     },
     " Informationen\n\n",
     "Dativ:  der: einem schön",
     {
      "num": "(8)",
      "blank": 7
     },
     " Abend · das: einem aktuell",
     {
      "num": "(9)",
      "blank": 8
     },
     " Thema · die: einer toll",
     {
      "num": "(10)",
      "blank": 9
     },
     " Band · Pl.: günstig",
     {
      "num": "(11)",
      "blank": 10
     },
     " Preisen"
    ],
    "items": [
     {
      "ans": "er",
      "alt": [
       "bekannter"
      ]
     },
     {
      "ans": "es",
      "alt": [
       "modernes"
      ]
     },
     {
      "ans": "e",
      "alt": [
       "professionelle"
      ]
     },
     {
      "ans": "en",
      "alt": [
       "schönen"
      ]
     },
     {
      "ans": "es",
      "alt": [
       "elegantes"
      ]
     },
     {
      "ans": "e",
      "alt": [
       "große"
      ]
     },
     {
      "ans": "e",
      "alt": [
       "aktuelle"
      ]
     },
     {
      "ans": "en",
      "alt": [
       "schönen"
      ]
     },
     {
      "ans": "en",
      "alt": [
       "aktuellen"
      ]
     },
     {
      "ans": "en",
      "alt": [
       "tollen"
      ]
     },
     {
      "ans": "en",
      "alt": [
       "günstigen"
      ]
     }
    ],
    "solutionText": "KB 5c:\n• Nominativ: ein bekannter Klassiker · ein modernes Studio · eine große Sängerin · professionelle Trainer\n• Akkusativ: einen schönen Abend · ein elegantes Restaurant · eine große Sängerin · aktuelle Informationen\n• Dativ: einem schönen Abend · einem aktuellen Thema · einer tollen Band · günstigen Preisen"
   },
   {
    "id": "kb_6",
    "source": "KB",
    "badge": "KB 6",
    "title": "Was gibt es an Ihrem Kursort? Fragen und antworten",
    "redemittelId": "r_abend",
    "instruction": "Schreiben Sie kurze Dialoge über Restaurants, Museen, Kneipen, Theater oder Cafés an Ihrem Kursort.",
    "stimulusHtml": "<div class=\"note-box\"><strong>Hilfen:</strong> Wo ist …? | Ich suche … | Kannst du mir … empfehlen? | Gibt es hier …? | Kennst du …?<br><em>Adjektive:</em> gut, interessant, schön, preiswert, gemütlich, bekannt, modern, toll, fantastisch, elegant</div>",
    "type": "writing",
    "promptText": "A: Ich suche ein gemütliches Café. Kannst du mir eines empfehlen?\nB: Ja, ...",
    "solutionText": "KB 6 Beispiel: A: Ich suche ein preiswertes Restaurant. Kannst du mir eines empfehlen? — B: Ja, ich kenne ein tolles Restaurant im Zentrum: das „Max & Moritz“. Es gibt dort sehr gutes Essen und eine gemütliche Atmosphäre."
   },
   {
    "id": "ub_5a",
    "source": "ÜB",
    "badge": "ÜB 5a",
    "title": "Ein paar Tage Urlaub in Berlin: Welcher Kasus ist das?",
    "grammarId": "g_adj_unbest",
    "instruction": "Achten Sie auf die markierten Ausdrücke 1–11 im Gespräch und bestimmen Sie den Kasus: N (Nominativ), A (Akkusativ) oder D (Dativ).",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\">\n        ○ Ihr habt doch (1) <u>einen kurzen Urlaub</u> in Berlin gemacht? Erzähl mal.<br>\n        ● Also, wir waren vier Tage dort, (2) <u>in einem gemütlichen Hotel</u>. Es ist sehr ruhig und liegt (3) <u>neben einer alten Brücke</u>. Unter der Brücke ist (4) <u>eine beliebte Bar</u>, dort waren wir jeden Abend.<br>\n        ○ Und was habt ihr sonst noch gemacht?<br>\n        ● Am Freitag sind wir (5) <u>zu einem großen Markt</u> gegangen. Ich habe (6) <u>wunderbare Sachen</u> gesehen. Aber leider zu teuer!<br>\n        ○ Ich war in Hamburg (7) <u>auf einem tollen Markt</u> und habe eine Lampe gekauft.<br>\n        ● Wir haben auch (8) <u>eine coole Stadtrundfahrt</u> gemacht, (9) <u>mit einem kleinen Auto</u>, einem Trabi. Das war super!<br>\n        ○ Habt ihr auch (10) <u>ein interessantes Museum</u> besucht?<br>\n        ● Nein, aber das ist (11) <u>ein guter Grund</u> für die nächste Reise nach Berlin.\n      </div>",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "N",
     "A",
     "D"
    ],
    "rows": [
     {
      "label": "(1) einen kurzen Urlaub",
      "ans": "A"
     },
     {
      "label": "(2) in einem gemütlichen Hotel",
      "ans": "D"
     },
     {
      "label": "(3) neben einer alten Brücke",
      "ans": "D"
     },
     {
      "label": "(4) eine beliebte Bar",
      "ans": "N"
     },
     {
      "label": "(5) zu einem großen Markt",
      "ans": "D"
     },
     {
      "label": "(6) wunderbare Sachen",
      "ans": "A"
     },
     {
      "label": "(7) auf einem tollen Markt",
      "ans": "D"
     },
     {
      "label": "(8) eine coole Stadtrundfahrt",
      "ans": "A"
     },
     {
      "label": "(9) mit einem kleinen Auto",
      "ans": "D"
     },
     {
      "label": "(10) ein interessantes Museum",
      "ans": "A"
     },
     {
      "label": "(11) ein guter Grund",
      "ans": "N"
     }
    ],
    "solutionText": "ÜB 5a: 1 A, 2 D, 3 D, 4 N, 5 D, 6 A, 7 D, 8 A, 9 D, 10 A, 11 N."
   },
   {
    "id": "ub_5b",
    "source": "ÜB",
    "badge": "ÜB 5b",
    "title": "In Leipzig: Richtige Adjektivendung wählen",
    "grammarId": "g_adj_unbest",
    "sideImg": {
     "src": "assets/kap6/ub_5b_leipzig.webp",
     "caption": "ÜB 5b · Thomaskirche in Leipzig"
    },
    "instruction": "Lesen Sie den Bericht über Leipzig und wählen Sie bei (1)–(9) jeweils die richtige Form.",
    "type": "book-inline-choice",
    "dialogueLines": [
     {
      "sp": "Text",
      "parts": [
       "Meine Freunde und ich hatten (1) ",
       {
        "pick": 0,
        "opts": [
         "schöne",
         "schönen"
        ]
       },
       " Tage in Leipzig. Wir waren in einem (2) ",
       {
        "pick": 1,
        "opts": [
         "nettes",
         "netten"
        ]
       },
       " Hotel. Es ist ziemlich alt und hat (3) ",
       {
        "pick": 2,
        "opts": [
         "große",
         "großen"
        ]
       },
       " Zimmer. Wir waren auch in einem (4) ",
       {
        "pick": 3,
        "opts": [
         "altes",
         "alten"
        ]
       },
       " Kino, es heißt Schauburg. Wir haben einen (5) ",
       {
        "pick": 4,
        "opts": [
         "lustiger",
         "lustigen"
        ]
       },
       " Film in Schwarz-Weiß gesehen. Am Sonntag haben wir ein (6) ",
       {
        "pick": 5,
        "opts": [
         "tollen",
         "tolles"
        ]
       },
       " Konzert in der Thomaskirche gehört. Das ist eine sehr (7) ",
       {
        "pick": 6,
        "opts": [
         "berühmte",
         "berühmten"
        ]
       },
       " Kirche im Zentrum. Danach haben wir in einem (8) ",
       {
        "pick": 7,
        "opts": [
         "typischen",
         "typisches"
        ]
       },
       " Restaurant „Leipziger Allerlei“ gegessen. Das ist ein (9) ",
       {
        "pick": 8,
        "opts": [
         "leckeres",
         "leckeren"
        ]
       },
       " Gericht nur aus Gemüse."
      ]
     }
    ],
    "items": [
     {
      "ans": "schöne"
     },
     {
      "ans": "netten"
     },
     {
      "ans": "große"
     },
     {
      "ans": "alten"
     },
     {
      "ans": "lustigen"
     },
     {
      "ans": "tolles"
     },
     {
      "ans": "berühmte"
     },
     {
      "ans": "typischen"
     },
     {
      "ans": "leckeres"
     }
    ],
    "solutionText": "ÜB 5b: 1. schöne · 2. netten · 3. große · 4. alten · 5. lustigen · 6. tolles · 7. berühmte · 8. typischen · 9. leckeres."
   },
   {
    "id": "ub_5c",
    "source": "ÜB",
    "badge": "ÜB 5c",
    "title": "Nichts funktioniert! Negationsartikel & Adjektivendung",
    "grammarId": "g_adj_kein_poss",
    "sideImg": {
     "src": "assets/kap6/ub_5c_bahnhof.webp",
     "caption": "ÜB 5c · Stress am Bahnhof"
    },
    "instruction": "Ergänzen Sie den Negationsartikel (kein-) und das Adjektiv mit der richtigen Endung.",
    "type": "book-flow",
    "flowParts": [
     "Der Bus ist weg und der Zug fährt um 8:54 Uhr. Mist, ich finde (1) kein freies Taxi. Weil ich ",
     {
      "num": "(2a)",
      "blank": 0
     },
     " ",
     {
      "num": "(2b groß)",
      "blank": 1
     },
     " Koffer habe, laufe ich schnell zum Bahnhof und steige in den Zug ein. Im Wagen sind ",
     {
      "num": "(3a)",
      "blank": 2
     },
     " ",
     {
      "num": "(3b frei)",
      "blank": 3
     },
     " Plätze mehr. Endlich finde ich einen Sitzplatz und will mein Ticket kaufen, aber ich habe ",
     {
      "num": "(4a)",
      "blank": 4
     },
     " ",
     {
      "num": "(4b schnell)",
      "blank": 5
     },
     " Internet. Der Schaffner kommt: „Sie haben noch ",
     {
      "num": "(5a)",
      "blank": 6
     },
     " ",
     {
      "num": "(5b gültig)",
      "blank": 7
     },
     " Ticket gekauft? Das kostet 40 Euro extra!“ Ich ärgere mich und bezahle. Ich gehe zum Bordrestaurant, da höre ich eine Durchsage. Heute gibt es leider ",
     {
      "num": "(6a)",
      "blank": 8
     },
     " ",
     {
      "num": "(6b lecker)",
      "blank": 9
     },
     " Frühstück."
    ],
    "items": [
     {
      "ans": "keinen"
     },
     {
      "ans": "großen"
     },
     {
      "ans": "keine"
     },
     {
      "ans": "freien"
     },
     {
      "ans": "kein"
     },
     {
      "ans": "schnelles"
     },
     {
      "ans": "kein"
     },
     {
      "ans": "gültiges"
     },
     {
      "ans": "kein"
     },
     {
      "ans": "leckeres"
     }
    ],
    "solutionText": "ÜB 5c: (1) kein freies · (2) keinen großen · (3) keine freien · (4) kein schnelles · (5) kein gültiges · (6) kein leckeres."
   },
   {
    "id": "ub_5d",
    "source": "ÜB",
    "badge": "ÜB 5d",
    "title": "Was ist im Kursraum los? Adjektivendungen nach Possessivartikeln",
    "grammarId": "g_adj_kein_poss",
    "instruction": "Ergänzen Sie die Adjektive mit der richtigen Endung nach meine, ihr, dein, euer, meinen.",
    "type": "book-flow",
    "flowParts": [
     "1. Wer hat meine ",
     {
      "num": "(schwarz)",
      "blank": 0
     },
     " Jacke gesehen?\n",
     "2. Frida sucht ihr ",
     {
      "num": "(klein)",
      "blank": 1
     },
     " Wörterbuch.\n",
     "3. Ist das dein ",
     {
      "num": "(rot)",
      "blank": 2
     },
     " Stift, Tobias?\n",
     "4. Ist das euer ",
     {
      "num": "(toll)",
      "blank": 3
     },
     " Plakat, Ilona?\n",
     "5. Kannst du meinen ",
     {
      "num": "(kurz)",
      "blank": 4
     },
     " Text lesen, bitte?"
    ],
    "items": [
     {
      "ans": "schwarze"
     },
     {
      "ans": "kleines"
     },
     {
      "ans": "roter"
     },
     {
      "ans": "tolles"
     },
     {
      "ans": "kurzen"
     }
    ],
    "solutionText": "ÜB 5d: 1. schwarze · 2. kleines · 3. roter · 4. tolles · 5. kurzen."
   },
   {
    "id": "ub_5e",
    "source": "ÜB",
    "badge": "ÜB 5e",
    "title": "Mail von Isa: Adjektive im Kasten anpassen",
    "grammarId": "g_adj_unbest",
    "wordBank": [
     "gut",
     "schön",
     "klein",
     "ruhig",
     "neu",
     "wichtig",
     "lang",
     "lustig",
     "nett",
     "klein"
    ],
    "instruction": "Lesen Sie die Mail von Isa und ergänzen Sie die passenden Adjektive (am Rand) mit der richtigen Endung nach bestimmtem oder unbestimmtem Artikel.",
    "type": "book-flow",
    "flowParts": [
     "Hallo Simon,\nich hoffe, ihr hattet eine ",
     {
      "num": "(1)",
      "blank": 0
     },
     " Fahrt und einen ",
     {
      "num": "(2)",
      "blank": 1
     },
     " Abend. Seid ihr wieder in dem ",
     {
      "num": "(3)",
      "blank": 2
     },
     " Hotel? Ich hatte heute einen sehr ",
     {
      "num": "(4)",
      "blank": 3
     },
     " Tag. Die ",
     {
      "num": "(5)",
      "blank": 4
     },
     " Kollegin ist sehr nett und die ",
     {
      "num": "(6)",
      "blank": 5
     },
     " Präsentation ist fertig. Am Nachmittag habe ich eine ",
     {
      "num": "(7)",
      "blank": 6
     },
     " Fahrradtour gemacht. Danach habe ich noch Mona getroffen und wir haben einen ",
     {
      "num": "(8)",
      "blank": 7
     },
     " Film im Kino gesehen. Dann waren wir noch in dem ",
     {
      "num": "(9)",
      "blank": 8
     },
     " Café am Markt. Wenn du morgen eine ",
     {
      "num": "(10)",
      "blank": 9
     },
     " Pause hast, dann ruf mich mal an!\nIsa"
    ],
    "items": [
     {
      "ans": "gute"
     },
     {
      "ans": "schönen"
     },
     {
      "ans": "kleinen"
     },
     {
      "ans": "ruhigen"
     },
     {
      "ans": "neue"
     },
     {
      "ans": "wichtige"
     },
     {
      "ans": "lange"
     },
     {
      "ans": "lustigen"
     },
     {
      "ans": "netten"
     },
     {
      "ans": "kleine"
     }
    ],
    "solutionText": "ÜB 5e: 1. gute · 2. schönen · 3. kleinen · 4. ruhigen · 5. neue · 6. wichtige · 7. lange · 8. lustigen · 9. netten · 10. kleine."
   },
   {
    "id": "ub_5f",
    "source": "ÜB",
    "badge": "ÜB 5f",
    "title": "Was machen die Personen? Sieben Sätze schreiben",
    "grammarId": "g_adj_unbest",
    "instruction": "Kombinieren Sie Elemente aus allen Spalten der Tabelle und schreiben Sie sieben grammatisch richtige Sätze.",
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>Satzbaukasten:</strong><br>\n        Ein / Eine / Mein / Meine + <em>alt, jung, klug, lustig, reich, groß, klein</em> + <em>Frau, Mann, Mädchen, Kind, Kellnerin, Lehrer, Sängerin</em><br>\n        + <em>fährt in, kommt aus, macht Urlaub in, besucht, geht in, zieht in, lebt in</em><br>\n        + <em>ein / eine / kein / keine</em> + <em>teuer, interessant, modern, klein, spannend, schön, langweilig</em> + <em>Land, Stadt, Museum, Hotel, Wohnung, Ort, Strand</em>.<br>\n        <em>Beispiel:</em> Ein lustiges Kind lebt in einem kleinen Ort.\n      </div>",
    "type": "writing",
    "promptText": "1. Ein junger Mann fährt in eine kleine Stadt.\n2. Eine reiche Frau ...",
    "solutionText": "ÜB 5f Beispiele:\n1. Ein junger Mann fährt in eine kleine Stadt.\n2. Eine reiche Frau macht Urlaub in einem teuren Hotel.\n3. Ein kleines Kind lebt in einem langweiligen Ort.\n4. Mein kluger Lehrer besucht ein interessantes Museum.\n5. Meine lustige Sängerin zieht in eine moderne Wohnung.\n6. Eine alte Frau kommt aus einem schönen Land.\n7. Ein großer Mann geht an keinen langweiligen Strand."
   },
   {
    "id": "ub_6",
    "source": "ÜB",
    "badge": "ÜB 6",
    "title": "Eine kurze Geschichte schreiben",
    "grammarId": "g_adj_unbest",
    "instruction": "Wählen Sie einen der drei Satzanfänge (oder einen Satz aus ÜB 5f) und schreiben Sie eine kurze Geschichte.",
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>Redemittel:</strong> einen … Freund / eine … Freundin besuchen | eine … Person treffen/kennenlernen | in einen/ein/eine … gehen | einen/ein/eine … kaufen | keinen/kein/keine … finden | einen/ein/eine … suchen<br>\n        <strong>Karten:</strong> 1) Ein junger Mann fährt in eine kleine Stadt. Er … · 2) Eine reiche Frau macht Urlaub in einem teuren Hotel. Sie … · 3) Ein kleines Kind lebt in einem langweiligen Ort. Es …\n      </div>",
    "type": "writing",
    "promptText": "Ein junger Mann fährt in eine kleine Stadt. Er sucht ein gemütliches Café, aber ...",
    "solutionText": "ÜB 6 Beispiel: Eine reiche Frau macht Urlaub in einem teuren Hotel. Sie lernt dort eine interessante Person kennen und geht mit ihr in ein elegantes Restaurant. Am nächsten Tag kaufen sie zusammen ein tolles Geschenk."
   }
  ]
 },
 {
  "id": "mod4",
  "short": "4. Traumberuf & werden",
  "title": "Modul 4 · Der Traumberuf? & Veränderungen mit „werden“ (KB S. 66–67 · ÜB S. 147–149)",
  "sub": "Über Berufswechsel lesen & hören, das Verb „werden“ in allen Zeitformen, Phonetik m/n",
  "tasks": [
   {
    "id": "kb_7a",
    "source": "KB",
    "badge": "KB 7a",
    "title": "Beruflich noch mal neu anfangen: Marlies Haunstein & Markus Studer",
    "images": [
     {
      "src": "assets/kap6/kb_7a_marlies.webp",
      "caption": "Marlies Haunstein im eigenen Unverpackt-Laden",
      "size": "md"
     },
     {
      "src": "assets/kap6/kb_7a_markus.webp",
      "caption": "Markus Studer an seinem Lkw",
      "size": "md"
     }
    ],
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:12px;\">\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Vom Büro zum eigenen Laden · Marlies Haunstein</div>\n          <div>Nach ihrem Englisch-Studium hat Marlies Haunstein fast 20 Jahre lang als Übersetzerin bei einer Firma gearbeitet. Dann wurde sie arbeitslos und musste eine neue Arbeit finden.<br>Sie wollte schon lange etwas für die Umwelt machen und hat die Chance genutzt. Mit einem Laden wird ihr Traum wahr. Dort verkauft sie nun Lebensmittel ohne Plastik, also ohne Verpackung. Sie ist selbstständig und hat keinen Chef mehr, aber das finanzielle Risiko ist größer als früher.<br>Hat sie ihre Idee bereut? „Nein, auf keinen Fall. Ich werde jetzt 45 und habe mein eigenes Geschäft mit vielen netten Kunden. Das will ich bis zur Rente machen!“</div>\n        </div>\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Vom Operationssaal in den Lkw · Markus Studer</div>\n          <div>Markus Studer hat in Zürich Medizin studiert und in der Schweiz und in den USA seine Ausbildung zum Herzchirurgen gemacht. Später ist er Oberarzt und Leiter eines Herzzentrums geworden. Er wollte schon immer als Mediziner dann aufhören, wenn er am erfolgreichsten ist. Also hat Dr. Studer nach 25 Jahren als erfolgreicher Herzchirurg die weiße Arztkleidung gegen bequeme Klamotten getauscht: Er ist Fernfahrer geworden, das wollte er schon als Kind. Er bekommt in diesem Beruf wenig Gehalt, aber es war die richtige Entscheidung für ihn. Er liebt die Freiheit auf der Straße und kommt mit seinem Lastwagen an sehr viele Orte. Später will Markus Studer noch Busfahrer werden.</div>\n        </div>\n      </div>",
    "instruction": "Lesen Sie beide Texte und tragen Sie die wichtigsten Informationen für die Tabelle ein.",
    "type": "cloze",
    "items": [
     {
      "pre": "Marlies Haunstein · Studium/Ausbildung:",
      "ans": "Englisch-Studium",
      "alt": [
       "Englisch"
      ]
     },
     {
      "pre": "Marlies Haunstein · Beruf früher:",
      "ans": "Übersetzerin",
      "alt": [
       "20 Jahre Übersetzerin bei einer Firma"
      ]
     },
     {
      "pre": "Marlies Haunstein · Beruf heute:",
      "ans": "selbstständig mit eigenem Laden",
      "alt": [
       "eigener Laden für Lebensmittel ohne Verpackung",
       "selbstständig",
       "Verkäuferin im eigenen Laden"
      ]
     },
     {
      "pre": "Marlies Haunstein · Grund für Berufswechsel:",
      "ans": "wurde arbeitslos, wollte etwas für die Umwelt tun",
      "alt": [
       "arbeitslos",
       "Umwelt"
      ]
     },
     {
      "pre": "Markus Studer · Studium/Ausbildung:",
      "ans": "Medizinstudium, Ausbildung zum Herzchirurgen",
      "alt": [
       "Medizin studiert, Herzchirurg"
      ]
     },
     {
      "pre": "Markus Studer · Beruf früher:",
      "ans": "Oberarzt und Leiter eines Herzzentrums",
      "alt": [
       "Herzchirurg",
       "Oberarzt"
      ]
     },
     {
      "pre": "Markus Studer · Beruf heute:",
      "ans": "Fernfahrer",
      "alt": [
       "Lkw-Fahrer",
       "Lastwagenfahrer"
      ]
     },
     {
      "pre": "Markus Studer · Grund für Berufswechsel:",
      "ans": "wollte aufhören, wenn man am erfolgreichsten ist",
      "alt": [
       "Kindheitstraum",
       "Freiheit auf der Straße"
      ]
     }
    ],
    "solutionText": "KB 7a/7b:\n• Marlies Haunstein: Englisch-Studium · früher 20 Jahre Übersetzerin bei einer Firma, jetzt selbstständig mit eigenem Laden (Lebensmittel ohne Verpackung) · Grund: wurde arbeitslos, wollte etwas für die Umwelt tun.\n• Markus Studer: Medizinstudium, Ausbildung zum Herzchirurgen · früher 25 Jahre Oberarzt und Leiter eines Herzzentrums, jetzt Fernfahrer · Grund: wollte aufhören, wenn man am erfolgreichsten ist."
   },
   {
    "id": "kb_7b",
    "source": "KB",
    "badge": "KB 7b",
    "title": "Die beiden Personen vorstellen",
    "instruction": "Stellen Sie Marlies Haunstein oder Markus Studer mit Hilfe Ihrer Notizen aus 7a in zusammenhängenden Sätzen vor.",
    "type": "writing",
    "promptText": "Marlies Haunstein hat Englisch studiert. Früher hat sie ...\nMarkus Studer hat in Zürich Medizin studiert. Er ...",
    "solutionText": "KB 7b Muster: Marlies Haunstein hat Englisch studiert und fast 20 Jahre als Übersetzerin gearbeitet. Als sie arbeitslos wurde, hat sie einen eigenen Laden für unverpackte Lebensmittel eröffnet, weil sie etwas für die Umwelt tun wollte."
   },
   {
    "id": "kb_7c",
    "source": "KB",
    "badge": "KB 7c",
    "title": "Können Sie die Entscheidungen verstehen?",
    "redemittelId": "r_abend",
    "instruction": "Äußern Sie Ihre Meinung zu Marlies Haunstein und Markus Studer mit den Redemitteln aus KB 7c.",
    "type": "writing",
    "promptText": "Ich finde super/komisch, dass ...\nIch kann gut/nicht verstehen, wenn ...\nIch denke, das ist eine gute/keine gute Entscheidung, weil ...",
    "solutionText": "KB 7c Beispiel: Ich finde es super, dass Marlies Haunstein ihren Traum wahr gemacht hat. Bei Markus Studer kann ich nicht so gut verstehen, dass er nach dem langen Medizinstudium Fernfahrer geworden ist, aber er liebt die Freiheit."
   },
   {
    "id": "kb_8a",
    "source": "KB",
    "badge": "KB 8a",
    "title": "Grammatik entdecken: Formen von werden",
    "grammarId": "g_werden",
    "instruction": "Suchen Sie die Formen von „werden“ in den Texten von 7a und ergänzen Sie die Lücken in der Regel.",
    "type": "cloze",
    "items": [
     {
      "pre": "Präsens (werden + Altersangabe): Ich ",
      "post": " 45 Jahre alt.",
      "ans": "werde"
     },
     {
      "pre": "Präteritum: Sie ",
      "post": " arbeitslos.",
      "ans": "wurde"
     },
     {
      "pre": "Perfekt: Er ist Oberarzt ",
      "post": ".",
      "ans": "geworden"
     }
    ],
    "solutionText": "KB 8a: Ich werde 45 Jahre alt. · Sie wurde arbeitslos. · Er ist Oberarzt geworden."
   },
   {
    "id": "kb_8b",
    "source": "KB",
    "badge": "KB 8b",
    "title": "Passende Sätze mit werden ergänzen",
    "grammarId": "g_werden",
    "wordBank": [
     "immer besser",
     "krank",
     "Ärzte",
     "30 Jahre alt",
     "Onkel"
    ],
    "exampleLine": "1. Der Sommer ist vorbei. Es wird kälter.",
    "instruction": "Lesen Sie die Sätze 2–6 und formulieren Sie passende Sätze mit der richtigen Form von „werden“.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Meine Geschwister studieren beide Medizin.",
      "ans": "Sie werden Ärzte.",
      "alt": [
       "Sie werden Ärzte"
      ]
     },
     {
      "pre": "3. Mein Kollege sieht schlecht aus. Ich glaube,",
      "ans": "er wird krank.",
      "alt": [
       "er wird krank"
      ]
     },
     {
      "pre": "4. Ihr lernt sehr schnell Deutsch.",
      "ans": "Ihr werdet immer besser.",
      "alt": [
       "Ihr werdet immer besser"
      ]
     },
     {
      "pre": "5. Tims Schwester ist schwanger.",
      "ans": "Er wird Onkel.",
      "alt": [
       "Er wird Onkel",
       "Tim wird Onkel."
      ]
     },
     {
      "pre": "6. Heute habe ich Geburtstag.",
      "ans": "Ich werde 30 Jahre alt.",
      "alt": [
       "Ich werde 30 Jahre alt",
       "Ich werde 30."
      ]
     }
    ],
    "solutionText": "KB 8b: 2. Sie werden Ärzte. · 3. …, er wird krank. · 4. Ihr werdet immer besser. · 5. Er wird Onkel. · 6. Ich werde 30 Jahre alt."
   },
   {
    "id": "kb_8c",
    "source": "KB",
    "badge": "KB 8c",
    "title": "Berufswünsche früher, damals und heute (Würfelspiel)",
    "grammarId": "g_werden",
    "instruction": "Notieren Sie eigene Sätze über Ihre früheren, vergangenen und zukünftigen Berufswünsche (mit wollte/wurde/will … werden).",
    "type": "writing",
    "promptText": "Mit 15 wollte ich ... werden.\nMit 21 wurde ich ...\nMit 51 will ich ...",
    "solutionText": "KB 8c Beispiel: Mit 15 wollte ich Pilotin werden. Mit 21 wurde ich Studentin. Mit 51 will ich mein eigenes Café eröffnen."
   },
   {
    "id": "kb_9a",
    "source": "KB",
    "badge": "KB 9a",
    "title": "Was ist Ihr Traumberuf und warum?",
    "redemittelId": "r_abend",
    "instruction": "Schreiben Sie einen kurzen Text über Ihren Traumberuf und begründen Sie Ihre Wahl.",
    "type": "writing",
    "promptText": "Ich wollte schon immer Tiertrainer/in / ... werden. Ich finde den Beruf toll, weil ...",
    "solutionText": "KB 9a Beispiel: Ich wollte schon immer Tierärztin werden. Ich finde den Beruf toll, weil ich Tiere liebe und ihnen helfen möchte. Außerdem arbeitet man jeden Tag mit verschiedenen Tieren."
   },
   {
    "id": "kb_9b",
    "source": "KB",
    "badge": "KB 9b",
    "title": "Traumberufe vergleichen",
    "instruction": "Sammeln Sie Berufe aus Ihrem Umfeld/Kurs und notieren Sie, welche Berufe am häufigsten genannt werden.",
    "type": "writing",
    "promptText": "Häufige Traumberufe sind ... Besonders beliebt ist ..., weil ...",
    "solutionText": "KB 9b Beispiel: Im Kurs werden oft Berufe wie Lehrer/in, Ärztin, Informatiker/in oder Designer/in genannt, weil man gern mit Menschen oder kreativ arbeiten möchte."
   },
   {
    "id": "kb_10a",
    "source": "KB",
    "badge": "KB 10a · 🎧 1.56",
    "title": "Aussprache: m oder n am Wortende?",
    "audioId": "kb_1_56",
    "instruction": "Hören Sie die sieben Wörter (Track 1.56) und tragen Sie die Wörter genau ein (achten Sie auf -m vs. -n am Wortende).",
    "type": "book-flow",
    "flowParts": [
     {
      "num": "(1)",
      "blank": 0
     },
     " – ",
     {
      "num": "(2)",
      "blank": 1
     },
     " – ",
     {
      "num": "(3)",
      "blank": 2
     },
     " – ",
     {
      "num": "(4)",
      "blank": 3
     },
     " – ",
     {
      "num": "(5)",
      "blank": 4
     },
     " – ",
     {
      "num": "(6)",
      "blank": 5
     },
     " – ",
     {
      "num": "(7)",
      "blank": 6
     }
    ],
    "items": [
     {
      "ans": "einem"
     },
     {
      "ans": "ihren"
     },
     {
      "ans": "dem"
     },
     {
      "ans": "einen"
     },
     {
      "ans": "unseren"
     },
     {
      "ans": "im"
     },
     {
      "ans": "deinem"
     }
    ],
    "solutionText": "KB 10a: einem (m) – ihren (n) – dem (m) – einen (n) – unseren (n) – im (m) – deinem (m)."
   },
   {
    "id": "kb_10b",
    "source": "KB",
    "badge": "KB 10b · 🎧 1.57",
    "title": "Aussprache: Sätze hören und nachsprechen",
    "audioId": "kb_1_57",
    "instruction": "Hören Sie Track 1.57 und sprechen Sie alle vier Sätze laut nach (besonders die Endungen -m und -n). Schreiben Sie anschließend einen eigenen Übungssatz mit -m und -n.",
    "type": "writing",
    "promptText": "Mein eigener Übungssatz mit -m und -n (z. B. Mit meinem neuen Freund ...):",
    "solutionText": "KB 10b Sätze:\n1. Der Mann von Marlies hilft im Geschäft mit.\n2. Manchmal fährt Marlies mit dem Auto nach Memmingen.\n3. Mit seinem neuen Lastwagen fährt Markus in andere Länder.\n4. Seinen schönen Lastwagen möchte er nicht mehr gegen den alten Job tauschen."
   },
   {
    "id": "ub_7a",
    "source": "ÜB",
    "badge": "ÜB 7a",
    "title": "Sätze über Marlies Haunstein & Markus Studer ordnen",
    "instruction": "Lesen Sie die Texte in KB 7a noch einmal und ordnen Sie 1–7 den Fortsetzungen A–G zu.",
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
    "rightCol": [
     {
      "k": "A",
      "txt": "und möchte das bis zur Rente machen."
     },
     {
      "k": "B",
      "txt": "als Herzchirurg gearbeitet."
     },
     {
      "k": "C",
      "txt": "aber er ist glücklich im neuen Beruf."
     },
     {
      "k": "D",
      "txt": "und verkauft Lebensmittel ohne Plastik, ohne Verpackung."
     },
     {
      "k": "E",
      "txt": "aber dann wurde er Fernfahrer."
     },
     {
      "k": "F",
      "txt": "wurde Marlies Haunstein arbeitslos."
     },
     {
      "k": "G",
      "txt": "hat einen Laden eröffnet."
     }
    ],
    "items": [
     {
      "q": "1. Nach 20 Jahren Arbeit in einer Firma",
      "ans": "F"
     },
     {
      "q": "2. Frau Haunstein musste eine neue Arbeit finden und",
      "ans": "G"
     },
     {
      "q": "3. Sie will etwas für die Umwelt machen",
      "ans": "D"
     },
     {
      "q": "4. Frau Haunstein ist sehr zufrieden mit ihrer Arbeit",
      "ans": "A"
     },
     {
      "q": "5. Markus Studer hat früher",
      "ans": "B"
     },
     {
      "q": "6. Er war 25 Jahre als Arzt erfolgreich,",
      "ans": "E"
     },
     {
      "q": "7. Er verdient weniger als im alten Beruf,",
      "ans": "C"
     }
    ],
    "solutionText": "ÜB 7a: 1 F · 2 G · 3 D · 4 A · 5 B · 6 E · 7 C."
   },
   {
    "id": "ub_7b",
    "source": "ÜB",
    "badge": "ÜB 7b · 🎧 1.49–52",
    "title": "Vier Interviews hören: Worüber sprechen die Personen?",
    "audioId": "ub_1_49",
    "audioId2": "ub_1_50",
    "stimulusHtml": "",
    "images": [
     {
      "src": "assets/kap6/ub_7b_vera.webp",
      "caption": "Vera Lingen",
      "size": "sm"
     },
     {
      "src": "assets/kap6/ub_7b_alex.webp",
      "caption": "Alex Graf",
      "size": "sm"
     },
     {
      "src": "assets/kap6/ub_7b_mila.webp",
      "caption": "Mila Prokopic",
      "size": "sm"
     },
     {
      "src": "assets/kap6/ub_7b_stefan.webp",
      "caption": "Stefan Richter",
      "size": "sm"
     }
    ],
    "instruction": "Hören Sie die vier Interviews (1.49–1.52). Welche Themen (Arbeitszeit, Ausbildung, Berufswechsel, was ihm/ihr gefällt) spricht jede Person an?",
    "type": "choice",
    "items": [
     {
      "q": "1. Vera Lingen (Laborantin · ÜB 1.49):",
      "opts": [
       "Arbeitszeit · Berufswechsel · was ihr gefällt",
       "Ausbildung · Berufswechsel",
       "Arbeitszeit · Ausbildung · was ihr gefällt"
      ],
      "ans": "Arbeitszeit · Berufswechsel · was ihr gefällt"
     },
     {
      "q": "2. Alex Graf (Fahrradkurier · ÜB 1.50):",
      "opts": [
       "Ausbildung · Berufswechsel",
       "Arbeitszeit · was ihm gefällt",
       "Arbeitszeit · Ausbildung · Berufswechsel"
      ],
      "ans": "Ausbildung · Berufswechsel"
     },
     {
      "q": "3. Mila Prokopic (Köchin · ÜB 1.51):",
      "opts": [
       "Ausbildung · Berufswechsel · was ihr gefällt",
       "Arbeitszeit · Ausbildung",
       "Berufswechsel · was ihr gefällt"
      ],
      "ans": "Ausbildung · Berufswechsel · was ihr gefällt"
     },
     {
      "q": "4. Stefan Richter (Grundschullehrer · ÜB 1.52):",
      "opts": [
       "Arbeitszeit · was ihm gefällt",
       "Ausbildung · Berufswechsel · was ihm gefällt",
       "Arbeitszeit · Ausbildung · Berufswechsel"
      ],
      "ans": "Arbeitszeit · was ihm gefällt"
     }
    ],
    "solutionText": "ÜB 7b Kreuztabelle:\n• Vera Lingen: Arbeitszeit (x), Berufswechsel (x), was gefällt (x)\n• Alex Graf: Ausbildung (x), Berufswechsel (x)\n• Mila Prokopic: Ausbildung (x), Berufswechsel (x), was gefällt (x)\n• Stefan Richter: Arbeitszeit (x), was gefällt (x)",
    "audioIds": [
     "ub_1_49",
     "ub_1_50",
     "ub_1_51",
     "ub_1_52"
    ]
   },
   {
    "id": "ub_7c",
    "source": "ÜB",
    "badge": "ÜB 7c",
    "title": "Notizen zu den vier Interviews zusammenfassen",
    "instruction": "Wählen Sie zwei Interviews aus 7b und notieren Sie die wichtigsten Informationen (Beruf, Arbeitszeit, Ausbildung, Zufriedenheit).",
    "type": "writing",
    "promptText": "Frau Lingen: ist Laborantin, arbeitet 25 Stunden pro Woche ...\nHerr Graf / Frau Prokopic / Herr Richter: ...",
    "solutionText": "ÜB 7c Beispiel:\n• Vera Lingen: Laborantin, 25 Std./Woche, arbeitet in neuem Labor mit netten Kolleginnen, möchte später ganztags und interessanter arbeiten.\n• Alex Graf: Fahrradkurier, fährt 80–100 km pro Tag, gelernte Ausbildung zum Elektriker.\n• Mila Prokopic: Köchin im Restaurant Adria, vorher 10 Jahre Friseurin, tolles Team.\n• Stefan Richter: Grundschullehrer seit 5 Jahren, 28 Unterrichtsstunden/Woche, liebt die Arbeit mit Kindern.",
    "audioIds": [
     "ub_1_49",
     "ub_1_50",
     "ub_1_51",
     "ub_1_52"
    ]
   },
   {
    "id": "ub_8a",
    "source": "ÜB",
    "badge": "ÜB 8a",
    "title": "Formen von sein oder werden ergänzen",
    "grammarId": "g_werden",
    "images": [
     {
      "src": "assets/kap6/ub_8a_wetter.webp",
      "caption": "1–3: Das Wetter (schön → wird schlecht → ist schlecht)",
      "size": "md"
     },
     {
      "src": "assets/kap6/ub_8a_architekten.webp",
      "caption": "4–6: Linda und Ali (2008 → 2010–2015 → seit 2016)",
      "size": "md"
     }
    ],
    "instruction": "Betrachten Sie die Bildfolgen 1–3 und 4–6 und ergänzen Sie die passenden Formen von „sein“ oder „werden“.",
    "type": "book-flow",
    "flowParts": [
     "1. Das Wetter ",
     {
      "num": "(1)",
      "blank": 0
     },
     " schön.\n",
     "2. Das Wetter ",
     {
      "num": "(2)",
      "blank": 1
     },
     " schlecht.\n",
     "3. Das Wetter ",
     {
      "num": "(3)",
      "blank": 2
     },
     " schlecht.\n\n",
     "4. Im Jahr 2008: Linda und Ali ",
     {
      "num": "(4)",
      "blank": 3
     },
     " Schüler.\n",
     "5. 2010–2015: Sie ",
     {
      "num": "(5a)",
      "blank": 4
     },
     " an der Uni und wollten Architekten ",
     {
      "num": "(5b)",
      "blank": 5
     },
     ".\n",
     "6. Seit 2016 ",
     {
      "num": "(6)",
      "blank": 6
     },
     " sie Architekten und arbeiten zusammen."
    ],
    "items": [
     {
      "ans": "ist"
     },
     {
      "ans": "wird"
     },
     {
      "ans": "ist"
     },
     {
      "ans": "waren"
     },
     {
      "ans": "waren"
     },
     {
      "ans": "werden"
     },
     {
      "ans": "sind"
     }
    ],
    "solutionText": "ÜB 8a: 1. ist · 2. wird · 3. ist · 4. waren · 5. waren; werden · 6. sind."
   },
   {
    "id": "ub_8b",
    "source": "ÜB",
    "badge": "ÜB 8b",
    "title": "werden im Präsens ergänzen",
    "grammarId": "g_werden",
    "exampleLine": "1. ○ Wie geht es dir? — ● Nicht so gut. Ich glaube, ich werde krank.",
    "instruction": "Ergänzen Sie die richtige Präsensform von „werden“ in den Antworten und Fragen 2–4.",
    "type": "book-flow",
    "flowParts": [
     "2. ○ Was macht Lisa jetzt? — ● Sie studiert und ",
     {
      "num": "(2)",
      "blank": 0
     },
     " Ingenieurin.\n",
     "3. ○ Wann ",
     {
      "num": "(3a)",
      "blank": 1
     },
     " das Wetter wieder besser? — ● Meine App sagt, dass es morgen am Nachmittag wieder schön ",
     {
      "num": "(3b)",
      "blank": 2
     },
     ".\n",
     "4. ○ Was möchte Kevin nach der Schule machen? — ● Er macht eine Ausbildung und ",
     {
      "num": "(4)",
      "blank": 3
     },
     " Therapeut."
    ],
    "items": [
     {
      "ans": "wird"
     },
     {
      "ans": "wird"
     },
     {
      "ans": "wird"
     },
     {
      "ans": "wird"
     }
    ],
    "solutionText": "ÜB 8b: 2. wird · 3. wird; wird · 4. wird."
   },
   {
    "id": "ub_8c",
    "source": "ÜB",
    "badge": "ÜB 8c",
    "title": "Präsens, Präteritum oder Perfekt? werden ergänzen",
    "grammarId": "g_werden",
    "instruction": "Ergänzen Sie die passende Zeitform von „werden“ (Präsens, Präteritum oder Perfekt).",
    "type": "book-flow",
    "flowParts": [
     "1 A: Du hast doch morgen Geburtstag. Wie alt ",
     {
      "num": "(1A)",
      "blank": 0
     },
     " du?\n",
     "1 B: Du hattest ja letzte Woche Geburtstag. Wie alt ",
     {
      "num": "(1B-1)",
      "blank": 1
     },
     " du ",
     {
      "num": "(1B-2)",
      "blank": 2
     },
     "?\n\n",
     "2 A: Maria und Verena studieren Sport. Sie ",
     {
      "num": "(2A)",
      "blank": 3
     },
     " später Sportlehrerinnen.\n",
     "2 B: Vladimir und Vitali haben studiert. Nach dem Studium ",
     {
      "num": "(2B)",
      "blank": 4
     },
     " sie Boxer.\n\n",
     "3 A: Wir waren im Sommer in Norwegen. In der Nacht ",
     {
      "num": "(3A)",
      "blank": 5
     },
     " es nicht dunkel.\n",
     "3 B: Im Winter ",
     {
      "num": "(3B)",
      "blank": 6
     },
     " es auch am Tag nicht richtig hell. Das gefällt mir nicht."
    ],
    "items": [
     {
      "ans": "wirst"
     },
     {
      "ans": "bist"
     },
     {
      "ans": "geworden"
     },
     {
      "ans": "werden"
     },
     {
      "ans": "wurden"
     },
     {
      "ans": "wurde"
     },
     {
      "ans": "wird"
     }
    ],
    "solutionText": "ÜB 8c: 1A wirst · 1B bist … geworden · 2A werden · 2B wurden · 3A wurde · 3B wird."
   },
   {
    "id": "ub_8d",
    "source": "ÜB",
    "badge": "ÜB 8d",
    "title": "Je zwei Sätze im Präsens, Präteritum und Perfekt schreiben",
    "grammarId": "g_werden",
    "stimulusHtml": "<div class=\"note-box\"><strong>Baukasten:</strong> ich / du / er/es/sie / wir / ihr / sie / Sie + <strong>werden</strong> + 23 Jahre alt · krank · berühmt · reich · Arzt/Ärztin · Vater/Tante/… · gesund · Elektriker/Elektrikerin</div>",
    "instruction": "Schreiben Sie insgesamt sechs Sätze mit „werden“: zwei im Präsens, zwei im Präteritum und zwei im Perfekt.",
    "type": "writing",
    "promptText": "Präsens: Sie wird bekannt. ...\nPräteritum: Eine Freundin wurde ...\nPerfekt: Er ist 23 Jahre alt geworden. ...",
    "solutionText": "ÜB 8d Beispiele:\n• Präsens: Du wirst hoffentlich nicht krank. · Linus wird morgen 30 Jahre alt.\n• Präteritum: Eine Freundin wurde Schauspielerin. · Sie wurde ziemlich bekannt.\n• Perfekt: Leider ist das Wetter schlecht geworden. · Lina ist Großmutter geworden."
   },
   {
    "id": "ub_9a",
    "source": "ÜB",
    "badge": "ÜB 9a",
    "title": "Musikerin – ein Traumberuf? Text über Claudia Ferrer ordnen",
    "sideImg": {
     "src": "assets/kap6/ub_9a_claudia.webp",
     "caption": "ÜB 9a · Claudia Ferrer mit frischem Gemüse"
    },
    "instruction": "Lesen Sie alle sieben Abschnitte über Claudia Ferrer und bringen Sie sie in die richtige Reihenfolge (Abschnitt 1 ist vorgegeben; ordnen Sie 2–7 zu).",
    "type": "book-two-col",
    "options": [
     "2",
     "3",
     "4",
     "5",
     "6",
     "7"
    ],
    "rightCol": [
     {
      "k": "1",
      "txt": "(Vorgegeben) Ihr Freund musste Geige lernen und plötzlich wollte Claudia Ferrer auch Geige spielen. Sie war damals sechs Jahre alt und für die nächsten 25 Jahre war die Geige in ihrem Leben sehr, sehr wichtig."
     },
     {
      "k": "2–7",
      "txt": "Ordnen Sie den sechs weiteren Abschnitten links die richtige Nummer (2 bis 7) zu."
     }
    ],
    "items": [
     {
      "q": "„Der direkte Kontakt zu ihren Kunden ist ihr wichtig. Alle zwei, drei Wochen fährt Claudia Ferrer auch selbst mit ihrem Auto nach Lausanne ...“",
      "ans": "6"
     },
     {
      "q": "„Später ist sie nach Südfrankreich gegangen und hat dort eine Firma gegründet, Frégumes. ...“",
      "ans": "5"
     },
     {
      "q": "„Nach dem Studium hat Claudia noch mehr geübt als vorher und wurde dann in Köln Orchestermusikerin. ...“",
      "ans": "3"
     },
     {
      "q": "„Und ihre Geige? Claudia macht seit ein paar Jahren wieder Musik, nur als Hobby in einem kleinen Orchester. ...“",
      "ans": "7"
     },
     {
      "q": "„An ihrem 31. Geburtstag hat sie entschieden, dass sie etwas anderes machen will. Sie wollte richtig gut kochen lernen ...“",
      "ans": "4"
     },
     {
      "q": "„Nach dem Abitur hat Claudia an der Musikhochschule Geige studiert und wollte Musikerin werden.“",
      "ans": "2"
     }
    ],
    "solutionText": "ÜB 9a Reihenfolge: 1. Ihr Freund musste … · 2. Nach dem Abitur … · 3. Nach dem Studium … · 4. An ihrem 31. Geburtstag … · 5. Später ist sie … · 6. Der direkte Kontakt … · 7. Und ihre Geige? …"
   },
   {
    "id": "ub_9b",
    "source": "ÜB",
    "badge": "ÜB 9b",
    "title": "sein, haben, werden oder Modalverb im Präteritum",
    "wordBank": [
     "haben",
     "müssen",
     "sein",
     "sein",
     "werden",
     "werden",
     "wollen"
    ],
    "instruction": "Ergänzen Sie die Verben aus dem Kasten im Präteritum ((1) wollte ist vorgegeben).",
    "type": "book-flow",
    "flowParts": [
     "Mit sechs Jahren (1) wollte Claudia Ferrer Geige lernen, weil ihr Freund auch Geige gespielt hat. Claudia ",
     {
      "num": "(2)",
      "blank": 0
     },
     " viel üben, aber sie hat das gern gemacht. Nach ihrem Abitur ",
     {
      "num": "(3)",
      "blank": 1
     },
     " sie Unterricht an der Musikhochschule und ",
     {
      "num": "(4)",
      "blank": 2
     },
     " eine gute Studentin. Nach ihrem Studium ",
     {
      "num": "(5)",
      "blank": 3
     },
     " sie Orchestermusikerin, aber nach ihrem 31. Geburtstag ",
     {
      "num": "(6)",
      "blank": 4
     },
     " alles ganz anders. Sie ",
     {
      "num": "(7)",
      "blank": 5
     },
     " nicht mehr Musikerin sein. Nach ihrer Ausbildung in einem Restaurant ",
     {
      "num": "(8)",
      "blank": 6
     },
     " sie Köchin. Jetzt hat sie eine Firma."
    ],
    "items": [
     {
      "ans": "musste"
     },
     {
      "ans": "hatte"
     },
     {
      "ans": "war",
      "alt": [
       "wurde"
      ]
     },
     {
      "ans": "wurde"
     },
     {
      "ans": "wurde",
      "alt": [
       "war"
      ]
     },
     {
      "ans": "wollte"
     },
     {
      "ans": "war",
      "alt": [
       "wurde"
      ]
     }
    ],
    "solutionText": "ÜB 9b: (1) wollte · 2. musste · 3. hatte · 4. war/wurde · 5. wurde · 6. wurde/war · 7. wollte · 8. war."
   },
   {
    "id": "ub_10a",
    "source": "ÜB",
    "badge": "ÜB 10a · 🎧 1.53",
    "title": "Aussprache: m oder n am Wortende ergänzen",
    "audioId": "ub_1_53",
    "instruction": "Hören Sie Track ÜB 1.53 genau und ergänzen Sie in jeder Lücke nur den Buchstaben „m“ oder „n“.",
    "type": "book-flow",
    "flowParts": [
     "1. Frau Hanse[n] muss ihre",
     {
      "num": "(1)",
      "blank": 0
     },
     " Kunde",
     {
      "num": "(2)",
      "blank": 1
     },
     " bei eine",
     {
      "num": "(3)",
      "blank": 2
     },
     " Termi",
     {
      "num": "(4)",
      "blank": 3
     },
     " alles erkläre",
     {
      "num": "(5)",
      "blank": 4
     },
     ".\n",
     "2. Herr Dahle",
     {
      "num": "(6)",
      "blank": 5
     },
     " fährt mit seine",
     {
      "num": "(7)",
      "blank": 6
     },
     " neue",
     {
      "num": "(8)",
      "blank": 7
     },
     " Auto i",
     {
      "num": "(9)",
      "blank": 8
     },
     " diese",
     {
      "num": "(10)",
      "blank": 9
     },
     " Jahr nach Husu",
     {
      "num": "(11)",
      "blank": 10
     },
     ".\n",
     "3. Frau Kle",
     {
      "num": "(12)",
      "blank": 11
     },
     " liebt de",
     {
      "num": "(13)",
      "blank": 12
     },
     " warme",
     {
      "num": "(14)",
      "blank": 13
     },
     " Sommer, i",
     {
      "num": "(15)",
      "blank": 14
     },
     " de",
     {
      "num": "(16)",
      "blank": 15
     },
     " kalte",
     {
      "num": "(17)",
      "blank": 16
     },
     " Wintermonate",
     {
      "num": "(18)",
      "blank": 17
     },
     " lebt sie i",
     {
      "num": "(19)",
      "blank": 18
     },
     " Süde",
     {
      "num": "(20)",
      "blank": 19
     },
     ".\n",
     "4. Seli",
     {
      "num": "(21)",
      "blank": 20
     },
     " fährt mit seine",
     {
      "num": "(22)",
      "blank": 21
     },
     " Freund Achi",
     {
      "num": "(23)",
      "blank": 22
     },
     " zu seine",
     {
      "num": "(24)",
      "blank": 23
     },
     " Onkel Hassa",
     {
      "num": "(25)",
      "blank": 24
     },
     " nach Aache",
     {
      "num": "(26)",
      "blank": 25
     },
     "."
    ],
    "items": [
     {
      "ans": "n"
     },
     {
      "ans": "n"
     },
     {
      "ans": "m"
     },
     {
      "ans": "n"
     },
     {
      "ans": "n"
     },
     {
      "ans": "n"
     },
     {
      "ans": "m"
     },
     {
      "ans": "n"
     },
     {
      "ans": "n"
     },
     {
      "ans": "m"
     },
     {
      "ans": "m"
     },
     {
      "ans": "m"
     },
     {
      "ans": "n"
     },
     {
      "ans": "n"
     },
     {
      "ans": "n"
     },
     {
      "ans": "n"
     },
     {
      "ans": "n"
     },
     {
      "ans": "n"
     },
     {
      "ans": "m"
     },
     {
      "ans": "n"
     },
     {
      "ans": "m"
     },
     {
      "ans": "m"
     },
     {
      "ans": "m"
     },
     {
      "ans": "m"
     },
     {
      "ans": "n"
     },
     {
      "ans": "n"
     }
    ],
    "solutionText": "ÜB 10a:\n1. Frau Hansen muss ihren Kunden bei einem Termin alles erklären.\n2. Herr Dahlen fährt mit seinem neuen Auto in diesem Jahr nach Husum.\n3. Frau Klem liebt den warmen Sommer, in den kalten Wintermonaten lebt sie im Süden.\n4. Selim fährt mit seinem Freund Achim zu seinem Onkel Hassan nach Aachen."
   },
   {
    "id": "ub_10b",
    "source": "ÜB",
    "badge": "ÜB 10b · 🎧 1.54",
    "title": "Aussprache: Hören und nachsprechen",
    "audioId": "ub_1_54",
    "instruction": "Hören Sie die vier Sätze (Track ÜB 1.54) noch einmal und sprechen Sie sie rhythmisch nach. Notieren Sie schwierige Wörter.",
    "type": "writing",
    "promptText": "Wörter zum Üben (m/n am Wortende): einem Termin, mit seinem neuen, Frau Klem, in den kalten ...",
    "solutionText": "ÜB 10b Hinweis: Achten Sie besonders auf den geschlossenen Lippenlaut bei -m (einem, seinem, diesem, Husum, Klem, im, Selim, Achim) vs. Zungenspitze oben bei -n (Hansen, ihren, Kunden, Termin, erklären, Dahlen, neuen, den, warmen, Wintermonaten, Süden, Hassan, Aachen)."
   },
   {
    "id": "ub_10c",
    "source": "ÜB",
    "badge": "ÜB 10c",
    "title": "Eigene Sätze mit -m oder -n am Wortende schreiben",
    "instruction": "Schreiben Sie Sätze mit Wörtern, die auf -m oder -n enden (mindestens 10 Wörter) und lesen Sie sie laut vor.",
    "type": "writing",
    "promptText": "Mit meinem kleinen Bruder fahre ich morgen in einem schnellen Zug nach Bremen.",
    "solutionText": "ÜB 10c Beispiel: Am frühen Morgen fährt mein Kollege Tim mit seinem alten Fahrrad zum kleinen Laden im Zentrum."
   }
  ]
 },
 {
  "id": "mod5",
  "short": "5. Telefon, Zukunft & WG",
  "title": "Modul 5 · Telefonieren, Moderne Arbeitswelt, Netzwerk-WG & Rückblick (KB S. 68–71 · ÜB S. 150–153)",
  "sub": "Telefongespräche führen, Text über die Arbeitswelt der Zukunft, WG-Szenen 14–15 & Rückblick R1–R3 + LWS",
  "tasks": [
   {
    "id": "kb_11a",
    "source": "KB",
    "badge": "KB 11a",
    "title": "Was hilft bei einem wichtigen Telefongespräch?",
    "instruction": "Stellen Sie sich vor, Sie müssen ein wichtiges Telefongespräch führen. Welche Tipps helfen Ihnen dabei?",
    "type": "writing",
    "promptText": "Man kann vorher Fragen notieren. Außerdem hilft es, wenn ...",
    "solutionText": "KB 11a Beispiele: Man kann vorher Fragen notieren, einen ruhigen Ort suchen, Stift und Papier bereitlegen und langsam sowie freundlich sprechen."
   },
   {
    "id": "kb_11b",
    "source": "KB",
    "badge": "KB 11b",
    "title": "Lesetext: Erfolgreich telefonieren",
    "images": [
     {
      "src": "assets/kap6/kb_11b_telefonieren.webp",
      "caption": "KB 11b · Gut vorbereitet telefonieren",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\">\n        <strong>Erfolgreich telefonieren</strong><br>\n        Sie kennen das sicher: Sie müssen telefonieren und sind nervös. Bereiten Sie sich gut vor, dann wird das Gespräch leichter. Zuerst einmal ist es wichtig, dass niemand Sie stört. Machen Sie also am besten die Musik aus und Tür oder Fenster zu. So können Sie sich besser konzentrieren. Schreiben Sie vorher Ihre Fragen und Themen auf ein Blatt Papier, dann vergessen Sie nichts. Gut ist es auch, wenn Sie Stift und Papier bereitlegen. Dann können Sie wichtige Informationen sofort notieren und müssen nicht erst hektisch einen Stift suchen. Wenn Sie auf den Anrufbeantworter sprechen, nennen Sie langsam und deutlich Ihre Nummer und sagen Sie, warum Sie anrufen.<br>\n        Und beim Telefonat selbst? Sprechen Sie am Telefon klar und deutlich. Kontrollieren Sie Ihre Notizen. Und sehr wichtig: Lächeln Sie! Man kann das Lächeln „hören“.\n      </div>",
    "instruction": "Lesen Sie den Ratgebertext. Welche Tipps sind für Sie besonders wichtig oder neu? Notieren Sie die Tipps in Stichpunkten.",
    "type": "writing",
    "promptText": "Für mich neu/wichtig:\n• sich gut vorbereiten\n• ...",
    "solutionText": "KB 11b Alle Tipps im Text: sich gut vorbereiten · niemand darf stören · Musik ausmachen · Türen und Fenster zumachen · Fragen und Themen vorher auf ein Blatt Papier schreiben · Stift und Papier bereitlegen · Anrufbeantworter: langsam und deutlich Nummer, Namen und Grund für den Anruf nennen · Telefonat: klar und deutlich sprechen · Notizen kontrollieren · lächeln."
   },
   {
    "id": "kb_12a",
    "source": "KB",
    "badge": "KB 12a · 🎧 1.58–59",
    "title": "Zwei Telefongespräche bewerten: Was läuft gut, was nicht?",
    "audioId": "kb_1_58",
    "audioId2": "kb_1_59",
    "redemittelId": "r_telefon",
    "instruction": "Hören Sie Gespräch 1 (1.58) und Gespräch 2 (1.59) bei der Firma IT Perfekt. Ordnen Sie jede Beobachtung dem passenden Gespräch zu.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "Gespräch 1 (negativ)",
     "Gespräch 2 (positiv)"
    ],
    "rows": [
     {
      "label": "1. Der Anrufer sagt seinen Namen zunächst nicht und ist unfreundlich.",
      "ans": "Gespräch 1 (negativ)"
     },
     {
      "label": "2. Der Anrufer nennt sofort seinen Namen und grüßt freundlich.",
      "ans": "Gespräch 2 (positiv)"
     },
     {
      "label": "3. Man hört Radiomusik und der Anrufer spricht nebenbei mit Manni.",
      "ans": "Gespräch 1 (negativ)"
     },
     {
      "label": "4. Es gibt keine Hintergrundgeräusche; der Anrufer hat Stift/Papier bereit.",
      "ans": "Gespräch 2 (positiv)"
     },
     {
      "label": "5. Der Anrufer unterbricht Frau Mönch am Ende.",
      "ans": "Gespräch 1 (negativ)"
     },
     {
      "label": "6. Der Anrufer lässt Frau Mönch ausreden und wiederholt die Telefonnummer.",
      "ans": "Gespräch 2 (positiv)"
     }
    ],
    "solutionText": "KB 12a:\n• Gespräch 1 (negativ): Anrufer sagt Namen nicht, unfreundlich, hört Radiomusik, spricht mit anderer Person, nicht vorbereitet, nichts zum Schreiben bereit, unterbricht.\n• Gespräch 2 (positiv): nennt Namen, spricht klar & deutlich, keine Hintergrundgeräusche, freundlich, vorbereitet, etwas zum Schreiben, lässt ausreden, wiederholt Telefonnummer, bedankt sich, verabschiedet sich höflich.",
    "audioIds": [
     "kb_1_58",
     "kb_1_59"
    ]
   },
   {
    "id": "kb_12b",
    "source": "KB",
    "badge": "KB 12b · 🎧 1.60 · 🎬 R2",
    "title": "Telefongespräch planen & Gut gesagt: Rückmeldung geben",
    "audioId": "kb_1_60",
    "videoId": "vid_rc6",
    "redemittelId": "r_telefon",
    "stimulusHtml": "<div class=\"two-col-ref\">\n        <div><strong>Situation A:</strong> <em>Person A:</em> Sie rufen bei Herrn Jeschke („Agentur10“) an. Er ist nicht da. Sie möchten einen Rückruf.<br><em>Firma A:</em> Herr Jeschke ist bei einem Kunden. Noch einmal anrufen oder Nachricht hinterlassen?</div>\n        <div><strong>Situation B:</strong> <em>Person B:</em> Sie rufen bei „Meisterfix“ an und möchten Frau Bloch sprechen. Sie brauchen ihre Durchwahl.<br><em>Firma B:</em> Frau Bloch ist nicht am Schreibtisch. Etwas ausrichten?</div>\n      </div>",
    "instruction": "Hören Sie die Ausdrücke zur Rückmeldung (Track 1.60) und sehen/lesen Sie Redemittelclip R2. Schreiben Sie dann einen Telefondialog zu Situation A oder B.",
    "type": "writing",
    "promptText": "Firma: Firma Agentur10, guten Tag. Was kann ich für Sie tun?\nAnrufer/in: Guten Tag, hier ist ...",
    "solutionText": "KB 12b Musterdialog (Situation B):\nFirma: Meisterfix, guten Tag. Sie sprechen mit ...\nAnrufer/in: Guten Tag, hier ist ... Kann ich bitte mit Frau Bloch sprechen?\nFirma: Tut mir leid, Frau Bloch ist gerade nicht an ihrem Schreibtisch. Kann ich etwas ausrichten?\nAnrufer/in: Nein, danke. Könnten Sie mir bitte ihre Durchwahl geben?\nFirma: Ja, in Ordnung. Die Durchwahl ist 44 12.\nAnrufer/in: 44 12, vielen Dank! Auf Wiederhören."
   },
   {
    "id": "kb_13a",
    "source": "KB",
    "badge": "KB 13a",
    "title": "Die Arbeitswelt von gestern, heute und morgen",
    "instruction": "Was hat sich in der Arbeitswelt verändert, was ändert sich gerade? Sammeln Sie erste Ideen.",
    "type": "writing",
    "promptText": "Früher hat man oft ... Heute arbeitet man viel mit ... In Zukunft ...",
    "solutionText": "KB 13a Beispiele: Früher hatte man meist einen festen Beruf ein Leben lang im Büro oder in der Fabrik. Heute arbeiten viele mobil mit Laptop und Smartphone, in internationalen Teams und müssen lebenslang lernen."
   },
   {
    "id": "kb_13b",
    "source": "KB",
    "badge": "KB 13b",
    "title": "Lesetext „Die moderne Arbeitswelt“: Überschriften zuordnen",
    "images": [
     {
      "src": "assets/kap6/kb_13b_vr.webp",
      "caption": "Virtuelle Zusammenarbeit",
      "size": "sm"
     },
     {
      "src": "assets/kap6/kb_13b_roboter_hand.webp",
      "caption": "Roboter & Digitalisierung",
      "size": "sm"
     },
     {
      "src": "assets/kap6/kb_13b_roboter_cartoon.webp",
      "caption": "Arbeitsleben mit Maschinen",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\">\n        <strong>Die moderne Arbeitswelt</strong><br>\n        <em>Einleitung:</em> Die Arbeitswelt verändert sich schnell. Manche Berufe braucht man nicht mehr und neue kommen dazu. Wissen wird schnell alt und neue Kompetenzen werden wichtiger. Im 20. Jahrhundert hat man lang bei einer Firma gearbeitet, im 21. Jahrhundert muss man häufig den Job wechseln.<br>\n        <strong>A:</strong> Ein festes Büro gibt es nicht mehr. Schon heute arbeiten viele Leute mobil mit ihrem Laptop oder Smartphone. So sind sie für die Firmen immer erreichbar, auch am Wochenende und im Urlaub. Da ist es wichtig, dass man nicht zu viel arbeitet und die Freizeit nicht vergisst.<br>\n        <strong>B:</strong> Die Arbeit wird virtuell, das Team wird international. Ohne Zusammenarbeit und Vernetzung funktioniert nichts mehr im Job. Video- und Telefonkonferenzen, Austausch von Dateien? Alles kein Problem mit dem Internet.<br>\n        <strong>C:</strong> Die Digitalisierung nimmt überall zu. Viele Arbeitsplätze werden unnötig, weil Computer besser und schneller arbeiten. Auch Roboter helfen den Menschen und werden immer wichtiger. Sie arbeiten in Fabriken oder machen leichte Hausarbeit.<br>\n        <strong>D:</strong> Betriebe machen oft nur befristete Verträge für Projekte und nicht für viele Jahre. Feste Arbeitsplätze werden selten. Vielleicht bekommt in der Zukunft jeder ein Grundeinkommen, auch ohne Job. Da bleibt mehr Zeit für kreative Tätigkeiten und für Familie, Freunde und die Freizeit.<br>\n        <strong>E:</strong> Die Menschen werden älter, bleiben länger gesund und arbeiten länger. Arbeitsplätze und Arbeitszeiten müssen auch für ältere Menschen passen. Lebenslanges Lernen ist besonders wichtig, wenn man im Job erfolgreich bleiben will.<br>\n        <strong>F:</strong> Natürlich möchten viele eine Familie und Kinder haben und genauso arbeiten wie die Kollegen und Kolleginnen ohne Kinder. Passende Arbeitszeiten und Kindergärten sind wichtig, weil dann auch Eltern problemlos arbeiten können.\n      </div>",
    "instruction": "Ordnen Sie den sechs Abschnitten A–F jeweils die passende Überschrift (1–6) zu.",
    "type": "book-two-col",
    "options": [
     "1",
     "2",
     "3",
     "4",
     "5",
     "6"
    ],
    "rightCol": [
     {
      "k": "1",
      "txt": "Arbeit und Familie"
     },
     {
      "k": "2",
      "txt": "Wann habe ich wirklich frei?"
     },
     {
      "k": "3",
      "txt": "Das Arbeitsleben mit Maschinen"
     },
     {
      "k": "4",
      "txt": "Geld mit und ohne Arbeit"
     },
     {
      "k": "5",
      "txt": "Arbeiten im Alter"
     },
     {
      "k": "6",
      "txt": "Internationale Zusammenarbeit"
     }
    ],
    "items": [
     {
      "q": "Abschnitt A",
      "ans": "2"
     },
     {
      "q": "Abschnitt B",
      "ans": "6"
     },
     {
      "q": "Abschnitt C",
      "ans": "3"
     },
     {
      "q": "Abschnitt D",
      "ans": "4"
     },
     {
      "q": "Abschnitt E",
      "ans": "5"
     },
     {
      "q": "Abschnitt F",
      "ans": "1"
     }
    ],
    "solutionText": "KB 13b: A Wann habe ich wirklich frei? (2) · B Internationale Zusammenarbeit (6) · C Das Arbeitsleben mit Maschinen (3) · D Geld mit und ohne Arbeit (4) · E Arbeiten im Alter (5) · F Arbeit und Familie (1)."
   },
   {
    "id": "kb_13c",
    "source": "KB",
    "badge": "KB 13c",
    "title": "Schlüsselwörter notieren und Abschnitte wiedergeben",
    "instruction": "Wählen Sie zwei Abschnitte aus 13b, notieren Sie Schlüsselwörter und fassen Sie die Informationen in eigenen Worten zusammen.",
    "type": "writing",
    "promptText": "Abschnitt A (Schlüsselwörter: kein festes Büro, mobil, Laptop, immer erreichbar, Freizeit): ...",
    "solutionText": "KB 13c Beispiel: Abschnitt C — Schlüsselwörter: Digitalisierung, Computer schneller, Roboter in Fabriken & Hausarbeit. Viele klassische Arbeitsplätze fallen weg, aber Maschinen unterstützen die Menschen."
   },
   {
    "id": "kb_14a",
    "source": "KB",
    "badge": "KB 14a · 🎬 Szene 14",
    "title": "Netzwerk-WG Szene 14: Wann fahren wir?",
    "videoId": "vid_14",
    "images": [
     {
      "src": "assets/kap6/kb_14a_szene14.webp",
      "caption": "KB 14a · Luca, Anna und Bea in der WG",
      "size": "md"
     }
    ],
    "instruction": "Sehen/lesen Sie Szene 14 (Button 🎬 Video-Szene). Welche Sätze sind richtig, welche falsch?",
    "type": "tf",
    "items": [
     {
      "q": "1. Anna und Bea wollen am Freitag gemeinsam wegfahren.",
      "ans": "richtig"
     },
     {
      "q": "2. Sie wollen zum Frühstück in Würzburg sein.",
      "ans": "falsch"
     },
     {
      "q": "3. Sie reservieren einen Sitzplatz im ICE.",
      "ans": "falsch"
     },
     {
      "q": "4. Luca hat in Würzburg einen Gebärdenkurs gemacht.",
      "ans": "richtig"
     },
     {
      "q": "5. Anna und Bea wollen Rosalia kennenlernen.",
      "ans": "richtig"
     }
    ],
    "solutionText": "KB 14a: richtig: 1, 4, 5 · falsch: 2 (Sie fahren nach dem Frühstück ab), 3 (Sie nehmen das Bayern-Ticket im Regionalzug und reservieren nicht)."
   },
   {
    "id": "kb_14b",
    "source": "KB",
    "badge": "KB 14b · 🎬 Szene 14",
    "title": "Fragen zu Szene 14 beantworten",
    "videoId": "vid_14",
    "instruction": "Beantworten Sie die vier Fragen zu Szene 14.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Warum fahren Anna und Bea mit dem Zug um 11:00 Uhr?",
      "ans": "Der ICE ist zu teuer, sie nehmen das Bayernticket.",
      "alt": [
       "Der Zug um 11 Uhr ist billiger als der ICE",
       "Weil der ICE zu teuer ist",
       "Sie buchen das Bayernticket"
      ]
     },
     {
      "pre": "2. Warum findet Luca, dass ein Wochenende in Würzburg eine gute Idee ist?",
      "ans": "Würzburg ist sehr schön und sie können dort Rosalia treffen.",
      "alt": [
       "Würzburg ist schön und Rosalia wohnt dort"
      ]
     },
     {
      "pre": "3. Wer ist Rosalia?",
      "ans": "Eine gehörlose Freundin von Luca.",
      "alt": [
       "eine gehörlose Freundin von Luca, sie gibt Gebärdenkurse",
       "Lucas Freundin in Würzburg"
      ]
     },
     {
      "pre": "4. Welchen Tipp bekommen Anna und Bea von Luca?",
      "ans": "Sie sollen einen Schnupperkurs bei Rosalia machen.",
      "alt": [
       "Einen Schnupperkurs in Gebärdensprache bei Rosalia machen."
      ]
     }
    ],
    "solutionText": "KB 14b:\n1. Der Zug um 11 Uhr ist billiger als der ICE / Die Fahrt im ICE ist zu teuer, deshalb buchen Anna und Bea das Bayernticket (damit kann man den ICE nicht nehmen).\n2. Würzburg ist sehr schön und Anna und Bea können dort Rosalia treffen.\n3. Rosalia ist eine gehörlose Freundin von Luca. Sie gibt Gebärdenkurse.\n4. Sie sollen einen Schnupperkurs bei Rosalia machen."
   },
   {
    "id": "kb_15a",
    "source": "KB",
    "badge": "KB 15a · 🎬 Szene 15",
    "title": "Der Schnupperkurs: Worüber unterhalten sie sich?",
    "videoId": "vid_15",
    "instruction": "Sehen/lesen Sie Szene 15. Notieren Sie, worüber sich Anna, Bea und Rosalia unterhalten.",
    "type": "writing",
    "promptText": "Sie unterhalten sich über Tee, ...",
    "solutionText": "KB 15a: Sie unterhalten sich über: Tee, Teller, Alphabet, Namen (Rosalia, Anna, Bea), Herkunftsstädte (München, Bremen), Beruf/Job/Praktikum (Film-Agentur, Ingenieur-Büro, Industrie-Kauffrau, Kommunikation über Vermittlungsstellen)."
   },
   {
    "id": "kb_15b",
    "source": "KB",
    "badge": "KB 15b · 🎬 Szene 15",
    "title": "Wie verständigt sich Rosalia mit Anna und Bea?",
    "videoId": "vid_15",
    "images": [
     {
      "src": "assets/kap6/kb_15b_A.webp",
      "caption": "Foto A",
      "size": "sm"
     },
     {
      "src": "assets/kap6/kb_15b_B.webp",
      "caption": "Foto B",
      "size": "sm"
     },
     {
      "src": "assets/kap6/kb_15b_C.webp",
      "caption": "Foto C",
      "size": "sm"
     },
     {
      "src": "assets/kap6/kb_15b_D.webp",
      "caption": "Foto D",
      "size": "sm"
     },
     {
      "src": "assets/kap6/kb_15b_E.webp",
      "caption": "Foto E",
      "size": "sm"
     }
    ],
    "instruction": "Ordnen Sie den fünf Sätzen jeweils das passende Foto (A–E) zu.",
    "type": "book-horizontal",
    "options": [
     "A",
     "B",
     "C",
     "D",
     "E"
    ],
    "items": [
     {
      "label": "1. Anna und Bea sprechen sehr deutlich. Rosalia sieht genau auf ihren Mund.",
      "ans": "C"
     },
     {
      "label": "2. Rosalia schreibt auf einen Zettel.",
      "ans": "D"
     },
     {
      "label": "3. Rosalia zeigt auf Dinge.",
      "ans": "A"
     },
     {
      "label": "4. Rosalia macht eine Gebärde.",
      "ans": "E"
     },
     {
      "label": "5. Sie buchstabieren Wörter.",
      "ans": "B"
     }
    ],
    "solutionText": "KB 15b: 1 C · 2 D · 3 A · 4 E · 5 B (Reihenfolge im Buch: C, D, A, E, B)."
   },
   {
    "id": "kb_16a",
    "source": "KB",
    "badge": "KB 16a · 🎬 16",
    "title": "Das Finger-Alphabet: Namen buchstabieren",
    "instruction": "Üben Sie das Finger-Alphabet aus Szene 16: Buchstabieren Sie Ihren Namen und raten Sie Wörter „stumm“ (Lippenlesen).",
    "type": "writing",
    "promptText": "Mein Name mit Buchstaben: ... | Zwei Wörter zum stummen Üben: ...",
    "solutionText": "KB 16a Hinweis: In der Deutschen Gebärdensprache (DGS) werden Namen und unbekannte Fachwörter mit dem Fingeralphabet buchstabiert; zusätzlich hilft deutliches, ruhiges Sprechen für das Lippenlesen.",
    "videoId": "vid_16"
   },
   {
    "id": "kb_16b",
    "source": "KB",
    "badge": "KB 16b",
    "title": "Eigene Gebärden für Gegenstände aus dem Kursraum",
    "instruction": "Erfinden und beschreiben Sie eigene Gebärden für zwei Gegenstände aus dem Kursraum (z. B. Buch, Stift, Tafel, Laptop).",
    "type": "writing",
    "promptText": "Gegenstand 1 (z. B. Buch): Hände wie ein Buch aufklappen.\nGegenstand 2: ...",
    "solutionText": "KB 16b Beispiele: 1. Das Buch: beide Handflächen zusammenlegen und öffnen. · 2. Der Stift / Schreiben: mit Daumen und Zeigefinger eine Schreibbewegung in der Luft machen. · 3. Das Handy: eine Hand ans Ohr halten.",
    "videoId": "vid_16"
   },
   {
    "id": "ub_11",
    "source": "ÜB",
    "badge": "ÜB 11",
    "title": "Auf Deutsch telefonieren: Tipps sortieren",
    "redemittelId": "r_telefon",
    "instruction": "Sortieren Sie alle Tipps zum Telefonieren: Gehören sie in „Vor dem Telefonieren“ oder „Beim Telefonieren“?",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "Vor dem Telefonieren",
     "Beim Telefonieren"
    ],
    "rows": [
     {
      "label": "1. das Ziel überlegen: Was wollen Sie?",
      "ans": "Vor dem Telefonieren"
     },
     {
      "label": "2. wichtige Ausdrücke sammeln und aufschreiben",
      "ans": "Vor dem Telefonieren"
     },
     {
      "label": "3. Ihre Fragen oder Ihr Problem notieren",
      "ans": "Vor dem Telefonieren"
     },
     {
      "label": "4. Papier und Stift bereitlegen",
      "ans": "Vor dem Telefonieren"
     },
     {
      "label": "5. nachfragen, wenn etwas unklar ist",
      "ans": "Beim Telefonieren"
     },
     {
      "label": "6. die Namen von Personen notieren",
      "ans": "Beim Telefonieren"
     },
     {
      "label": "7. freundlich bleiben",
      "ans": "Beim Telefonieren"
     },
     {
      "label": "8. lächeln",
      "ans": "Beim Telefonieren"
     },
     {
      "label": "9. klar und deutlich sprechen",
      "ans": "Beim Telefonieren"
     }
    ],
    "solutionText": "ÜB 11:\n• Vor dem Telefonieren: Überlegen Sie das Ziel: Was wollen Sie? · Sammeln Sie wichtige Ausdrücke und schreiben Sie diese auf. · Notieren Sie Ihre Fragen oder Ihr Problem. · Legen Sie Papier und Stift bereit.\n• Beim Telefonieren: Fragen Sie nach, wenn etwas unklar ist. · Notieren Sie die Namen von Personen. · Bleiben Sie freundlich. · Lächeln Sie. · Sprechen Sie klar und deutlich."
   },
   {
    "id": "ub_12a_1",
    "source": "ÜB",
    "badge": "ÜB 12a (1)",
    "title": "Telefongespräch 1 ordnen (Firma Köhne)",
    "redemittelId": "r_telefon",
    "instruction": "Ordnen Sie den Sätzen 1–5 von Firma Köhne die richtigen Antworten A–E von Frau Kuhn zu.",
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
      "txt": "Nein, danke. Ich rufe später noch mal an. Ist Frau Wenger am Nachmittag da?"
     },
     {
      "k": "B",
      "txt": "Können Sie mir bitte die Durchwahl von Frau Wenger geben?"
     },
     {
      "k": "C",
      "txt": "Guten Tag! Mein Name ist Mia Kuhn. Kann ich bitte Frau Wenger sprechen?"
     },
     {
      "k": "D",
      "txt": "Auf Wiederhören."
     },
     {
      "k": "E",
      "txt": "Durchwahl 42 24. Vielen Dank."
     }
    ],
    "items": [
     {
      "q": "1. Firma Köhne, Sie sprechen mit David Achner. Was kann ich für Sie tun?",
      "ans": "C"
     },
     {
      "q": "2. Frau Wenger ist gerade nicht am Platz. Kann ich etwas ausrichten?",
      "ans": "A"
     },
     {
      "q": "3. Ab zwei ist sie bestimmt wieder in ihrem Büro.",
      "ans": "B"
     },
     {
      "q": "4. Aber gern. Also, 0224 / 83 14 12. Und die Durchwahl ist 42 24.",
      "ans": "E"
     },
     {
      "q": "5. Gern, Frau Kuhn. Auf Wiederhören.",
      "ans": "D"
     }
    ],
    "solutionText": "ÜB 12a Gespräch 1: 1 C · 2 A · 3 B · 4 E · 5 D."
   },
   {
    "id": "ub_12a_2",
    "source": "ÜB",
    "badge": "ÜB 12a (2)",
    "title": "Telefongespräch 2 ordnen (Buchhandlung Parnass)",
    "redemittelId": "r_telefon",
    "instruction": "Ordnen Sie den Sätzen 1–4 der Buchhandlung Parnass die richtigen Antworten A–D von Herrn Nowak zu.",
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
      "txt": "Ja, aber am Vormittag. Er kann mich bis zwölf unter dieser Nummer erreichen."
     },
     {
      "k": "B",
      "txt": "Ja, bitte. Herr Felder soll mich morgen Vormittag zurückrufen."
     },
     {
      "k": "C",
      "txt": "Hier spricht Mark Nowak. Können Sie mich bitte mit Herrn Felder verbinden?"
     },
     {
      "k": "D",
      "txt": "Vielen Dank. Auf Wiederhören."
     }
    ],
    "items": [
     {
      "q": "1. Guten Tag, Buchhandlung Parnass, Rima.",
      "ans": "C"
     },
     {
      "q": "2. Tut mir leid, Herr Felder ist außer Haus. Möchten Sie eine Nachricht hinterlassen?",
      "ans": "B"
     },
     {
      "q": "3. Okay, er soll Sie morgen zurückrufen.",
      "ans": "A"
     },
     {
      "q": "4. Das richte ich gern aus, Herr Nowak.",
      "ans": "D"
     }
    ],
    "solutionText": "ÜB 12a Gespräch 2: 1 C · 2 B · 3 A · 4 D."
   },
   {
    "id": "ub_12b",
    "source": "ÜB",
    "badge": "ÜB 12b · 🎧 1.55",
    "title": "Telefongespräche hören und den Anrufer / die Anruferin sprechen",
    "audioId": "ub_1_55",
    "redemittelId": "r_telefon",
    "instruction": "Hören Sie die Firma-Rolle in Track ÜB 1.55 und sprechen Sie die Rolle des Anrufers / der Anruferin in den Pausen mit.",
    "type": "writing",
    "promptText": "Notieren Sie eigene Telefon-Notizen (Name, Durchwahl, Rückrufwunsch) aus dem Hörtraining:",
    "solutionText": "ÜB 12b: Gespräch 1: Durchwahl von Frau Wenger = 42 24 (ab 14 Uhr). · Gespräch 2: Herr Felder (außer Haus) soll Herrn Nowak morgen Vormittag bis 12 Uhr zurückrufen."
   },
   {
    "id": "ub_13",
    "source": "ÜB",
    "badge": "ÜB 13",
    "title": "Die moderne Arbeitswelt: Was ist für Sie positiv (+), was negativ (-)?",
    "instruction": "Bewerten Sie die zehn Aspekte der modernen Arbeitswelt und begründen Sie kurz Ihre Meinung.",
    "stimulusHtml": "<div class=\"note-box\">\n        1. immer neue Kompetenzen nötig · 2. lebenslanges Lernen wichtig · 3. keine festen Jobs · 4. immer erreichbar sein · 5. keine festen Arbeitszeiten · 6. mit Laptop und Handy mobil arbeiten · 7. Teamarbeit und Projekte wichtig · 8. Telefon- und Videokonferenzen · 9. immer mehr Roboter · 10. mehr Zeit für Familie und Kreatives\n      </div>",
    "type": "writing",
    "promptText": "Positiv (+): Nr. 2, 6, 7, 10, weil ...\nNegativ (-): Nr. 3, 4, weil ...",
    "solutionText": "ÜB 13 Beispiel: Positiv finde ich lebenslanges Lernen, Teamarbeit und mobiles Arbeiten mit dem Laptop, weil man flexibel bleibt. Negativ finde ich, wenn man immer erreichbar sein muss oder keine festen Jobs hat."
   },
   {
    "id": "ub_r1",
    "source": "ÜB",
    "badge": "ÜB R1",
    "title": "Rückblick R1: Freizeitmöglichkeiten in Bern",
    "redemittelId": "r_abend",
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>Tanzfestival Steps im Stadttheater Bern:</strong> Moderner Tanz mit Live-Musik und Diskussion mit dem Publikum · 25.04. um 20 Uhr · Eintritt ab 32,- CHF<br>\n        <strong>Live-Konzert mit der Schweizer Rapperin Big Zis:</strong> Rockig, exzentrisch und frech! · Mittwoch 25.04. in der Eventhalle Baden · Eintritt 45,- CHF<br>\n        <strong>Stadtführung bei Nacht:</strong> Gehen Sie mit uns durch das nächtliche Bern. Viele interessante und spannende Geschichten · Beginn 24 Uhr vor dem Rathaus · Kosten: 25,- CHF pro Person\n      </div>",
    "instruction": "Lesen Sie die drei Angebote in Bern und schreiben Sie einen kurzen Dialog oder eine Empfehlung: Welches Angebot wählen Sie für den Abend und warum?",
    "type": "writing",
    "promptText": "Am 25.04. möchte ich am liebsten ... besuchen, weil ...",
    "solutionText": "ÜB R1 Beispiel: Ich möchte am liebsten zur Stadtführung bei Nacht gehen, weil ich Bern noch nicht gut kenne und spannende Geschichten über die Stadt hören möchte. Außerdem ist 25,- CHF sehr preiswert."
   },
   {
    "id": "ub_r2",
    "source": "ÜB",
    "badge": "ÜB R2",
    "title": "Rückblick R2: Was hat Jana beruflich gemacht?",
    "grammarId": "g_werden",
    "instruction": "Schreiben Sie zu den sechs Stichpunkten vollständige Sätze in der Vergangenheit (Präteritum/Perfekt) über Jana.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. nicht so lange / in die Schule gehen / wollen →",
      "ans": "Jana wollte nicht so lange in die Schule gehen.",
      "alt": [
       "Sie wollte nicht so lange in die Schule gehen.",
       "Jana wollte nicht so lange in die Schule gehen"
      ]
     },
     {
      "pre": "2. nach der Schule / Verkäuferin werden →",
      "ans": "Nach der Schule ist sie Verkäuferin geworden.",
      "alt": [
       "Nach der Schule wurde sie Verkäuferin.",
       "Nach der Schule ist sie Verkäuferin geworden"
      ]
     },
     {
      "pre": "3. mit 22 Jahren / Abendkurse besuchen →",
      "ans": "Mit 22 Jahren hat sie Abendkurse besucht.",
      "alt": [
       "Mit 22 Jahren hat sie Abendkurse besucht"
      ]
     },
     {
      "pre": "4. drei Jahre später / Abitur machen →",
      "ans": "Drei Jahre später hat sie Abitur gemacht.",
      "alt": [
       "Drei Jahre später hat sie Abitur gemacht"
      ]
     },
     {
      "pre": "5. nach dem Abitur / Informatik studieren →",
      "ans": "Nach dem Abitur hat Jana Informatik studiert.",
      "alt": [
       "Nach dem Abitur hat sie Informatik studiert.",
       "Nach dem Abitur hat Jana Informatik studiert"
      ]
     },
     {
      "pre": "6. dann / Programmiererin werden →",
      "ans": "Dann ist sie Programmiererin geworden.",
      "alt": [
       "Dann wurde sie Programmiererin.",
       "Dann ist sie Programmiererin geworden"
      ]
     }
    ],
    "solutionText": "ÜB R2:\n1. Jana wollte nicht so lange in die Schule gehen.\n2. Nach der Schule ist sie Verkäuferin geworden.\n3. Mit 22 Jahren hat sie Abendkurse besucht.\n4. Drei Jahre später hat sie Abitur gemacht.\n5. Nach dem Abitur hat Jana Informatik studiert.\n6. Dann ist sie Programmiererin geworden."
   },
   {
    "id": "ub_r3",
    "source": "ÜB",
    "badge": "ÜB R3 · 🎧 1.56",
    "title": "Rückblick R3: Telefongespräch hören",
    "audioId": "ub_1_56",
    "redemittelId": "r_telefon",
    "instruction": "Hören Sie das Telefongespräch (Track ÜB 1.56) und notieren Sie die drei Informationen.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Mit wem möchte Herr Jeschke sprechen?",
      "ans": "Mit Herrn Mendes.",
      "alt": [
       "Herrn Mendes",
       "Mendes",
       "Mit Herrn Mendes"
      ]
     },
     {
      "pre": "2. Wann ist diese Person erreichbar?",
      "ans": "Morgen ab 9 Uhr.",
      "alt": [
       "morgen ab 9 Uhr",
       "ab 9 Uhr",
       "morgen ab neun Uhr"
      ]
     },
     {
      "pre": "3. Wie ist die Durchwahl?",
      "ans": "509",
      "alt": [
       "509."
      ]
     }
    ],
    "solutionText": "ÜB R3: Mit wem …? Mit Herrn Mendes. · Wann …? Morgen ab 9 Uhr. · Wie …? 509."
   },
   {
    "id": "ub_lws",
    "source": "ÜB",
    "badge": "ÜB LWS",
    "title": "Lernwortschatz (ÜB S. 153): Mit dem Zug fahren (Reihenfolge)",
    "redemittelId": "r_schalter",
    "instruction": "Sie wollen mit dem Zug fahren. Notieren Sie mindestens sieben Ausdrücke aus dem Lernwortschatz in der zeitlichen Reihenfolge (von „eine gute Zugverbindung suchen“ bis „aussteigen“).",
    "type": "writing",
    "promptText": "1. eine gute Zugverbindung suchen, 2. ..., ..., 8. aussteigen",
    "solutionText": "ÜB LWS Beispiel:\n1. eine gute Zugverbindung suchen · 2. das Ticket kaufen · 3. einen Sitzplatz reservieren · 4. zum Bahnhof gehen/fahren · 5. in den Zug einsteigen · 6. ins Bordrestaurant gehen · 7. in … umsteigen · 8. in … ankommen · 9. aussteigen."
   }
  ]
 }
];
  const VOCAB_DATA = [
 {
  "id": "taetigkeit",
  "thema": "Arbeitswelten",
  "aufgabe": "2a",
  "type": "noun",
  "de": "die Tätigkeit, -en",
  "speak": "die Tätigkeit, die Tätigkeiten",
  "en": "activity / task / job duty",
  "ex": "Welche Tätigkeit macht dir bei der Arbeit am meisten Spaß?",
  "ar": "العمل"
 },
 {
  "id": "einhalten",
  "thema": "Arbeitswelten",
  "aufgabe": "2a",
  "type": "verb",
  "de": "ein|halten, er hält ein, hat eingehalten (einen Termin einhalten)",
  "speak": "einen Termin einhalten",
  "en": "to keep / meet (a deadline/appointment)",
  "ex": "Auf der Baustelle muss ich alle Termine einhalten.",
  "ar": "يلتزم بالموعد"
 },
 {
  "id": "beraten",
  "thema": "Arbeitswelten",
  "aufgabe": "2a",
  "type": "verb",
  "de": "beraten, er berät, hat beraten",
  "speak": "beraten, er berät, hat beraten",
  "en": "to advise / counsel",
  "ex": "Samuel berät seine Schüler bei den Projekten gern.",
  "ar": "ينصح"
 },
 {
  "id": "beeilen",
  "thema": "Arbeitswelten",
  "aufgabe": "1b",
  "type": "verb",
  "de": "sich beeilen",
  "speak": "sich beeilen",
  "en": "to hurry",
  "ex": "Beeil dich, wir warten schon in der Bar!",
  "ar": "يسرع"
 },
 {
  "id": "klappen",
  "thema": "Arbeitswelten",
  "aufgabe": "1b",
  "type": "verb",
  "de": "klappen",
  "speak": "klappen",
  "en": "to work out / go well",
  "ex": "Hier auf der Baustelle klappt heute gar nichts!",
  "ar": "يتم بنجاح"
 },
 {
  "id": "aerger",
  "thema": "Arbeitswelten",
  "aufgabe": "1b",
  "type": "noun",
  "de": "der Ärger (Sg.)",
  "speak": "der Ärger",
  "en": "trouble / annoyance",
  "ex": "Gab es heute Ärger mit den Schülern?",
  "ar": "الغضب"
 },
 {
  "id": "erleben",
  "thema": "Arbeitswelten",
  "aufgabe": "5a",
  "type": "verb",
  "de": "erleben",
  "speak": "erleben",
  "en": "to experience",
  "ex": "Erleben Sie eine große Sängerin live in Wiesbaden!",
  "ar": "يعايش"
 },
 {
  "id": "trainer",
  "thema": "Arbeitswelten",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Trainer, -",
  "speak": "der Trainer, die Trainer",
  "en": "trainer / coach (male)",
  "ex": "Im Studio arbeiten nette Trainer.",
  "ar": "المدرب"
 },
 {
  "id": "trainerin",
  "thema": "Arbeitswelten",
  "aufgabe": "5a",
  "type": "noun",
  "de": "die Trainerin, -nen",
  "speak": "die Trainerin, die Trainerinnen",
  "en": "trainer / coach (female)",
  "ex": "Eine professionelle Trainerin hilft beim Sport.",
  "ar": "المدربة"
 },
 {
  "id": "professionell",
  "thema": "Arbeitswelten",
  "aufgabe": "5c",
  "type": "adj",
  "de": "professionell",
  "speak": "professionell",
  "en": "professional",
  "ex": "Professionelle Trainerinnen erwarten Sie im Fit plus.",
  "ar": "محترف"
 },
 {
  "id": "vokabel",
  "thema": "Arbeitswelten",
  "aufgabe": "2c",
  "type": "noun",
  "de": "die Vokabel, -n",
  "speak": "die Vokabel, die Vokabeln",
  "en": "vocabulary word",
  "ex": "Ich lerne jeden Tag zehn neue Vokabeln.",
  "ar": "المفردة اللغوية"
 },
 {
  "id": "bahn",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "die Bahn, -en",
  "speak": "die Bahn, die Bahnen",
  "en": "train / railway",
  "ex": "Viele Leute fahren jeden Tag mit der Bahn.",
  "ar": "القطار"
 },
 {
  "id": "bahnhofshalle",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "die Bahnhofshalle, -n",
  "speak": "die Bahnhofshalle, die Bahnhofshallen",
  "en": "station concourse / main hall",
  "ex": "In der Bahnhofshalle warten viele Fahrgäste.",
  "ar": "صالة المحطة"
 },
 {
  "id": "fahrplan",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "der Fahrplan, \"-e",
  "speak": "der Fahrplan, die Fahrpläne",
  "en": "timetable / schedule",
  "ex": "Links sieht eine Frau auf den Fahrplan.",
  "ar": "جدول مواعيد السفر"
 },
 {
  "id": "zugverbindung",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "4a",
  "type": "noun",
  "de": "die Zugverbindung, -en",
  "speak": "die Zugverbindung, die Zugverbindungen",
  "en": "train connection",
  "ex": "Wir suchen eine schnelle Zugverbindung nach Wien.",
  "ar": "مواصلة القطار"
 },
 {
  "id": "durchsage",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "die Durchsage, -n",
  "speak": "die Durchsage, die Durchsagen",
  "en": "announcement",
  "ex": "Achten Sie auf die Durchsage am Gleis!",
  "ar": "الإعلان عبر مكبرات الصوت"
 },
 {
  "id": "wagen",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "der Wagen, -",
  "speak": "der Wagen, die Wagen",
  "en": "train carriage / car",
  "ex": "Unser reservierter Platz ist in Wagen 7.",
  "ar": "العربة"
 },
 {
  "id": "geschaeftsreise",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "3a",
  "type": "noun",
  "de": "die Geschäftsreise, -n",
  "speak": "die Geschäftsreise, die Geschäftsreisen",
  "en": "business trip",
  "ex": "David und Andreas fahren auf Geschäftsreise nach Wiesbaden.",
  "ar": "رحلة عمل"
 },
 {
  "id": "schalter",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "der Schalter, -",
  "speak": "der Schalter, die Schalter",
  "en": "ticket counter / window",
  "ex": "Ich kaufe das Ticket am Schalter.",
  "ar": "شباك الحجز"
 },
 {
  "id": "fahrkartenschalter",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "4b",
  "type": "noun",
  "de": "der Fahrkartenschalter, -",
  "speak": "der Fahrkartenschalter, die Fahrkartenschalter",
  "en": "ticket office / counter",
  "ex": "Am Fahrkartenschalter steht heute niemand.",
  "ar": "شباك بيع التذاكر"
 },
 {
  "id": "hinfahrt",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "3c",
  "type": "noun",
  "de": "die Hinfahrt (Sg.)",
  "speak": "die Hinfahrt",
  "en": "outbound journey",
  "ex": "Bei der Hinfahrt müssen wir in Mannheim umsteigen.",
  "ar": "رحلة الذهاب"
 },
 {
  "id": "rueckfahrt",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Rückfahrt (Sg.)",
  "speak": "die Rückfahrt",
  "en": "return journey",
  "ex": "Ich bin schon auf der Rückfahrt nach Hause.",
  "ar": "رحلة العودة"
 },
 {
  "id": "zurueckkommen",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "3b",
  "type": "verb",
  "de": "zurück|kommen, er kommt zurück, ist zurückgekommen",
  "speak": "zurückkommen, er kommt zurück, ist zurückgekommen",
  "en": "to come back / return",
  "ex": "Ich komme erst morgen Abend zurück.",
  "ar": "يعود"
 },
 {
  "id": "hin_zurueck",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "4b",
  "type": "other",
  "de": "hin und zurück",
  "speak": "hin und zurück",
  "en": "round trip / there and back",
  "ex": "Zwei Fahrkarten nach Wiesbaden, hin und zurück, bitte.",
  "ar": "ذهابًا وإيابًا"
 },
 {
  "id": "einfach",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "4b",
  "type": "adj",
  "de": "einfach (Nur einfach, bitte!)",
  "speak": "einfach",
  "en": "one-way (ticket)",
  "ex": "Möchten Sie hin und zurück? — Nein, einfach, bitte.",
  "ar": "ذهاب فقط"
 },
 {
  "id": "klasse",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "4b",
  "type": "noun",
  "de": "die Klasse, -n",
  "speak": "die Klasse, die Klassen",
  "en": "class (1st/2nd class)",
  "ex": "Wir nehmen eine Fahrkarte für die zweite Klasse.",
  "ar": "الدرجة"
 },
 {
  "id": "nebeneinander",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "4b",
  "type": "other",
  "de": "nebeneinander",
  "speak": "nebeneinander",
  "en": "next to each other",
  "ex": "Wir möchten bitte zwei Plätze nebeneinander.",
  "ar": "جنبًا إلى جنب"
 },
 {
  "id": "gang",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "4b",
  "type": "noun",
  "de": "der Gang, \"-e",
  "speak": "der Gang, die Gänge",
  "en": "aisle",
  "ex": "Wo möchten Sie sitzen: am Gang oder am Fenster?",
  "ar": "الممر"
 },
 {
  "id": "fahrgast",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "der Fahrgast, \"-e",
  "speak": "der Fahrgast, die Fahrgäste",
  "en": "passenger",
  "ex": "Liebe Fahrgäste, wir kommen in Kürze in München an.",
  "ar": "الراكب"
 },
 {
  "id": "schaffner",
  "thema": "am Bahnhof und am Schalter",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "der Schaffner, - / die Schaffnerin, -nen",
  "speak": "der Schaffner, die Schaffner",
  "en": "ticket inspector / conductor",
  "ex": "Der Schaffner kontrolliert die Fahrkarten im Zug.",
  "ar": "مفتّش التذاكر في القطار / مفتّشة التذاكر في القطار", "arSource": "Eigene Übersetzung"
 },
 {
  "id": "abendprogramm",
  "thema": "das Stadtprogramm",
  "aufgabe": "5a",
  "type": "noun",
  "de": "das Abend-Programm, -e",
  "speak": "das Abendprogramm, die Abendprogramme",
  "en": "evening program / entertainment",
  "ex": "Im Abendprogramm steht heute ein Konzert.",
  "ar": "البرنامج المسائي"
 },
 {
  "id": "stadtprogramm",
  "thema": "das Stadtprogramm",
  "aufgabe": "5a",
  "type": "noun",
  "de": "das Stadtprogramm, -e",
  "speak": "das Stadtprogramm, die Stadtprogramme",
  "en": "city events guide",
  "ex": "Hier finden Sie aktuelle Informationen über das Stadtprogramm.",
  "ar": "برنامج المدينة"
 },
 {
  "id": "ermaessigung",
  "thema": "das Stadtprogramm",
  "aufgabe": "5a",
  "type": "noun",
  "de": "die Ermäßigung, -en",
  "speak": "die Ermäßigung, die Ermäßigungen",
  "en": "discount / reduction",
  "ex": "Im Theater gibt es eine Ermäßigung für Schüler und Studenten.",
  "ar": "التخفيض"
 },
 {
  "id": "preiswert",
  "thema": "das Stadtprogramm",
  "aufgabe": "6",
  "type": "adj",
  "de": "preiswert",
  "speak": "preiswert",
  "en": "inexpensive / good value",
  "ex": "Kennst du hier ein preiswertes Restaurant?",
  "ar": "بسعر مناسب"
 },
 {
  "id": "band",
  "thema": "das Stadtprogramm",
  "aufgabe": "5a",
  "type": "noun",
  "de": "die Band, -s",
  "speak": "die Band, die Bands",
  "en": "band (music)",
  "ex": "Namika spielt mit ihrer Band ein Konzert in Wiesbaden.",
  "ar": "الفرقة الموسيقية"
 },
 {
  "id": "musiker",
  "thema": "das Stadtprogramm",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Musiker, -",
  "speak": "der Musiker, die Musiker",
  "en": "musician (male)",
  "ex": "Der Musiker hat gestern ein Konzert gegeben.",
  "ar": "الموسيقار"
 },
 {
  "id": "saengerin",
  "thema": "das Stadtprogramm",
  "aufgabe": "5a",
  "type": "noun",
  "de": "die Sängerin, -nen",
  "speak": "die Sängerin, die Sängerinnen",
  "en": "singer (female)",
  "ex": "Erleben Sie eine große Sängerin mit ihren neuen Liedern!",
  "ar": "المغنية"
 },
 {
  "id": "saenger",
  "thema": "das Stadtprogramm",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Sänger, -",
  "speak": "der Sänger, die Sänger",
  "en": "singer (male)",
  "ex": "Der Sänger der Band ist sehr bekannt.",
  "ar": "المغني"
 },
 {
  "id": "album",
  "thema": "das Stadtprogramm",
  "aufgabe": "5a",
  "type": "noun",
  "de": "das Album, Alben",
  "speak": "das Album, die Alben",
  "en": "album",
  "ex": "Sie kommt mit einem neuen Album auf Tour.",
  "ar": "الألبوم"
 },
 {
  "id": "fantastisch",
  "thema": "das Stadtprogramm",
  "aufgabe": "6",
  "type": "adj",
  "de": "fantastisch",
  "speak": "fantastisch",
  "en": "fantastic",
  "ex": "Das Konzert gestern Abend war einfach fantastisch!",
  "ar": "رائع"
 },
 {
  "id": "klassiker",
  "thema": "das Stadtprogramm",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Klassiker, -",
  "speak": "der Klassiker, die Klassiker",
  "en": "classic (play/film/book)",
  "ex": "Ein bekannter Klassiker von Dürrenmatt kommt auf die Bühne.",
  "ar": "الكلاسيكي"
 },
 {
  "id": "kommen_buehne",
  "thema": "das Stadtprogramm",
  "aufgabe": "5a",
  "type": "verb",
  "de": "kommen, er kommt, ist gekommen (auf die Bühne kommen)",
  "speak": "auf die Bühne kommen",
  "en": "to come on stage / be staged",
  "ex": "Im Mai kommt ein neues Stück auf die Bühne.",
  "ar": "يأتي"
 },
 {
  "id": "tagesgast",
  "thema": "das Stadtprogramm",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Tagesgast, \"-e",
  "speak": "der Tagesgast, die Tagesgäste",
  "en": "day guest / drop-in visitor",
  "ex": "Im Fitness-Studio sind auch Tagesgäste willkommen.",
  "ar": "زائر لمدة يوم"
 },
 {
  "id": "trattoria",
  "thema": "das Stadtprogramm",
  "aufgabe": "5a",
  "type": "noun",
  "de": "die Trattoria, Trattorien",
  "speak": "die Trattoria, die Trattorien",
  "en": "Italian restaurant / trattoria",
  "ex": "Die Trattoria Callas liegt am Luisenplatz.",
  "ar": "مطعم يتميز بجو أسري"
 },
 {
  "id": "wofuer",
  "thema": "das Stadtprogramm",
  "aufgabe": "5b",
  "type": "other",
  "de": "wofür",
  "speak": "wofür",
  "en": "what for / for which",
  "ex": "Wofür entscheiden sich David und Andreas am Ende?",
  "ar": "من أجل ماذا"
 },
 {
  "id": "artikelwort",
  "thema": "das Stadtprogramm",
  "aufgabe": "5c",
  "type": "noun",
  "de": "das Artikelwort, \"-er",
  "speak": "das Artikelwort, die Artikelwörter",
  "en": "article / determiner",
  "ex": "„Mein“ ist ein Artikelwort. Es steht vor einem Nomen.",
  "ar": "الأداة المعرفة والنكرة"
 },
 {
  "id": "kunstmuseum",
  "thema": "das Stadtprogramm",
  "aufgabe": "6",
  "type": "noun",
  "de": "das Kunstmuseum, Kunstmuseen",
  "speak": "das Kunstmuseum, die Kunstmuseen",
  "en": "art museum",
  "ex": "Gibt es an Ihrem Kursort ein Kunstmuseum?",
  "ar": "متحف للفنون"
 },
 {
  "id": "kursort",
  "thema": "das Stadtprogramm",
  "aufgabe": "6",
  "type": "noun",
  "de": "der Kursort, -e",
  "speak": "der Kursort, die Kursorte",
  "en": "course location / town",
  "ex": "Was kann man abends an Ihrem Kursort machen?",
  "ar": "مكان الكورس"
 },
 {
  "id": "genau",
  "thema": "das Stadtprogramm",
  "aufgabe": "5a",
  "type": "adj",
  "de": "genau",
  "speak": "genau",
  "en": "exact / right (genau richtig)",
  "ex": "Dann sind Sie bei uns genau richtig!",
  "ar": "بالضبط"
 },
 {
  "id": "musikerin",
  "thema": "das Stadtprogramm",
  "aufgabe": "5a",
  "type": "noun",
  "de": "die Musikerin, -nen",
  "speak": "die Musikerin, die Musikerinnen",
  "en": "musician (female)",
  "ex": "Die Musikerin tritt heute Abend im Stadttheater auf.",
  "ar": "عازفة موسيقية"
 },
 {
  "id": "theaterstueck",
  "thema": "das Stadtprogramm",
  "aufgabe": "5b",
  "type": "noun",
  "de": "das Theaterstück, -e",
  "speak": "das Theaterstück, die Theaterstücke",
  "en": "play / stage drama",
  "ex": "„Der Besuch der alten Dame“ ist ein berühmtes Theaterstück.",
  "ar": "المسرحية"
 },
 {
  "id": "berufswunsch",
  "thema": "den Beruf wechseln",
  "aufgabe": "8c",
  "type": "noun",
  "de": "der Berufswunsch, \"-e",
  "speak": "der Berufswunsch, die Berufswünsche",
  "en": "career wish / aspiration",
  "ex": "Welche Berufswünsche hatten Sie als Kind?",
  "ar": "الرغبة الوظيفية"
 },
 {
  "id": "beruflich",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "adj",
  "de": "beruflich",
  "speak": "beruflich",
  "en": "professional / career-wise",
  "ex": "Beruflich noch mal neu anfangen – ist das möglich?",
  "ar": "مهني"
 },
 {
  "id": "komplett",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "adj",
  "de": "komplett",
  "speak": "komplett",
  "en": "complete / completely",
  "ex": "Manche entscheiden sich beruflich für einen kompletten Neuanfang.",
  "ar": "تمامًا"
 },
 {
  "id": "neuanfang",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Neuanfang, \"-e",
  "speak": "der Neuanfang, die Neuanfänge",
  "en": "fresh start / new beginning",
  "ex": "Nach 20 Jahren wagt sie einen Neuanfang.",
  "ar": "بداية جديدة"
 },
 {
  "id": "selbststaendig",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "adj",
  "de": "selbstständig",
  "speak": "selbstständig",
  "en": "self-employed",
  "ex": "Sie hat sich mit einem eigenen Laden selbstständig gemacht.",
  "ar": "مستقل"
 },
 {
  "id": "mehr",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "other",
  "de": "mehr (keinen Chef mehr)",
  "speak": "kein Chef mehr",
  "en": "anymore / any longer",
  "ex": "Seit sie selbstständig ist, hat sie keinen Chef mehr.",
  "ar": "لم يعد"
 },
 {
  "id": "chance",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Chance, -n",
  "speak": "die Chance, die Chancen",
  "en": "chance / opportunity",
  "ex": "Sie wollte etwas Neues machen und hat die Chance genutzt.",
  "ar": "الفرصة"
 },
 {
  "id": "nutzen",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "verb",
  "de": "nutzen",
  "speak": "nutzen",
  "en": "to use / seize (an opportunity)",
  "ex": "Er hat die Chance genutzt und einen neuen Beruf gelernt.",
  "ar": "يستغل"
 },
 {
  "id": "umwelt",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Umwelt (Sg.)",
  "speak": "die Umwelt",
  "en": "environment",
  "ex": "Sie wollte schon lange etwas für die Umwelt tun.",
  "ar": "البيئة"
 },
 {
  "id": "plastik",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "das Plastik (Sg.)",
  "speak": "das Plastik",
  "en": "plastic",
  "ex": "In ihrem Laden verkauft sie Lebensmittel ohne Plastik.",
  "ar": "البلاستيك"
 },
 {
  "id": "erfolgreich",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "adj",
  "de": "erfolgreich",
  "speak": "erfolgreich",
  "en": "successful",
  "ex": "Er war 25 Jahre lang ein erfolgreicher Herzchirurg.",
  "ar": "ناجح"
 },
 {
  "id": "gehalt",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "das Gehalt, \"-er",
  "speak": "das Gehalt, die Gehälter",
  "en": "salary",
  "ex": "Als Fernfahrer bekommt er ein kleineres Gehalt als früher.",
  "ar": "المرتب"
 },
 {
  "id": "risiko",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "das Risiko, Risiken",
  "speak": "das Risiko, die Risiken",
  "en": "risk",
  "ex": "Mit einem eigenen Geschäft ist das finanzielle Risiko größer.",
  "ar": "المخاطرة"
 },
 {
  "id": "finanziell",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "adj",
  "de": "finanziell",
  "speak": "finanziell",
  "en": "financial",
  "ex": "Sie übernimmt das finanzielle Risiko gern.",
  "ar": "مالي"
 },
 {
  "id": "uebersetzerin",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Übersetzerin, -nen",
  "speak": "die Übersetzerin, die Übersetzerinnen",
  "en": "translator (female)",
  "ex": "Marlies Haunstein arbeitete 20 Jahre lang als Übersetzerin.",
  "ar": "المترجمة"
 },
 {
  "id": "uebersetzer",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Übersetzer, -",
  "speak": "der Übersetzer, die Übersetzer",
  "en": "translator (male)",
  "ex": "Ein Übersetzer arbeitet oft am Computer.",
  "ar": "المترجم"
 },
 {
  "id": "chirurg",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Chirurg, -en",
  "speak": "der Chirurg, die Chirurgen",
  "en": "surgeon (male)",
  "ex": "Als Chirurg arbeitet man viele Stunden im Operationssaal.",
  "ar": "جرّاح", "arSource": "Eigene Übersetzung"
 },
 {
  "id": "herzchirurg",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Herzchirurg, -en",
  "speak": "der Herzchirurg, die Herzchirurgen",
  "en": "heart surgeon (male)",
  "ex": "Er machte seine Ausbildung zum Herzchirurgen in den USA.",
  "ar": "جراح القلب"
 },
 {
  "id": "herz",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "das Herz, -en",
  "speak": "das Herz, die Herzen",
  "en": "heart",
  "ex": "Das Herz pumpt Blut durch den Körper.",
  "ar": "القلب"
 },
 {
  "id": "herzzentrum",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "das Herzzentrum, Herzzentren",
  "speak": "das Herzzentrum, die Herzzentren",
  "en": "heart center / cardiac hospital",
  "ex": "Später wurde Markus Studer Leiter eines Herzzentrums.",
  "ar": "مركز القلب"
 },
 {
  "id": "oberarzt",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Oberarzt, \"-e",
  "speak": "der Oberarzt, die Oberärzte",
  "en": "senior / attending physician",
  "ex": "Er ist nach dem Studium Oberarzt geworden.",
  "ar": "كبير الأطباء"
 },
 {
  "id": "leiter",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Leiter, -",
  "speak": "der Leiter, die Leiter",
  "en": "head / director / manager",
  "ex": "Der Leiter der Klinik trägt viel Verantwortung.",
  "ar": "المدير"
 },
 {
  "id": "lastwagen",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Lastwagen, -",
  "speak": "der Lastwagen, die Lastwagen",
  "en": "truck / lorry",
  "ex": "Mit seinem Lastwagen fährt Markus durch ganz Europa.",
  "ar": "الشاحنة"
 },
 {
  "id": "lkw",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Lkw, -s",
  "speak": "der Lkw, die Lkws",
  "en": "truck (abbreviation)",
  "ex": "Vom Operationssaal in den Lkw – ein großer Wechsel.",
  "ar": "الشاحنة"
 },
 {
  "id": "fernfahrer",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Fernfahrer, -",
  "speak": "der Fernfahrer, die Fernfahrer",
  "en": "long-distance truck driver",
  "ex": "Als Fernfahrer liebt er die Freiheit auf der Straße.",
  "ar": "سائق الشاحنة"
 },
 {
  "id": "busfahrer",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Busfahrer, -",
  "speak": "der Busfahrer, die Busfahrer",
  "en": "bus driver",
  "ex": "Später möchte Markus Studer noch Busfahrer werden.",
  "ar": "سائق الحافلة"
 },
 {
  "id": "bereuen",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "verb",
  "de": "bereuen",
  "speak": "bereuen",
  "en": "to regret",
  "ex": "Sie hat ihre Entscheidung nie bereut.",
  "ar": "يندم"
 },
 {
  "id": "freiheit",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Freiheit (Sg.)",
  "speak": "die Freiheit",
  "en": "freedom",
  "ex": "Markus liebt die Freiheit auf der Straße.",
  "ar": "الحرية"
 },
 {
  "id": "arztkleidung",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Arztkleidung (Sg.)",
  "speak": "die Arztkleidung",
  "en": "doctor's scrubs / white coat",
  "ex": "Er hat die weiße Arztkleidung gegen bequeme Klamotten getauscht.",
  "ar": "ملابس الطبيب"
 },
 {
  "id": "berufswechsel",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Berufswechsel, -",
  "speak": "der Berufswechsel, die Berufswechsel",
  "en": "career change",
  "ex": "Was war der Grund für den Berufswechsel?",
  "ar": "تغيير المهنة"
 },
 {
  "id": "jobwechsel",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Jobwechsel, -",
  "speak": "der Jobwechsel, die Jobwechsel",
  "en": "job change",
  "ex": "Nach dem Jobwechsel arbeitet sie als Ärztin in einer anderen Klinik.",
  "ar": "تغيير الوظيفة"
 },
 {
  "id": "operationssaal",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Operationssaal, \"-e",
  "speak": "der Operationssaal, die Operationssäle",
  "en": "operating room",
  "ex": "Viele Jahre stand er jeden Tag im Operationssaal.",
  "ar": "غرفة العمليات"
 },
 {
  "id": "mediziner",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Mediziner, -",
  "speak": "der Mediziner, die Mediziner",
  "en": "medical doctor / physician",
  "ex": "Markus war viele Jahre lang Mediziner.",
  "ar": "الطبيب"
 },
 {
  "id": "tiertrainer",
  "thema": "den Beruf wechseln",
  "aufgabe": "9a",
  "type": "noun",
  "de": "der Tiertrainer, -",
  "speak": "der Tiertrainer, die Tiertrainer",
  "en": "animal trainer",
  "ex": "Ich wollte schon immer Tiertrainer werden.",
  "ar": "مدرب حيوانات"
 },
 {
  "id": "telefonat",
  "thema": "telefonieren",
  "aufgabe": "11b",
  "type": "noun",
  "de": "das Telefonat, -e",
  "speak": "das Telefonat, die Telefonate",
  "en": "phone call",
  "ex": "Bereiten Sie sich vor dem Telefonat gut vor.",
  "ar": "مكالمة تليفونية"
 },
 {
  "id": "anrufer",
  "thema": "telefonieren",
  "aufgabe": "12b",
  "type": "noun",
  "de": "der Anrufer, -",
  "speak": "der Anrufer, die Anrufer",
  "en": "caller",
  "ex": "Der Anrufer fragt nach der Durchwahl von Frau Schwarz.",
  "ar": "المتصل تليفونيًا"
 },
 {
  "id": "anrufbeantworter",
  "thema": "telefonieren",
  "aufgabe": "11b",
  "type": "noun",
  "de": "der Anrufbeantworter, -",
  "speak": "der Anrufbeantworter, die Anrufbeantworter",
  "en": "answering machine / voicemail",
  "ex": "Sprechen Sie langsam und deutlich auf den Anrufbeantworter.",
  "ar": "جهاز الرد على المكالمات"
 },
 {
  "id": "konzentrieren",
  "thema": "telefonieren",
  "aufgabe": "11b",
  "type": "verb",
  "de": "sich konzentrieren (auf + A.)",
  "speak": "sich konzentrieren",
  "en": "to concentrate (on)",
  "ex": "Ohne laute Musik kann man sich besser konzentrieren.",
  "ar": "يركز"
 },
 {
  "id": "deutlich",
  "thema": "telefonieren",
  "aufgabe": "11b",
  "type": "adj",
  "de": "deutlich",
  "speak": "deutlich",
  "en": "clear / distinct",
  "ex": "Sprechen Sie am Telefon klar und deutlich!",
  "ar": "بوضوح"
 },
 {
  "id": "blatt",
  "thema": "telefonieren",
  "aufgabe": "11b",
  "type": "noun",
  "de": "das Blatt, \"-er",
  "speak": "das Blatt, die Blätter",
  "en": "sheet (of paper)",
  "ex": "Schreiben Sie Ihre Fragen vorher auf ein Blatt Papier.",
  "ar": "الورقة"
 },
 {
  "id": "bereitlegen",
  "thema": "telefonieren",
  "aufgabe": "11b",
  "type": "verb",
  "de": "bereit|legen",
  "speak": "bereitlegen",
  "en": "to lay out / have ready",
  "ex": "Legen Sie Stift und Papier vor dem Anruf bereit.",
  "ar": "يجهز"
 },
 {
  "id": "hektisch",
  "thema": "telefonieren",
  "aufgabe": "11b",
  "type": "adj",
  "de": "hektisch",
  "speak": "hektisch",
  "en": "hectic / frantic",
  "ex": "Dann müssen Sie nicht hektisch einen Stift suchen.",
  "ar": "مرتبك"
 },
 {
  "id": "laecheln",
  "thema": "telefonieren",
  "aufgabe": "11b",
  "type": "verb",
  "de": "lächeln",
  "speak": "lächeln",
  "en": "to smile",
  "ex": "Lächeln Sie beim Telefonieren – man kann das Lächeln hören!",
  "ar": "يبتسم"
 },
 {
  "id": "stoeren",
  "thema": "telefonieren",
  "aufgabe": "11b",
  "type": "verb",
  "de": "stören",
  "speak": "stören",
  "en": "to disturb / interrupt",
  "ex": "Störe ich? — Nein, sprechen Sie ruhig weiter.",
  "ar": "يزعج"
 },
 {
  "id": "ausser_haus",
  "thema": "telefonieren",
  "aufgabe": "12b",
  "type": "other",
  "de": "außer Haus sein",
  "speak": "außer Haus sein",
  "en": "to be out of the office",
  "ex": "Tut mir leid, Herr Felder ist heute außer Haus.",
  "ar": "خارج المكتب"
 },
 {
  "id": "hinterlassen",
  "thema": "telefonieren",
  "aufgabe": "12b",
  "type": "verb",
  "de": "hinterlassen, er hinterlässt, hat hinterlassen",
  "speak": "eine Nachricht hinterlassen",
  "en": "to leave (a message)",
  "ex": "Möchten Sie eine Nachricht für Frau Wenger hinterlassen?",
  "ar": "يترك رسالة"
 },
 {
  "id": "ausrichten",
  "thema": "telefonieren",
  "aufgabe": "12b",
  "type": "verb",
  "de": "aus|richten",
  "speak": "etwas ausrichten",
  "en": "to pass on (a message)",
  "ex": "Frau Bloch ist nicht am Platz. Kann ich etwas ausrichten?",
  "ar": "يبلغ"
 },
 {
  "id": "zurueckrufen",
  "thema": "telefonieren",
  "aufgabe": "12b",
  "type": "verb",
  "de": "zurück|rufen, er ruft zurück, hat zurückgerufen",
  "speak": "zurückrufen, er ruft zurück, hat zurückgerufen",
  "en": "to call back",
  "ex": "Kann Herr Jeschke Sie morgen Vormittag zurückrufen?",
  "ar": "يعاود الاتصال"
 },
 {
  "id": "rueckmeldung",
  "thema": "telefonieren",
  "aufgabe": "12b",
  "type": "noun",
  "de": "die Rückmeldung, -en",
  "speak": "die Rückmeldung, die Rückmeldungen",
  "en": "feedback / response",
  "ex": "Mit „Ach so!“ oder „Ja, in Ordnung“ gibt man eine Rückmeldung.",
  "ar": "الرد"
 },
 {
  "id": "kurspartner",
  "thema": "telefonieren",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Kurspartner, -",
  "speak": "der Kurspartner, die Kurspartner",
  "en": "course partner",
  "ex": "Üben Sie das Telefongespräch mit Ihrem Kurspartner.",
  "ar": "زميل في الكورس"
 },
 {
  "id": "arbeitsleben",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "noun",
  "de": "das Arbeitsleben (Sg.)",
  "speak": "das Arbeitsleben",
  "en": "working life",
  "ex": "Im Arbeitsleben muss man oft Neues lernen.",
  "ar": "الحياة المهنية"
 },
 {
  "id": "arbeitstag",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "noun",
  "de": "der Arbeitstag, -e",
  "speak": "der Arbeitstag, die Arbeitstage",
  "en": "workday",
  "ex": "Mein Arbeitstag beginnt heute schon um acht Uhr.",
  "ar": "يوم العمل"
 },
 {
  "id": "veraendern",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13a",
  "type": "verb",
  "de": "sich verändern",
  "speak": "sich verändern",
  "en": "to change",
  "ex": "Die Arbeitswelt verändert sich sehr schnell.",
  "ar": "يتغير"
 },
 {
  "id": "betrieb",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "noun",
  "de": "der Betrieb, -e",
  "speak": "der Betrieb, die Betriebe",
  "en": "company / business / plant",
  "ex": "Viele Betriebe bieten nur noch befristete Verträge an.",
  "ar": "المؤسسة"
 },
 {
  "id": "fabrik",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "noun",
  "de": "die Fabrik, -en",
  "speak": "die Fabrik, die Fabriken",
  "en": "factory",
  "ex": "Roboter arbeiten heute in vielen Fabriken.",
  "ar": "المصنع"
 },
 {
  "id": "maschine",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "noun",
  "de": "die Maschine, -n",
  "speak": "die Maschine, die Maschinen",
  "en": "machine",
  "ex": "Maschinen übernehmen schwere Aufgaben.",
  "ar": "الماكينة"
 },
 {
  "id": "roboter",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "noun",
  "de": "der Roboter, -",
  "speak": "der Roboter, die Roboter",
  "en": "robot",
  "ex": "Roboter helfen den Menschen bei der Produktion und Hausarbeit.",
  "ar": "الروبوت"
 },
 {
  "id": "digitalisierung",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "noun",
  "de": "die Digitalisierung (Sg.)",
  "speak": "die Digitalisierung",
  "en": "digitalization",
  "ex": "Die Digitalisierung nimmt überall zu.",
  "ar": "الرقمنة"
 },
 {
  "id": "virtuell",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "adj",
  "de": "virtuell",
  "speak": "virtuell",
  "en": "virtual",
  "ex": "Die Arbeit wird virtuell und das Team arbeitet international.",
  "ar": "افتراضي"
 },
 {
  "id": "erreichbar",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "adj",
  "de": "erreichbar",
  "speak": "erreichbar",
  "en": "reachable / available",
  "ex": "Ich bin auch am Wochenende per Telefon erreichbar.",
  "ar": "متاح"
 },
 {
  "id": "zunehmen",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "verb",
  "de": "zu|nehmen, er nimmt zu, hat zugenommen",
  "speak": "zunehmen, er nimmt zu, hat zugenommen",
  "en": "to increase / grow",
  "ex": "Videokonferenzen haben stark zugenommen.",
  "ar": "يزداد"
 },
 {
  "id": "austausch",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "noun",
  "de": "der Austausch (Sg.)",
  "speak": "der Austausch",
  "en": "exchange (of files/ideas)",
  "ex": "Der Austausch von Dateien über das Internet geht ganz schnell.",
  "ar": "التبادل"
 },
 {
  "id": "zusammenarbeit",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "noun",
  "de": "die Zusammenarbeit (Sg.)",
  "speak": "die Zusammenarbeit",
  "en": "cooperation / collaboration",
  "ex": "Internationale Zusammenarbeit ist heute ganz normal.",
  "ar": "التعاون"
 },
 {
  "id": "mithelfen",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "10b",
  "type": "verb",
  "de": "mit|helfen, er hilft mit, hat mitgeholfen",
  "speak": "mithelfen, er hilft mit, hat mitgeholfen",
  "en": "to help out / assist",
  "ex": "Der Mann von Marlies hilft im Geschäft mit.",
  "ar": "يساعد"
 },
 {
  "id": "fest",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "adj",
  "de": "fest (kein festes Büro)",
  "speak": "fest",
  "en": "fixed / permanent",
  "ex": "Viele Mitarbeiter haben heute kein festes Büro mehr.",
  "ar": "ثابت"
 },
 {
  "id": "befristet",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "adj",
  "de": "befristet (befristeter Vertrag)",
  "speak": "befristet",
  "en": "fixed-term / temporary",
  "ex": "Sie hat leider nur einen befristeten Vertrag für ein Jahr.",
  "ar": "مؤقت"
 },
 {
  "id": "mobil",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "adj",
  "de": "mobil",
  "speak": "mobil",
  "en": "mobile",
  "ex": "Mit Laptop und Smartphone kann man mobil arbeiten.",
  "ar": "متنقل"
 },
 {
  "id": "wissen",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "noun",
  "de": "das Wissen (Sg.)",
  "speak": "das Wissen",
  "en": "knowledge",
  "ex": "In vielen Berufen braucht man immer wieder neues Wissen.",
  "ar": "المعرفة"
 },
 {
  "id": "kompetenz",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "noun",
  "de": "die Kompetenz, -en",
  "speak": "die Kompetenz, die Kompetenzen",
  "en": "competence / skill",
  "ex": "Neue Kompetenzen werden im Beruf immer wichtiger.",
  "ar": "الكفاءة"
 },
 {
  "id": "lebenslang",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "adj",
  "de": "lebenslang",
  "speak": "lebenslang",
  "en": "lifelong",
  "ex": "Lebenslanges Lernen hilft, im Job erfolgreich zu bleiben.",
  "ar": "مدى الحياة"
 },
 {
  "id": "problemlos",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "adj",
  "de": "problemlos",
  "speak": "problemlos",
  "en": "without problems / smoothly",
  "ex": "Mit guten Kindergärten können Eltern problemlos arbeiten.",
  "ar": "بدون مشكلة"
 },
 {
  "id": "hausarbeit",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "noun",
  "de": "die Hausarbeit, -en",
  "speak": "die Hausarbeit, die Hausarbeiten",
  "en": "housework",
  "ex": "Roboter machen vielleicht bald leichte Hausarbeit.",
  "ar": "أعمال منزلية"
 },
 {
  "id": "grundeinkommen",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "noun",
  "de": "das Grundeinkommen, -",
  "speak": "das Grundeinkommen, die Grundeinkommen",
  "en": "basic income",
  "ex": "Bekommt in Zukunft jeder ein Grundeinkommen?",
  "ar": "الدخل الأساسي"
 },
 {
  "id": "vernetzung",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "noun",
  "de": "die Vernetzung (Sg.)",
  "speak": "die Vernetzung",
  "en": "networking / connectivity",
  "ex": "Ohne digitale Vernetzung funktioniert vieles nicht mehr.",
  "ar": "التواصل"
 },
 {
  "id": "in_ordnung",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12b",
  "type": "other",
  "de": "in Ordnung",
  "speak": "in Ordnung",
  "en": "okay / alright",
  "ex": "Rufen Sie morgen noch mal an. — Ja, in Ordnung.",
  "ar": "على ما يرام"
 },
 {
  "id": "also_gut",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12b",
  "type": "other",
  "de": "also gut",
  "speak": "also gut",
  "en": "alright then / very well",
  "ex": "Also gut, dann sprechen wir morgen darüber.",
  "ar": "حسنًا إذًا"
 },
 {
  "id": "auf_keinen_fall",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7a",
  "type": "other",
  "de": "auf keinen Fall",
  "speak": "auf keinen Fall",
  "en": "no way / under no circumstances",
  "ex": "Haben Sie Ihre Idee bereut? — Nein, auf keinen Fall!",
  "ar": "لا بحال من الأحوال"
 },
 {
  "id": "nun",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7a",
  "type": "other",
  "de": "nun",
  "speak": "nun",
  "en": "now",
  "ex": "Dort verkauft sie nun Lebensmittel ohne Verpackung.",
  "ar": "الآن"
 },
 {
  "id": "moeglich",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7a",
  "type": "adj",
  "de": "möglich",
  "speak": "möglich",
  "en": "possible",
  "ex": "Ist ein beruflicher Neuanfang wirklich möglich?",
  "ar": "ممكن"
 },
 {
  "id": "haeufig",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9b",
  "type": "adj",
  "de": "häufig",
  "speak": "häufig",
  "en": "frequent / often",
  "ex": "Im 21. Jahrhundert muss man häufig den Job wechseln.",
  "ar": "غالبًا"
 },
 {
  "id": "komisch",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7c",
  "type": "adj",
  "de": "komisch",
  "speak": "komisch",
  "en": "strange / funny / odd",
  "ex": "Ich finde es komisch, dass er als Arzt aufgehört hat.",
  "ar": "غريب"
 },
 {
  "id": "unnoetig",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "13b",
  "type": "adj",
  "de": "unnötig",
  "speak": "unnötig",
  "en": "unnecessary",
  "ex": "Manche Arbeitsplätze werden durch Computer unnötig.",
  "ar": "غير ضروري"
 },
 {
  "id": "unter",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "5a",
  "type": "other",
  "de": "unter (+ D.)",
  "speak": "Reservierungen unter",
  "en": "under / at (phone/website)",
  "ex": "Reservierungen unter dieser Telefonnummer.",
  "ar": "تحت"
 },
 {
  "id": "einige",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7a",
  "type": "other",
  "de": "einige",
  "speak": "einige",
  "en": "some / a few",
  "ex": "Einige entscheiden sich für einen kompletten Neuanfang.",
  "ar": "بعض"
 },
 {
  "id": "schwanger",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8b",
  "type": "adj",
  "de": "schwanger",
  "speak": "schwanger",
  "en": "pregnant",
  "ex": "Tims Schwester ist schwanger. Er wird Onkel.",
  "ar": "حامل"
 },
 {
  "id": "bier",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "das Bier, -e",
  "speak": "das Bier, die Biere",
  "en": "beer",
  "ex": "Beeil dich, dein Bier wird warm!",
  "ar": "البيرة"
 },
 {
  "id": "schritt",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "10a",
  "type": "noun",
  "de": "der Schritt, -e",
  "speak": "der Schritt, die Schritte",
  "en": "step",
  "ex": "Machen Sie bei -m einen Schritt nach vorne.",
  "ar": "الخطوة"
 },
 {
  "id": "feiertag",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Feiertag, -e",
  "speak": "der Feiertag, die Feiertage",
  "en": "public holiday",
  "ex": "Das Studio ist täglich geöffnet, auch an Feiertagen.",
  "ar": "يوم العطلة الرسمية"
 },
 {
  "id": "jahrhundert",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "13b",
  "type": "noun",
  "de": "das Jahrhundert, -e",
  "speak": "das Jahrhundert, die Jahrhunderte",
  "en": "century",
  "ex": "Im 21. Jahrhundert verändert sich die Arbeit stark.",
  "ar": "القرن"
 },
 {
  "id": "hintereinander",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "10a",
  "type": "other",
  "de": "hintereinander",
  "speak": "hintereinander",
  "en": "one behind the other",
  "ex": "Stellen Sie sich bei der Ausspracheübung hintereinander auf.",
  "ar": "خلف بعضهم البعض"
 },
 {
  "id": "altersangabe",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8a",
  "type": "noun",
  "de": "die Altersangabe, -n",
  "speak": "die Altersangabe, die Altersangaben",
  "en": "age indication",
  "ex": "Nach „werden“ kann eine Altersangabe stehen: Sie wird 45.",
  "ar": "تحديد العمر"
 },
 {
  "id": "verwendung",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "kurz und klar",
  "type": "noun",
  "de": "die Verwendung (Sg.)",
  "speak": "die Verwendung",
  "en": "usage / use",
  "ex": "Lesen Sie die Regeln zur Verwendung von „werden“.",
  "ar": "الاستخدام"
 },
 {
  "id": "kw6_0",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Busfahrerin, -nen",
  "speak": "die Busfahrerin, die Busfahrerinnen",
  "en": "bus driver",
  "ex": "Die Busfahrerin bringt die Kinder zur Schule.",
  "ar": "سائقة الحافلة"
 },
 {
  "id": "kw6_1",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "das Englisch-Studium (Sg.)",
  "speak": "das Englisch-Studium",
  "en": "English studies",
  "ex": "Nach dem Englisch-Studium wurde Marlies Übersetzerin.",
  "ar": "دراسة اللغة الإنجليزية"
 },
 {
  "id": "kw6_2",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Fernfahrerin, -nen",
  "speak": "die Fernfahrerin, die Fernfahrerinnen",
  "en": "long-distance truck driver",
  "ex": "Die Fernfahrerin fährt mit ihrem Lkw nach Italien.",
  "ar": "سائقة الشاحنة"
 },
 {
  "id": "kw6_3",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Herzchirurgin, -nen",
  "speak": "die Herzchirurgin, die Herzchirurginnen",
  "en": "heart surgeon",
  "ex": "Die Herzchirurgin arbeitet im Krankenhaus.",
  "ar": "طبيبة في جراحة القلب"
 },
 {
  "id": "kw6_4",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Leiterin, -nen",
  "speak": "die Leiterin, die Leiterinnen",
  "en": "director",
  "ex": "Unsere Leiterin stellt das neue Projekt vor.",
  "ar": "المديرة"
 },
 {
  "id": "kw6_5",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Medizinerin, -nen",
  "speak": "die Medizinerin, die Medizinerinnen",
  "en": "doctor",
  "ex": "Die Medizinerin behandelt viele Patienten.",
  "ar": "الطبيبة"
 },
 {
  "id": "kw6_6",
  "thema": "den Beruf wechseln",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Oberärztin, -nen",
  "speak": "die Oberärztin, die Oberärztinnen",
  "en": "senior doctor",
  "ex": "Die Oberärztin spricht mit ihrem Team.",
  "ar": "كبيرة الأطباء"
 },
 {
  "id": "kw6_7",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8a",
  "type": "noun",
  "de": "das Präsens (Sg.)",
  "speak": "das Präsens",
  "en": "present tense",
  "ex": "„Ich werde heute 45“ steht im Präsens.",
  "ar": "صيغة المضارع"
 },
 {
  "id": "kw6_8",
  "thema": "den Beruf wechseln",
  "aufgabe": "9a",
  "type": "noun",
  "de": "die Tiertrainerin, -nen",
  "speak": "die Tiertrainerin, die Tiertrainerinnen",
  "en": "animal trainer",
  "ex": "Die Tiertrainerin übt mit den Hunden.",
  "ar": "مدربة حيوانات"
 },
 {
  "id": "kw6_9",
  "thema": "telefonieren",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Kurspartnerin, -nen",
  "speak": "die Kurspartnerin, die Kurspartnerinnen",
  "en": "course partner",
  "ex": "Meine Kurspartnerin spielt die Kundin.",
  "ar": "زميلة في الكورس"
 },
 {
  "id": "kw6_10",
  "thema": "telefonieren",
  "aufgabe": "12b",
  "type": "noun",
  "de": "die Anruferin, -nen",
  "speak": "die Anruferin, die Anruferinnen",
  "en": "caller",
  "ex": "Die Anruferin möchte mit Frau Bloch sprechen.",
  "ar": "المتصلة تليفونيًا"
 },
 {
  "id": "kw6_11",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "verb",
  "de": "dazukommen, er kommt dazu, ist dazugekommen",
  "speak": "dazukommen",
  "en": "join in",
  "ex": "Morgen kommen zwei neue Kollegen dazu.",
  "ar": "ينضم إلى"
 },
 {
  "id": "kw6_12",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "noun",
  "de": "die Telefonkonferenz, -en",
  "speak": "die Telefonkonferenz, die Telefonkonferenzen",
  "en": "conference call",
  "ex": "Wir besprechen alles in einer Telefonkonferenz.",
  "ar": "مكالمة جماعية"
 },
 {
  "id": "kw6_13",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13b",
  "type": "noun",
  "de": "die Videokonferenz, -en",
  "speak": "die Videokonferenz, die Videokonferenzen",
  "en": "video conference",
  "ex": "Bei der Videokonferenz sehe ich alle am Bildschirm.",
  "ar": "مؤتمر عن طريق الفيديو"
 },
 {
  "id": "kw6_14",
  "thema": "die moderne Arbeitswelt",
  "aufgabe": "13c",
  "type": "noun",
  "de": "das Schlüsselwort, die Schlüsselwörter",
  "speak": "das Schlüsselwort, die Schlüsselwörter",
  "en": "keyword",
  "ex": "Schreib zu jedem Abschnitt ein Schlüsselwort auf.",
  "ar": "الكلمة المفتاح"
 }
];
  const PAGE_MAP = {"kb_1a": 62, "kb_1b": 62, "kb_2a": 63, "kb_2b": 63, "kb_2c": 63, "kb_3a": 64, "kb_3b": 64, "kb_3c": 64, "kb_4a": 64, "kb_4b": 64, "kb_5a": 65, "kb_5b": 65, "kb_5c": 65, "kb_6": 65, "kb_7a": 66, "kb_7b": 66, "kb_7c": 66, "kb_8a": 67, "kb_8b": 67, "kb_8c": 67, "kb_9a": 67, "kb_9b": 67, "kb_10a": 67, "kb_10b": 67, "kb_11a": 68, "kb_11b": 68, "kb_12a": 68, "kb_12b": 68, "kb_13a": 69, "kb_13b": 69, "kb_13c": 69, "kb_14a": 70, "kb_14b": 70, "kb_15a": 70, "kb_15b": 70, "kb_16a": 70, "kb_16b": 70, "ub_1a": 142, "ub_1b": 142, "ub_2": 142, "ub_3a": 143, "ub_3b": 143, "ub_3c": 144, "ub_4a": 144, "ub_4b": 144, "ub_4c": 145, "ub_5a": 145, "ub_5b": 145, "ub_5c": 146, "ub_5d": 146, "ub_5e": 146, "ub_5f": 146, "ub_6": 147, "ub_7a": 147, "ub_7b": 147, "ub_7c": 147, "ub_8a": 148, "ub_8b": 148, "ub_8c": 148, "ub_8d": 148, "ub_9a": 149, "ub_9b": 149, "ub_10a": 149, "ub_10b": 149, "ub_10c": 149, "ub_11": 150, "ub_12a_1": 150, "ub_12a_2": 150, "ub_12b": 150, "ub_13": 150, "ub_r1": 151, "ub_r2": 151, "ub_r3": 151, "ub_lws": 153};
  const tasksById = {};
  const allTasks = [];
  MODULES.forEach(mod => {
    mod.tasks.forEach(t => { t.moduleId = mod.id; t.moduleShort = mod.short; t.bookPage = PAGE_MAP[t.id] || null; tasksById[t.id] = t; allTasks.push(t); });
  });
  const kbPages = [
 {
  "page": 62,
  "word": "zweiundsechzig",
  "side": "even",
  "topic": "",
  "tasks": [
   "kb_1a",
   "kb_1b"
  ],
  "img": "assets/kap6_v2/bg/kb62.webp"
 },
 {
  "page": 63,
  "word": "dreiundsechzig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "kb_2a",
   "kb_2b",
   "kb_2c"
  ],
  "img": "assets/kap6_v2/bg/kb63.webp"
 },
 {
  "page": 64,
  "word": "vierundsechzig",
  "side": "even",
  "topic": "",
  "tasks": [
   "kb_3a",
   "kb_3b",
   "kb_3c",
   "kb_4a",
   "kb_4b"
  ],
  "img": "assets/kap6_v2/bg/kb64.webp"
 },
 {
  "page": 65,
  "word": "fünfundsechzig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "kb_5a",
   "kb_5b",
   "kb_5c",
   "kb_6"
  ],
  "img": "assets/kap6_v2/bg/kb65.webp"
 },
 {
  "page": 66,
  "word": "sechsundsechzig",
  "side": "even",
  "topic": "",
  "tasks": [
   "kb_7a",
   "kb_7b",
   "kb_7c"
  ],
  "img": "assets/kap6_v2/bg/kb66.webp"
 },
 {
  "page": 67,
  "word": "siebenundsechzig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "kb_8a",
   "kb_8b",
   "kb_8c",
   "kb_9a",
   "kb_9b",
   "kb_10a",
   "kb_10b"
  ],
  "img": "assets/kap6_v2/bg/kb67.webp"
 },
 {
  "page": 68,
  "word": "achtundsechzig",
  "side": "even",
  "topic": "",
  "tasks": [
   "kb_11a",
   "kb_11b",
   "kb_12a",
   "kb_12b"
  ],
  "img": "assets/kap6_v2/bg/kb68.webp"
 },
 {
  "page": 69,
  "word": "neunundsechzig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "kb_13a",
   "kb_13b",
   "kb_13c"
  ],
  "img": "assets/kap6_v2/bg/kb69.webp"
 },
 {
  "page": 70,
  "word": "siebzig",
  "side": "even",
  "topic": "",
  "tasks": [
   "kb_14a",
   "kb_14b",
   "kb_15a",
   "kb_15b",
   "kb_16a",
   "kb_16b"
  ],
  "img": "assets/kap6_v2/bg/kb70.webp"
 },
 {
  "page": 71,
  "word": "einundsiebzig",
  "side": "odd",
  "topic": "",
  "tasks": [],
  "img": "assets/kap6_v2/bg/kb71.webp"
 }
];
  const ubPages = [
 {
  "page": 142,
  "word": "einhundertzweiundvierzig",
  "side": "even",
  "topic": "",
  "tasks": [
   "ub_1a",
   "ub_1b",
   "ub_2"
  ],
  "img": "assets/kap6_v2/bg/ub142.webp"
 },
 {
  "page": 143,
  "word": "einhundertdreiundvierzig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "ub_3a",
   "ub_3b"
  ],
  "img": "assets/kap6_v2/bg/ub143.webp"
 },
 {
  "page": 144,
  "word": "einhundertvierundvierzig",
  "side": "even",
  "topic": "",
  "tasks": [
   "ub_3c",
   "ub_4a",
   "ub_4b"
  ],
  "img": "assets/kap6_v2/bg/ub144.webp"
 },
 {
  "page": 145,
  "word": "einhundertfünfundvierzig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "ub_4c",
   "ub_5a",
   "ub_5b"
  ],
  "img": "assets/kap6_v2/bg/ub145.webp"
 },
 {
  "page": 146,
  "word": "einhundertsechsundvierzig",
  "side": "even",
  "topic": "",
  "tasks": [
   "ub_5c",
   "ub_5d",
   "ub_5e",
   "ub_5f"
  ],
  "img": "assets/kap6_v2/bg/ub146.webp"
 },
 {
  "page": 147,
  "word": "einhundertsiebenundvierzig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "ub_6",
   "ub_7a",
   "ub_7b",
   "ub_7c"
  ],
  "img": "assets/kap6_v2/bg/ub147.webp"
 },
 {
  "page": 148,
  "word": "einhundertachtundvierzig",
  "side": "even",
  "topic": "",
  "tasks": [
   "ub_8a",
   "ub_8b",
   "ub_8c",
   "ub_8d"
  ],
  "img": "assets/kap6_v2/bg/ub148.webp"
 },
 {
  "page": 149,
  "word": "einhundertneunundvierzig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "ub_9a",
   "ub_9b",
   "ub_10a",
   "ub_10b",
   "ub_10c"
  ],
  "img": "assets/kap6_v2/bg/ub149.webp"
 },
 {
  "page": 150,
  "word": "einhundertfünfzig",
  "side": "even",
  "topic": "",
  "tasks": [
   "ub_11",
   "ub_12a_1",
   "ub_12a_2",
   "ub_12b",
   "ub_13"
  ],
  "img": "assets/kap6_v2/bg/ub150.webp"
 },
 {
  "page": 151,
  "word": "einhunderteinundfünfzig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "ub_r1",
   "ub_r2",
   "ub_r3"
  ],
  "img": "assets/kap6_v2/bg/ub151.webp"
 },
 {
  "page": 152,
  "word": "einhundertzweiundfünfzig",
  "side": "even",
  "topic": "",
  "tasks": [],
  "img": "assets/kap6_v2/bg/ub152.webp"
 },
 {
  "page": 153,
  "word": "einhundertdreiundfünfzig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "ub_lws"
  ],
  "img": "assets/kap6_v2/bg/ub153.webp"
 }
];
  window.BOOK_CHAPTER_DATA = {
    config: CHAPTER_CONFIG, audioTracks: AUDIO_TRACKS, videoScenes: VIDEO_SCENES,
    grammarCards: GRAMMAR_CARDS, redemittelCards: REDEMITTEL_CARDS, modules: MODULES,
    tasksById, allTasks, vocabData: VOCAB_DATA, onlineExercises: ONLINE_EXERCISES,
    extraMedia: EXTRA_MEDIA, kbPages, ubPages
  };
})();
