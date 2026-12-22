/* Netzwerk neu A2 · Kapitel 7 "Ganz schön mobil" — chapter data (v2 engine). Same task ids and storage key as the classic "Kapitel 7.html". */
(() => {
  "use strict";
  const CHAPTER_CONFIG = {
 "nr": 7,
 "title": "Ganz schön mobil",
 "storageKey": "netzwerk_interactive_kap7_v1",
 "backupName": "netzwerk_neu_a2_kapitel7_backup.json",
 "mediaSubtitle": "9 Kursbuch-Tracks, 9 Übungsbuch-Tracks (mit offiziellen Transkripten), die Video-Szenen 17 bis 19 der Netzwerk-WG und Redemittelclip 3",
 "kbAudioTitle": "Kursbuch Audio-Tracks (KB 2.1 – 2.9)",
 "kbAudioSub": "Original Klett Audios · offizielle Transkripte",
 "ubAudioTitle": "Übungsbuch Audio-Tracks (ÜB 2.1 – 2.9)",
 "ubAudioSub": "Original Klett Audios · offizielle Transkripte",
 "videoTitle": "Die Netzwerk-WG · Video-Szenen 17 bis 19 (KB S. 14) und Redemittelclip 3 (KB S. 11)",
 "kkSub": "Redemittel und Grammatik aus Kursbuch S. 15 und Übungsbuch R1–R3 (S. 87) auf einen Blick",
 "vocabSub": "Offizielle Wortliste (ÜB Lernwortschatz S. 88–89)",
 "canDoItems": [
  {
   "id": "c1",
   "txt": "Ich kann Informationen erfragen und indirekte Fragesätze mit W-Fragen und „ob“ bilden (KB 4–7; ÜB 4–7, R1)."
  },
  {
   "id": "c2",
   "txt": "Ich kann eine Wegbeschreibung verstehen und geben sowie Präpositionen für Ortsangaben richtig verwenden (KB 8; ÜB 8, R2)."
  },
  {
   "id": "c3",
   "txt": "Ich kann meine eigene Meinung ausdrücken, Vor- und Nachteile nennen und einen Zeitungsartikel verstehen (KB 10; ÜB 10, R3)."
  },
  {
   "id": "c4",
   "txt": "Ich kann Gespräche über Verkehrsmittel verstehen, über Verkehrsmittel sprechen und eine Werbeanzeige verstehen (KB 1–3, 6a; ÜB 1–3)."
  },
  {
   "id": "c5",
   "txt": "Ich kann über den Weg zur Arbeit sprechen, einen Text darüber verstehen und eine Grafik beschreiben (KB 11–12; ÜB 11–12)."
  },
  {
   "id": "c6",
   "txt": "Ich kann kurze Geschichten über Erlebnisse beim Zugfahren verstehen, eine eigene Geschichte schreiben und zusammengesetzte Wörter deutlich aussprechen (KB 9, 13–16; ÜB 9, 13)."
  }
 ],
 "coverTopic": "Auftakt: Ganz schön mobil",
 "pageImages": true,
 "specialPages": {
  "kurzKlar": {
   "src": "KB",
   "page": 15
  },
  "rueckblick": {
   "src": "UB",
   "page": 87
  },
  "lernwortschatz": {
   "src": "UB",
   "pages": [
    88,
    89
   ]
  }
 }
};
  const AUDIO_TRACKS = {
 "kb_2_1": {
  "id": "kb_2_1",
  "code": "KB 2.1",
  "title": "Szenen 1–6: Unterwegs zum Konzert (KB 1c)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-001.mp3",
  "transcript": [
   {
    "sp": "1 (Tamara)",
    "txt": "Ah, super, die U-Bahn kommt gleich. Am Max-Weber-Platz steige ich dann in die Tram.",
    "start": 4.6,
    "end": 12.7
   },
   {
    "sp": "2 (Radio/Leon)",
    "txt": "Und jetzt noch zum Verkehr: Es ist immer noch viel los auf den Straßen. Am Isartor nach einem Unfall Stau in alle Richtungen. Auf dem mittleren Ring …",
    "start": 20.8,
    "end": 32.2
   },
   {
    "sp": "2 (Radio/Leon)",
    "txt": "So ein Mist! Wo fahr’ ich denn jetzt am besten? Komm, Navi, sag mir mal schnell einen besseren Weg.",
    "start": 32.2,
    "end": 39.4
   },
   {
    "sp": "2 (Radio/Leon)",
    "txt": "Jetzt rechts abbiegen. Danach in 50 Metern links abbiegen.",
    "start": 40.1,
    "end": 45.8
   },
   {
    "sp": "2 (Radio/Leon)",
    "txt": "Na, hoffentlich geht das dann schneller.",
    "start": 46.4,
    "end": 50.2
   },
   {
    "sp": "3 (Durchsage)",
    "txt": "Nächster Halt: „Am Gasteig“.",
    "start": 60.2,
    "end": 64.6
   },
   {
    "sp": "4 (Tamara)",
    "txt": "Wie immer! Leon ist echt nie pünktlich. Ich rufe ihn jetzt mal an. Das Konzert geht ja gleich los.",
    "start": 70.6,
    "end": 81.9
   },
   {
    "sp": "4 (Tamara)",
    "txt": "Die Nummer ist vorübergehend nicht erreichbar. The Number you have dialed …",
    "start": 84.0,
    "end": 90.3
   },
   {
    "sp": "5 (Leon)",
    "txt": "Geht es hier nie weiter? Warum fahren die nicht? Ist das nervig! Immer ist so viel Verkehr und immer steh’ ich im Stau, wenn ich es eilig habe.",
    "start": 92.9,
    "end": 104.6
   },
   {
    "sp": "5 (Leon)",
    "txt": "Jetzt fahrt doch mal, Mensch! Das gibt es doch nicht! Halloooo?!?",
    "start": 104.7,
    "end": 111.0
   },
   {
    "sp": "6 (Leon)",
    "txt": "Jetzt aber schnell. Hoffentlich schaffe ich es noch. Tamara ist bestimmt sauer.",
    "start": 117.0,
    "end": 126.4
   }
  ],
  "source": "KB",
  "dur": "02:07"
 },
 "kb_2_2": {
  "id": "kb_2_2",
  "code": "KB 2.2",
  "title": "Tamara und Leon vor dem Konzert (KB 2)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-002.mp3",
  "transcript": [
   {
    "sp": "Tamara (○)",
    "txt": "Da bist du ja endlich! War so viel Verkehr?",
    "start": 1.8,
    "end": 6.3
   },
   {
    "sp": "Leon (●)",
    "txt": "Ja, total. Und am Isartor war auch noch ein Stau.",
    "start": 6.4,
    "end": 9.8
   },
   {
    "sp": "Tamara (○)",
    "txt": "Und was hast du dann gemacht?",
    "start": 9.8,
    "end": 11.6
   },
   {
    "sp": "Leon (●)",
    "txt": "Ich habe ja ein Navi. Das hat einen anderen Weg gefunden.",
    "start": 11.6,
    "end": 15.1
   },
   {
    "sp": "Tamara (○)",
    "txt": "Und, war der andere Weg schneller?",
    "start": 15.3,
    "end": 18.9
   },
   {
    "sp": "Leon (●)",
    "txt": "Ja, schon. Aber dann hab’ ich keinen Parkplatz gefunden.",
    "start": 19.0,
    "end": 22.8
   },
   {
    "sp": "Tamara (○)",
    "txt": "Oh, und wo stehst du jetzt?",
    "start": 22.8,
    "end": 25.5
   },
   {
    "sp": "Leon (●)",
    "txt": "Im Parkhaus. Und bei dir? Hat alles geklappt?",
    "start": 25.5,
    "end": 29.5
   },
   {
    "sp": "Tamara (○)",
    "txt": "Ja, keine Verspätung bei der U-Bahn. Und die Straßenbahn ist auch gleich gekommen.",
    "start": 29.5,
    "end": 34.7
   },
   {
    "sp": "Leon (●)",
    "txt": "Ah, gut. Das nächste Mal fahre ich auch nicht mit dem Auto.",
    "start": 34.7,
    "end": 39.2
   },
   {
    "sp": "Tamara (○)",
    "txt": "Komm, jetzt müssen wir uns wirklich beeilen.",
    "start": 39.3,
    "end": 42.2
   },
   {
    "sp": "Leon (●)",
    "txt": "Oh ja, du hast recht. Das Konzert beginnt gleich.",
    "start": 42.7,
    "end": 46.1
   }
  ],
  "source": "KB",
  "dur": "00:49"
 },
 "kb_2_3": {
  "id": "kb_2_3",
  "code": "KB 2.3",
  "title": "Gut gesagt: Sie sind ungeduldig (KB 4a)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-003.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Jetzt steht der Zug schon eine halbe Stunde! Mensch, wann geht es weiter?",
    "start": 7.0,
    "end": 13.3
   },
   {
    "sp": "●",
    "txt": "Wird die blöde Ampel denn nie grün!? Ist das nervig! Das dauert ja ewig!",
    "start": 17.7,
    "end": 23.8
   }
  ],
  "source": "KB",
  "dur": "00:25"
 },
 "kb_2_4": {
  "id": "kb_2_4",
  "code": "KB 2.4",
  "title": "Gespräch zwischen Jana und Meike (KB 8b–c)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-004.mp3",
  "transcript": [
   {
    "sp": "Jana (○)",
    "txt": "Hallo Meike!",
    "start": 0.4,
    "end": 1.7
   },
   {
    "sp": "Meike (●)",
    "txt": "Hallo Jana! Super, dass du nach München kommst. Und natürlich kannst du bei mir übernachten, dann haben wir mehr Zeit.",
    "start": 1.7,
    "end": 10.2
   },
   {
    "sp": "Jana (○)",
    "txt": "Oh, super, das freut mich!",
    "start": 10.6,
    "end": 12.7
   },
   {
    "sp": "Meike (●)",
    "txt": "Du kommst mittags an, oder?",
    "start": 13.0,
    "end": 15.7
   },
   {
    "sp": "Jana (○)",
    "txt": "Ja, warte kurz … Der Zug kommt um 11:37 Uhr an.",
    "start": 16.5,
    "end": 22.1
   },
   {
    "sp": "Meike (●)",
    "txt": "Okay, da muss ich leider noch arbeiten. Aber du kannst einfach allein zu mir kommen. Den Wohnungsschlüssel gebe ich der Nachbarin, Frau Schröter. Die ist immer da.",
    "start": 22.3,
    "end": 33.9
   },
   {
    "sp": "Jana (○)",
    "txt": "Cool, danke dir. Sag mal, wie komme ich noch mal am schnellsten zu dir? Letztes Mal sind wir am Bahnhof rechts gegangen, oder?",
    "start": 34.1,
    "end": 43.1
   },
   {
    "sp": "Meike (●)",
    "txt": "Ja, genau, du gehst einfach aus dem Bahnhof raus und dann am Kaufhaus vorbei. Hinter dem Kaufhaus gehst du an der zweiten Straße links und dann bis zum Park.",
    "start": 43.4,
    "end": 55.4
   },
   {
    "sp": "Meike (●)",
    "txt": "Du gehst dann einfach durch den Park, immer geradeaus. Am Ende vom Park ist schon meine Straße. Die Hausnummer 12 ist gegenüber vom Park.",
    "start": 55.8,
    "end": 65.5
   },
   {
    "sp": "Jana (○)",
    "txt": "Okay, wie lange dauert das?",
    "start": 66.5,
    "end": 69.0
   },
   {
    "sp": "Meike (●)",
    "txt": "Zu Fuß brauchst du ungefähr zehn Minuten. Hast du viel Gepäck?",
    "start": 69.5,
    "end": 74.5
   },
   {
    "sp": "Jana (○)",
    "txt": "Nein, nur einen Rucksack. Das ist kein Problem. Und wann kommst du nach Hause?",
    "start": 74.5,
    "end": 80.4
   },
   {
    "sp": "Meike (●)",
    "txt": "Ich hoffe, dass ich um halb zwei da sein kann. Dann können wir noch was essen gehen, okay?",
    "start": 80.7,
    "end": 85.9
   },
   {
    "sp": "Jana (○)",
    "txt": "Ja, super. Bis Montag also.",
    "start": 86.3,
    "end": 88.6
   },
   {
    "sp": "Meike (●)",
    "txt": "Ja, bis Montag.",
    "start": 88.9,
    "end": 90.8
   }
  ],
  "source": "KB",
  "dur": "01:33"
 },
 "kb_2_5": {
  "id": "kb_2_5",
  "code": "KB 2.5",
  "title": "Aussprache: schwierige Wörter (KB 9a)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-005.mp3",
  "transcript": [
   {
    "sp": "1–8",
    "txt": "1. Parkhaus",
    "start": 0.0,
    "end": 3.5
   },
   {
    "sp": "1–8",
    "txt": "2. Kundenservice",
    "start": 5.4,
    "end": 9.2
   },
   {
    "sp": "1–8",
    "txt": "3. Führerschein",
    "start": 11.5,
    "end": 15.0
   },
   {
    "sp": "1–8",
    "txt": "4. Verkehrsmittel",
    "start": 17.0,
    "end": 20.6
   },
   {
    "sp": "1–8",
    "txt": "5. Wohnungsschlüssel",
    "start": 23.0,
    "end": 26.6
   },
   {
    "sp": "1–8",
    "txt": "6. Stadtbesichtigung",
    "start": 29.2,
    "end": 32.8
   },
   {
    "sp": "1–8",
    "txt": "7. Platzreservierung",
    "start": 34.9,
    "end": 38.4
   },
   {
    "sp": "1–8",
    "txt": "8. Wegbeschreibung",
    "start": 40.6,
    "end": 44.0
   }
  ],
  "source": "KB",
  "dur": "00:47"
 },
 "kb_2_6": {
  "id": "kb_2_6",
  "code": "KB 2.6",
  "title": "Zug-Geschichte 1: Laute Geschäftsfrau im Zug (KB 13b–c)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-006.mp3",
  "transcript": [
   {
    "sp": "Erzähler/in",
    "txt": "Eine Geschichte aus dem Zug? Ja, da weiß ich was.",
    "start": 2.1,
    "end": 7.6
   },
   {
    "sp": "Erzähler/in",
    "txt": "Das kennt ja jeder: Man sitzt im Zug, möchte lesen oder arbeiten, aber es geht nicht, weil zum Beispiel eine lustige und laute Reisegruppe im Zug ist oder weil jemand laut telefoniert – wie die Geschäftsfrau letzte Woche im Zug.",
    "start": 7.6,
    "end": 25.0
   },
   {
    "sp": "Erzähler/in",
    "txt": "Sie hat sehr laut telefoniert und über Details wie Zahlen, Probleme in der Firma mit Geschäftspartnern oder auch mit Kollegen gesprochen.",
    "start": 25.3,
    "end": 34.5
   },
   {
    "sp": "Erzähler/in",
    "txt": "Alle im Abteil konnten und mussten mithören. Nach einiger Zeit hat die Geschäftsfrau plötzlich gesagt: „Ach, entschuldige, ich muss jetzt Schluss machen.",
    "start": 35.2,
    "end": 45.9
   },
   {
    "sp": "Erzähler/in",
    "txt": "Ich schreibe dir alles andere in einer Mail.“ Mein Nachbar hat geklatscht, ich habe sofort mitgemacht und dann haben fast alle Leute im Wagen geklatscht.",
    "start": 46.0,
    "end": 56.7
   },
   {
    "sp": "Erzähler/in",
    "txt": "Ich glaube, so schnell telefoniert die Frau nicht mehr laut im Zug …",
    "start": 57.0,
    "end": 61.5
   }
  ],
  "source": "KB",
  "dur": "01:10"
 },
 "kb_2_7": {
  "id": "kb_2_7",
  "code": "KB 2.7",
  "title": "Zug-Geschichte 2: In den falschen Zug gestiegen (KB 13b–c)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-007.mp3",
  "transcript": [
   {
    "sp": "Pendler",
    "txt": "Eine Zug-Geschichte von mir? Ach ja. Ich fahre viel mit dem Zug: Ich pendle jeden Morgen nach Frankfurt zur Arbeit. Einmal war ich morgens sehr spät dran.",
    "start": 2.7,
    "end": 15.8
   },
   {
    "sp": "Pendler",
    "txt": "Ich hatte es eilig und der Zug war schon am Gleis und sollte gleich losfahren. Ich bin, so schnell ich konnte, zum Zug gelaufen und hineingesprungen. Geschafft!",
    "start": 15.8,
    "end": 26.9
   },
   {
    "sp": "Pendler",
    "txt": "Direkt hinter mir sind die Türen zugegangen und der Zug ist losgefahren. Ich habe mich auf einen Platz gesetzt und ein Buch gelesen.",
    "start": 27.2,
    "end": 35.9
   },
   {
    "sp": "Pendler",
    "txt": "An der dritten oder vierten Haltestelle habe ich aus dem Fenster gesehen. Wo war ich? Ich habe den Bahnhof noch nie gesehen!",
    "start": 36.0,
    "end": 45.3
   },
   {
    "sp": "Pendler",
    "txt": "Ich habe meinen Nachbarn gefragt: „Entschuldigung, ist das der Zug nach Frankfurt?“ – „Frankfurt? Nein, der Zug fährt nach Hamburg.“",
    "start": 46.5,
    "end": 56.8
   },
   {
    "sp": "Pendler",
    "txt": "Ich bin in den falschen Zug gestiegen! An dem Tag bin ich zwei Stunden zu spät zur Arbeit gekommen.",
    "start": 57.1,
    "end": 64.3
   }
  ],
  "source": "KB",
  "dur": "01:08"
 },
 "kb_2_8": {
  "id": "kb_2_8",
  "code": "KB 2.8",
  "title": "Zug-Geschichte 3: Tür blockiert in der S-Bahn (KB 13b–c)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-008.mp3",
  "transcript": [
   {
    "sp": "Fahrgast",
    "txt": "Letzte Woche war ich mal wieder mit der S-Bahn auf dem Weg zur Arbeit. Am Ostbahnhof hat der Zug sehr lange gestanden und die Türen sind nicht zugegangen.",
    "start": 2.6,
    "end": 12.4
   },
   {
    "sp": "Fahrgast",
    "txt": "Ich war nervös, denn ich hatte einen wichtigen Termin. Was war da schon wieder los??? Dann ist eine Durchsage gekommen und alle im Zug mussten lachen, ich auch.",
    "start": 12.4,
    "end": 24.0
   },
   {
    "sp": "Fahrgast",
    "txt": "Die Durchsage war ungefähr so: „Gehen Sie bitte aus der Tür, wir können sonst nicht weiterfahren!",
    "start": 24.0,
    "end": 30.9
   },
   {
    "sp": "Fahrgast",
    "txt": "Wenn Sie auf einen Freund warten möchten, fahren Sie bitte mit dem Auto!“ Das war lustig, aber zu meinem Termin bin ich an diesem Tag trotzdem zu spät gekommen.",
    "start": 30.9,
    "end": 40.6
   }
  ],
  "source": "KB",
  "dur": "00:42"
 },
 "kb_2_9": {
  "id": "kb_2_9",
  "code": "KB 2.9",
  "title": "Zug-Geschichte 4: Zu früh in Berlin (KB 13b–c)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-009.mp3",
  "transcript": [
   {
    "sp": "Fahrgast",
    "txt": "Eine lustige Zug-Geschichte? Ja, also, ich war mal im ICE von Augsburg nach Berlin unterwegs. Alles war in Ordnung.",
    "start": 4.3,
    "end": 14.0
   },
   {
    "sp": "Fahrgast",
    "txt": "Auf einmal hat es eine Durchsage gegeben: „Sehr geehrte Fahrgäste, im Moment haben wir leider Verspätung. Wir kommen 20 Minuten später in Berlin an.",
    "start": 14.3,
    "end": 24.5
   },
   {
    "sp": "Fahrgast",
    "txt": "Wir möchten aber gerne pünktlich sein, also fahren wir jetzt schneller und hoffen, dass wir doch noch pünktlich ankommen.“",
    "start": 24.9,
    "end": 31.8
   },
   {
    "sp": "Fahrgast",
    "txt": "Kurz vor dem Bahnhof in Berlin ist dann die nächste Durchsage gekommen: „Sehr geehrte Fahrgäste, wir sind jetzt 10 Minuten zu früh in Berlin.",
    "start": 32.4,
    "end": 41.0
   },
   {
    "sp": "Fahrgast",
    "txt": "Leider ist unser Gleis noch nicht frei. Wir kommen deshalb auf Gleis 7 an und nicht auf Gleis 15.“ Alle Leute im Zug haben gelacht.",
    "start": 41.2,
    "end": 50.0
   }
  ],
  "source": "KB",
  "dur": "00:51"
 },
 "ub_2_1": {
  "id": "ub_2_1",
  "source": "ÜB",
  "code": "ÜB 2.1",
  "title": "Gespräch 1: Maria kommt zu spät (ÜB 2)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-001.mp3",
  "transcript": [
   {
    "sp": "Mann (○)",
    "txt": "Mensch Maria, wo bleibst du denn? Der Film fängt gleich an.",
    "start": 5.9,
    "end": 9.9
   },
   {
    "sp": "Maria (●)",
    "txt": "Das tut mir echt leid, aber ich musste über 10 Minuten auf den Bus warten. Der ist viel zu spät gekommen.",
    "start": 9.9,
    "end": 17.1
   },
   {
    "sp": "Maria (●)",
    "txt": "Warum, weiß ich aber auch nicht, Stau gibt es ja um diese Uhrzeit eigentlich gar nicht. Na ja, wenigstens war der Bus fast leer und ich hatte einen super Sitzplatz.",
    "start": 17.1,
    "end": 26.7
   },
   {
    "sp": "Maria (●)",
    "txt": "Kauf doch schon mal die Karten. Ich bin gleich da.",
    "start": 26.9,
    "end": 30.0
   },
   {
    "sp": "Mann (○)",
    "txt": "Ja, okay, mache ich. Bis gleich.",
    "start": 30.0,
    "end": 35.0
   }
  ],
  "dur": "00:38"
 },
 "ub_2_2": {
  "id": "ub_2_2",
  "source": "ÜB",
  "code": "ÜB 2.2",
  "title": "Gespräch 2: Tom ist unpünktlich (ÜB 2)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-002.mp3",
  "transcript": [
   {
    "sp": "Freund/in (○)",
    "txt": "Ich warte jetzt schon eine halbe Stunde auf dich, Tom!",
    "start": 6.5,
    "end": 9.6
   },
   {
    "sp": "Tom (●)",
    "txt": "Ja, ich weiß. Ich bin auch gleich da. Aber du kannst dir gar nicht vorstellen, was hier los ist. Überall Stau, Busse, Lkws und Millionen Autos.",
    "start": 9.6,
    "end": 19.0
   },
   {
    "sp": "Freund/in (○)",
    "txt": "Hat dir dein Navi keinen besseren Weg gezeigt?",
    "start": 19.0,
    "end": 21.6
   },
   {
    "sp": "Tom (●)",
    "txt": "Doch, aber ich habe gedacht, es ist schneller, durch die Stadt zu fahren. Aber ich bin gleich da. Ah, da ist auch schon ein Parkplatz. Bin in zwei Minuten bei dir. Tschüs!",
    "start": 21.6,
    "end": 31.7
   },
   {
    "sp": "Freund/in (○)",
    "txt": "Ja, hoffentlich. Tschüs.",
    "start": 31.7,
    "end": 34.4
   }
  ],
  "dur": "00:39"
 },
 "ub_2_3": {
  "id": "ub_2_3",
  "source": "ÜB",
  "code": "ÜB 2.3",
  "title": "Person 1: S-Bahn — Vorteile & Nachteile (ÜB 3a)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-003.mp3",
  "transcript": [
   {
    "sp": "Person 1",
    "txt": "Ich fahre immer mit der S-Bahn. Das ist praktisch, aber die Fahrkarten sind teuer. Und morgens bekomme ich oft keinen Sitzplatz und muss stehen.",
    "start": 3.8,
    "end": 13.4
   },
   {
    "sp": "Person 1",
    "txt": "Aber ich stehe nie im Stau. Das ist doch toll!",
    "start": 13.7,
    "end": 18.8
   }
  ],
  "dur": "00:21"
 },
 "ub_2_4": {
  "id": "ub_2_4",
  "source": "ÜB",
  "code": "ÜB 2.4",
  "title": "Person 2: Fahrrad — Vorteile & Nachteile (ÜB 3a)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-004.mp3",
  "transcript": [
   {
    "sp": "Person 2",
    "txt": "Ich fahre immer mit dem Fahrrad. Das geht schnell und kostet nichts. Aber wenn es regnet oder schneit, ist das natürlich nicht so schön und auch ein bisschen gefährlich.",
    "start": 3.2,
    "end": 15.2
   }
  ],
  "dur": "00:20"
 },
 "ub_2_5": {
  "id": "ub_2_5",
  "source": "ÜB",
  "code": "ÜB 2.5",
  "title": "Person 3: Auto — Vorteile & Nachteile (ÜB 3a)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-005.mp3",
  "transcript": [
   {
    "sp": "Person 3",
    "txt": "Also, ich fahre mit dem Auto, das finde ich am praktischsten. Da ist es immer schön warm und ich kann Radio hören.",
    "start": 4.0,
    "end": 11.0
   },
   {
    "sp": "Person 3",
    "txt": "Ich kann fahren, wann ich will, und muss nicht ewig an einer Haltestelle warten. Aber natürlich stehe ich oft im Stau und die vielen roten Ampeln – das ist stressig.",
    "start": 11.0,
    "end": 22.8
   }
  ],
  "dur": "00:28"
 },
 "ub_2_6": {
  "id": "ub_2_6",
  "source": "ÜB",
  "code": "ÜB 2.6",
  "title": "Wegbeschreibung: Kaufhaus Müller (ÜB 8c)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-006.mp3",
  "transcript": [
   {
    "sp": "Frager (○)",
    "txt": "Entschuldigung, ich suche das Kaufhaus Müller.",
    "start": 1.4,
    "end": 5.8
   },
   {
    "sp": "Passantin (●)",
    "txt": "Das ist ganz einfach. Gehen Sie hier durch den Park.",
    "start": 5.9,
    "end": 9.8
   },
   {
    "sp": "Frager (○)",
    "txt": "Durch den Park und dann?",
    "start": 9.8,
    "end": 12.1
   },
   {
    "sp": "Passantin (●)",
    "txt": "Dann gehen Sie an der Post und am Supermarkt vorbei. Dann sehen Sie eine Kirche.",
    "start": 12.1,
    "end": 17.6
   },
   {
    "sp": "Frager (○)",
    "txt": "Und wohin gehe ich, wenn ich an der Kirche bin?",
    "start": 18.1,
    "end": 20.5
   },
   {
    "sp": "Passantin (●)",
    "txt": "Dann sind Sie schon da. Gegenüber von der Kirche ist das Kaufhaus Müller.",
    "start": 20.5,
    "end": 25.3
   },
   {
    "sp": "Frager (○)",
    "txt": "Vielen Dank.",
    "start": 25.7,
    "end": 26.5
   },
   {
    "sp": "Passantin (●)",
    "txt": "Bitte.",
    "start": 26.5,
    "end": 29.0
   }
  ],
  "dur": "00:32"
 },
 "ub_2_7": {
  "id": "ub_2_7",
  "source": "ÜB",
  "code": "ÜB 2.7",
  "title": "Wegbeschreibung zu Patrick (ÜB 8e)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-007.mp3",
  "transcript": [
   {
    "sp": "Luis (○)",
    "txt": "Hallo Patrick, hier ist Luis. Du, kannst du mir schnell sagen, wie ich zu dir komme? Ich finde deine Adresse gerade nicht. Ich bin gerade aus der U-Bahn ausgestiegen.",
    "start": 2.7,
    "end": 15.0
   },
   {
    "sp": "Patrick (●)",
    "txt": "Ja, klar. Du gehst an der U-Bahn durch das Kaufhaus. Wenn du aus dem Kaufhaus kommst, gehst du nach rechts. Dann gehst du an der Bäckerei vorbei.",
    "start": 15.2,
    "end": 26.0
   },
   {
    "sp": "Patrick (●)",
    "txt": "Du gehst bis zu der Kirche. Da gehst du nach links und dann ein Stück geradeaus. Dann kommt eine Bank. Gegenüber von der Bank wohne ich.",
    "start": 26.0,
    "end": 37.2
   },
   {
    "sp": "Luis (○)",
    "txt": "Ah, super, dann bis gleich.",
    "start": 37.2,
    "end": 39.9
   }
  ],
  "dur": "00:43"
 },
 "ub_2_8": {
  "id": "ub_2_8",
  "source": "ÜB",
  "code": "ÜB 2.8",
  "title": "Aussprache: Komposita 1–9 (ÜB 9a–b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-008.mp3",
  "transcript": [
   {
    "sp": "1–9",
    "txt": "1. Führerscheinprüfung",
    "start": 0.0,
    "end": 3.6
   },
   {
    "sp": "1–9",
    "txt": "2. Fahrkartenschalter",
    "start": 6.0,
    "end": 9.7
   },
   {
    "sp": "1–9",
    "txt": "3. Versicherungskarte",
    "start": 12.4,
    "end": 16.0
   },
   {
    "sp": "1–9",
    "txt": "4. Zugfahrkarte",
    "start": 18.3,
    "end": 22.2
   },
   {
    "sp": "1–9",
    "txt": "5. Bushaltestelle",
    "start": 24.3,
    "end": 28.1
   },
   {
    "sp": "1–9",
    "txt": "6. Bahnhofshalle",
    "start": 29.8,
    "end": 32.9
   },
   {
    "sp": "1–9",
    "txt": "7. Verkehrsproblem",
    "start": 35.1,
    "end": 38.5
   },
   {
    "sp": "1–9",
    "txt": "8. Kinderabteil",
    "start": 40.5,
    "end": 44.0
   },
   {
    "sp": "1–9",
    "txt": "9. Zugverspätung",
    "start": 46.1,
    "end": 50.0
   }
  ],
  "dur": "00:53"
 },
 "ub_2_9": {
  "id": "ub_2_9",
  "source": "ÜB",
  "code": "ÜB 2.9",
  "title": "Verkehrsmittel zu fünf Orten (ÜB 13)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-009.mp3",
  "transcript": [
   {
    "sp": "Frau (○)",
    "txt": "Ich muss noch einkaufen. Kommst du mit?",
    "start": 1.4,
    "end": 4.3
   },
   {
    "sp": "Mann (●)",
    "txt": "Ja, klar. Fahren wir mit dem Auto? Dann müssen wir die Sachen nicht tragen.",
    "start": 4.9,
    "end": 10.2
   },
   {
    "sp": "Frau (○)",
    "txt": "Ach nee, wir brauchen nicht viel, da können wir auch zu Fuß gehen.",
    "start": 10.5,
    "end": 15.2
   },
   {
    "sp": "Mann (●)",
    "txt": "Na gut. Ein bisschen frische Luft ist auch schön.",
    "start": 15.3,
    "end": 19.0
   },
   {
    "sp": "Frau (○)",
    "txt": "Frische Luft habe ich eigentlich jeden Tag genug. Für den Weg mit dem Fahrrad ins Büro brauche ich ja fast eine halbe Stunde.",
    "start": 19.3,
    "end": 26.9
   },
   {
    "sp": "Frau (○)",
    "txt": "Aber dann habe ich auch gleich Sport gemacht. Und billiger als die Straßenbahn ist es auch.",
    "start": 27.1,
    "end": 32.9
   },
   {
    "sp": "Mann (●)",
    "txt": "Deshalb musst du auch nicht ins Fitness-Studio gehen so wie ich. Blöd, dass das so weit weg ist und ich da nicht mit dem Rad hinkomme. Die U-Bahn fährt dort auch nicht.",
    "start": 33.1,
    "end": 44.1
   },
   {
    "sp": "Mann (●)",
    "txt": "Die Busfahrt ist immer so langweilig und nach dem Training bin ich oft müde und schlafe fast ein.",
    "start": 44.4,
    "end": 50.9
   },
   {
    "sp": "Frau (○)",
    "txt": "Sag mal, wenn wir am Sonntag an den See fahren, dann nehmen wir den Zug, oder? Das klappt doch auch immer gut, wenn wir in die Berge fahren.",
    "start": 51.0,
    "end": 60.2
   },
   {
    "sp": "Frau (○)",
    "txt": "Dann stehen wir nicht wieder mit dem Auto im Stau.",
    "start": 60.5,
    "end": 63.3
   },
   {
    "sp": "Mann (●)",
    "txt": "Ach, ich weiß nicht. Wenn wir in die Berge fahren, finde ich den Zug gut. Aber wenn wir an den See fahren, ist das nicht so praktisch.",
    "start": 63.3,
    "end": 72.1
   },
   {
    "sp": "Mann (●)",
    "txt": "Da muss man vom Bahnhof so weit laufen. Komm, wir nehmen lieber das Auto.",
    "start": 72.2,
    "end": 77.6
   },
   {
    "sp": "Frau (○)",
    "txt": "Na gut, aber du fährst!",
    "start": 77.6,
    "end": 79.9
   },
   {
    "sp": "Mann (●)",
    "txt": "Ja, klar, kein Problem.",
    "start": 79.9,
    "end": 81.8
   }
  ],
  "dur": "01:28"
 }
};
  const VIDEO_SCENES = [
 {
  "id": "vid_17",
  "nr": 17,
  "title": "Unterwegs",
  "ref": "KB 14",
  "lines": [
   {
    "sp": "Bea",
    "txt": "Sag mal, Luca, der Tierpark. Ist der nicht auch hier in der Nähe?",
    "start": 46.7,
    "end": 49.8
   },
   {
    "sp": "Luca",
    "txt": "Mhm, ja.",
    "start": 49.8,
    "end": 50.9
   },
   {
    "sp": "Bea",
    "txt": "Da könnten wir doch auch mal hin, oder?",
    "start": 50.9,
    "end": 52.3
   },
   {
    "sp": "Luca",
    "txt": "Ja, können wir! Guck mal …",
    "start": 52.3,
    "end": 53.5
   },
   {
    "sp": "Bea",
    "txt": "Oh, ich kann nicht mehr. Ich will jetzt nicht mehr laufen.",
    "start": 69.4,
    "end": 74.9
   },
   {
    "sp": "Luca",
    "txt": "Ich auch nicht. Ich bin jetzt wirklich müde. Schau mal! Die Räder! Die können wir uns doch leihen.",
    "start": 74.9,
    "end": 86.3
   },
   {
    "sp": "Bea",
    "txt": "Ja, gute Idee.",
    "start": 86.3,
    "end": 87.7
   }
  ],
  "src": "assets/videos/NWn_A2_Film_017_UT.mp4",
  "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1006toc20008-1&type=video&assetPage=14",
  "duration": "01:29"
 },
 {
  "id": "vid_18",
  "nr": 18,
  "title": "Die Leihräder",
  "ref": "KB 15",
  "lines": [
   {
    "sp": "Bea",
    "txt": "Hast du die App dafür?",
    "start": 10.5,
    "end": 12.7
   },
   {
    "sp": "Luca",
    "txt": "Nein, aber warte, ich kann sie schnell herunterladen.",
    "start": 12.9,
    "end": 16.7
   },
   {
    "sp": "Bea",
    "txt": "Weißt du, wie man das dann bezahlt?",
    "start": 19.3,
    "end": 21.7
   },
   {
    "sp": "Luca",
    "txt": "Warte ... Ja, man kann mit Kreditkarte bezahlen.",
    "start": 24.4,
    "end": 26.5
   },
   {
    "sp": "Bea",
    "txt": "Okay, okay.",
    "start": 26.5,
    "end": 29.0
   },
   {
    "sp": "Luca",
    "txt": "Weißt du, wie das jetzt funktioniert?",
    "start": 34.8,
    "end": 37.2
   },
   {
    "sp": "Bea",
    "txt": "Moment, also, wir können hier die Räder auswählen und dann bekommen wir eine PIN.",
    "start": 37.7,
    "end": 43.8
   },
   {
    "sp": "Luca",
    "txt": "Ah, und die geben wir dann hier ein, oder?",
    "start": 44.5,
    "end": 49.2
   },
   {
    "sp": "Bea",
    "txt": "Ah, das ist ja super! Muss man die hier wieder abgeben?",
    "start": 49.6,
    "end": 55.4
   },
   {
    "sp": "Luca",
    "txt": "Nö, die kann man an jeder Station wieder abgeben.",
    "start": 55.9,
    "end": 58.7
   },
   {
    "sp": "Bea",
    "txt": "Das ist ja super. Ja, dann los!",
    "start": 58.7,
    "end": 62.1
   }
  ],
  "src": "assets/videos/NWn_A2_Film_018_UT.mp4",
  "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1008toc20010-1&type=video&assetPage=14",
  "duration": "01:06"
 },
 {
  "id": "vid_19",
  "nr": 19,
  "title": "Der Weg zu Anna",
  "ref": "KB 16a–b",
  "lines": [
   {
    "sp": "Anna",
    "txt": "Hey, hallo, wo seid ihr? Wollt ihr nicht hierher kommen? Hier ist es echt schön! Ah, wo das ist?",
    "start": 7.7,
    "end": 33.4
   },
   {
    "sp": "Anna",
    "txt": "Also, ihr fahrt immer geradeaus, dann an der Königinstraße links, dann am Café Ola vorbei, dann weiter geradeaus, dann an der Ohmstraße rechts, dann ein Stück durch den Park und dann seht ihr mich.",
    "start": 34.9,
    "end": 52.2
   },
   {
    "sp": "Anna",
    "txt": "Okay, bis gleich! Ciao!",
    "start": 54.1,
    "end": 56.4
   },
   {
    "sp": "Anna",
    "txt": "Wo bleiben die denn?",
    "start": 75.1,
    "end": 77.4
   },
   {
    "sp": "Luca",
    "txt": "Anna!",
    "start": 83.7,
    "end": 85.4
   },
   {
    "sp": "Anna",
    "txt": "Hey, wo wart ihr?",
    "start": 86.7,
    "end": 89.3
   },
   {
    "sp": "Bea",
    "txt": "Wir sind ewig gefahren. Du hast gesagt, wir müssen an der Königinstraße rechts fahren.",
    "start": 89.3,
    "end": 94.4
   },
   {
    "sp": "Anna",
    "txt": "Nein, ich habe links gesagt.",
    "start": 94.5,
    "end": 96.9
   },
   {
    "sp": "Bea",
    "txt": "Nein, du hast gesagt: Rechts und dann links.",
    "start": 96.9,
    "end": 99.8
   },
   {
    "sp": "Anna",
    "txt": "Warum habt ihr nicht einfach noch mal angerufen?",
    "start": 99.8,
    "end": 102.2
   },
   {
    "sp": "Luca",
    "txt": "Also, Bea hat ihr Handy zu Hause liegen gelassen und mein Akku war leer.",
    "start": 102.3,
    "end": 107.2
   },
   {
    "sp": "Bea",
    "txt": "Egal, jetzt sind wir ja hier.",
    "start": 107.9,
    "end": 110.3
   },
   {
    "sp": "Luca",
    "txt": "Sag mal, wo gibt’s denn den Saft?",
    "start": 110.5,
    "end": 112.6
   },
   {
    "sp": "Anna",
    "txt": "Also, ihr müsst hier geradeaus und dann links.",
    "start": 112.7,
    "end": 117.5
   },
   {
    "sp": "Luca",
    "txt": "Oder doch rechts?",
    "start": 117.5,
    "end": 118.8
   }
  ],
  "src": "assets/videos/NWn_A2_Film_019_UT.mp4",
  "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1009toc20011-1&type=video&assetPage=14",
  "duration": "02:08"
 },
 {
  "id": "vid_rc7",
  "nr": "R3 (Redemittelclip)",
  "title": "die eigene Meinung sagen",
  "ref": "KB 10c",
  "lines": [
   {
    "sp": "Max",
    "txt": "Wir fahren doch nächste Woche nach Berlin. Sollen wir mit dem Auto fahren? Ich denke, das ist am billigsten."
   },
   {
    "sp": "Luca",
    "txt": "Ja, stimmt, das ist am billigsten, aber ich fahre nicht so gerne mit dem Auto."
   },
   {
    "sp": "Bea",
    "txt": "Ich finde Autofahren auch nicht gut, weil es schlecht für die Umwelt ist. Ich denke, dass es viel bessere Möglichkeiten gibt – Zugfahren zum Beispiel."
   },
   {
    "sp": "Max",
    "txt": "Ich finde es gut, dass du an die Umwelt denkst, aber ich habe keine BahnCard. Für mich ist Zugfahren zu teuer."
   },
   {
    "sp": "Bea",
    "txt": "Dann nehmen wir doch den Bus. Das ist günstig und praktisch."
   },
   {
    "sp": "Luca",
    "txt": "Stimmt. Für mich ist das die beste Idee."
   },
   {
    "sp": "Max",
    "txt": "Ja, dann machen wir das doch! Kommt, wir schauen gleich mal, wann …"
   }
  ],
  "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1033toc20035&type=video&assetPage=11"
 }
];
  const ONLINE_EXERCISES = [
 {
  "id": "ou_1",
  "nr": 1,
  "kbRef": "KB 6d",
  "kbPage": 9,
  "taskId": "kb_6d",
  "title": "Indirekte Fragesätze",
  "instruction": "Ergänzen Sie die Sätze.",
  "type": "select",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k07/",
  "items": [
   {
    "q": "1. Könnten Sie mir sagen, ___ man Tickets auch im Zug kaufen kann?",
    "opts": [
     "ob",
     "wann",
     "warum",
     "wer",
     "wie",
     "wie viel",
     "wo",
     "woher"
    ],
    "ans": "ob"
   },
   {
    "q": "2. Könnten Sie mir bitte sagen, ___ ich zum Bahnhof komme?",
    "opts": [
     "ob",
     "wann",
     "warum",
     "wer",
     "wie",
     "wie viel",
     "wo",
     "woher"
    ],
    "ans": "wie"
   },
   {
    "q": "3. Der Mann fragt, ___ der Zug eine halbe Stunde Verspätung hat.",
    "opts": [
     "ob",
     "wann",
     "warum",
     "wer",
     "wie",
     "wie viel",
     "wo",
     "woher"
    ],
    "ans": "warum"
   },
   {
    "q": "4. Könnten Sie mir sagen, ___ ein Ticket nach Erfurt kostet?",
    "opts": [
     "ob",
     "wann",
     "warum",
     "wer",
     "wie",
     "wie viel",
     "wo",
     "woher"
    ],
    "ans": "wie viel"
   },
   {
    "q": "5. Sie fragt, ___ man das Ticket auch mit Karte zahlen kann.",
    "opts": [
     "ob",
     "wann",
     "warum",
     "wer",
     "wie",
     "wie viel",
     "wo",
     "woher"
    ],
    "ans": "ob"
   },
   {
    "q": "6. Die Frau möchte wissen, ___ das Theaterstück beginnt.",
    "opts": [
     "ob",
     "wann",
     "warum",
     "wer",
     "wie",
     "wie viel",
     "wo",
     "woher"
    ],
    "ans": "wann"
   },
   {
    "q": "7. Theo möchte wissen, ___ das Café „Marais“ ist.",
    "opts": [
     "ob",
     "wann",
     "warum",
     "wer",
     "wie",
     "wie viel",
     "wo",
     "woher"
    ],
    "ans": "wo"
   }
  ]
 },
 {
  "id": "ou_2",
  "nr": 2,
  "kbRef": "KB 8d",
  "kbPage": 10,
  "taskId": "kb_8d",
  "title": "Ortsangaben: Präpositionen",
  "instruction": "Ergänzen Sie das Gespräch: durch – an … vorbei – an – gegenüber von. Achten Sie auch auf die Artikel.",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k07/",
  "wordBank": [
   "am",
   "an",
   "den",
   "der",
   "durch",
   "gegenüber",
   "von",
   "vorbei"
  ],
  "paragraphs": [
   "○ Entschuldigung, ich suche das Kaufhaus Müller.",
   "● Das ist ganz einfach. Gehen Sie hier {{0}} {{1}} Park.",
   "○ {{2}} {{3}} Park und dann?",
   "● Dann gehen Sie {{4}} {{5}} Post und {{6}} Supermarkt {{7}}. Dann sehen Sie eine Kirche.",
   "○ Und wohin gehe ich, wenn ich {{8}} {{9}} Kirche bin?",
   "● Dann sind Sie schon da. {{10}} {{11}} {{12}} Kirche ist das Kaufhaus Müller.",
   "○ Vielen Dank. – ● Bitte."
  ],
  "answers": [
   "durch",
   "den",
   "durch",
   "den",
   "an",
   "der",
   "am",
   "vorbei",
   "an",
   "der",
   "gegenüber",
   "von",
   "der"
  ]
 },
 {
  "id": "ou_3",
  "nr": 3,
  "kbRef": "KB 9a",
  "kbPage": 10,
  "taskId": "kb_9a",
  "title": "Komposita",
  "instruction": "Wie heißen die Wörter? Wählen Sie aus. Hören Sie dann zur Kontrolle KB 2.5.",
  "type": "select",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k07/",
  "items": [
   {
    "q": "1. Park___",
    "opts": [
     "auto",
     "gerät",
     "haus"
    ],
    "ans": "haus"
   },
   {
    "q": "2. Kunden___",
    "opts": [
     "park",
     "schein",
     "service"
    ],
    "ans": "service"
   },
   {
    "q": "3. Führer___",
    "opts": [
     "platz",
     "schein",
     "schlüssel"
    ],
    "ans": "schein"
   },
   {
    "q": "4. Verkehrs___",
    "opts": [
     "gerät",
     "mittel",
     "schlüssel"
    ],
    "ans": "mittel"
   },
   {
    "q": "5. Wohnungs___",
    "opts": [
     "gerät",
     "mittel",
     "schlüssel"
    ],
    "ans": "schlüssel"
   },
   {
    "q": "6. Stadt___",
    "opts": [
     "artikel",
     "besichtigung",
     "würdigkeit"
    ],
    "ans": "besichtigung"
   },
   {
    "q": "7. Platz___",
    "opts": [
     "beschreibung",
     "reservierung",
     "würdigkeit"
    ],
    "ans": "reservierung"
   },
   {
    "q": "8. Weg___",
    "opts": [
     "beschreibung",
     "besichtigung",
     "service"
    ],
    "ans": "beschreibung"
   }
  ]
 },
 {
  "id": "ou_4",
  "nr": 4,
  "kbRef": "KB 10c",
  "kbPage": 11,
  "taskId": "kb_10c",
  "title": "Die eigene Meinung sagen",
  "instruction": "Ordnen Sie zu: positiv, negativ oder allgemein?",
  "type": "classify",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k07/",
  "options": [
   "positiv",
   "negativ",
   "allgemein"
  ],
  "optionLabels": {
   "positiv": "positiv",
   "negativ": "negativ",
   "allgemein": "allgemein"
  },
  "items": [
   {
    "txt": "1. Ich bin dafür, weil …",
    "ans": "positiv"
   },
   {
    "txt": "2. Ich denke, das ist richtig, weil …",
    "ans": "positiv"
   },
   {
    "txt": "3. Ich finde … keine gute Idee, weil …",
    "ans": "negativ"
   },
   {
    "txt": "4. Ich glaube, … funktioniert nicht.",
    "ans": "negativ"
   },
   {
    "txt": "5. Für mich ist … nicht sinnvoll.",
    "ans": "negativ"
   },
   {
    "txt": "6. Ich bin der Meinung, dass …",
    "ans": "allgemein"
   },
   {
    "txt": "7. Ich finde … gut, weil …",
    "ans": "positiv"
   },
   {
    "txt": "8. Ich denke, …",
    "ans": "allgemein"
   },
   {
    "txt": "9. Ich bin gegen …, weil …",
    "ans": "negativ"
   },
   {
    "txt": "10. Ich meine, dass …",
    "ans": "allgemein"
   },
   {
    "txt": "11. Ich glaube, …",
    "ans": "allgemein"
   },
   {
    "txt": "12. … ist sehr interessant.",
    "ans": "positiv"
   },
   {
    "txt": "13. Für mich ist … praktisch.",
    "ans": "positiv"
   }
  ]
 }
];
  const EXTRA_MEDIA = {
 "clipsOverview": [
  {
   "label": "Video 17",
   "title": "Unterwegs",
   "kbRef": "KB 14",
   "src": "KB",
   "page": 14,
   "vidId": "vid_17",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1006toc20008-1&type=video&assetPage=14",
   "duration": "01:29"
  },
  {
   "label": "Video 18",
   "title": "Die Leihräder",
   "kbRef": "KB 15",
   "src": "KB",
   "page": 14,
   "vidId": "vid_18",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1008toc20010-1&type=video&assetPage=14",
   "duration": "01:06"
  },
  {
   "label": "Video 19",
   "title": "Der Weg zu Anna",
   "kbRef": "KB 16a–b",
   "src": "KB",
   "page": 14,
   "vidId": "vid_19",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1009toc20011-1&type=video&assetPage=14",
   "duration": "02:08"
  },
  {
   "label": "Redemittel-Clip 03",
   "title": "die eigene Meinung sagen",
   "kbRef": "KB 10c",
   "src": "KB",
   "page": 11,
   "vidId": "vid_rc7",
   "inPdf": true,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1033toc20035&type=video&assetPage=11"
  }
 ],
 "wortschatzModules": [
  {
   "id": "ws7_6",
   "title": "Wortschatz üben · KB 1b",
   "detail": "Klett Flipquiz auf Allango",
   "src": "KB",
   "page": 6,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1922toc20037&type=html&assetPage=6"
  },
  {
   "id": "ws7_78",
   "title": "Wortschatz üben · ÜB 1",
   "detail": "Klett Flipquiz auf Allango",
   "src": "UB",
   "page": 78,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1931toc20046&type=html&assetPage=78"
  },
  {
   "id": "ws7_79",
   "title": "Wortschatz üben · ÜB 3c",
   "detail": "Klett Flipquiz auf Allango",
   "src": "UB",
   "page": 79,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1932toc20047&type=html&assetPage=79"
  }
 ],
 "klettDecks": []
};
  const GRAMMAR_CARDS = {
 "g_indirekt_w": {
  "id": "g_indirekt_w",
  "title": "1. Indirekte Fragesätze: W-Fragen",
  "subtitle": "KB S. 8 und 15 — Redewiedergabe & Höflichkeit",
  "headers": [
   "Verwendung / Typ",
   "Direkte W-Frage",
   "Indirekte W-Frage (Verb am Ende!)"
  ],
  "rows": [
   [
    "Redewiedergabe",
    "„Warum fährt der Zug nicht weiter?“",
    "Der Mann fragt, warum der Zug nicht weiterfährt."
   ],
   [
    "Redewiedergabe (Pronomen)",
    "„Wohin kann ich den Koffer stellen?“",
    "Die Frau weiß nicht, wohin sie den Koffer stellen kann."
   ],
   [
    "Höflichkeit",
    "„Warum steht der Zug?“",
    "Könnten Sie mir sagen, warum der Zug steht?"
   ]
  ],
  "notes": [
   "Das Fragewort (warum, wohin, wann, wo, wie, wie lange, wie viel) leitet den Nebensatz ein.",
   "Das konjugierte Verb steht im indirekten Fragesatz am Satzende! Trennbare Verben stehen zusammen (weiterfährt).",
   "Bei der Redewiedergabe oft Pronomen anpassen: ich → er/sie."
  ],
  "anhang": [
   {
    "page": 161,
    "img": "assets/kap7_v2/anhang/Anhang_S161.webp"
   }
  ]
 },
 "g_indirekt_ob": {
  "id": "g_indirekt_ob",
  "title": "2. Indirekte Fragesätze: Ja-/Nein-Fragen mit „ob“",
  "subtitle": "KB S. 9 und 15 — Fragen ohne Fragewort",
  "headers": [
   "Sprecher/in",
   "Direkte Ja-/Nein-Frage",
   "Indirekte Frage mit „ob“"
  ],
  "rows": [
   [
    "Simon",
    "„Braucht man für den E-Scooter einen Führerschein?“",
    "Simon fragt, ob man für den E-Scooter einen Führerschein braucht."
   ],
   [
    "Ahmad",
    "„Kann ich den Kundenservice immer telefonisch erreichen?“",
    "Ahmad möchte wissen, ob er den Kundenservice immer telefonisch erreichen kann."
   ]
  ],
  "notes": [
   "Wenn eine direkte Frage kein W-Fragewort hat (Ja-/Nein-Frage), benutzt man im indirekten Fragesatz die Konjunktion „ob“.",
   "Das konjugierte Verb steht am Satzende. Nach einem Hauptsatz mit Frage (z. B. „Können Sie mir sagen, ob …?“) steht am Ende ein Fragezeichen."
  ],
  "anhang": [
   {
    "page": 161,
    "img": "assets/kap7_v2/anhang/Anhang_S161.webp"
   }
  ]
 },
 "g_ort_prep": {
  "id": "g_ort_prep",
  "title": "3. Ortsangaben: Präpositionen (Wegbeschreibung)",
  "subtitle": "KB S. 10 und 15 · ÜB S. 82–83 — Dativ oder Akkusativ",
  "headers": [
   "Präposition",
   "Kasus",
   "Beispielsatz"
  ],
  "rows": [
   [
    "an … vorbei",
    "+ Dativ",
    "Sie geht am (an dem) Kaufhaus / an der Bank vorbei."
   ],
   [
    "durch",
    "+ Akkusativ",
    "Dann geht sie durch den Park / durch das Kaufhaus."
   ],
   [
    "bis zu",
    "+ Dativ",
    "Geh bis zum (zu dem) Kaufhaus / bis zur (zu der) Kreuzung und dann links."
   ],
   [
    "gegenüber von",
    "+ Dativ",
    "Das Haus ist gegenüber vom (von dem) Park / gegenüber von der Kirche."
   ]
  ],
  "notes": [
   "Nur „durch“ steht mit Akkusativ (durch den Park, durch die Stadt, durch das Zentrum).",
   "„an … vorbei“, „bis zu“, „gegenüber von“ (sowie in, an, neben, hinter, auf bei „Wo?“ und aus bei „Woher?“) stehen mit Dativ!"
  ],
  "anhang": [
   {
    "page": 169,
    "img": "assets/kap7_v2/anhang/Anhang_S169.webp"
   }
  ]
 }
};
  const REDEMITTEL_CARDS = {
 "r_info": {
  "id": "r_info",
  "title": "1. Informationen erfragen & Ungeduld ausdrücken (KB S. 8, 9, 15)",
  "groups": [
   {
    "h": "Höflich fragen / Informationen erfragen",
    "list": [
     "Könnten Sie / Könntest du mir sagen, …?",
     "Können Sie / Kannst du mir sagen, …?",
     "Entschuldigung, wissen Sie / weißt du, …?",
     "Darf ich (Sie/dich) fragen, …?",
     "Ich möchte gern wissen, …",
     "Mich interessiert, …"
    ]
   },
   {
    "h": "Gut gesagt: Sie sind ungeduldig (KB 4a)",
    "list": [
     "Mensch, wann geht es weiter?",
     "Ist das nervig!",
     "Das dauert ja ewig!"
    ]
   }
  ]
 },
 "r_weg": {
  "id": "r_weg",
  "title": "2. Eine Wegbeschreibung verstehen und geben (KB S. 10, 14)",
  "groups": [
   {
    "h": "Richtung & Orte angeben",
    "list": [
     "Gehen Sie / Geh aus dem Bahnhof raus und immer geradeaus.",
     "Gehen Sie an der zweiten Straße links / rechts.",
     "Fahren Sie / Geh am Kaufhaus / an der Post vorbei.",
     "Gehen Sie durch den Park / durch das Kaufhaus.",
     "Gehen Sie bis zum Park / bis zur Kreuzung / bis zur Kirche.",
     "Gegenüber vom Park / Gegenüber von der Kirche ist das Haus."
    ]
   }
  ]
 },
 "r_meinung": {
  "id": "r_meinung",
  "title": "3. Die eigene Meinung sagen (KB 10c, S. 11 und 15 · Redemittelclip 3)",
  "groups": [
   {
    "h": "Allgemein",
    "list": [
     "Ich bin der Meinung, dass …",
     "Ich meine, dass …",
     "Ich finde, dass …",
     "Ich denke, …",
     "Ich glaube, …"
    ]
   },
   {
    "h": "Positiv",
    "list": [
     "Ich bin für … / dafür, weil …",
     "Ich finde … gut, weil …",
     "… ist sehr interessant.",
     "Ich denke, das ist richtig, weil …",
     "Für mich ist … gut / praktisch / sinnvoll / …"
    ]
   },
   {
    "h": "Negativ",
    "list": [
     "Ich bin gegen … / dagegen, weil …",
     "Ich finde … keine gute Idee, weil …",
     "Ich glaube, … funktioniert nicht.",
     "Ich finde nicht gut, wenn man …",
     "Für mich ist … schlecht / unpraktisch / nicht sinnvoll / …"
    ]
   }
  ]
 },
 "r_grafik": {
  "id": "r_grafik",
  "title": "4. Eine Grafik beschreiben (KB 12b, S. 12 und 15)",
  "groups": [
   {
    "h": "Zahlen & Anteile vergleichen",
    "list": [
     "… Prozent brauchen weniger/mehr als … Minuten zur Arbeit.",
     "Die meisten / Nur wenige brauchen zwischen … und … Minuten zur Arbeit.",
     "Die meisten / Nur wenige / … Prozent fahren mit … / benutzen … / gehen zu Fuß.",
     "Über … Prozent / Nur … Prozent finden/denken …",
     "Wenn der Weg zur Arbeit länger/weniger als … Minuten dauert, finden …"
    ]
   }
  ]
 }
};
  const MODULES = [
 {
  "id": "mod1",
  "short": "1. Ganz schön mobil",
  "title": "Modul 1 · Ganz schön mobil: Einstieg & Verkehrsmittel (KB S. 6–7 · ÜB S. 78–79)",
  "sub": "Nachrichten & Fotos ordnen, Gespräche über Verkehrsmittel verstehen, Vor- und Nachteile nennen",
  "tasks": [
   {
    "id": "kb_1a",
    "source": "KB",
    "badge": "KB 1a",
    "title": "Was haben Tamara und Leon vor? Nachrichten ordnen",
    "instruction": "Lesen Sie die vier SMS-Nachrichten (A–D) und bringen Sie sie in die richtige Reihenfolge (1–4).",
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
      "txt": "Kein Problem! Bin pünktlich, versprochen! Bleibe bis 6 Uhr in der Firma. Fahre dann schnell nach Hause, essen und duschen."
     },
     {
      "k": "B",
      "txt": "Morgen Abend Konzert in der Philharmonie? Kommst du mit? LG Tamara"
     },
     {
      "k": "C",
      "txt": "Habe die Karten. Treffpunkt morgen 19:15 Uhr vor dem Konzertsaal. Bitte sei pünktlich! Bis dann."
     },
     {
      "k": "D",
      "txt": "Ja, gerne! Kaufst du die Karten?"
     }
    ],
    "items": [
     {
      "q": "1. Nachricht (Anfrage):",
      "ans": "B"
     },
     {
      "q": "2. Nachricht (Zusage):",
      "ans": "D"
     },
     {
      "q": "3. Nachricht (Treffpunkt):",
      "ans": "C"
     },
     {
      "q": "4. Nachricht (Versprechen):",
      "ans": "A"
     }
    ],
    "solutionText": "KB 1a Reihenfolge: B1 · D2 · C3 · A4. Was haben sie vor? Tamara und Leon wollen morgen Abend in ein Konzert in der Philharmonie gehen."
   },
   {
    "id": "kb_1b",
    "source": "KB",
    "badge": "KB 1b",
    "title": "Sehen Sie die Fotos an. Was ist das Problem?",
    "images": [
     {
      "src": "assets/kap7/kb_1_foto_a.webp",
      "caption": "Foto A",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_1_foto_b.webp",
      "caption": "Foto B",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_1_foto_c.webp",
      "caption": "Foto C",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_1_foto_d.webp",
      "caption": "Foto D",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_1_foto_e.webp",
      "caption": "Foto E",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_1_foto_f.webp",
      "caption": "Foto F",
      "size": "sm"
     }
    ],
    "instruction": "Sehen Sie die Fotos an. Was ist das Problem?",
    "type": "writing",
    "promptText": "Leon steht im Stau und kommt zu spät zum Konzert. Tamara ...",
    "solutionText": "KB 1b: Leon kommt zu spät (er steht mit dem Auto im Stau, sucht mit dem Navi einen anderen Weg und muss am Ende rennen), Tamara wartet am Gleis / vor dem Konzertsaal ungeduldig auf ihn."
   },
   {
    "id": "kb_1c",
    "source": "KB",
    "badge": "KB 1c · 🎧 2.1",
    "title": "Szenen hören und den Fotos A–F zuordnen",
    "audioId": "kb_2_1",
    "images": [
     {
      "src": "assets/kap7/kb_1_foto_a.webp",
      "caption": "Foto A",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_1_foto_b.webp",
      "caption": "Foto B",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_1_foto_c.webp",
      "caption": "Foto C",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_1_foto_d.webp",
      "caption": "Foto D",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_1_foto_e.webp",
      "caption": "Foto E",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_1_foto_f.webp",
      "caption": "Foto F",
      "size": "sm"
     }
    ],
    "instruction": "Hören Sie die Szenen und ordnen Sie sie den Fotos zu.",
    "type": "book-horizontal",
    "options": [
     "1",
     "2",
     "3",
     "4",
     "5",
     "6"
    ],
    "items": [
     {
      "label": "Foto A (Leon im Stau, genervt)",
      "ans": "5"
     },
     {
      "label": "Foto B (Tamara wartet auf U-Bahn)",
      "ans": "1"
     },
     {
      "label": "Foto C (Leon bedient Navi im Auto)",
      "ans": "2"
     },
     {
      "label": "Foto D (Tamara wartet am Konzertsaal)",
      "ans": "4"
     },
     {
      "label": "Foto E (Tamara fährt in der Tram)",
      "ans": "3"
     },
     {
      "label": "Foto F (Leon rennt durch die Tür)",
      "ans": "6"
     }
    ],
    "solutionText": "KB 1c: A 5 · B 1 · C 2 · D 4 · E 3 · F 6."
   },
   {
    "id": "kb_2",
    "source": "KB",
    "badge": "KB 2 · 🎧 2.2",
    "title": "Tamara und Leon vor dem Konzert: Gespräch ordnen",
    "audioId": "kb_2_2",
    "instruction": "Tamara und Leon vor dem Konzert. Ordnen Sie die Antworten zu und hören Sie dann das Gespräch zur Kontrolle.",
    "type": "book-two-col",
    "options": [
     "A",
     "B",
     "C",
     "D",
     "E",
     "F"
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "Ich habe ja ein Navi. Das hat einen anderen Weg gefunden."
     },
     {
      "k": "B",
      "txt": "Im Parkhaus. Und bei dir? Hat alles geklappt?"
     },
     {
      "k": "C",
      "txt": "Ja, schon. Aber dann hab’ ich keinen Parkplatz gefunden."
     },
     {
      "k": "D",
      "txt": "Ah, gut. Das nächste Mal fahre ich auch nicht mit dem Auto."
     },
     {
      "k": "E",
      "txt": "Oh ja, du hast recht. Das Konzert beginnt gleich."
     },
     {
      "k": "F",
      "txt": "Ja, total. Und am Isartor war auch noch ein Stau."
     }
    ],
    "items": [
     {
      "q": "1. ○ Da bist du ja endlich! War so viel Verkehr?",
      "ans": "F"
     },
     {
      "q": "2. ○ Und was hast du dann gemacht?",
      "ans": "A"
     },
     {
      "q": "3. ○ Und, war der andere Weg schneller?",
      "ans": "C"
     },
     {
      "q": "4. ○ Oh, und wo stehst du jetzt?",
      "ans": "B"
     },
     {
      "q": "5. ○ Ja, keine Verspätung bei der U-Bahn. Und die Straßenbahn ist auch gleich gekommen.",
      "ans": "D"
     },
     {
      "q": "6. ○ Komm, jetzt müssen wir uns wirklich beeilen.",
      "ans": "E"
     }
    ],
    "solutionText": "KB 2: 1 F · 2 A · 3 C · 4 B · 5 D · 6 E."
   },
   {
    "id": "kb_3",
    "source": "KB",
    "badge": "KB 3",
    "title": "Welche Verkehrsmittel benutzen Sie? Vor- und Nachteile",
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>Redemittel &amp; Wortschatz:</strong> mit dem Auto / dem Bus / der Straßenbahn / der U-Bahn / der S-Bahn / dem Fahrrad fahren | den Bus / die Straßenbahn / die U-Bahn / die S-Bahn nehmen | zu Fuß gehen | umsteigen | im Stau / an der Ampel stehen | Verspätung haben | (lange) warten | den Anschluss verpassen | billig/teuer sein | flexibel sein | tanken | eine Fahrkarte kaufen | voll sein | alle Plätze besetzt sein | keinen Führerschein brauchen | praktisch sein | eine App nutzen\n      </div>",
    "instruction": "Welche Verkehrsmittel benutzen Sie? Was sind die Vor- und Nachteile?",
    "type": "writing",
    "promptText": "Ich fahre meistens mit dem Bus / der U-Bahn. Das ist praktisch, aber ich muss ...",
    "solutionText": "KB 3 Beispiel: Ich fahre meistens mit dem Fahrrad, weil das schnell und billig ist und man keinen Parkplatz suchen muss. Wenn es regnet, nehme ich die U-Bahn. Die ist pünktlich, aber morgens sind oft alle Plätze besetzt."
   },
   {
    "id": "ub_1",
    "source": "ÜB",
    "badge": "ÜB 1",
    "title": "Was ist das Problem? Sätze den Bildern A–F zuordnen",
    "images": [
     {
      "src": "assets/kap7/ub_1_A.webp",
      "caption": "Bild A",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_1_B.webp",
      "caption": "Bild B",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_1_C.webp",
      "caption": "Bild C",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_1_D.webp",
      "caption": "Bild D",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_1_E.webp",
      "caption": "Bild E",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_1_F.webp",
      "caption": "Bild F",
      "size": "sm"
     }
    ],
    "instruction": "Was ist das Problem? Ordnen Sie die Sätze zu.",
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
      "txt": "Der Motor macht Probleme."
     },
     {
      "k": "2",
      "txt": "Lukas muss an der Ampel halten."
     },
     {
      "k": "3",
      "txt": "Lukas findet keinen Parkplatz."
     },
     {
      "k": "4",
      "txt": "Lukas hat eine Panne. Der Reifen ist kaputt."
     },
     {
      "k": "5",
      "txt": "Auf der Straße ist eine Baustelle."
     },
     {
      "k": "6",
      "txt": "Lukas steht im Stau."
     }
    ],
    "items": [
     {
      "q": "Bild A",
      "ans": "6"
     },
     {
      "q": "Bild B",
      "ans": "3"
     },
     {
      "q": "Bild C",
      "ans": "1"
     },
     {
      "q": "Bild D",
      "ans": "4"
     },
     {
      "q": "Bild E",
      "ans": "5"
     },
     {
      "q": "Bild F",
      "ans": "2"
     }
    ],
    "solutionText": "ÜB 1: A6 · B3 · C1 · D4 · E5 · F2."
   },
   {
    "id": "ub_2",
    "source": "ÜB",
    "badge": "ÜB 2 · 🎧 2.1–2",
    "title": "Hören Sie die Gespräche: Warum kommen Maria und Tom zu spät?",
    "audioId": "ub_2_1",
    "instruction": "Hören Sie die Gespräche. Was ist richtig? Kreuzen Sie an.",
    "type": "choice",
    "items": [
     {
      "q": "1. Maria kommt zu spät, weil …",
      "opts": [
       "a der Bus zu voll war.",
       "b der Bus Verspätung hatte.",
       "c in der Stadt Stau war."
      ],
      "ans": "b der Bus Verspätung hatte."
     },
     {
      "q": "2. Tom ist unpünktlich, weil …",
      "opts": [
       "a er keinen Parkplatz gefunden hat.",
       "b das Navi nicht funktioniert hat.",
       "c so viel Verkehr war."
      ],
      "ans": "c so viel Verkehr war."
     }
    ],
    "solutionText": "ÜB 2: 1 b (der Bus hatte über 10 Minuten Verspätung) · 2 c (überall Stau, Busse, Lkws und Millionen Autos – viel Verkehr).",
    "audioIds": [
     "ub_2_1",
     "ub_2_2"
    ]
   },
   {
    "id": "ub_3a",
    "source": "ÜB",
    "badge": "ÜB 3a · 🎧 2.3–5",
    "title": "Verkehrsmittel, Vorteile und Nachteile notieren",
    "audioId": "ub_2_3",
    "stimulusHtml": "",
    "instruction": "Hören Sie die drei Personen (ÜB 2.3–2.5) und tragen Sie jeweils das Verkehrsmittel, die Vorteile und die Nachteile ein.",
    "type": "cloze",
    "items": [
     {
      "pre": "Person 1 · Verkehrsmittel:",
      "ans": "S-Bahn",
      "alt": [
       "die S-Bahn"
      ]
     },
     {
      "pre": "Person 1 · Vorteile:",
      "ans": "praktisch, kein Stau",
      "alt": [
       "praktisch, nie im Stau",
       "praktisch"
      ]
     },
     {
      "pre": "Person 1 · Nachteile:",
      "ans": "teuer, oft kein Sitzplatz",
      "alt": [
       "Fahrkarten teuer, kein Sitzplatz",
       "teuer, stehen müssen"
      ]
     },
     {
      "pre": "Person 2 · Verkehrsmittel:",
      "ans": "Fahrrad",
      "alt": [
       "das Fahrrad"
      ]
     },
     {
      "pre": "Person 2 · Vorteile:",
      "ans": "schnell, kostet nichts",
      "alt": [
       "geht schnell, kostenlos"
      ]
     },
     {
      "pre": "Person 2 · Nachteile:",
      "ans": "nicht schön bei Regen und Schnee, gefährlich",
      "alt": [
       "Regen, Schnee, gefährlich",
       "bei Regen/Schnee nicht schön, gefährlich"
      ]
     },
     {
      "pre": "Person 3 · Verkehrsmittel:",
      "ans": "Auto",
      "alt": [
       "das Auto"
      ]
     },
     {
      "pre": "Person 3 · Vorteile:",
      "ans": "praktisch, warm, kann Radio hören",
      "alt": [
       "praktisch, warm, Radio hören, flexibel"
      ]
     },
     {
      "pre": "Person 3 · Nachteile:",
      "ans": "Stau, warten an roten Ampeln",
      "alt": [
       "Stau, rote Ampeln",
       "Stau, viele rote Ampeln"
      ]
     }
    ],
    "solutionText": "ÜB 3a:\n• Person 1: S-Bahn · Vorteile: praktisch, kein Stau · Nachteile: teuer, oft kein Sitzplatz\n• Person 2: Fahrrad · Vorteile: schnell, kostet nichts · Nachteile: nicht schön bei Regen und Schnee, gefährlich\n• Person 3: Auto · Vorteile: praktisch, warm, kann Radio hören · Nachteile: Stau, warten an roten Ampeln",
    "audioIds": [
     "ub_2_3",
     "ub_2_4",
     "ub_2_5"
    ]
   },
   {
    "id": "ub_3b",
    "source": "ÜB",
    "badge": "ÜB 3b",
    "title": "Was passt? Zuordnen und Beispielsatz schreiben",
    "sideImg": {
     "src": "assets/kap7/ub_3b_rad.webp",
     "caption": "ÜB 3b · Mit dem Fahrrad unterwegs"
    },
    "exampleLine": "1. eine Fahrkarte → D kaufen (Ich kaufe immer eine Fahrkarte für den ganzen Monat.)",
    "instruction": "Was passt? Ordnen Sie zu und schreiben Sie je einen Beispielsatz (im Heft oder in den Notizen).",
    "type": "book-two-col",
    "options": [
     "A",
     "B",
     "C",
     "D",
     "E",
     "F"
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "stehen"
     },
     {
      "k": "B",
      "txt": "nehmen"
     },
     {
      "k": "C",
      "txt": "gehen"
     },
     {
      "k": "D",
      "txt": "kaufen"
     },
     {
      "k": "E",
      "txt": "kommen"
     },
     {
      "k": "F",
      "txt": "verpassen"
     }
    ],
    "items": [
     {
      "q": "2. zu Fuß",
      "ans": "C"
     },
     {
      "q": "3. den Anschluss",
      "ans": "F"
     },
     {
      "q": "4. das Fahrrad",
      "ans": "B"
     },
     {
      "q": "5. zu spät",
      "ans": "E"
     },
     {
      "q": "6. im Stau",
      "ans": "A"
     }
    ],
    "solutionText": "ÜB 3b: 1 D · 2 C (zu Fuß gehen) · 3 F (den Anschluss verpassen) · 4 B (das Fahrrad nehmen) · 5 E (zu spät kommen) · 6 A (im Stau stehen)."
   },
   {
    "id": "ub_3c",
    "source": "ÜB",
    "badge": "ÜB 3c",
    "title": "Wortschatz-Training: Auto, Zug/U-Bahn oder Flugzeug?",
    "instruction": "Verkehrsmittel. Ordnen Sie die Ausdrücke zu. Manche Ausdrücke passen mehrmals. Welche Wörter kennen Sie noch? Ergänzen Sie sie in der Tabelle.",
    "type": "choice",
    "items": [
     {
      "q": "1. der Abflug",
      "opts": [
       "das Auto",
       "der Zug / die U-Bahn",
       "das Flugzeug"
      ],
      "ans": "das Flugzeug"
     },
     {
      "q": "2. die Garage",
      "opts": [
       "das Auto",
       "der Zug / die U-Bahn",
       "das Flugzeug"
      ],
      "ans": "das Auto"
     },
     {
      "q": "3. der Pkw",
      "opts": [
       "das Auto",
       "der Zug / die U-Bahn",
       "das Flugzeug"
      ],
      "ans": "das Auto"
     },
     {
      "q": "4. die Versicherung",
      "opts": [
       "das Auto",
       "der Zug / die U-Bahn",
       "das Flugzeug"
      ],
      "ans": "das Auto"
     },
     {
      "q": "5. abfliegen",
      "opts": [
       "das Auto",
       "der Zug / die U-Bahn",
       "das Flugzeug"
      ],
      "ans": "das Flugzeug"
     },
     {
      "q": "6. vorwärts/rückwärts fahren",
      "opts": [
       "Auto & Zug/U-Bahn",
       "nur Auto",
       "alle drei"
      ],
      "ans": "Auto & Zug/U-Bahn"
     },
     {
      "q": "7. bremsen",
      "opts": [
       "nur Auto",
       "Auto & Zug/U-Bahn",
       "alle drei (Auto, Zug/U-Bahn, Flugzeug)"
      ],
      "ans": "alle drei (Auto, Zug/U-Bahn, Flugzeug)"
     },
     {
      "q": "8. landen",
      "opts": [
       "das Auto",
       "der Zug / die U-Bahn",
       "das Flugzeug"
      ],
      "ans": "das Flugzeug"
     },
     {
      "q": "9. parken",
      "opts": [
       "nur Auto",
       "Auto & Flugzeug",
       "Zug/U-Bahn & Flugzeug"
      ],
      "ans": "Auto & Flugzeug"
     },
     {
      "q": "10. das Benzin",
      "opts": [
       "das Auto",
       "der Zug / die U-Bahn",
       "das Flugzeug"
      ],
      "ans": "das Auto"
     },
     {
      "q": "11. der Diesel",
      "opts": [
       "das Auto",
       "der Zug / die U-Bahn",
       "das Flugzeug"
      ],
      "ans": "das Auto"
     },
     {
      "q": "12. die Monatskarte",
      "opts": [
       "das Auto",
       "der Zug / die U-Bahn",
       "das Flugzeug"
      ],
      "ans": "der Zug / die U-Bahn"
     },
     {
      "q": "13. das Kennzeichen",
      "opts": [
       "das Auto",
       "der Zug / die U-Bahn",
       "das Flugzeug"
      ],
      "ans": "das Auto"
     },
     {
      "q": "14. einen Flug buchen",
      "opts": [
       "das Auto",
       "der Zug / die U-Bahn",
       "das Flugzeug"
      ],
      "ans": "das Flugzeug"
     },
     {
      "q": "15. die Tankstelle",
      "opts": [
       "das Auto",
       "der Zug / die U-Bahn",
       "das Flugzeug"
      ],
      "ans": "das Auto"
     },
     {
      "q": "16. der Flughafen",
      "opts": [
       "das Auto",
       "der Zug / die U-Bahn",
       "das Flugzeug"
      ],
      "ans": "das Flugzeug"
     },
     {
      "q": "17. die Haltestelle",
      "opts": [
       "das Auto",
       "der Zug / die U-Bahn",
       "das Flugzeug"
      ],
      "ans": "der Zug / die U-Bahn"
     },
     {
      "q": "18. umsteigen",
      "opts": [
       "Auto & Zug/U-Bahn",
       "Zug/U-Bahn & Flugzeug",
       "nur Zug/U-Bahn"
      ],
      "ans": "Zug/U-Bahn & Flugzeug"
     },
     {
      "q": "19. das Ticket",
      "opts": [
       "Zug/U-Bahn & Flugzeug",
       "nur Zug/U-Bahn",
       "alle drei"
      ],
      "ans": "Zug/U-Bahn & Flugzeug"
     },
     {
      "q": "20. der TÜV",
      "opts": [
       "das Auto",
       "der Zug / die U-Bahn",
       "das Flugzeug"
      ],
      "ans": "das Auto"
     },
     {
      "q": "21. das Kraftfahrzeug (Kfz)",
      "opts": [
       "das Auto",
       "der Zug / die U-Bahn",
       "das Flugzeug"
      ],
      "ans": "das Auto"
     }
    ],
    "solutionText": "ÜB 3c Offizielle Lösung:\n• das Auto: die Garage, der Pkw, die Versicherung, vorwärts/rückwärts fahren, bremsen, parken, das Benzin, der Diesel, das Kennzeichen, die Tankstelle, der TÜV, das Kraftfahrzeug (Kfz)\n• der Zug / die U-Bahn: vorwärts/rückwärts fahren, bremsen, die Monatskarte, die Haltestelle, umsteigen, das Ticket\n• das Flugzeug: der Abflug, abfliegen, bremsen, landen, parken, einen Flug buchen, der Flughafen, umsteigen, das Ticket"
   }
  ]
 },
 {
  "id": "mod2",
  "short": "2. Unterwegs & Flexibel",
  "title": "Modul 2 · Unterwegs, Flexi & Indirekte Fragesätze (KB S. 8–9 · ÜB S. 79–81)",
  "sub": "Informationen höflich erfragen, indirekte Fragesätze mit W-Fragen und „ob“ sicher bilden",
  "tasks": [
   {
    "id": "kb_4a",
    "source": "KB",
    "badge": "KB 4a · 🎧 2.3",
    "title": "Im Zug: Wo sind die Personen? Was machen sie? (+ Gut gesagt)",
    "audioId": "kb_2_3",
    "images": [
     {
      "src": "assets/kap7/kb_4a_zug.webp",
      "caption": "KB 4a · Ungeduldige Fahrgäste im Zug",
      "size": "lg"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\"><strong>Gut gesagt: Sie sind ungeduldig (KB 2.3):</strong> Mensch, wann geht es weiter? · Ist das nervig! · Das dauert ja ewig!</div>",
    "instruction": "Sehen Sie das Bild an und sprechen Sie zu zweit. Wo sind die Personen? Was machen sie?",
    "type": "writing",
    "promptText": "Die Personen sitzen im Zug. Der Zug steht schon lange. Ein Mann fragt, warum ...",
    "solutionText": "KB 4a: Die Personen sind im Zug. Der Zug steht schon eine halbe Stunde. Alle sind ungeduldig/genervt und stellen verschiedene Fragen (Warum fährt der Zug nicht weiter? Wann kommt der Zug in Berlin an? Wo ist hier das Kinderabteil? Wann sind wir bei Mama? Warum ist es hier so warm? Wohin kann ich den Koffer stellen?)."
   },
   {
    "id": "kb_4b",
    "source": "KB",
    "badge": "KB 4b",
    "title": "Was sagt die Frau am Handy? Indirekte W-Fragesätze ergänzen",
    "grammarId": "g_indirekt_w",
    "sideImg": {
     "src": "assets/kap7/kb_4b_frau.webp",
     "caption": "KB 4b · Die Frau am Handy"
    },
    "exampleLine": "1. Eine Frau weiß nicht, wohin sie den Koffer stellen kann.",
    "instruction": "Was sagt die Frau am Handy? Ergänzen Sie die Sätze.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Ein Mann mit zwei Kindern fragt,",
      "ans": "wo hier das Kinderabteil ist.",
      "alt": [
       "wo hier das Kinderabteil ist",
       "wo das Kinderabteil ist."
      ]
     },
     {
      "pre": "3. Das Kind fragt seinen Vater,",
      "ans": "wann sie bei Mama sind.",
      "alt": [
       "wann sie bei Mama sind"
      ]
     },
     {
      "pre": "4. Ein Mann fragt ärgerlich,",
      "ans": "warum es hier so warm ist.",
      "alt": [
       "warum es hier so warm ist"
      ]
     },
     {
      "pre": "5. Eine andere Frau will wissen,",
      "ans": "wann der Zug in Berlin ankommt.",
      "alt": [
       "wann der Zug in Berlin ankommt"
      ]
     }
    ],
    "solutionText": "KB 4b:\n2. … wo hier das Kinderabteil ist.\n3. … wann sie bei Mama sind.\n4. … warum es hier so warm ist.\n5. … wann der Zug in Berlin ankommt."
   },
   {
    "id": "kb_5a",
    "source": "KB",
    "badge": "KB 5a",
    "title": "Was wollen die Leute wissen? Höfliche indirekte Fragesätze",
    "grammarId": "g_indirekt_w",
    "redemittelId": "r_info",
    "sideImg": {
     "src": "assets/kap7/kb_5a_schaffnerin.webp",
     "caption": "KB 5a · Schaffnerin im Zug"
    },
    "exampleLine": "Warum steht der Zug? → Könnten Sie mir sagen, warum der Zug steht?",
    "stimulusHtml": "<div class=\"note-box\"><strong>Redemittel:</strong> Könnten Sie mir sagen, …? · Entschuldigung, wissen Sie, …? · Darf ich fragen, …?</div>",
    "instruction": "Was wollen die Leute wissen? Formulieren Sie indirekte Fragesätze.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Wo kann ich Getränke kaufen? → Könnten Sie mir sagen,",
      "ans": "wo ich Getränke kaufen kann?",
      "alt": [
       "wo ich Getränke kaufen kann",
       "wo man Getränke kaufen kann?"
      ]
     },
     {
      "pre": "2. Wo finde ich das Bordbistro? → Darf ich fragen,",
      "ans": "wo ich das Bordbistro finde?",
      "alt": [
       "wo ich das Bordbistro finde"
      ]
     },
     {
      "pre": "3. Wann ist der Zug in Hannover? → Könnten Sie mir sagen,",
      "ans": "wann der Zug in Hannover ist?",
      "alt": [
       "wann der Zug in Hannover ist"
      ]
     },
     {
      "pre": "4. Wo ist die Toilette? → Entschuldigung, wissen Sie,",
      "ans": "wo die Toilette ist?",
      "alt": [
       "wo die Toilette ist"
      ]
     },
     {
      "pre": "5. Wo gibt es Platz für einen Kinderwagen? → Darf ich fragen,",
      "ans": "wo es Platz für einen Kinderwagen gibt?",
      "alt": [
       "wo es Platz für einen Kinderwagen gibt"
      ]
     }
    ],
    "solutionText": "KB 5a (Beispiel-Einleitungen):\n1. Könnten Sie mir sagen, wo ich Getränke kaufen kann?\n2. Darf ich fragen, wo ich das Bordbistro finde?\n3. Könnten Sie mir sagen, wann der Zug in Hannover ist?\n4. Entschuldigung, wissen Sie, wo die Toilette ist?\n5. Darf ich fragen, wo es Platz für einen Kinderwagen gibt?"
   },
   {
    "id": "kb_5b",
    "source": "KB",
    "badge": "KB 5b",
    "title": "Auf Reisen: Eigene höfliche Fragen & Antworten formulieren",
    "redemittelId": "r_info",
    "instruction": "Auf Reisen. Spielen Sie zu zweit. Schreiben Sie drei W-Fragen und bilden Sie indirekte Fragesätze mit Antworten.",
    "type": "writing",
    "promptText": "1. Könnten Sie mir sagen, wo der Bahnhof ist? — Das weiß ich leider nicht.\n2. Entschuldigung, wissen Sie, ...",
    "solutionText": "KB 5b Beispiel:\n1. Könnten Sie mir sagen, wann der nächste Zug nach Köln abfährt? — Um 14:25 Uhr von Gleis 4.\n2. Entschuldigung, wissen Sie, wo hier die Information ist? — Gehen Sie geradeaus und dann links.\n3. Darf ich Sie fragen, wie lange die Fahrt dauert? — Ungefähr zwei Stunden."
   },
   {
    "id": "kb_6a",
    "source": "KB",
    "badge": "KB 6a",
    "title": "Werbung „Mit Flexi durch die Stadt“: Ablauf ordnen",
    "images": [
     {
      "src": "assets/kap7/kb_6a_flexi.webp",
      "caption": "KB 6a · Werbung: Mit Flexi durch die Stadt",
      "size": "md"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>MIT FLEXI DURCH DIE STADT:</strong> Müssen Sie schnell von A nach B? Wollen Sie flexibel sein? Ab sofort können Sie Autos, Fahrräder und E-Scooter mit unserer Flexi-App leihen! Das ist ganz einfach: Sie laden die App auf Ihr Handy herunter und registrieren sich. Mit der App suchen Sie ein Fahrzeug in Ihrer Nähe. Sie können wählen, was Sie suchen: Auto, Fahrrad oder E-Scooter. Wenn Sie ein Fahrzeug gefunden haben, bekommen Sie eine PIN. Diese geben Sie in den Bordcomputer ein. Und dann geht’s los!\n      </div>",
    "instruction": "Lesen Sie die Werbung. Wie funktioniert „Flexi“? Ordnen Sie die Sätze in die richtige Reihenfolge.",
    "type": "book-horizontal",
    "options": [
     "1",
     "2",
     "3",
     "4",
     "5",
     "6"
    ],
    "items": [
     {
      "label": "A Man gibt die PIN ein.",
      "ans": "5"
     },
     {
      "label": "B Man fährt los.",
      "ans": "6"
     },
     {
      "label": "C Man registriert sich.",
      "ans": "2"
     },
     {
      "label": "D Man lädt die App herunter.",
      "ans": "1"
     },
     {
      "label": "E Man sucht ein Fahrzeug.",
      "ans": "3"
     },
     {
      "label": "F Man bekommt eine PIN.",
      "ans": "4"
     }
    ],
    "solutionText": "KB 6a: A 5 · B 6 · C 2 · D 1 · E 3 · F 4 (1 D → 2 C → 3 E → 4 F → 5 A → 6 B)."
   },
   {
    "id": "kb_6b",
    "source": "KB",
    "badge": "KB 6b",
    "title": "Wie finden Sie das Konzept? Eigene Erfahrungen",
    "instruction": "Wie finden Sie das Konzept? Haben Sie schon einmal ein Fahrzeug geliehen? Gibt es so etwas auch in Ihrer Stadt? Erzählen Sie.",
    "type": "writing",
    "promptText": "Ich finde das Konzept sehr praktisch, weil ... In meiner Stadt gibt es ...",
    "solutionText": "KB 6b Beispiel: Ich finde das Konzept sehr gut, weil man flexibel ist und kein eigenes Auto braucht. Ich habe schon oft ein Leihfahrrad über eine App gemietet; in meiner Stadt gibt es viele E-Scooter und Leihräder."
   },
   {
    "id": "kb_6c",
    "source": "KB",
    "badge": "KB 6c",
    "title": "Forum zu Flexi: Direkte oder indirekte Fragesätze erkennen",
    "grammarId": "g_indirekt_ob",
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>Simon:</strong> Ich habe drei Fragen: Braucht man für den E-Scooter einen Führerschein? Muss man auf dem E-Scooter einen Helm tragen? Ist eine Kaution nötig?<br>\n        <strong>Ahmad:</strong> Ich hatte öfter Probleme. Kann ich den Kundenservice immer telefonisch erreichen?<br>\n        <strong>Bine:</strong> Ich habe kein Auto, aber manchmal brauche ich eins. Ich möchte gern wissen, ob ich das Auto überall abstellen kann. Gibt es vielleicht einen bestimmten Parkplatz?<br>\n        <strong>Jan:</strong> Hey Leute, eine Frage: Kann man mit Kreditkarte zahlen?<br>\n        <strong>Paulina:</strong> Ich habe am Wochenende Besuch und wir möchten Fahrräder leihen. Muss man 18 Jahre alt sein, wenn man etwas leihen möchte?<br>\n        <strong>Antoni:</strong> Ist man bei der Fahrt versichert? Und mich interessiert, ob man ein Fahrzeug reservieren kann.\n      </div>",
    "instruction": "Bestimmen Sie für jeden Fragesatz aus dem Forum: Ist es ein direkter Fragesatz oder ein indirekter Fragesatz (mit „ob“)?",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "Direkter Fragesatz",
     "Indirekter Fragesatz (ob)"
    ],
    "rows": [
     {
      "label": "1. Braucht man für den E-Scooter einen Führerschein?",
      "ans": "Direkter Fragesatz"
     },
     {
      "label": "2. Muss man auf dem E-Scooter einen Helm tragen?",
      "ans": "Direkter Fragesatz"
     },
     {
      "label": "3. Ist eine Kaution nötig?",
      "ans": "Direkter Fragesatz"
     },
     {
      "label": "4. Kann ich den Kundenservice immer telefonisch erreichen?",
      "ans": "Direkter Fragesatz"
     },
     {
      "label": "5. Ich möchte gern wissen, ob ich das Auto überall abstellen kann.",
      "ans": "Indirekter Fragesatz (ob)"
     },
     {
      "label": "6. Gibt es vielleicht einen bestimmten Parkplatz?",
      "ans": "Direkter Fragesatz"
     },
     {
      "label": "7. Kann man mit Kreditkarte zahlen?",
      "ans": "Direkter Fragesatz"
     },
     {
      "label": "8. Muss man 18 Jahre alt sein, wenn man etwas leihen möchte?",
      "ans": "Direkter Fragesatz"
     },
     {
      "label": "9. Ist man bei der Fahrt versichert?",
      "ans": "Direkter Fragesatz"
     },
     {
      "label": "10. Und mich interessiert, ob man ein Fahrzeug reservieren kann.",
      "ans": "Indirekter Fragesatz (ob)"
     }
    ],
    "solutionText": "KB 6c: Indirekte Fragesätze gibt es nur zwei (Nr. 5 bei Bine und Nr. 10 bei Antoni, beide mit „ob“ und Verb am Ende). Alle anderen 8 Fragen sind direkte Ja-/Nein-Fragesätze (Verb auf Position 1)."
   },
   {
    "id": "kb_6d",
    "source": "KB",
    "badge": "KB 6d",
    "title": "Direkte Fragen aus 6c in indirekte Fragesätze mit „ob“ umformen",
    "grammarId": "g_indirekt_ob",
    "exampleLine": "Simon fragt, ob man für den E-Scooter einen Führerschein braucht.",
    "instruction": "Bilden Sie aus den direkten Fragen in 6c indirekte Fragesätze.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Simon möchte wissen,",
      "ans": "ob man auf dem E-Scooter einen Helm tragen muss.",
      "alt": [
       "ob man auf dem E-Scooter einen Helm tragen muss"
      ]
     },
     {
      "pre": "2. Und Simon fragt,",
      "ans": "ob eine Kaution nötig ist.",
      "alt": [
       "ob eine Kaution nötig ist"
      ]
     },
     {
      "pre": "3. Ahmad interessiert,",
      "ans": "ob er den Kundenservice immer telefonisch erreichen kann.",
      "alt": [
       "ob er den Kundenservice immer telefonisch erreichen kann"
      ]
     },
     {
      "pre": "4. Bine fragt,",
      "ans": "ob es vielleicht einen bestimmten Parkplatz gibt.",
      "alt": [
       "ob es vielleicht einen bestimmten Parkplatz gibt",
       "ob es einen bestimmten Parkplatz gibt."
      ]
     },
     {
      "pre": "5. Jan möchte wissen,",
      "ans": "ob man mit Kreditkarte zahlen kann.",
      "alt": [
       "ob man mit Kreditkarte zahlen kann"
      ]
     },
     {
      "pre": "6. Paulina interessiert,",
      "ans": "ob man 18 Jahre alt sein muss, wenn man etwas leihen möchte.",
      "alt": [
       "ob man 18 Jahre alt sein muss, wenn man etwas leihen möchte"
      ]
     },
     {
      "pre": "7. Antoni fragt,",
      "ans": "ob man bei der Fahrt versichert ist.",
      "alt": [
       "ob man bei der Fahrt versichert ist"
      ]
     }
    ],
    "solutionText": "KB 6d:\n• Simon fragt, ob man für den E-Scooter einen Führerschein braucht. / Er möchte auch wissen, ob man auf dem E-Scooter einen Helm tragen muss. / Und er fragt, ob eine Kaution nötig ist.\n• Ahmad interessiert, ob er den Kundenservice immer telefonisch erreichen kann.\n• Bine fragt, ob es vielleicht einen bestimmten Parkplatz gibt.\n• Jan möchte wissen, ob man mit Kreditkarte zahlen kann.\n• Paulina interessiert, ob man 18 Jahre alt sein muss, wenn man etwas leihen möchte.\n• Antoni fragt, ob man bei der Fahrt versichert ist."
   },
   {
    "id": "kb_7",
    "source": "KB",
    "badge": "KB 7",
    "title": "Indirekte Fragesätze formulieren & beantworten",
    "grammarId": "g_indirekt_ob",
    "redemittelId": "r_info",
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>Ideen:</strong> schon mal mit einem E-Scooter gefahren sein | oft mit dem Fahrrad fahren | mit dem Auto zum Sprachkurs fahren | den Führerschein haben | oft zu Fuß gehen | wann den Führerschein gemacht haben | auf dem Fahrrad einen Helm tragen | wo Fahrräder leihen können\n      </div>",
    "instruction": "Sprechen Sie in Gruppen. Bilden Sie indirekte Fragesätze und antworten Sie.",
    "type": "writing",
    "promptText": "1. Ich möchte gern wissen, ob du schon mal mit einem E-Scooter gefahren bist. — Ja, einmal.\n2. Mich interessiert, wann ...",
    "solutionText": "KB 7 Beispiele:\n1. Ich möchte gern wissen, ob du schon mal mit einem E-Scooter gefahren bist.\n2. Mich interessiert, ob du auf dem Fahrrad einen Helm trägst.\n3. Kannst du mir sagen, wann du den Führerschein gemacht hast?\n4. Darf ich fragen, wo man hier Fahrräder leihen kann?"
   },
   {
    "id": "ub_4a",
    "source": "ÜB",
    "badge": "ÜB 4a",
    "title": "Fragewörter in den fünf Dialogen ergänzen",
    "sideImg": {
     "src": "assets/kap7/ub_4a_bahnhof.webp",
     "caption": "ÜB 4a · Fragen am Bahnsteig"
    },
    "wordBank": [
     "Wohin",
     "Wann",
     "Wie lange",
     "Wo",
     "Wie"
    ],
    "instruction": "Ergänzen Sie die Fragewörter.",
    "type": "book-flow",
    "flowParts": [
     "1. ○ ",
     {
      "num": "(1)",
      "blank": 0
     },
     " fährt der Zug? — ● Nach Prag. Unser Zug nach Wien fährt auf Gleis 5.\n\n",
     "2. ○ ",
     {
      "num": "(2)",
      "blank": 1
     },
     " fährt der Zug ab? — ● Um 16:34 Uhr.\n\n",
     "3. ○ ",
     {
      "num": "(3)",
      "blank": 2
     },
     " dauert die Fahrt? — ● Drei Stunden.\n\n",
     "4. ○ ",
     {
      "num": "(4)",
      "blank": 3
     },
     " kann man Getränke kaufen? — ● Dort ist ein Geschäft.\n\n",
     "5. ○ ",
     {
      "num": "(5)",
      "blank": 4
     },
     " ist das Wetter in Wien? — ● Gut. Die Sonne scheint."
    ],
    "items": [
     {
      "ans": "Wohin"
     },
     {
      "ans": "Wann"
     },
     {
      "ans": "Wie lange"
     },
     {
      "ans": "Wo"
     },
     {
      "ans": "Wie"
     }
    ],
    "solutionText": "ÜB 4a: 1. Wohin · 2. Wann · 3. Wie lange · 4. Wo · 5. Wie."
   },
   {
    "id": "ub_4b",
    "source": "ÜB",
    "badge": "ÜB 4b",
    "title": "Indirekte Fragesätze mit den Fragen aus 4a schreiben",
    "grammarId": "g_indirekt_w",
    "instruction": "Schreiben Sie indirekte Fragesätze mit den Fragen aus 4a.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Der Mann weiß nicht,",
      "ans": "wohin der Zug fährt.",
      "alt": [
       "wohin der Zug fährt"
      ]
     },
     {
      "pre": "2. Er fragt,",
      "ans": "wann der Zug abfährt.",
      "alt": [
       "wann der Zug abfährt"
      ]
     },
     {
      "pre": "3. Er möchte wissen,",
      "ans": "wie lange die Fahrt dauert.",
      "alt": [
       "wie lange die Fahrt dauert"
      ]
     },
     {
      "pre": "4. Er fragt auch,",
      "ans": "wo man Getränke kaufen kann.",
      "alt": [
       "wo man Getränke kaufen kann"
      ]
     },
     {
      "pre": "5. Er will wissen,",
      "ans": "wie das Wetter in Wien ist.",
      "alt": [
       "wie das Wetter in Wien ist"
      ]
     }
    ],
    "solutionText": "ÜB 4b: 1. … wohin der Zug fährt. · 2. … wann der Zug abfährt. · 3. … wie lange die Fahrt dauert. · 4. … wo man Getränke kaufen kann. · 5. … wie das Wetter in Wien ist."
   },
   {
    "id": "ub_4c",
    "source": "ÜB",
    "badge": "ÜB 4c",
    "title": "Drei Situationen: Pro Foto eine W-Frage notieren",
    "images": [
     {
      "src": "assets/kap7/ub_4c_1.webp",
      "caption": "Situation 1 · Am Schalter",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_4c_2.webp",
      "caption": "Situation 2 · Vater und Kind",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_4c_3.webp",
      "caption": "Situation 3 · Im Zug",
      "size": "sm"
     }
    ],
    "instruction": "Sehen Sie die drei Fotos (1–3) an. Was wollen die Leute wissen? Notieren Sie pro Situation eine passende W-Frage.",
    "type": "writing",
    "promptText": "Situation 1: Wann fährt der nächste Zug nach Köln?\nSituation 2: ...\nSituation 3: ...",
    "solutionText": "ÜB 4c Beispiele:\n• Situation 1: Wann fährt der nächste Zug nach Köln?\n• Situation 2: Wie lange müssen wir noch warten?\n• Situation 3: Wie lange dauert die Fahrt? / Wo ist mein Platz?"
   },
   {
    "id": "ub_4d",
    "source": "ÜB",
    "badge": "ÜB 4d",
    "title": "Aus den Fragen in 4c indirekte Fragesätze formulieren",
    "grammarId": "g_indirekt_w",
    "instruction": "Formulieren Sie aus den Fragen in 4c indirekte Fragesätze.",
    "type": "writing",
    "promptText": "1. Die Frau möchte wissen, wann der nächste Zug nach Köln fährt.\n2. Das Kind fragt, ...\n3. Die Frau möchte wissen, ...",
    "solutionText": "ÜB 4d Beispiele:\n1. Die Frau fragt, wann der nächste Zug nach Köln fährt.\n2. Das Kind möchte wissen, wie lange sie noch warten müssen.\n3. Die Frau möchte wissen, wie lange die Fahrt dauert."
   },
   {
    "id": "ub_5a",
    "source": "ÜB",
    "badge": "ÜB 5a",
    "title": "Höfliche Fragen aus Wortvorgaben schreiben",
    "grammarId": "g_indirekt_w",
    "redemittelId": "r_info",
    "instruction": "Höfliche Fragen. Schreiben Sie die Fragen.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Könnten Sie mir sagen, (wo / kaufen / man / kann / Fahrkarten)",
      "post": "?",
      "ans": "wo man Fahrkarten kaufen kann"
     },
     {
      "pre": "2. Entschuldigung, wissen Sie, (ankommen / wann / der Zug aus Hamburg)",
      "post": "?",
      "ans": "wann der Zug aus Hamburg ankommt"
     },
     {
      "pre": "3. Darf ich Sie fragen, (wie lange / fahren / nach München / wir)",
      "post": "?",
      "ans": "wie lange wir nach München fahren"
     },
     {
      "pre": "4. Können Sie mir sagen, (eine Fahrkarte nach Köln / kosten / wie viel)",
      "post": "?",
      "ans": "wie viel eine Fahrkarte nach Köln kostet"
     },
     {
      "pre": "5. Wissen Sie vielleicht, (können / einen Kaffee / ich / kaufen / wo)",
      "post": "?",
      "ans": "wo ich einen Kaffee kaufen kann"
     },
     {
      "pre": "6. Könnten Sie mir sagen, (eine Platzreservierung / wie viel / kosten)",
      "post": "?",
      "ans": "wie viel eine Platzreservierung kostet"
     }
    ],
    "solutionText": "ÜB 5a:\n1. … wo man Fahrkarten kaufen kann?\n2. … wann der Zug aus Hamburg ankommt?\n3. … wie lange wir nach München fahren?\n4. … wie viel eine Fahrkarte nach Köln kostet?\n5. … wo ich einen Kaffee kaufen kann?\n6. … wie viel eine Platzreservierung kostet?"
   },
   {
    "id": "ub_5b",
    "source": "ÜB",
    "badge": "ÜB 5b",
    "title": "Direkte Fragen höflicher formulieren und beantworten",
    "redemittelId": "r_info",
    "sideImg": {
     "src": "assets/kap7/ub_5b_kurs.webp",
     "caption": "ÜB 5b · Höfliche Fragen im Kurs üben"
    },
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>Fragen:</strong> Wie spät ist es? | Wo ist die nächste Bushaltestelle? | Wo kann man Getränke kaufen? | Wie viel kostet eine Fahrkarte? | Wo kann ich Fahrkarten für die U-Bahn kaufen? | Wann schließen die Geschäfte? | Wie lange dauert die Fahrt bis zum Bahnhof? | Wo gibt es einen Parkplatz?\n      </div>",
    "instruction": "Formulieren Sie die Fragen höflicher und antworten Sie.",
    "type": "writing",
    "promptText": "1. Könnten Sie mir sagen, wie spät es ist? — Es ist halb drei.\n2. Weißt du, ...",
    "solutionText": "ÜB 5b Beispiele: Könntest du mir sagen, wo die nächste Bushaltestelle ist? · Darf ich fragen, wie viel eine Fahrkarte kostet? · Weißt du, wann die Geschäfte schließen? · Könnten Sie mir sagen, wie lange die Fahrt bis zum Bahnhof dauert?"
   },
   {
    "id": "ub_6a",
    "source": "ÜB",
    "badge": "ÜB 6a",
    "title": "Indirekte Ja-/Nein-Fragen mit „ob“ ergänzen",
    "grammarId": "g_indirekt_ob",
    "wordBank": [
     "Gibt es bei Flexi auch Motorräder?",
     "Braucht man für E-Scooter einen Führerschein?",
     "Holt man die Autos an einem bestimmten Ort ab?",
     "Dürfen Kinder mit E-Scootern fahren?"
    ],
    "instruction": "Was fragen die Leute? Ergänzen Sie die indirekten Fragen.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. ○ Weißt du,",
      "post": "? — ● Ich habe gelesen, dass man keinen Führerschein braucht.",
      "ans": "ob man für E-Scooter einen Führerschein braucht",
      "alt": [
       "ob man für den E-Scooter einen Führerschein braucht"
      ]
     },
     {
      "pre": "2. ○ Ich möchte gern wissen,",
      "post": ". — ● Das ist nicht erlaubt. Man muss mindestens 14 Jahre alt sein.",
      "ans": "ob Kinder mit E-Scootern fahren dürfen"
     },
     {
      "pre": "3. ○ Mich interessiert,",
      "post": ". — ● Nein, du siehst auf der Flexi-App, wo das nächste freie Auto steht, und das nimmst du dann.",
      "ans": "ob man die Autos an einem bestimmten Ort abholt"
     },
     {
      "pre": "4. ○ Kannst du mir sagen,",
      "post": "? — ● Motorräder? Das weiß ich nicht. Schau mal auf die Webseite.",
      "ans": "ob es bei Flexi auch Motorräder gibt"
     }
    ],
    "solutionText": "ÜB 6a: 1. ob man für E-Scooter einen Führerschein braucht · 2. ob Kinder mit E-Scootern fahren dürfen · 3. ob man die Autos an einem bestimmten Ort abholt · 4. ob es bei Flexi auch Motorräder gibt."
   },
   {
    "id": "ub_6b",
    "source": "ÜB",
    "badge": "ÜB 6b",
    "title": "Viele Fragen: Wortstellung in indirekten Fragesätzen korrigieren",
    "grammarId": "g_indirekt_ob",
    "sideImg": {
     "src": "assets/kap7/ub_6b_escooter.webp",
     "caption": "ÜB 6b · E-Scooter in der Stadt"
    },
    "exampleLine": "1. Können Sie mir sagen, ob stehen die Leihräder an allen Haltestellen? → ob die Leihräder an allen Haltestellen stehen?",
    "instruction": "Viele Fragen. Korrigieren Sie die Sätze.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Wissen Sie, (ob kann man die E-Roller auch bar bezahlen?)",
      "ans": "ob man die E-Roller auch bar bezahlen kann?",
      "alt": [
       "ob man die E-Roller auch bar bezahlen kann"
      ]
     },
     {
      "pre": "3. Darf ich Sie fragen, (haben ob schon mal ein Auto mit der Flexi-App Sie geliehen?)",
      "ans": "ob Sie schon mal ein Auto mit der Flexi-App geliehen haben?",
      "alt": [
       "ob Sie schon mal ein Auto mit der Flexi-App geliehen haben"
      ]
     },
     {
      "pre": "4. Können Sie mir sagen, (ob gratis ist die Flexi-App?)",
      "ans": "ob die Flexi-App gratis ist?",
      "alt": [
       "ob die Flexi-App gratis ist"
      ]
     },
     {
      "pre": "5. Entschuldigung, weißt du, (ob man muss vor oder nach dem Leihen bezahlen?)",
      "ans": "ob man vor oder nach dem Leihen bezahlen muss?",
      "alt": [
       "ob man vor oder nach dem Leihen bezahlen muss"
      ]
     }
    ],
    "solutionText": "ÜB 6b:\n2. … ob man die E-Roller auch bar bezahlen kann?\n3. … ob Sie schon mal ein Auto mit der Flexi-App geliehen haben?\n4. … ob die Flexi-App gratis ist?\n5. … ob man vor oder nach dem Leihen bezahlen muss?"
   },
   {
    "id": "ub_7",
    "source": "ÜB",
    "badge": "ÜB 7",
    "title": "Gespräch ergänzen: ob, wo, wie lange oder wie viel?",
    "grammarId": "g_indirekt_ob",
    "wordBank": [
     "ob",
     "wie lange",
     "wo",
     "wie viel"
    ],
    "instruction": "Ergänzen Sie das Gespräch. Die Wörter unten auf der Seite helfen (Variante A).",
    "type": "book-flow",
    "flowParts": [
     "○ Fährst du am Wochenende mit nach Bonn?\n",
     "● Ich weiß noch nicht, ",
     {
      "num": "(1)",
      "blank": 0
     },
     " ich Zeit habe. Habt ihr schon entschieden, ",
     {
      "num": "(2)",
      "blank": 1
     },
     " ihr mit dem Auto oder mit dem Zug fahrt?\n",
     "○ Ja, wir fahren mit einem Leih-Auto.\n",
     "● Und hast du schon recherchiert, ",
     {
      "num": "(3)",
      "blank": 2
     },
     " die Fahrt nach Bonn dauert?\n",
     "○ Ja, fast fünf Stunden.\n",
     "● Und wisst ihr, ",
     {
      "num": "(4)",
      "blank": 3
     },
     " ihr schlafen wollt?\n",
     "○ Ja, ich kenne ein günstiges Hotel.\n",
     "● Weißt du, ",
     {
      "num": "(5)",
      "blank": 4
     },
     " eine Nacht dort kostet?\n",
     "○ 50 Euro pro Person."
    ],
    "items": [
     {
      "ans": "ob"
     },
     {
      "ans": "ob"
     },
     {
      "ans": "wie lange"
     },
     {
      "ans": "wo"
     },
     {
      "ans": "wie viel"
     }
    ],
    "solutionText": "ÜB 7: 1. ob · 2. ob · 3. wie lange · 4. wo · 5. wie viel."
   }
  ]
 },
 {
  "id": "mod3",
  "short": "3. Wegbeschreibung & Phonetik",
  "title": "Modul 3 · So findest du zu mir & Aussprache (KB S. 10 · ÜB S. 82–84)",
  "sub": "Wegbeschreibungen verstehen und geben, Präpositionen mit Dativ/Akkusativ, Wortgrenzen in Komposita",
  "tasks": [
   {
    "id": "kb_8a",
    "source": "KB",
    "badge": "KB 8a",
    "title": "SMS von Jana lesen und in einem Satz zusammenfassen",
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>SMS von Jana:</strong> Hi Meike, ich habe am Dienstag einen Termin in München. Ich komme schon am Montagmittag an. Bist du da? Können wir uns treffen? Ich kann im Hotel schlafen oder ich übernachte bei dir. Was dir lieber ist … 😊 Hoffentlich klappt’s! Bis bald!\n      </div>",
    "instruction": "Lesen Sie die SMS von Jana und fassen Sie sie in einem Satz zusammen.",
    "type": "writing",
    "promptText": "Jana kommt am ...",
    "solutionText": "KB 8a: Jana kommt am Montag nach München und möchte Meike treffen (und fragt, ob sie bei ihr übernachten kann)."
   },
   {
    "id": "kb_8b",
    "source": "KB",
    "badge": "KB 8b · 🎧 2.4",
    "title": "Gespräch hören: Wann und wo treffen sich Jana und Meike?",
    "audioId": "kb_2_4",
    "instruction": "Hören Sie das Gespräch zwischen Jana und Meike. Wann und wo treffen sie sich?",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Wann treffen sie sich?",
      "ans": "um ungefähr halb zwei",
      "alt": [
       "um halb zwei",
       "halb zwei",
       "am Montag um halb zwei",
       "13:30 Uhr"
      ]
     },
     {
      "pre": "2. Wo treffen sie sich?",
      "ans": "bei Meike zu Hause",
      "alt": [
       "bei Meike",
       "bei Jana zu Hause",
       "in Meikes Wohnung",
       "zu Hause"
      ]
     }
    ],
    "solutionText": "KB 8b: Sie treffen sich um ungefähr halb zwei bei Meike zu Hause.\nHinweis: Im gedruckten Lösungsschlüssel steht „bei Jana zu Hause“. Im Gespräch geht es um Meikes Wohnung in München."
   },
   {
    "id": "kb_8c",
    "source": "KB",
    "badge": "KB 8c · 🎧 2.4",
    "title": "Welche Wegbeschreibung ist richtig? (A, B oder C)",
    "audioId": "kb_2_4",
    "instruction": "Hören Sie noch einmal. Welche Wegbeschreibung ist richtig? Kreuzen Sie an.",
    "type": "choice",
    "items": [
     {
      "q": "Welche Wegbeschreibung gibt Meike am Telefon?",
      "opts": [
       "A: Geh über die Kreuzung und dann durch das Kaufhaus gegenüber vom Bahnhof. Danach gehst du die erste Straße links am Park vorbei. Dann bist du schon bei Hausnummer 12.",
       "B: Geh am Kaufhaus vorbei und dann an der zweiten Straße rechts bis zum Park. Geh links in die Straße und immer geradeaus. Dann bist du schon da. Hausnummer 12 ist rechts.",
       "C: Geh am Kaufhaus vorbei und dann die zweite Straße links bis zum Park. Jetzt nur noch geradeaus durch den Park, dann bist du schon da. Hausnummer 12 ist gegenüber vom Park."
      ],
      "ans": "C: Geh am Kaufhaus vorbei und dann die zweite Straße links bis zum Park. Jetzt nur noch geradeaus durch den Park, dann bist du schon da. Hausnummer 12 ist gegenüber vom Park."
     }
    ],
    "solutionText": "KB 8c: Richtig ist C."
   },
   {
    "id": "kb_8d",
    "source": "KB",
    "badge": "KB 8d",
    "title": "Grammatik entdecken: Präpositionen mit Dativ oder Akkusativ",
    "grammarId": "g_ort_prep",
    "instruction": "Markieren Sie die Präpositionen in 8c. Achten Sie auf die Nomen und ergänzen Sie Dativ und Akkusativ in der Regel.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "Dativ",
     "Akkusativ"
    ],
    "rows": [
     {
      "label": "1. an … vorbei (am Kaufhaus vorbei)",
      "ans": "Dativ"
     },
     {
      "label": "2. durch (durch den Park)",
      "ans": "Akkusativ"
     },
     {
      "label": "3. bis zu (bis zum Park)",
      "ans": "Dativ"
     },
     {
      "label": "4. gegenüber von (gegenüber vom Park)",
      "ans": "Dativ"
     }
    ],
    "solutionText": "KB 8d: an … vorbei + Dativ · durch + Akkusativ · bis zu + Dativ · gegenüber von + Dativ.",
    "options": [
     "Dativ",
     "Akkusativ"
    ]
   },
   {
    "id": "kb_8e",
    "source": "KB",
    "badge": "KB 8e",
    "title": "Wo wohnt Meike? Den Weg auf dem Stadtplan verfolgen",
    "images": [
     {
      "src": "assets/kap7/kb_8e_stadtplan.webp",
      "caption": "KB 8e · Stadtplan mit Bahnhof, Kaufhaus, Park & Häusern",
      "size": "lg"
     }
    ],
    "instruction": "Wo wohnt Meike? Verfolgen Sie den Weg für Jana auf dem Plan und ergänzen Sie.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Startpunkt ist der",
      "ans": "Bahnhof",
      "alt": [
       "Bahnhof."
      ]
     },
     {
      "pre": "2. Am Kaufhaus vorbei, dann an der zweiten Straße nach",
      "ans": "links",
      "alt": [
       "links abbiegen"
      ]
     },
     {
      "pre": "3. Man geht geradeaus durch den",
      "ans": "Park",
      "alt": [
       "Park."
      ]
     },
     {
      "pre": "4. Meikes Straße und Hausnummer 12 liegen am Ende",
      "post": "vom Park.",
      "ans": "gegenüber",
      "alt": [
       "gegenüber vom Park"
      ]
     }
    ],
    "solutionText": "KB 8e: Start am Bahnhof → rechts Richtung Kaufhaus, am Kaufhaus vorbei → an der 2. Straße links bis zum Park → geradeaus durch den Park → am oberen/rechten Ende gegenüber vom Park liegt Meikes Haus (Nr. 12)."
   },
   {
    "id": "kb_8f",
    "source": "KB",
    "badge": "KB 8f",
    "title": "Eine neue Wegbeschreibung zum Stadtplan schreiben",
    "redemittelId": "r_weg",
    "images": [
     {
      "src": "assets/kap7/kb_8e_stadtplan.webp",
      "caption": "Stadtplan für Ihre eigene Wegbeschreibung",
      "size": "md"
     }
    ],
    "instruction": "Schreiben Sie zum Plan in 8e eine neue Wegbeschreibung. Bestimmen Sie den Start.",
    "type": "writing",
    "promptText": "Start: Schule → Ziel: Supermarkt.\nGeh aus der Schule raus und ...",
    "solutionText": "KB 8f Beispiel (Start: Bahnhof → Ziel: Schule): Geh aus dem Bahnhof raus, an der Post vorbei und an der ersten Straße links. Dann gehst du an der Kirche vorbei bis zur nächsten Kreuzung. Dort gehst du links und siehst schon die Schule."
   },
   {
    "id": "kb_9a",
    "source": "KB",
    "badge": "KB 9a · 🎧 2.5",
    "title": "Aussprache: Wortgrenzen in zusammengesetzten Wörtern markieren",
    "audioId": "kb_2_5",
    "exampleLine": "1. Park|haus",
    "instruction": "Trennen Sie die Wortteile in 2–8 mit einem Senkrechtstrich „|“ (oder Bindestrich „-“) und hören Sie Track 2.5 zur Kontrolle.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Kundenservice →",
      "ans": "Kunden|service",
      "alt": [
       "Kunden-service",
       "Kunden service"
      ]
     },
     {
      "pre": "3. Führerschein →",
      "ans": "Führer|schein",
      "alt": [
       "Führer-schein",
       "Führer schein"
      ]
     },
     {
      "pre": "4. Verkehrsmittel →",
      "ans": "Verkehrs|mittel",
      "alt": [
       "Verkehrs-mittel",
       "Verkehrs mittel"
      ]
     },
     {
      "pre": "5. Wohnungsschlüssel →",
      "ans": "Wohnungs|schlüssel",
      "alt": [
       "Wohnungs-schlüssel",
       "Wohnungs schlüssel"
      ]
     },
     {
      "pre": "6. Stadtbesichtigung →",
      "ans": "Stadt|besichtigung",
      "alt": [
       "Stadt-besichtigung",
       "Stadt besichtigung"
      ]
     },
     {
      "pre": "7. Platzreservierung →",
      "ans": "Platz|reservierung",
      "alt": [
       "Platz-reservierung",
       "Platz reservierung"
      ]
     },
     {
      "pre": "8. Wegbeschreibung →",
      "ans": "Weg|beschreibung",
      "alt": [
       "Weg-beschreibung",
       "Weg beschreibung"
      ]
     }
    ],
    "solutionText": "KB 9a: 1. Park|haus · 2. Kunden|service · 3. Führer|schein · 4. Verkehrs|mittel · 5. Wohnungs|schlüssel · 6. Stadt|besichtigung · 7. Platz|reservierung · 8. Weg|beschreibung."
   },
   {
    "id": "kb_9b",
    "source": "KB",
    "badge": "KB 9b · 🎧 2.5",
    "title": "Vier Wörter aus 9a langsam und dann schnell sprechen",
    "audioId": "kb_2_5",
    "instruction": "Wählen Sie vier Wörter aus 9a und lesen Sie sie erst langsam und dann schnell.",
    "type": "writing",
    "promptText": "Meine 4 Übungswörter: Wohnungs|schlüssel, Platz|reservierung, ...",
    "solutionText": "KB 9b Hinweis: Achten Sie darauf, das Fugen-s (Verkehrs|mittel, Wohnungs|schlüssel) sauber zum ersten Wortteil zu sprechen."
   },
   {
    "id": "ub_8a",
    "source": "ÜB",
    "badge": "ÜB 8a",
    "title": "Präpositionen der Wegbeschreibung ergänzen",
    "grammarId": "g_ort_prep",
    "images": [
     {
      "src": "assets/kap7/ub_8a_1.webp",
      "caption": "1. Kreuzung",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_8a_2.webp",
      "caption": "2. Café & Bäckerei",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_8a_3.webp",
      "caption": "3. Aus dem Kaufhaus",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_8a_4.webp",
      "caption": "4. Wilhelmstraße",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_8a_5.webp",
      "caption": "5. Rathausplatz",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_8a_6.webp",
      "caption": "6. Supermarkt & Post",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>Tipp — Wegbeschreibung (Wo? / Woher? + Dativ):</strong><br>\n        <em>Wo?</em> <strong>in + Dativ</strong> (In der Ludwigstraße …) · <strong>an + Dativ</strong> (An der Ampel …) · <strong>neben + Dativ</strong> (Neben dem Kaufhaus …) · <strong>hinter + Dativ</strong> (Hinter der Schule …) · <strong>auf + Dativ</strong> (Auf dem Marktplatz …)<br>\n        <em>Woher?</em> <strong>aus + Dativ</strong> (Wenn Sie aus dem Park kommen …)\n      </div>",
    "wordBank": [
     "An",
     "Neben",
     "aus",
     "In",
     "Auf",
     "Hinter"
    ],
    "instruction": "Was passt? Lesen Sie den Tipp und ergänzen Sie die Präpositionen in den Sätzen.",
    "type": "book-flow",
    "flowParts": [
     "1. ",
     {
      "num": "(1)",
      "blank": 0
     },
     " der Kreuzung gehen Sie nach rechts.\n",
     "2. ",
     {
      "num": "(2)",
      "blank": 1
     },
     " dem Café ist eine Bäckerei. Gehen Sie dort rechts.\n",
     "3. Wenn Sie ",
     {
      "num": "(3)",
      "blank": 2
     },
     " dem Kaufhaus kommen, müssen Sie nach links gehen.\n",
     "4. ",
     {
      "num": "(4)",
      "blank": 3
     },
     " der Wilhelmstraße ist ein Supermarkt.\n",
     "5. ",
     {
      "num": "(5)",
      "blank": 4
     },
     " dem Rathausplatz ist ein kleines Café.\n",
     "6. ",
     {
      "num": "(6)",
      "blank": 5
     },
     " dem Supermarkt ist die Post."
    ],
    "items": [
     {
      "ans": "An"
     },
     {
      "ans": "Neben"
     },
     {
      "ans": "aus"
     },
     {
      "ans": "In"
     },
     {
      "ans": "Auf"
     },
     {
      "ans": "Hinter"
     }
    ],
    "solutionText": "ÜB 8a: 1. An · 2. Neben · 3. aus · 4. In · 5. Auf · 6. Hinter."
   },
   {
    "id": "ub_8b",
    "source": "ÜB",
    "badge": "ÜB 8b",
    "title": "durch, an … vorbei, bis zur oder gegenüber vom?",
    "grammarId": "g_ort_prep",
    "images": [
     {
      "src": "assets/kap7/ub_8b_1.webp",
      "caption": "1. Bank",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_8b_2.webp",
      "caption": "2. Kreuzung",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_8b_3.webp",
      "caption": "3. Park",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_8b_4.webp",
      "caption": "4. Café / Supermarkt",
      "size": "sm"
     }
    ],
    "wordBank": [
     "durch",
     "an ... vorbei",
     "bis zur",
     "gegenüber vom"
    ],
    "instruction": "Was passt wo? Ergänzen Sie.",
    "type": "book-flow",
    "flowParts": [
     "1. Geh ",
     {
      "num": "(1a)",
      "blank": 0
     },
     " der Bank ",
     {
      "num": "(1b)",
      "blank": 1
     },
     ".\n",
     "2. Geh dann ",
     {
      "num": "(2)",
      "blank": 2
     },
     " Kreuzung und dort links. Da beginnt der Park.\n",
     "3. Geh ",
     {
      "num": "(3)",
      "blank": 3
     },
     " den Park. Dann siehst du einen Supermarkt.\n",
     "4. Und ",
     {
      "num": "(4)",
      "blank": 4
     },
     " Supermarkt ist das Café."
    ],
    "items": [
     {
      "ans": "an"
     },
     {
      "ans": "vorbei"
     },
     {
      "ans": "bis zur"
     },
     {
      "ans": "durch"
     },
     {
      "ans": "gegenüber vom"
     }
    ],
    "solutionText": "ÜB 8b: 1. an … vorbei · 2. bis zur · 3. durch · 4. gegenüber vom."
   },
   {
    "id": "ub_8c",
    "source": "ÜB",
    "badge": "ÜB 8c · 🎧 2.6",
    "title": "Gespräch ordnen: Wo ist das Kaufhaus Müller?",
    "audioId": "ub_2_6",
    "redemittelId": "r_weg",
    "sideImg": {
     "src": "assets/kap7/ub_8c_weg.webp",
     "caption": "ÜB 8c · Nach dem Weg fragen"
    },
    "instruction": "Ordnen Sie das Gespräch. Hören Sie dann zur Kontrolle.",
    "type": "book-order-dialog",
    "colsData": [
     {
      "heading": "Gespräch am Park (1–8)",
      "lines": [
       {
        "itemIdx": 0,
        "sp": "○",
        "txt": "Dann gehen Sie an der Post und am Supermarkt vorbei. Dann sehen Sie eine Kirche.",
        "ans": "4"
       },
       {
        "itemIdx": 1,
        "sp": "○",
        "txt": "Bitte.",
        "ans": "8"
       },
       {
        "itemIdx": 2,
        "sp": "●",
        "txt": "Und wohin gehe ich, wenn ich an der Kirche bin?",
        "ans": "5"
       },
       {
        "itemIdx": 3,
        "sp": "●",
        "txt": "Vielen Dank.",
        "ans": "7"
       },
       {
        "itemIdx": 4,
        "sp": "○",
        "txt": "Das ist ganz einfach. Gehen Sie hier durch den Park.",
        "ans": "2"
       },
       {
        "fixedNum": "1",
        "sp": "●",
        "txt": "Entschuldigung, ich suche das Kaufhaus Müller."
       },
       {
        "itemIdx": 5,
        "sp": "●",
        "txt": "Durch den Park und dann?",
        "ans": "3"
       },
       {
        "itemIdx": 6,
        "sp": "○",
        "txt": "Dann sind Sie schon da. Gegenüber von der Kirche ist das Kaufhaus Müller.",
        "ans": "6"
       }
      ]
     }
    ],
    "items": [
     {
      "ans": "4"
     },
     {
      "ans": "8"
     },
     {
      "ans": "5"
     },
     {
      "ans": "7"
     },
     {
      "ans": "2"
     },
     {
      "ans": "3"
     },
     {
      "ans": "6"
     }
    ],
    "solutionText": "ÜB 8c Reihenfolge: 1. Entschuldigung … → 2. Das ist ganz einfach. Gehen Sie hier durch den Park. → 3. Durch den Park und dann? → 4. Dann gehen Sie an der Post … → 5. Und wohin gehe ich … → 6. Dann sind Sie schon da. … → 7. Vielen Dank. → 8. Bitte."
   },
   {
    "id": "ub_8d",
    "source": "ÜB",
    "badge": "ÜB 8d",
    "title": "Akkusativ oder Dativ? Richtigen Artikel wählen",
    "grammarId": "g_ort_prep",
    "instruction": "Akkusativ oder Dativ? Kreuzen Sie an.",
    "type": "book-inline-choice",
    "dialogueLines": [
     {
      "sp": "1.",
      "parts": [
       "○ Entschuldigung, ich suche die Post. — ● Die Post? Die ist hinter ",
       {
        "pick": 0,
        "opts": [
         "den",
         "dem"
        ]
       },
       " Bahnhof. Du kannst durch ",
       {
        "pick": 1,
        "opts": [
         "den",
         "dem"
        ]
       },
       " Bahnhof gehen."
      ]
     },
     {
      "sp": "2.",
      "parts": [
       "○ Können Sie mir sagen, wo hier ein Parkhaus ist? — ● Fahren Sie bis zu ",
       {
        "pick": 2,
        "opts": [
         "die",
         "der"
        ]
       },
       " Kreuzung dort und dann sehen Sie links schon das Parkhaus."
      ]
     },
     {
      "sp": "3.",
      "parts": [
       "○ Wissen Sie, wo die nächste Bushaltestelle ist? — ● Sehen Sie die Kirche dort? Gegenüber von ",
       {
        "pick": 3,
        "opts": [
         "die",
         "der"
        ]
       },
       " Kirche ist eine Bushaltestelle."
      ]
     },
     {
      "sp": "4.",
      "parts": [
       "○ Entschuldigung, wissen Sie, wo das Café Koala ist? — ● Ja, gehen Sie an ",
       {
        "pick": 4,
        "opts": [
         "die",
         "den"
        ]
       },
       " Geschäften vorbei. Dann sehen Sie links das Café."
      ]
     }
    ],
    "items": [
     {
      "ans": "dem"
     },
     {
      "ans": "den"
     },
     {
      "ans": "der"
     },
     {
      "ans": "der"
     },
     {
      "ans": "den"
     }
    ],
    "solutionText": "ÜB 8d: 1. hinter dem Bahnhof (Dativ), durch den Bahnhof (Akkusativ) · 2. bis zu der Kreuzung (Dativ) · 3. gegenüber von der Kirche (Dativ) · 4. an den Geschäften vorbei (Dativ Plural)."
   },
   {
    "id": "ub_8e",
    "source": "ÜB",
    "badge": "ÜB 8e · 🎧 2.7",
    "title": "Wegbeschreibung zu Patrick hören & auf dem Plan verfolgen",
    "audioId": "ub_2_7",
    "images": [
     {
      "src": "assets/kap7/ub_8e_plan.webp",
      "caption": "ÜB 8e · Stadtplan mit U-Bahn, Kaufhaus, Bäckerei, Kirche, Bank & Haus",
      "size": "lg"
     }
    ],
    "instruction": "Hören Sie die Wegbeschreibung und verfolgen Sie den Weg auf dem Plan. Ergänzen Sie dann.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Luis steigt aus der U-Bahn aus und geht durch das",
      "ans": "Kaufhaus",
      "alt": [
       "Kaufhaus."
      ]
     },
     {
      "pre": "2. Danach geht er nach rechts und an der",
      "post": "vorbei.",
      "ans": "Bäckerei",
      "alt": [
       "Bäckerei vorbei"
      ]
     },
     {
      "pre": "3. Er geht bis zu der",
      "post": "und dort nach links.",
      "ans": "Kirche",
      "alt": [
       "Kirche."
      ]
     },
     {
      "pre": "4. Dann kommt links eine Bank. Gegenüber von der Bank wohnt Patrick im",
      "ans": "Haus",
      "alt": [
       "Haus oben links",
       "Haus."
      ]
     }
    ],
    "solutionText": "ÜB 8e: U-Bahn → durch das Kaufhaus → rechts an der Bäckerei vorbei → bis zur Kirche → links und geradeaus → vorbei an der Bank → gegenüber der oberen Bank ist das „HAUS“ (Patricks Wohnung)."
   },
   {
    "id": "ub_8f",
    "source": "ÜB",
    "badge": "ÜB 8f",
    "title": "Den Weg von der U-Bahn zur Sprachschule beschreiben",
    "redemittelId": "r_weg",
    "images": [
     {
      "src": "assets/kap7/ub_8e_plan.webp",
      "caption": "ÜB 8f · Plan für den Weg zur Sprachschule",
      "size": "md"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\"><strong>Nachricht:</strong> Hey, ich bin ab Montag auch in der Sprachschule. Kannst du mir schnell schreiben, wie ich von der U-Bahn dorthin komme? Danke!</div>",
    "instruction": "Beschreiben Sie mit dem Plan in 8e den Weg von der U-Bahn zur Sprachschule.",
    "type": "writing",
    "promptText": "Hallo! Wenn du aus der U-Bahn kommst, gehst du ...",
    "solutionText": "ÜB 8f Beispiel: Hallo! Wenn du aus der U-Bahn kommst, gehst du geradeaus durch das Kaufhaus und dann rechts, an der Bäckerei vorbei, bis zur Kirche. An der Kirche gehst du nach rechts und am Kino vorbei. Direkt nach dem Kino ist die Sprachschule."
   },
   {
    "id": "ub_9a",
    "source": "ÜB",
    "badge": "ÜB 9a · 🎧 2.8",
    "title": "Aussprache: Wortgrenzen in Komposita markieren",
    "audioId": "ub_2_8",
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>Merke (Fugen-s):</strong> Bei manchen Komposita steht zwischen den beiden Wortteilen ein <strong>s</strong>: <em>Versicherung + Karte → Versicherungskarte</em>. Wenn man das Wort trennt, gehört das <strong>s</strong> zum ersten Wortteil: <em>Versicherungs-karte</em>.\n      </div>",
    "instruction": "Aussprache: schwierige Wörter. Markieren Sie die Wortgrenzen mit einem Strich (Beispiel: Park|haus) und hören Sie die Wörter.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Führerscheinprüfung →",
      "ans": "Führerschein|prüfung",
      "alt": [
       "Führer|schein|prüfung",
       "Führerschein-prüfung",
       "Führer-schein-prüfung"
      ]
     },
     {
      "pre": "2. Fahrkartenschalter →",
      "ans": "Fahrkarten|schalter",
      "alt": [
       "Fahr|karten|schalter",
       "Fahrkarten-schalter"
      ]
     },
     {
      "pre": "3. Versicherungskarte →",
      "ans": "Versicherungs|karte",
      "alt": [
       "Versicherungs-karte"
      ]
     },
     {
      "pre": "4. Zugfahrkarte →",
      "ans": "Zug|fahrkarte",
      "alt": [
       "Zug|fahr|karte",
       "Zug-fahrkarte"
      ]
     },
     {
      "pre": "5. Bushaltestelle →",
      "ans": "Bus|haltestelle",
      "alt": [
       "Bus|halte|stelle",
       "Bus-haltestelle"
      ]
     },
     {
      "pre": "6. Bahnhofshalle →",
      "ans": "Bahnhofs|halle",
      "alt": [
       "Bahn|hofs|halle",
       "Bahnhofs-halle"
      ]
     },
     {
      "pre": "7. Verkehrsproblem →",
      "ans": "Verkehrs|problem",
      "alt": [
       "Verkehrs-problem"
      ]
     },
     {
      "pre": "8. Kinderabteil →",
      "ans": "Kinder|abteil",
      "alt": [
       "Kinder-abteil"
      ]
     },
     {
      "pre": "9. Zugverspätung →",
      "ans": "Zug|verspätung",
      "alt": [
       "Zug-verspätung"
      ]
     }
    ],
    "solutionText": "ÜB 9a: 1. Führer|schein|prüfung · 2. Fahr|karten|schalter · 3. Versicherungs|karte · 4. Zug|fahr|karte · 5. Bus|halte|stelle · 6. Bahn|hofs|halle · 7. Verkehrs|problem · 8. Kinder|abteil · 9. Zug|verspätung."
   },
   {
    "id": "ub_9b",
    "source": "ÜB",
    "badge": "ÜB 9b · 🎧 2.8",
    "title": "Aussprachetraining: Komposita laut sprechen",
    "audioId": "ub_2_8",
    "instruction": "Sprechen Sie die Wörter laut und nehmen Sie sich mit dem Handy auf. Hören Sie dann noch einmal zur Kontrolle.",
    "type": "writing",
    "promptText": "Wörter, die ich besonders üben möchte: Versicherungs|karte, ...",
    "solutionText": "ÜB 9b Tipp: Betonen Sie immer den ersten Wortteil stark (z. B. VER-sicherungs-karte, FAHR-karten-schalter, BAHN-hofs-halle)."
   },
   {
    "id": "ub_9c",
    "source": "ÜB",
    "badge": "ÜB 9c",
    "title": "Drei Sätze mit Komposita aus 9a schreiben",
    "instruction": "Schreiben Sie mit drei Wörtern aus 9a je einen Satz. Lesen Sie Ihre Sätze laut.",
    "type": "writing",
    "promptText": "1. Nach der Führerscheinprüfung habe ich mich sehr gefreut.\n2. Am Fahrkartenschalter ...\n3. ...",
    "solutionText": "ÜB 9c Beispiel:\n1. Nach der Führerscheinprüfung darf ich endlich Auto fahren.\n2. Am Fahrkartenschalter warten heute viele Fahrgäste.\n3. Wegen einer Zugverspätung habe ich meinen Anschluss verpasst."
   }
  ]
 },
 {
  "id": "mod4",
  "short": "4. Stadt & Weg zur Arbeit",
  "title": "Modul 4 · Durch die Stadt, Der Weg zur Arbeit & Grafiken (KB S. 11–12 · ÜB S. 84–86)",
  "sub": "Zeitungsartikel über Verkehrslösungen, eigene Meinung sagen, Pendlerberichte & Statistiken beschreiben",
  "tasks": [
   {
    "id": "kb_10a",
    "source": "KB",
    "badge": "KB 10a",
    "title": "Artikel „Neue Wege durch die Stadt“: Lösungsvorschläge",
    "images": [
     {
      "src": "assets/kap7/kb_10a_kopenhagen.webp",
      "caption": "Radwege in Kopenhagen",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_10a_lapaz.webp",
      "caption": "Seilbahn in La Paz",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_10a_maut.webp",
      "caption": "Maut für Autos (z. B. Mailand)",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>Neue Wege durch die Stadt</strong><br>\n        <strong>Überall Stau und Stress:</strong> London, Berlin, Mexiko-Stadt oder Tokio – überall die gleiche Situation: Die Menschen müssen zur Arbeit fahren. Wie kommen sie dorthin? Sie fahren mit vielen anderen Menschen in zu vollen U-Bahnen, wo sie sich nicht setzen können, oder stehen mit ihrem Auto im Stau. Die Luft ist schlecht und alle sind genervt. Muss das so sein? Nein, sagen Experten und es gibt viele Ideen, wie man das Problem lösen kann.<br>\n        <strong>Es geht auch anders:</strong> Kopenhagen – die Hauptstadt von Dänemark – ist ein gutes Beispiel: breite Radwege, viele Parkplätze für Fahrräder und besondere Ampeln für Radfahrer. Sie werden schnell grün, wenn ein Radfahrer kommt. Die Konsequenz? Mehr als 50 Prozent der Stadtbewohner fahren mit dem Fahrrad ins Büro. Aber natürlich will oder kann nicht jeder mit dem Fahrrad fahren – und manche Städte sind viel größer als Kopenhagen …<br>\n        Vielleicht sind E-Bikes oder E-Scooter die Lösung für die Zukunft. Diese elektrischen Fahrzeuge machen Spaß und man ist schnell. Aber Untersuchungen zeigen, dass die meisten Menschen sie in der Freizeit nutzen. Nur wenige Leute fahren mit dem E-Bike zur Arbeit.<br>\n        In La Paz in Bolivien haben Seilbahnen das Verkehrsproblem in der Stadt reduziert. Inzwischen kann man dort mit zehn Seilbahn-Linien über der Stadt ohne Stau von A nach B fahren. Seilbahnen sind umweltfreundlich, aber teuer.<br>\n        <strong>Was ist die Lösung?</strong> Wie sieht die Zukunft der Großstädte aus? Die Lösung ist eine Kombination von diesen Ideen und anderen Vorschlägen. Vielleicht dürfen Autos in Zukunft nicht mehr in die Innenstädte fahren oder es kostet Geld – wie zum Beispiel in Mailand.\n      </div>",
    "instruction": "Lesen Sie den Artikel über Verkehrsprobleme in Städten. Welche Lösungsvorschläge gibt es? Notieren Sie.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Beispiel Kopenhagen:",
      "ans": "Fahrräder",
      "alt": [
       "Fahrrad",
       "Fahrräder / Radwege",
       "mehr Radwege"
      ]
     },
     {
      "pre": "2. Elektrische Fahrzeuge:",
      "ans": "E-Bikes oder E-Scooter",
      "alt": [
       "E-Bikes und E-Scooter",
       "E-Bikes, E-Scooter"
      ]
     },
     {
      "pre": "3. Beispiel La Paz:",
      "ans": "Seilbahnen",
      "alt": [
       "Seilbahn",
       "zehn Seilbahn-Linien"
      ]
     },
     {
      "pre": "4. Beispiel Mailand (Autos):",
      "ans": "Maut oder Fahrverbot in der Innenstadt",
      "alt": [
       "Maut",
       "Autofahrverbot",
       "Autos zahlen Geld oder dürfen nicht in die Innenstadt"
      ]
     }
    ],
    "solutionText": "KB 10a: Fahrräder (gute Radwege/Ampeln); elektrische Fahrzeuge: E-Bikes oder E-Scooter; Seilbahnen; Kombination der Ideen (Autos zahlen Maut oder dürfen nicht mehr in die Innenstadt)."
   },
   {
    "id": "kb_10b",
    "source": "KB",
    "badge": "KB 10b",
    "title": "Informationen zu den Lösungsvorschlägen im Text notieren",
    "instruction": "Welche Informationen finden Sie zu den Lösungsvorschlägen im Text? Machen Sie Notizen.",
    "type": "writing",
    "promptText": "Fahrräder: breite Radwege, ...\nE-Bikes und E-Scooter: ...\nSeilbahnen: ...",
    "solutionText": "KB 10b:\n• Fahrräder: breite Radwege, viele Parkplätze, Ampeln für Radfahrer werden schnell grün; über 50 % in Kopenhagen fahren damit ins Büro (aber nicht für alle / sehr große Städte).\n• E-Bikes und E-Scooter: machen Spaß, man ist schnell, aber meist nur für Freizeit und nicht für den Weg zur Arbeit genutzt.\n• Seilbahnen: in La Paz 10 Seilbahnlinien ohne Stau über der Stadt; umweltfreundlich, aber teuer."
   },
   {
    "id": "kb_10c",
    "source": "KB",
    "badge": "KB 10c · 🎬 Clip 3",
    "title": "Die eigene Meinung sagen: Lösungsvorschläge bewerten",
    "redemittelId": "r_meinung",
    "videoId": "vid_rc7",
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>Redemittel (KB 10c &amp; Redemittelclip 3):</strong><br>\n        • <em>allgemein:</em> Ich bin der Meinung, dass … | Ich meine, dass … | Ich finde, dass … | Ich denke, … | Ich glaube, …<br>\n        • <em>positiv:</em> Ich bin für … / dafür, weil … | Ich finde … gut, weil … | Für mich ist … sinnvoll/praktisch.<br>\n        • <em>negativ:</em> Ich bin gegen … / dagegen, weil … | Ich finde … keine gute Idee, weil … | Für mich ist … unpraktisch.\n      </div>",
    "instruction": "Diskutieren Sie über die verschiedenen Lösungsvorschläge. Was ist positiv, was negativ? Redemittelclip 3 hilft.",
    "type": "writing",
    "promptText": "Ich finde, dass E-Bikes eine tolle Idee sind, weil ...\nFür mich ist ... unpraktisch, weil ...",
    "solutionText": "KB 10c Beispiel: Ich finde, dass breite Radwege wie in Kopenhagen sehr sinnvoll sind, weil dann mehr Menschen sicher zur Arbeit radeln. Dagegen bin ich bei zu teuren Seilbahnen, wenn U-Bahnen schon vorhanden sind."
   },
   {
    "id": "kb_10d",
    "source": "KB",
    "badge": "KB 10d",
    "title": "Interessante Informationen aus dem Artikel weitergeben",
    "instruction": "Welche Informationen aus dem Text finden Sie besonders interessant? Berichten Sie.",
    "type": "writing",
    "promptText": "Besonders interessant finde ich, dass in Kopenhagen / La Paz ...",
    "solutionText": "KB 10d Beispiel: Besonders interessant finde ich, dass in La Paz zehn Seilbahnlinien über der Stadt fahren, damit die Menschen ohne Stau von A nach B kommen."
   },
   {
    "id": "kb_11a",
    "source": "KB",
    "badge": "KB 11a",
    "title": "Der Weg zur Arbeit in D-A-CH: Anna, Felix und Milan",
    "images": [
     {
      "src": "assets/kap7/kb_11a_anna.webp",
      "caption": "Anna Franze (34), Hamburg",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_11a_felix.webp",
      "caption": "Felix Pinto (56), Vernay",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_11a_milan.webp",
      "caption": "Milan Jurić (22), Wien",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>Anna Franze, 34, Grafikerin, Hamburg:</strong> Bei mir ist das ganz einfach. Ich fahre immer mit dem Fahrrad, nur bei Gewitter und Glatteis nicht. Das dauert eine halbe Stunde und ich bin viel schneller als mit dem Bus oder der U-Bahn, weil ich nie warten muss. Außerdem bin ich dann im Büro richtig wach!<br><br>\n        <strong>Felix Pinto, 56, Arzt, Vernay am Neuenburger See:</strong> Ich wohne auf dem Land und fahre jeden Tag nach Bern, d. h. ich pendle. Ich fahre mit dem Auto zum Bahnhof, das sind 30 Minuten. Dann fahre ich mit dem Zug. Zum Glück ist meine Praxis gleich beim Bahnhof. Die Zugfahrt dauert 40 Minuten.<br><br>\n        <strong>Milan Jurić, 22, Student, Wien:</strong> Ich wohne noch bei meinen Eltern und muss täglich zur Uni fahren. Zuerst nehme ich den Bus, dann fahre ich mit der Straßenbahn und am Ende noch mit der U-Bahn. Insgesamt dauert das etwa 50 Minuten, manchmal sogar eine Stunde – in eine Richtung!\n      </div>",
    "instruction": "Lesen Sie die drei Porträts und tragen Sie die Verkehrsmittel und Fahrzeiten ein.",
    "type": "cloze",
    "items": [
     {
      "pre": "Anna Franze · Verkehrsmittel:",
      "ans": "Fahrrad",
      "alt": [
       "mit dem Fahrrad"
      ]
     },
     {
      "pre": "Anna Franze · Dauer:",
      "ans": "eine halbe Stunde",
      "alt": [
       "30 Minuten",
       "halbe Stunde"
      ]
     },
     {
      "pre": "Felix Pinto · Verkehrsmittel:",
      "ans": "Auto, dann Zug",
      "alt": [
       "Auto und Zug",
       "Auto, Zug"
      ]
     },
     {
      "pre": "Felix Pinto · Dauer:",
      "ans": "30 Minuten Auto, 40 Minuten Zug",
      "alt": [
       "70 Minuten",
       "30 Minuten + 40 Minuten",
       "30 Min. Auto und 40 Min. Zug"
      ]
     },
     {
      "pre": "Milan Jurić · Verkehrsmittel:",
      "ans": "Bus, Straßenbahn und U-Bahn",
      "alt": [
       "Bus, Straßenbahn, U-Bahn"
      ]
     },
     {
      "pre": "Milan Jurić · Dauer:",
      "ans": "50–60 Minuten",
      "alt": [
       "etwa 50 Minuten bis eine Stunde",
       "50 Minuten bis 1 Stunde",
       "50 Minuten"
      ]
     }
    ],
    "solutionText": "KB 11a:\n• Anna Franze: Fahrrad (eine halbe Stunde)\n• Felix Pinto: Auto (30 Minuten), dann Zug (40 Minuten)\n• Milan Jurić: Bus, Straßenbahn und U-Bahn (50–60 Minuten)"
   },
   {
    "id": "kb_11b",
    "source": "KB",
    "badge": "KB 11b",
    "title": "Ihr Weg zum Sprachkurs: Verkehrsmittel-Statistik",
    "instruction": "Wie kommen Sie zum Sprachkurs? Machen Sie eine Kursstatistik. Welches Verkehrsmittel nutzen die meisten?",
    "type": "writing",
    "promptText": "Ich fahre mit der U-Bahn / dem Bus / zu Fuß. Die meisten nutzen ...",
    "solutionText": "KB 11b Beispiel: Ich fahre meistens mit der Straßenbahn zum Kurs (ca. 20 Minuten). Die meisten im Kurs fahren mit den öffentlichen Verkehrsmitteln (U-Bahn oder Bus), nur wenige kommen mit dem Auto."
   },
   {
    "id": "kb_11c",
    "source": "KB",
    "badge": "KB 11c",
    "title": "Wie lange brauchen Sie? Eine Rangliste erstellen",
    "sideImg": {
     "src": "assets/kap7/kb_11c_schlange.webp",
     "caption": "KB 11c · Von ganz vorn nach ganz hinten"
    },
    "instruction": "Wie lange brauchen Sie zum Kurs? Wer braucht am längsten, wer am kürzesten?",
    "type": "writing",
    "promptText": "Mein Weg dauert ... Minuten. Damit stehe ich eher vorn / in der Mitte / hinten.",
    "solutionText": "KB 11c Beispiel: Für meinen Weg brauche ich ungefähr 25 Minuten. Personen mit über einer Stunde Fahrtzeit stehen ganz vorn, Personen mit 5 Minuten zu Fuß ganz hinten."
   },
   {
    "id": "kb_12a",
    "source": "KB",
    "badge": "KB 12a",
    "title": "Grafiken A & B auswerten: Langes Pendeln & Der Weg zur Arbeit",
    "images": [
     {
      "src": "assets/kap7/kb_12a_grafik_a.webp",
      "caption": "Grafik A · Langes Pendeln nervt",
      "size": "lg"
     },
     {
      "src": "assets/kap7/kb_12a_grafik_b.webp",
      "caption": "Grafik B · Der Weg zur Arbeit",
      "size": "lg"
     }
    ],
    "instruction": "Sehen Sie die Grafiken A und B an und ergänzen Sie die Zahlen. Berichten Sie dann.",
    "type": "cloze",
    "items": [
     {
      "pre": "Grafik A: Bei kurzem Arbeitsweg (0–20 Min.) genießen",
      "post": "% den Weg.",
      "ans": "63",
      "alt": [
       "63 %",
       "63%"
      ]
     },
     {
      "pre": "Grafik A: Bei langem Arbeitsweg (> 40 Min.) finden",
      "post": "%, der Weg ist stressig.",
      "ans": "72",
      "alt": [
       "72 %",
       "72%"
      ]
     },
     {
      "pre": "Grafik A: Bei langem Arbeitsweg wirkt er sich bei",
      "post": "% negativ auf die Lebensqualität aus.",
      "ans": "54",
      "alt": [
       "54 %",
       "54%"
      ]
     },
     {
      "pre": "Grafik B: Die größte Gruppe braucht 10 bis 29 Minuten zur Arbeit (",
      "post": "von 100).",
      "ans": "48",
      "alt": [
       "48 %",
       "48%"
      ]
     },
     {
      "pre": "Grafik B: Für den Arbeitsweg nutzen",
      "post": "von 100 den Pkw.",
      "ans": "68",
      "alt": [
       "68 %",
       "68%"
      ]
     },
     {
      "pre": "Grafik B: Mit dem Fahrrad fahren",
      "post": "von 100 und zu Fuß gehen 8 von 100.",
      "ans": "9",
      "alt": [
       "9 %",
       "9%"
      ]
     }
    ],
    "solutionText": "KB 12a:\n• Grafik A: 63 % genießen kurzen Arbeitsweg; bei > 40 Min. finden 72 % den Weg stressig und verlorene Zeit, 54 % sehen negative Wirkung auf die Lebensqualität.\n• Grafik B: 48 % brauchen 10–29 Min., 22 % unter 10 Min., 22 % 30–59 Min., 5 % 60+ Min.; Pkw 68 %, Fahrrad 9 %, zu Fuß 8 %, U-Bahn/Straßenbahn 5 %, Zug/S-Bahn 5 %, Bus 4 %, Motorrad/Roller 1 %."
   },
   {
    "id": "kb_12b",
    "source": "KB",
    "badge": "KB 12b",
    "title": "Grafik beschreiben und Ergebnisse vergleichen",
    "redemittelId": "r_grafik",
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>Redemittel:</strong> … Prozent brauchen weniger/mehr als … Minuten zur Arbeit. | Die meisten / Nur wenige brauchen zwischen … und … Minuten zur Arbeit. | Die meisten / Nur wenige / … Prozent fahren mit … / benutzen … / gehen zu Fuß. | Über … Prozent / Nur … Prozent finden/denken … | Wenn der Weg zur Arbeit länger/weniger als … Minuten dauert, finden …\n      </div>",
    "instruction": "Welche Informationen aus 12a haben Sie überrascht? Vergleichen Sie mit Ihren Ergebnissen aus 11b und c.",
    "type": "writing",
    "promptText": "Mich hat überrascht, dass über 68 Prozent mit dem Auto fahren und nur 9 Prozent das Fahrrad nehmen. Wenn der Weg länger als 40 Minuten dauert, finden ...",
    "solutionText": "KB 12b Beispiel: Mich hat überrascht, dass nur 9 Prozent mit dem Fahrrad zur Arbeit fahren. Die meisten Berufstätigen in Deutschland (48 %) brauchen zwischen 10 und 29 Minuten. Wenn der Weg länger als 40 Minuten dauert, finden 72 Prozent ihn stressig."
   },
   {
    "id": "kb_12c",
    "source": "KB",
    "badge": "KB 12c",
    "title": "Projekt: Ihren Weg zum Kurs beschreiben",
    "instruction": "Ihr Weg zum Kurs. Machen Sie fünf typische Fotos und beschreiben Sie den Weg.",
    "type": "writing",
    "promptText": "1. Morgens gehe ich um 8 Uhr aus dem Haus.\n2. Dann gehe ich zur Bushaltestelle ...",
    "solutionText": "KB 12c Beispiel: 1. Um 8 Uhr verlasse ich das Haus. 2. Ich gehe fünf Minuten zu Fuß bis zur U-Bahn-Station. 3. An der Hauptwache steige ich in die S-Bahn um. 4. Nach 15 Minuten steige ich aus. 5. Ich gehe am Park vorbei bis zur Sprachschule."
   },
   {
    "id": "ub_10a",
    "source": "ÜB",
    "badge": "ÜB 10a",
    "title": "Artikel der Nomen aus „Neue Wege durch die Stadt“ ergänzen",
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
      "post": "Situation",
      "ans": "die"
     },
     {
      "pre": "2.",
      "post": "Stau",
      "ans": "der"
     },
     {
      "pre": "3.",
      "post": "Luft",
      "ans": "die"
     },
     {
      "pre": "4.",
      "post": "Radweg",
      "ans": "der"
     },
     {
      "pre": "5.",
      "post": "Konsequenz",
      "ans": "die"
     },
     {
      "pre": "6.",
      "post": "Lösung",
      "ans": "die"
     },
     {
      "pre": "7.",
      "post": "Zukunft",
      "ans": "die"
     },
     {
      "pre": "8.",
      "post": "Verkehrsproblem",
      "ans": "das"
     },
     {
      "pre": "9.",
      "post": "Großstadt",
      "ans": "die"
     },
     {
      "pre": "10.",
      "post": "Kombination",
      "ans": "die"
     },
     {
      "pre": "11.",
      "post": "Idee",
      "ans": "die"
     },
     {
      "pre": "12.",
      "post": "Vorschlag",
      "ans": "der"
     }
    ],
    "solutionText": "ÜB 10a: 1. die Situation · 2. der Stau · 3. die Luft · 4. der Radweg · 5. die Konsequenz · 6. die Lösung · 7. die Zukunft · 8. das Verkehrsproblem · 9. die Großstadt · 10. die Kombination · 11. die Idee · 12. der Vorschlag."
   },
   {
    "id": "ub_10b",
    "source": "ÜB",
    "badge": "ÜB 10b",
    "title": "Zusammenfassung zum Artikel ergänzen",
    "images": [
     {
      "src": "assets/kap7/kb_10a_kopenhagen.webp",
      "caption": "Kopenhagen",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_10a_lapaz.webp",
      "caption": "La Paz",
      "size": "sm"
     }
    ],
    "wordBank": [
     "Kombination",
     "Fahrzeuge",
     "Freizeit",
     "Radwege",
     "Lösungen",
     "Innenstadt",
     "Ampeln",
     "Fahrrad"
    ],
    "instruction": "Lesen Sie die Zusammenfassung zum Artikel aus dem Kursbuch und ergänzen Sie die Wörter.",
    "type": "book-flow",
    "flowParts": [
     "Experten suchen nach ",
     {
      "num": "(1)",
      "blank": 0
     },
     " für das Verkehrsproblem in den großen Städten. In Kopenhagen fahren viele Menschen zum Beispiel mit dem ",
     {
      "num": "(2)",
      "blank": 1
     },
     ", denn dort gibt es breite ",
     {
      "num": "(3)",
      "blank": 2
     },
     " und besondere ",
     {
      "num": "(4)",
      "blank": 3
     },
     " für Radfahrer. In vielen Großstädten sind ",
     {
      "num": "(5)",
      "blank": 4
     },
     " wie E-Scooter oder E-Bikes beliebt, aber die meisten Menschen nutzen sie nur in der ",
     {
      "num": "(6)",
      "blank": 5
     },
     " und nicht auf dem Weg zur Arbeit. In La Paz gibt es umweltfreundliche Seilbahnen, aber die sind teuer. In manchen Städten, zum Beispiel Mailand, dürfen Autos nicht mehr in die ",
     {
      "num": "(7)",
      "blank": 6
     },
     " fahren. Die Lösung ist wahrscheinlich eine ",
     {
      "num": "(8)",
      "blank": 7
     },
     " von verschiedenen Ideen."
    ],
    "items": [
     {
      "ans": "Lösungen"
     },
     {
      "ans": "Fahrrad"
     },
     {
      "ans": "Radwege"
     },
     {
      "ans": "Ampeln"
     },
     {
      "ans": "Fahrzeuge"
     },
     {
      "ans": "Freizeit"
     },
     {
      "ans": "Innenstadt"
     },
     {
      "ans": "Kombination"
     }
    ],
    "solutionText": "ÜB 10b: 1. Lösungen · 2. Fahrrad · 3. Radwege · 4. Ampeln · 5. Fahrzeuge · 6. Freizeit · 7. Innenstadt · 8. Kombination."
   },
   {
    "id": "ub_10c",
    "source": "ÜB",
    "badge": "ÜB 10c",
    "title": "Eine Meinung äußern: Redemittel sortieren (positiv / negativ)",
    "redemittelId": "r_meinung",
    "instruction": "Ordnen Sie alle neun Redemittel in die Tabelle ein: Drücken sie eine positive oder eine negative Meinung aus?",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "positiv",
     "negativ"
    ],
    "rows": [
     {
      "label": "1. Ich finde … gut, weil …",
      "ans": "positiv"
     },
     {
      "label": "2. … ist sehr interessant.",
      "ans": "positiv"
     },
     {
      "label": "3. Ich finde … keine gute Idee, weil …",
      "ans": "negativ"
     },
     {
      "label": "4. Für mich ist … nicht sinnvoll.",
      "ans": "negativ"
     },
     {
      "label": "5. Ich meine, dass … wichtig ist.",
      "ans": "positiv"
     },
     {
      "label": "6. Ich bin gegen …, weil …",
      "ans": "negativ"
     },
     {
      "label": "7. Ich denke, das ist richtig, weil …",
      "ans": "positiv"
     },
     {
      "label": "8. Ich glaube, … funktioniert nicht.",
      "ans": "negativ"
     },
     {
      "label": "9. Ich bin für …, weil …",
      "ans": "positiv"
     }
    ],
    "solutionText": "ÜB 10c:\n• positiv: Ich finde … gut, weil … · … ist sehr interessant. · Ich meine, dass … wichtig ist. · Ich denke, das ist richtig, weil … · Ich bin für …, weil …\n• negativ: Ich finde … keine gute Idee, weil … · Für mich ist … nicht sinnvoll. · Ich bin gegen …, weil … · Ich glaube, … funktioniert nicht."
   },
   {
    "id": "ub_10d",
    "source": "ÜB",
    "badge": "ÜB 10d",
    "title": "Auf eine Aussage (A oder B) reagieren und Meinung begründen",
    "redemittelId": "r_meinung",
    "stimulusHtml": "<div class=\"two-col-ref\">\n        <div><strong>Aussage A:</strong> Wir müssen die Verkehrsprobleme in den Städten lösen. Wenn man für Busse und U-Bahnen nichts bezahlen muss, dann fahren auch weniger Leute mit dem Auto. Das ist gut, oder?</div>\n        <div><strong>Aussage B:</strong> Wir brauchen Straßen nur für Fahrräder. Dort sind Autos dann verboten. So kommt man mit dem Rad schnell von A nach B. Ich bin der Meinung, dass das eine gute Idee ist.</div>\n      </div>",
    "instruction": "Wählen Sie eine Aussage und reagieren Sie darauf. Schreiben Sie Ihre Meinung und begründen Sie.",
    "type": "writing",
    "promptText": "Zu A / B: Ich bin der Meinung, dass ..., weil ...",
    "solutionText": "ÜB 10d Beispiel (zu A): Ich bin für kostenlose Busse und U-Bahnen, weil dann mehr Menschen auf das Auto verzichten. Das ist gut für die Umwelt und reduziert den Stau in der Stadt."
   },
   {
    "id": "ub_11a",
    "source": "ÜB",
    "badge": "ÜB 11a",
    "title": "Text über den Pendler Hajo W. lesen und Fragen beantworten",
    "sideImg": {
     "src": "assets/kap7/ub_11a_hajo.webp",
     "caption": "ÜB 11a · Hajo W. arbeitet im Zug"
    },
    "stimulusHtml": "<div class=\"note-box\">\n        Im Sommer hat Hajo W. eine neue Arbeitsstelle gesucht. Er hatte ein gutes Angebot in Frankfurt, 30 Minuten Fahrzeit von zu Hause zur Arbeit. Aber der interessantere und bessere Job war in Neuwied, einer Kleinstadt, 130 km von seinem Wohnort entfernt. Er hat sich für diesen Job entschieden. Jetzt fährt er fünfmal in der Woche mit der Bahn von Frankfurt nach Neuwied und wieder zurück. Eine Fahrt dauert fast zwei Stunden.<br>\n        „Das Problem ist nicht die Zeit selbst, aber der Zeitdruck ist schwierig. Ich muss pünktlich gehen, denn sonst verpasse ich meinen Zug und dann muss ich eine Stunde warten. Und im Winter sind die Züge oft nicht pünktlich. Ich stehe dann immer noch früher auf, aber oft komme ich zu spät in die Arbeit, weil die Züge Verspätung haben.<br>\n        Aus Frankfurt möchten wir aber auf keinen Fall wegziehen. Wir haben ein Haus gekauft, die Kinder gehen hier zu Schule und haben hier ihre Freunde. Auch die Freunde von meiner Frau und mir wohnen hier.“<br>\n        Aber etwas Gutes hat das Pendeln schon: „Ich habe Zeit zum Lesen, das finde ich gut. Ich lese im Zug Zeitung und Bücher. Und manchmal nutze ich die Zeit auch für meine Arbeit.“\n      </div>",
    "instruction": "Lesen Sie den Bericht über Hajo W. und beantworten Sie alle fünf Fragen.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Wie viele Kilometer fährt Hajo W. jeden Tag (hin und zurück)?",
      "ans": "260 km",
      "alt": [
       "260 Kilometer",
       "insgesamt 260 km",
       "130 km hin und zurück, also 260 km"
      ]
     },
     {
      "pre": "2. Wie lange braucht er für eine Fahrt (den Weg zur Arbeit)?",
      "ans": "fast zwei Stunden",
      "alt": [
       "ca. zwei Stunden",
       "ungefähr zwei Stunden",
       "2 Stunden"
      ]
     },
     {
      "pre": "3. Was ist im Winter ein Problem?",
      "ans": "Die Züge haben Verspätung",
      "alt": [
       "Züge sind oft unpünktlich",
       "Zeitdruck und Verspätungen",
       "er kommt oft zu spät zur Arbeit"
      ]
     },
     {
      "pre": "4. Warum zieht die Familie nicht aus Frankfurt weg?",
      "ans": "Sie haben dort ein Haus, Schule und Freunde.",
      "alt": [
       "Haus gekauft, Kinder gehen dort zur Schule, Freunde wohnen dort",
       "Haus, Kinder, Freunde"
      ]
     },
     {
      "pre": "5. Was findet er am Pendeln gut?",
      "ans": "Er hat Zeit zum Lesen und Arbeiten.",
      "alt": [
       "Zeit zum Lesen",
       "im Zug Zeitung und Bücher lesen oder arbeiten"
      ]
     }
    ],
    "solutionText": "ÜB 11a:\n1. Er fährt jeden Tag 130 km hin und zurück, also insgesamt 260 km.\n2. Er braucht fast zwei Stunden für die Fahrt zur Arbeit.\n3. Zeitdruck: Er muss pünktlich gehen, und im Winter sind die Züge oft unpünktlich / haben Verspätung, sodass er zu spät kommt.\n4. Sie möchten in Frankfurt bleiben (Haus gekauft, Schule der Kinder, Freunde).\n5. Er kann im Zug Zeitung und Bücher lesen oder arbeiten."
   },
   {
    "id": "ub_11b",
    "source": "ÜB",
    "badge": "ÜB 11b",
    "title": "Was ist wichtiger: ein guter Job oder ein kurzer Arbeitsweg?",
    "redemittelId": "r_meinung",
    "instruction": "Was ist für Sie wichtiger? Ein guter Job oder ein Job nicht weit von zu Hause? Schreiben Sie mindestens fünf Sätze. Begründen Sie Ihre Meinung.",
    "type": "writing",
    "promptText": "Für mich ist ein Job nicht weit von zu Hause wichtiger / ein guter Job wichtiger, weil ...",
    "solutionText": "ÜB 11b Beispiel: Für mich ist ein Job in der Nähe meines Wohnorts wichtiger. Wenn man jeden Tag vier Stunden pendeln muss, verliert man viel Freizeit und ist oft gestresst. Ein kurzer Weg mit dem Fahrrad oder der U-Bahn erhöht die Lebensqualität. Wenn der Traumberuf aber etwas weiter weg ist, ist Zugfahren eine gute Alternative."
   },
   {
    "id": "ub_12",
    "source": "ÜB",
    "badge": "ÜB 12",
    "title": "Grafik „Fahrradfahren in Deutschland“: Falsche Aussagen korrigieren",
    "redemittelId": "r_grafik",
    "images": [
     {
      "src": "assets/kap7/ub_12_grafik.webp",
      "caption": "ÜB 12 · Grafik: Fahrradfahren in Deutschland",
      "size": "lg"
     }
    ],
    "instruction": "Sehen Sie die Grafik an und korrigieren Sie die Aussagen.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. 49 Prozent fahren im Alltag mit dem Auto. →",
      "ans": "85 Prozent fahren im Alltag mit dem Auto.",
      "alt": [
       "49 Prozent fahren im Alltag mit dem Rad.",
       "85 Prozent fahren im Alltag mit dem Auto"
      ]
     },
     {
      "pre": "2. Nur wenige sehen das Fahrradfahren als Sport. →",
      "ans": "Viele sehen das Fahrradfahren als Sport.",
      "alt": [
       "45 Prozent sehen das Fahrradfahren als Sport.",
       "Die meisten sehen das Fahrradfahren als Sport."
      ]
     },
     {
      "pre": "3. 18 Prozent fahren mit dem Rad zur Uni. →",
      "ans": "29 Prozent fahren mit dem Rad zur Uni oder zur Schule.",
      "alt": [
       "18 Prozent fahren mit dem Rad zum Einkaufen.",
       "29 Prozent fahren mit dem Rad zur Schule/Studium."
      ]
     },
     {
      "pre": "4. Für den Weg ins Büro nehmen 21 Prozent ihr Rad. →",
      "ans": "Für den Weg ins Büro nehmen 16 Prozent das Rad.",
      "alt": [
       "Für Erledigungen nehmen 21 Prozent ihr Rad.",
       "16 Prozent nehmen das Rad für die Arbeit."
      ]
     },
     {
      "pre": "5. Die meisten fahren mit dem Rad, wenn sie am Abend unterwegs sind. →",
      "ans": "Die wenigsten fahren mit dem Rad, wenn sie am Abend unterwegs sind.",
      "alt": [
       "Die meisten fahren mit dem Rad, wenn sie Sport machen.",
       "Nur 16 Prozent fahren beim Ausgehen mit dem Rad."
      ]
     }
    ],
    "solutionText": "ÜB 12:\n1. 85 Prozent fahren im Alltag mit dem Auto. / 49 Prozent fahren im Alltag mit dem Rad.\n2. Viele (45 %) sehen das Fahrradfahren als Sport.\n3. 18 Prozent fahren mit dem Rad zum Einkaufen. / 29 Prozent fahren mit dem Rad zur Uni oder zur Schule.\n4. Für den Weg ins Büro (Arbeit) nehmen 16 Prozent das Rad. / Für Erledigungen nehmen 21 Prozent ihr Rad.\n5. Die wenigsten fahren mit dem Rad, wenn sie am Abend unterwegs sind (Ausgehen: 16 %). / Die meisten fahren mit dem Rad, wenn sie Sport machen."
   }
  ]
 },
 {
  "id": "mod5",
  "short": "5. Zug-Geschichten, WG & Check",
  "title": "Modul 5 · Zug-Geschichten, Netzwerk-WG & Rückblick (KB S. 13–15 · ÜB S. 86–89)",
  "sub": "Zug-Geschichten hören & schreiben, Netzwerk-WG Szenen 17–19, Rückblick R1–R3 & Lernwortschatz",
  "tasks": [
   {
    "id": "kb_13a",
    "source": "KB",
    "badge": "KB 13a",
    "title": "Zug-Geschichten: Wörter zu den Fotos A–D sammeln",
    "images": [
     {
      "src": "assets/kap7/kb_13a_A.webp",
      "caption": "Foto A",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_13a_B.webp",
      "caption": "Foto B",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_13a_C.webp",
      "caption": "Foto C",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_13a_D.webp",
      "caption": "Foto D",
      "size": "sm"
     }
    ],
    "instruction": "Sehen Sie die Fotos an und notieren Sie vier bis fünf Wörter zu jedem Foto.",
    "type": "writing",
    "promptText": "Foto A: Bahnhof, Zug, schnell laufen, spät dran, einsteigen\nFoto B: ...\nFoto C: ...\nFoto D: ...",
    "solutionText": "KB 13a Beispiele:\n• Foto A: Bahnhof, Zug, schnell laufen, (nicht) pünktlich, abfahren\n• Foto B: Mann, S-Bahn, telefonieren, Tür blockieren, warten\n• Foto C: Sitzplatz, Laptop, Fenster, arbeiten, unterwegs, telefonieren\n• Foto D: Bahnsteig, ICE, ankommen, schnell fahren, Achtung!"
   },
   {
    "id": "kb_13b",
    "source": "KB",
    "badge": "KB 13b · 🎧 2.6–9",
    "title": "Die vier Zug-Geschichten den Fotos A–D zuordnen",
    "audioId": "kb_2_6",
    "stimulusHtml": "",
    "images": [
     {
      "src": "assets/kap7/kb_13a_A.webp",
      "caption": "Foto A",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_13a_B.webp",
      "caption": "Foto B",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_13a_C.webp",
      "caption": "Foto C",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_13a_D.webp",
      "caption": "Foto D",
      "size": "sm"
     }
    ],
    "instruction": "Hören Sie alle vier Zug-Geschichten (Track 2.6–2.9) und ordnen Sie jeder Geschichte das passende Foto (A–D) zu.",
    "type": "book-horizontal",
    "options": [
     "A",
     "B",
     "C",
     "D"
    ],
    "items": [
     {
      "label": "Geschichte 1 (KB 2.6 · lautes Telefonieren)",
      "ans": "C"
     },
     {
      "label": "Geschichte 2 (KB 2.7 · falscher Zug)",
      "ans": "A"
     },
     {
      "label": "Geschichte 3 (KB 2.8 · S-Bahn-Tür)",
      "ans": "B"
     },
     {
      "label": "Geschichte 4 (KB 2.9 · ICE nach Berlin)",
      "ans": "D"
     }
    ],
    "solutionText": "KB 13b: 1 C · 2 A · 3 B · 4 D.",
    "audioIds": [
     "kb_2_6",
     "kb_2_7",
     "kb_2_8",
     "kb_2_9"
    ]
   },
   {
    "id": "kb_13c",
    "source": "KB",
    "badge": "KB 13c · 🎧 2.6–9",
    "title": "Sätze zu den vier Zug-Geschichten ergänzen",
    "audioId": "kb_2_6",
    "stimulusHtml": "",
    "instruction": "Hören Sie die vier Geschichten noch einmal und ergänzen Sie die sechs Sätze 1–6.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Im Zug kann man oft nicht arbeiten, weil",
      "ans": "eine laute Reisegruppe im Zug ist oder jemand laut telefoniert.",
      "alt": [
       "jemand laut telefoniert.",
       "eine lustige und laute Reisegruppe im Zug ist oder weil jemand laut telefoniert."
      ]
     },
     {
      "pre": "2. Die Menschen im Zug haben geklatscht, weil",
      "ans": "die Geschäftsfrau ihr Telefonat beendet hat.",
      "alt": [
       "die Frau ihr Telefonat beendet hat",
       "sie Schluss gemacht hat"
      ]
     },
     {
      "pre": "3. Der Mann hat den Zug noch bekommen, aber",
      "ans": "er ist in den falschen Zug gestiegen.",
      "alt": [
       "der Zug fuhr nach Hamburg",
       "er ist in den falschen Zug eingestiegen"
      ]
     },
     {
      "pre": "4. Eine S-Bahn konnte nicht weiterfahren, weil",
      "ans": "jemand in der Tür stand und auf seinen Freund gewartet hat.",
      "alt": [
       "jemand in der Tür stand",
       "die Türen nicht zugingen"
      ]
     },
     {
      "pre": "5. Der Zug nach Berlin ist schneller gefahren, weil",
      "ans": "er Verspätung hatte.",
      "alt": [
       "sie Verspätung hatten",
       "er pünktlich sein wollte"
      ]
     },
     {
      "pre": "6. Der Zug ist in Berlin angekommen und war",
      "ans": "zehn Minuten zu früh da.",
      "alt": [
       "10 Minuten zu früh da",
       "10 Minuten zu früh"
      ]
     }
    ],
    "solutionText": "KB 13c:\n1. … weil zum Beispiel eine lustige und laute Reisegruppe im Zug ist oder weil jemand laut telefoniert.\n2. … weil die Geschäftsfrau ihr Telefonat beendet hat.\n3. … aber er ist in den falschen Zug gestiegen.\n4. … weil jemand in der Tür stand und auf seinen Freund gewartet hat.\n5. … weil er Verspätung hatte.\n6. … zehn Minuten zu früh da.",
    "audioIds": [
     "kb_2_6",
     "kb_2_7",
     "kb_2_8",
     "kb_2_9"
    ]
   },
   {
    "id": "kb_13d",
    "source": "KB",
    "badge": "KB 13d",
    "title": "Eine Geschichte vorbereiten: Bild wählen & Stichpunkte sammeln",
    "images": [
     {
      "src": "assets/kap7/kb_13d_A.webp",
      "caption": "Bild A · Gruppe am Tisch",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_13d_B.webp",
      "caption": "Bild B · Kinderwagen & Fahrrad",
      "size": "sm"
     },
     {
      "src": "assets/kap7/kb_13d_C.webp",
      "caption": "Bild C · Volles Abteil mit Hund",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>Lerntipp — eine Geschichte schreiben:</strong><br>\n        – Notieren Sie Stichpunkte.<br>\n        – Sammeln Sie Wörter und Ausdrücke zu den Stichpunkten.<br>\n        – Finden Sie eine passende Reihenfolge.<br>\n        – Überlegen Sie einen Anfang und einen Schluss für Ihre Geschichte.\n      </div>",
    "instruction": "Wählen Sie ein Bild oder eine andere Situation im Zug. Überlegen Sie sich eine Geschichte. Sammeln Sie Ideen und machen Sie Notizen.",
    "type": "writing",
    "promptText": "Bildwahl: A / B / C\nStichpunkte (Anfang – Hauptteil – Schluss):",
    "solutionText": "KB 13d Beispiel (Bild A): Zugfahrt am Wochenende · viel Gepäck · nette Gruppe am Tisch · Kuchen teilen · gemeinsam lachen · schneller angekommen als gedacht."
   },
   {
    "id": "kb_13e",
    "source": "KB",
    "badge": "KB 13e",
    "title": "Ihre Zug-Geschichte schreiben",
    "instruction": "Schreiben Sie Ihre Geschichte.",
    "type": "writing",
    "promptText": "Letztes Wochenende bin ich mit dem Zug nach ... gefahren. Am Anfang ...",
    "solutionText": "KB 13e Beispiel (Bild C): Letzten Freitag wollte ich nach Köln fahren. Der Zug war sehr voll und alle Sitzplätze waren besetzt. Im Abteil saß sogar ein kleiner Hund auf dem Sitz! Ein Fahrgast hat mich gefragt, ob ich mich dazusetzen möchte, und plötzlich hatten wir ein lustiges Gespräch bis Köln."
   },
   {
    "id": "kb_14",
    "source": "KB",
    "badge": "KB 14 · 🎬 Szene 17",
    "title": "Netzwerk-WG Szene 17: Unterwegs",
    "videoId": "vid_17",
    "images": [
     {
      "src": "assets/kap7/kb_14_szene17.webp",
      "caption": "KB 14 · Bea und Luca auf der Brücke an der Isar",
      "size": "md"
     }
    ],
    "instruction": "Unterwegs. Sehen Sie Szene 17. Was machen Bea und Luca? Wo sind sie? Was haben sie vor?",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Was machen Bea und Luca?",
      "ans": "Sie machen einen Spaziergang.",
      "alt": [
       "einen Spaziergang",
       "sie gehen spazieren",
       "sie laufen"
      ]
     },
     {
      "pre": "2. Wo sind sie?",
      "ans": "In München an der Isar.",
      "alt": [
       "in München",
       "an der Isar",
       "im Park / an der Isar"
      ]
     },
     {
      "pre": "3. Was haben sie vor?",
      "ans": "Sie wollen Fahrräder leihen.",
      "alt": [
       "Fahrräder leihen",
       "Fahrräder mieten",
       "Räder leihen"
      ]
     }
    ],
    "solutionText": "KB 14: Sie machen einen sehr langen Spaziergang. Sie sind in München an der Isar. Sie wollen nicht mehr laufen, weil sie müde sind. Sie wollen Fahrräder leihen/mieten."
   },
   {
    "id": "kb_15",
    "source": "KB",
    "badge": "KB 15 · 🎬 Szene 18",
    "title": "Netzwerk-WG Szene 18: Die Leihräder (Reihenfolge)",
    "videoId": "vid_18",
    "images": [
     {
      "src": "assets/kap7/kb_15_szene18.webp",
      "caption": "KB 15 · Bea und Luca an der MVG-Rad-Station",
      "size": "md"
     }
    ],
    "instruction": "Die Leihräder. In welcher Reihenfolge macht man das? Nummerieren Sie. Sehen Sie dann Szene 18 und kontrollieren Sie.",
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
      "label": "A die App herunterladen",
      "ans": "1"
     },
     {
      "label": "B das Rad an einer Station zurückgeben",
      "ans": "5"
     },
     {
      "label": "C die PIN am Rad eingeben",
      "ans": "4"
     },
     {
      "label": "D das Rad auswählen",
      "ans": "2"
     },
     {
      "label": "E eine PIN bekommen",
      "ans": "3"
     }
    ],
    "solutionText": "KB 15: 1 A · 2 D · 3 E · 4 C · 5 B."
   },
   {
    "id": "kb_16a",
    "source": "KB",
    "badge": "KB 16a · 🎬 Szene 19",
    "title": "Netzwerk-WG Szene 19: Annas Wegbeschreibung ergänzen",
    "videoId": "vid_19",
    "sideImg": {
     "src": "assets/kap7/kb_16a_szene19.webp",
     "caption": "KB 16a · Anna telefoniert im Park"
    },
    "instruction": "Der Weg zu Anna. Sehen Sie Szene 19 und ergänzen Sie Annas Wegbeschreibung.",
    "type": "book-flow",
    "flowParts": [
     "Ihr fahrt immer ",
     {
      "num": "(1)",
      "blank": 0
     },
     ",\n",
     "dann an der Königinstraße ",
     {
      "num": "(2)",
      "blank": 1
     },
     ",\n",
     "dann ",
     {
      "num": "(3a)",
      "blank": 2
     },
     " Café Ola ",
     {
      "num": "(3b)",
      "blank": 3
     },
     ",\n",
     "dann weiter geradeaus, dann an der Ohmstraße ",
     {
      "num": "(4)",
      "blank": 4
     },
     ",\n",
     "dann ein Stück ",
     {
      "num": "(5)",
      "blank": 5
     },
     " den Park und dann seht ihr mich."
    ],
    "items": [
     {
      "ans": "geradeaus"
     },
     {
      "ans": "links"
     },
     {
      "ans": "am"
     },
     {
      "ans": "vorbei"
     },
     {
      "ans": "rechts"
     },
     {
      "ans": "durch"
     }
    ],
    "solutionText": "KB 16a: 1. geradeaus · 2. links · 3. am … vorbei · 4. rechts · 5. durch."
   },
   {
    "id": "kb_16b",
    "source": "KB",
    "badge": "KB 16b · 🎬 Szene 19",
    "title": "Fragen zu Szene 19 beantworten",
    "videoId": "vid_19",
    "sideImg": {
     "src": "assets/kap7/kb_16b_szene19.webp",
     "caption": "KB 16b · Bea, Anna und Luca treffen sich"
    },
    "instruction": "Sehen Sie die Szene noch einmal und beantworten Sie die Fragen.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Warum kommen Bea und Luca so spät?",
      "ans": "Sie sind falsch gefahren.",
      "alt": [
       "Sie dachten, dass sie an der Königinstraße rechts fahren müssen.",
       "Sie sind an der Königinstraße rechts statt links gefahren."
      ]
     },
     {
      "pre": "2. Warum haben sie Anna nicht angerufen?",
      "ans": "Beas Handy ist zu Hause und Lucas Akku ist leer.",
      "alt": [
       "Beas Handy ist zu Hause, Lucas Akku ist leer.",
       "Kein Handy dabei / Akku leer."
      ]
     },
     {
      "pre": "3. Was möchte Luca kaufen?",
      "ans": "Saft",
      "alt": [
       "einen Saft",
       "Saft."
      ]
     }
    ],
    "solutionText": "KB 16b:\n1. Sie sind falsch gefahren. Sie dachten, dass sie an der Königinstraße rechts fahren müssen.\n2. Beas Handy ist zu Hause, Lucas Akku ist leer.\n3. Saft."
   },
   {
    "id": "kb_16c",
    "source": "KB",
    "badge": "KB 16c · 🎬 Szene 19",
    "title": "Max erzählen, was passiert ist (Rollenspiel)",
    "videoId": "vid_19",
    "instruction": "Bea, Luca und Anna treffen Max zu Hause und erzählen ihm, was passiert ist. Schreiben Sie das Gespräch.",
    "type": "writing",
    "promptText": "Luca: Bea und ich sind heute spazieren gegangen. Dann waren wir müde und haben ...",
    "solutionText": "KB 16c Beispiel: Luca: Bea und ich sind heute spazieren gegangen, aber wir waren bald müde. Deshalb haben wir zwei Fahrräder geliehen. Dann hat uns Anna angerufen, aber wir haben uns verfahren und konnten nicht anrufen, weil Beas Handy zu Hause lag und mein Akku leer war!"
   },
   {
    "id": "kb_16d",
    "source": "KB",
    "badge": "KB 16d",
    "title": "Wann sind Sie schon mal zu spät gekommen? Typische Gründe",
    "instruction": "Wann sind Sie schon mal zu spät gekommen? Was sind typische Gründe, warum man zu spät kommt?",
    "type": "writing",
    "promptText": "Ich bin einmal zu spät gekommen, weil ... Typische Gründe sind ...",
    "solutionText": "KB 16d Beispiel: Ich bin einmal zu spät zum Kurs gekommen, weil meine S-Bahn Verspätung hatte. Typische Gründe sind Stau, ein kaputtes Fahrrad, verschlafen oder den Weg nicht sofort finden."
   },
   {
    "id": "ub_13",
    "source": "ÜB",
    "badge": "ÜB 13 · 🎧 2.9",
    "title": "Hören: Mit welchem Verkehrsmittel kommen sie zu den Orten?",
    "audioId": "ub_2_9",
    "images": [
     {
      "src": "assets/kap7/ub_13_A.webp",
      "caption": "Bild A",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_13_B.webp",
      "caption": "Bild B",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_13_C.webp",
      "caption": "Bild C",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_13_D.webp",
      "caption": "Bild D",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_13_E.webp",
      "caption": "Bild E",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_13_F.webp",
      "caption": "Bild F",
      "size": "sm"
     },
     {
      "src": "assets/kap7/ub_13_G.webp",
      "caption": "Bild G",
      "size": "sm"
     }
    ],
    "instruction": "Hören Sie ein Gespräch. Mit welchem Verkehrsmittel kommen die Personen zu den Orten? Ordnen Sie zu.",
    "type": "book-horizontal",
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
      "label": "1. zum Supermarkt",
      "ans": "A"
     },
     {
      "label": "2. ins Büro",
      "ans": "G"
     },
     {
      "label": "3. ins Fitness-Studio",
      "ans": "C"
     },
     {
      "label": "4. an den See",
      "ans": "B"
     },
     {
      "label": "5. in die Berge",
      "ans": "D"
     }
    ],
    "solutionText": "ÜB 13: 1 A · 2 G · 3 C · 4 B · 5 D."
   },
   {
    "id": "ub_r1",
    "source": "ÜB",
    "badge": "ÜB R1",
    "title": "Rückblick R1: Informationen erfragen (Bild am Bahnhof)",
    "redemittelId": "r_info",
    "grammarId": "g_indirekt_w",
    "images": [
     {
      "src": "assets/kap7/ub_r1_automat.webp",
      "caption": "ÜB R1 · Schalter geschlossen, Automat kaputt",
      "size": "md"
     }
    ],
    "instruction": "Sehen Sie das Bild an: Der Schalter ist geschlossen und der Automat kaputt. Was fragt die Frau den Bahn-Mitarbeiter? Schreiben Sie drei höfliche Sätze.",
    "type": "writing",
    "promptText": "1. Entschuldigung, wissen Sie, ...\n2. Können Sie mir sagen, ...\n3. Ich möchte gern wissen, ...",
    "solutionText": "ÜB R1 Beispiele:\n1. Entschuldigung, wissen Sie, wo ich eine Fahrkarte kaufen kann?\n2. Können Sie mir sagen, wo der Zug nach Berlin abfährt?\n3. Ich möchte gern wissen, wie viel eine Fahrkarte nach Berlin kostet."
   },
   {
    "id": "ub_r2",
    "source": "ÜB",
    "badge": "ÜB R2",
    "title": "Rückblick R2: Eine Wegbeschreibung an Mara schreiben",
    "redemittelId": "r_weg",
    "grammarId": "g_ort_prep",
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>Maras Nachricht:</strong> Danke für die Einladung, ich komme gern zu deiner Geburtstagsparty! Kannst du mir bitte noch mal kurz den Weg vom Bahnhof zu dir nach Hause beschreiben? LG und bis Samstag, Mara\n      </div>",
    "instruction": "Lesen Sie Maras Nachricht und beschreiben Sie den Weg vom Bahnhof zu Ihrer Wohnung (nutzen Sie Präpositionen wie an … vorbei, durch, bis zu, gegenüber von).",
    "type": "writing",
    "promptText": "Hallo Mara, ich freue mich sehr! Vom Bahnhof kommst du ganz leicht zu mir: ...",
    "solutionText": "ÜB R2 Beispiel: Hallo Mara, super, dass du kommst! Wenn du aus dem Bahnhof gehst, geh einfach immer geradeaus, am großen Kaufhaus vorbei und bis zur Kreuzung. Dort biegst du links ab und gehst durch den kleinen Park. Gegenüber vom Park ist schon meine Straße – Hausnummer 14!"
   },
   {
    "id": "ub_r3",
    "source": "ÜB",
    "badge": "ÜB R3",
    "title": "Rückblick R3: Meinung zu „Autos für alle“ schreiben",
    "redemittelId": "r_meinung",
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>Autos für alle:</strong> Wohnen Sie in der Stadt und brauchen eigentlich kein eigenes Auto? Wollen Sie aber jederzeit günstig und flexibel ein Auto in Ihrer Nähe nutzen? Wir haben die Lösung: Buchen Sie ein Fahrzeug bei uns. Melden Sie sich an und fahren Sie mit Ihrer Kundenkarte einfach los.\n      </div>",
    "instruction": "Lesen Sie die Anzeige. Wie finden Sie das Angebot? Schreiben Sie einen kurzen Text und begründen Sie Ihre Meinung.",
    "type": "writing",
    "promptText": "Ich finde das Angebot sehr gut / nicht so gut, weil ...",
    "solutionText": "ÜB R3 Beispiel: Ich finde das Angebot sehr sinnvoll und praktisch, weil man in der Stadt nicht jeden Tag ein Auto braucht. Wenn man nur ab und zu einkaufen fährt oder einen Ausflug macht, spart man viel Geld und es gibt weniger Parkplatzprobleme."
   },
   {
    "id": "ub_lws",
    "source": "ÜB",
    "badge": "ÜB LWS",
    "title": "Lernwortschatz (ÜB S. 89): Passendes Verb ergänzen",
    "instruction": "Welche Verkehrsmittel gibt es in Ihrer Stadt? Notieren Sie. Ergänzen Sie ein passendes Verb.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. den Bus",
      "ans": "nehmen",
      "alt": [
       "nehmen (auch: verpassen)",
       "verpassen"
      ]
     },
     {
      "pre": "2. mit dem Zug",
      "ans": "fahren",
      "alt": [
       "reisen"
      ]
     },
     {
      "pre": "3. zu Fuß",
      "ans": "gehen",
      "alt": [
       "laufen"
      ]
     },
     {
      "pre": "4. im Stau",
      "ans": "stehen",
      "alt": [
       "stecken"
      ]
     },
     {
      "pre": "5. einen Parkplatz",
      "ans": "suchen",
      "alt": [
       "finden",
       "bekommen"
      ]
     },
     {
      "pre": "6. eine App",
      "ans": "nutzen",
      "alt": [
       "herunterladen",
       "benutzen",
       "verwenden"
      ]
     }
    ],
    "solutionText": "ÜB LWS: 1. den Bus nehmen · 2. mit dem Zug fahren · 3. zu Fuß gehen · 4. im Stau stehen · 5. einen Parkplatz suchen · 6. eine App nutzen."
   }
  ]
 }
];
  const VOCAB_DATA = [
 {
  "id": "ebike",
  "thema": "Verkehr in der Stadt",
  "aufgabe": "10a",
  "type": "noun",
  "de": "das E-Bike, -s",
  "speak": "das E-Bike, die E-Bikes",
  "en": "e-bike / electric bicycle",
  "ex": "Vielleicht sind E-Bikes die Lösung für den Stadtverkehr.",
  "ar": "الدراجة الكهربائية"
 },
 {
  "id": "escooter",
  "thema": "Verkehr in der Stadt",
  "aufgabe": "6a",
  "type": "noun",
  "de": "der E-Scooter, -",
  "speak": "der E-Scooter, die E-Scooter",
  "en": "e-scooter",
  "ex": "Mit dem E-Scooter kommt man schnell durch die Stadt.",
  "ar": "سكوتر كهربائى ، عجلة كهربائية"
 },
 {
  "id": "abstellen",
  "thema": "Verkehr in der Stadt",
  "aufgabe": "6c",
  "type": "verb",
  "de": "ab|stellen",
  "speak": "abstellen",
  "en": "to park / leave (a vehicle)",
  "ex": "Kann ich das Leih-Auto überall in der Stadt abstellen?",
  "ar": "يركن ، يوقَف ، يضع جانبا"
 },
 {
  "id": "fahrt",
  "thema": "Verkehr in der Stadt",
  "aufgabe": "6c",
  "type": "noun",
  "de": "die Fahrt, -en",
  "speak": "die Fahrt, die Fahrten",
  "en": "ride / trip / journey",
  "ex": "Ist man bei der Fahrt mit dem Leihfahrzeug versichert?",
  "ar": "الرحلة ، السفر"
 },
 {
  "id": "flexibel",
  "thema": "Verkehr in der Stadt",
  "aufgabe": "3",
  "type": "adj",
  "de": "flexibel",
  "speak": "flexibel",
  "en": "flexible",
  "ex": "Mit Leihrädern und Carsharing bleibt man flexibel.",
  "ar": "مرن ، لين"
 },
 {
  "id": "linie",
  "thema": "Verkehr in der Stadt",
  "aufgabe": "10a",
  "type": "noun",
  "de": "die Linie, -n",
  "speak": "die Linie, die Linien",
  "en": "line / route (transit)",
  "ex": "In La Paz gibt es schon zehn Seilbahn-Linien.",
  "ar": "الخط ؛ رقم القطار أو الترام"
 },
 {
  "id": "radfahrer",
  "thema": "Verkehr in der Stadt",
  "aufgabe": "10a",
  "type": "noun",
  "de": "der Radfahrer, -",
  "speak": "der Radfahrer, die Radfahrer",
  "en": "cyclist (male)",
  "ex": "Besondere Ampeln für Radfahrer werden schnell grün.",
  "ar": "راكب الدراجة"
 },
 {
  "id": "radfahrerin",
  "thema": "Verkehr in der Stadt",
  "aufgabe": "10a",
  "type": "noun",
  "de": "die Radfahrerin, -nen",
  "speak": "die Radfahrerin, die Radfahrerinnen",
  "en": "cyclist (female)",
  "ex": "Viele Radfahrerinnen fahren jeden Morgen ins Büro.",
  "ar": "راكبة الدراجة"
 },
 {
  "id": "radweg",
  "thema": "Verkehr in der Stadt",
  "aufgabe": "10a",
  "type": "noun",
  "de": "der Radweg, -e",
  "speak": "der Radweg, die Radwege",
  "en": "bike lane / cycle path",
  "ex": "In Kopenhagen gibt es überall breite Radwege.",
  "ar": "طريق الدراجات"
 },
 {
  "id": "seilbahn",
  "thema": "Verkehr in der Stadt",
  "aufgabe": "10a",
  "type": "noun",
  "de": "die Seilbahn, -en",
  "speak": "die Seilbahn, die Seilbahnen",
  "en": "cable car",
  "ex": "Mit der Seilbahn fährt man ohne Stau über die Stadt.",
  "ar": "التليفريك ، القطار الجبلى المعلق"
 },
 {
  "id": "verkehrsmittel",
  "thema": "Verkehr in der Stadt",
  "aufgabe": "9a",
  "type": "noun",
  "de": "das Verkehrsmittel, -",
  "speak": "das Verkehrsmittel, die Verkehrsmittel",
  "en": "means of transport",
  "ex": "Welches Verkehrsmittel benutzen Sie auf dem Weg zur Arbeit?",
  "ar": "وسيلة المواصلات"
 },
 {
  "id": "stadtbewohner",
  "thema": "Verkehr in der Stadt",
  "aufgabe": "10a",
  "type": "noun",
  "de": "der Stadtbewohner, - / die Stadtbewohnerin, -nen",
  "speak": "der Stadtbewohner, die Stadtbewohnerin",
  "en": "city resident",
  "ex": "Über 50 Prozent der Stadtbewohner in Kopenhagen fahren Rad.",
  "ar": "ساكن المدينة / ساكنة المدينة"
 },
 {
  "id": "chaos",
  "thema": "Verkehrsprobleme",
  "aufgabe": "1",
  "type": "noun",
  "de": "das Chaos (Sg.)",
  "speak": "das Chaos",
  "en": "chaos",
  "ex": "Nach dem Unfall gab es ein großes Verkehrschaos.",
  "ar": "الفوضى",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "stau",
  "thema": "Verkehrsprobleme",
  "aufgabe": "1 ÜB",
  "type": "noun",
  "de": "der Stau, -s (im Stau stehen)",
  "speak": "der Stau, im Stau stehen",
  "en": "traffic jam (to be stuck in traffic)",
  "ex": "Leon steht mit seinem Auto im Stau und kommt zu spät.",
  "ar": "الزحمة ، الازدحام ، التكدس"
 },
 {
  "id": "luft",
  "thema": "Verkehrsprobleme",
  "aufgabe": "10a",
  "type": "noun",
  "de": "die Luft (Sg.)",
  "speak": "die Luft",
  "en": "air",
  "ex": "Bei viel Autoverkehr ist die Luft in der Stadt schlecht.",
  "ar": "الهواء"
 },
 {
  "id": "zukunft",
  "thema": "Verkehrsprobleme",
  "aufgabe": "10a",
  "type": "noun",
  "de": "in Zukunft",
  "speak": "in Zukunft",
  "en": "in the future",
  "ex": "In Zukunft dürfen Autos vielleicht nicht mehr ins Zentrum.",
  "ar": "فى المستقبل"
 },
 {
  "id": "reduzieren",
  "thema": "Verkehrsprobleme",
  "aufgabe": "10a",
  "type": "verb",
  "de": "reduzieren",
  "speak": "reduzieren",
  "en": "to reduce",
  "ex": "Neue Seilbahnen haben das Verkehrsproblem stark reduziert.",
  "ar": "يُخفض ، يقلل ، يقلص"
 },
 {
  "id": "umweltfreundlich",
  "thema": "Verkehrsprobleme",
  "aufgabe": "10a",
  "type": "adj",
  "de": "umweltfreundlich",
  "speak": "umweltfreundlich",
  "en": "environmentally friendly",
  "ex": "Fahrräder und Züge sind sehr umweltfreundlich.",
  "ar": "صديق للبيئة ، محب للبيئة"
 },
 {
  "id": "grossstadt",
  "thema": "Verkehrsprobleme",
  "aufgabe": "10a",
  "type": "noun",
  "de": "die Großstadt, \"-e",
  "speak": "die Großstadt, die Großstädte",
  "en": "big city / metropolis",
  "ex": "Wie sieht die Mobilität der Großstädte in Zukunft aus?",
  "ar": "المدينة الكبرى"
 },
 {
  "id": "innenstadt",
  "thema": "Verkehrsprobleme",
  "aufgabe": "10a",
  "type": "noun",
  "de": "die Innenstadt, \"-e",
  "speak": "die Innenstadt, die Innenstädte",
  "en": "city center / downtown",
  "ex": "In Mailand kostet die Fahrt in die Innenstadt Maut.",
  "ar": "وسط المدينة ، داخل المدينة"
 },
 {
  "id": "kombination",
  "thema": "Verkehrsprobleme",
  "aufgabe": "10a",
  "type": "noun",
  "de": "die Kombination, -en",
  "speak": "die Kombination, die Kombinationen",
  "en": "combination",
  "ex": "Die beste Lösung ist eine Kombination aus vielen Ideen.",
  "ar": "تركيبة ، مزيج ، توليفة"
 },
 {
  "id": "konsequenz",
  "thema": "Verkehrsprobleme",
  "aufgabe": "10a",
  "type": "noun",
  "de": "die Konsequenz, -en",
  "speak": "die Konsequenz, die Konsequenzen",
  "en": "consequence / result",
  "ex": "Breite Radwege haben positive Konsequenzen für den Verkehr.",
  "ar": "التبِعة ، العاقبة ، النتيجة"
 },
 {
  "id": "konzept",
  "thema": "Verkehrsprobleme",
  "aufgabe": "6b",
  "type": "noun",
  "de": "das Konzept, -e",
  "speak": "das Konzept, die Konzepte",
  "en": "concept / plan",
  "ex": "Wie finden Sie das Sharing-Konzept von Flexi?",
  "ar": "التصور ، الخطة"
 },
 {
  "id": "verkehrsproblem",
  "thema": "Verkehrsprobleme",
  "aufgabe": "10a",
  "type": "noun",
  "de": "das Verkehrsproblem, -e",
  "speak": "das Verkehrsproblem, die Verkehrsprobleme",
  "en": "traffic problem",
  "ex": "Experten suchen Lösungen für das Verkehrsproblem.",
  "ar": "مشكلة المرور"
 },
 {
  "id": "loesungsvorschlag",
  "thema": "Verkehrsprobleme",
  "aufgabe": "10a",
  "type": "noun",
  "de": "der Lösungsvorschlag, \"-e",
  "speak": "der Lösungsvorschlag, die Lösungsvorschläge",
  "en": "proposed solution",
  "ex": "Welche Lösungsvorschläge werden im Artikel genannt?",
  "ar": "الحل المقترح"
 },
 {
  "id": "bordcomputer",
  "thema": "Verkehrsprobleme",
  "aufgabe": "6a",
  "type": "noun",
  "de": "der Bordcomputer, -",
  "speak": "der Bordcomputer, die Bordcomputer",
  "en": "on-board computer",
  "ex": "Geben Sie Ihre PIN in den Bordcomputer ein.",
  "ar": "الكمبيوتر على متن الحافلة"
 },
 {
  "id": "fahrzeug",
  "thema": "rund ums Auto",
  "aufgabe": "6a",
  "type": "noun",
  "de": "das Fahrzeug, -e",
  "speak": "das Fahrzeug, die Fahrzeuge",
  "en": "vehicle",
  "ex": "Mit der App suchen Sie ein freies Fahrzeug in Ihrer Nähe.",
  "ar": "عَرَبة ، سيارة ، مَرْكَبة"
 },
 {
  "id": "kfz",
  "thema": "rund ums Auto",
  "aufgabe": "3c ÜB",
  "type": "noun",
  "de": "das Kfz, -s / das Kraftfahrzeug, -e",
  "speak": "das Kfz, das Kraftfahrzeug",
  "en": "motor vehicle",
  "ex": "Ein Auto ist ein Kraftfahrzeug mit vier Rädern.",
  "ar": "السيارة ، المركبة ذات المحرك"
 },
 {
  "id": "pkw",
  "thema": "rund ums Auto",
  "aufgabe": "3c ÜB",
  "type": "noun",
  "de": "der Pkw, -s",
  "speak": "der Pkw, die Pkws",
  "en": "passenger car",
  "ex": "68 Prozent der Berufstätigen nutzen den Pkw.",
  "ar": "سيارة ملاكى ، سيارة نقل الأفراد"
 },
 {
  "id": "kennzeichen",
  "thema": "rund ums Auto",
  "aufgabe": "3c ÜB",
  "type": "noun",
  "de": "das Kennzeichen, -",
  "speak": "das Kennzeichen, die Kennzeichen",
  "en": "license plate",
  "ex": "Jedes Auto in Deutschland hat vorn und hinten ein Kennzeichen.",
  "ar": "الإشارة ، العلامة ، الدليل"
 },
 {
  "id": "motor",
  "thema": "rund ums Auto",
  "aufgabe": "1 ÜB",
  "type": "noun",
  "de": "der Motor, -en",
  "speak": "der Motor, die Motoren",
  "en": "engine / motor",
  "ex": "Der Motor macht Probleme und raucht.",
  "ar": "الموتور ، المُحرّك"
 },
 {
  "id": "reifen",
  "thema": "rund ums Auto",
  "aufgabe": "1 ÜB",
  "type": "noun",
  "de": "der Reifen, -",
  "speak": "der Reifen, die Reifen",
  "en": "tire",
  "ex": "Lukas hat eine Panne: Der Reifen ist kaputt.",
  "ar": "الإطار (سيارة ، دراجة)"
 },
 {
  "id": "panne",
  "thema": "rund ums Auto",
  "aufgabe": "1 ÜB",
  "type": "noun",
  "de": "die Panne, -n",
  "speak": "die Panne, die Pannen",
  "en": "breakdown / flat tire",
  "ex": "Bei einer Panne muss man auf Hilfe warten.",
  "ar": "العُطل"
 },
 {
  "id": "kw7_machen",
  "thema": "rund ums Auto",
  "aufgabe": "1 ÜB",
  "type": "verb",
  "de": "machen (Probleme machen)",
  "speak": "Probleme machen",
  "en": "to cause (problems)",
  "ex": "Mein Auto macht Probleme. Es fährt nicht mehr.",
  "ar": "يعمل ، يفعل ، يُعد (يعمل مشاكل)"
 },
 {
  "id": "bremsen",
  "thema": "rund ums Auto",
  "aufgabe": "3c ÜB",
  "type": "verb",
  "de": "bremsen",
  "speak": "bremsen",
  "en": "to brake",
  "ex": "Vor der roten Ampel muss das Auto stark bremsen.",
  "ar": "يفرمل"
 },
 {
  "id": "garage",
  "thema": "rund ums Auto",
  "aufgabe": "3c ÜB",
  "type": "noun",
  "de": "die Garage, -n",
  "speak": "die Garage, die Garagen",
  "en": "garage",
  "ex": "Abends stelle ich mein Auto in die Garage.",
  "ar": "الجراج ، الكراج"
 },
 {
  "id": "navi",
  "thema": "rund ums Auto",
  "aufgabe": "2",
  "type": "noun",
  "de": "das Navi, -s",
  "speak": "das Navi, die Navis",
  "en": "GPS / sat-nav",
  "ex": "Das Navi zeigt Leon einen schnelleren Weg.",
  "ar": "جهاز تحديد الموقع ويساعد في الوصول إلى العنوان"
 },
 {
  "id": "benzin",
  "thema": "rund ums Auto",
  "aufgabe": "3c ÜB",
  "type": "noun",
  "de": "das Benzin (Sg.)",
  "speak": "das Benzin",
  "en": "gasoline / petrol",
  "ex": "Mein Auto fährt mit Benzin, nicht mit Diesel.",
  "ar": "البنزين"
 },
 {
  "id": "diesel",
  "thema": "rund ums Auto",
  "aufgabe": "3c ÜB",
  "type": "noun",
  "de": "der Diesel (Sg.)",
  "speak": "der Diesel",
  "en": "diesel",
  "ex": "An der Tankstelle gibt es Benzin und Diesel.",
  "ar": "الديزل"
 },
 {
  "id": "tanken",
  "thema": "rund ums Auto",
  "aufgabe": "3",
  "type": "verb",
  "de": "tanken",
  "speak": "tanken",
  "en": "to refuel / fill up",
  "ex": "Wir müssen vor der langen Fahrt noch tanken.",
  "ar": "يعبئ بنزين أو وقود ، يتزود بالوقود"
 },
 {
  "id": "tankstelle",
  "thema": "rund ums Auto",
  "aufgabe": "3c ÜB",
  "type": "noun",
  "de": "die Tankstelle, -n",
  "speak": "die Tankstelle, die Tankstellen",
  "en": "gas station",
  "ex": "An der nächsten Tankstelle halte ich kurz.",
  "ar": "محطة وقود ، محطة بنزين"
 },
 {
  "id": "parken",
  "thema": "rund ums Auto",
  "aufgabe": "3c ÜB",
  "type": "verb",
  "de": "parken",
  "speak": "parken",
  "en": "to park",
  "ex": "Hier darf man leider nicht parken.",
  "ar": "يركن ، يُوقِف (السيارة)"
 },
 {
  "id": "parkhaus",
  "thema": "rund ums Auto",
  "aufgabe": "2",
  "type": "noun",
  "de": "das Parkhaus, \"-er",
  "speak": "das Parkhaus, die Parkhäuser",
  "en": "parking garage / multi-storey car park",
  "ex": "Leon hat sein Auto im Parkhaus abgestellt.",
  "ar": "جراج سيارات مُغطى"
 },
 {
  "id": "parkplatz",
  "thema": "rund ums Auto",
  "aufgabe": "1 ÜB",
  "type": "noun",
  "de": "der Parkplatz, \"-e",
  "speak": "der Parkplatz, die Parkplätze",
  "en": "parking space / lot",
  "ex": "In der Innenstadt findet man oft keinen Parkplatz.",
  "ar": "مكان انتظار السيارات"
 },
 {
  "id": "tuev",
  "thema": "rund ums Auto",
  "aufgabe": "3c ÜB",
  "type": "noun",
  "de": "der TÜV (Sg.)",
  "speak": "der TÜV",
  "en": "vehicle technical inspection",
  "ex": "Alle zwei Jahre muss das Auto zum TÜV.",
  "ar": "الهيئة الألمانية للرقابة الفنية ، اعتماد الهيئة الألمانية للرقابة الفنية"
 },
 {
  "id": "versichert",
  "thema": "rund ums Auto",
  "aufgabe": "6c",
  "type": "adj",
  "de": "versichert",
  "speak": "versichert",
  "en": "insured",
  "ex": "Antoni fragt, ob man bei der Fahrt versichert ist.",
  "ar": "مؤَمَّن عليه"
 },
 {
  "id": "versicherung",
  "thema": "rund ums Auto",
  "aufgabe": "3c ÜB",
  "type": "noun",
  "de": "die Versicherung, -en",
  "speak": "die Versicherung, die Versicherungen",
  "en": "insurance",
  "ex": "Für ein Auto braucht man eine gute Versicherung.",
  "ar": "التأمين"
 },
 {
  "id": "fuehrerschein",
  "thema": "rund ums Auto",
  "aufgabe": "9a",
  "type": "noun",
  "de": "der Führerschein, -e",
  "speak": "der Führerschein, die Führerscheine",
  "en": "driver's license",
  "ex": "Für den E-Scooter braucht man keinen Führerschein.",
  "ar": "رخصة القيادة"
 },
 {
  "id": "zugfahrt",
  "thema": "im Zug",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Zugfahrt, -en",
  "speak": "die Zugfahrt, die Zugfahrten",
  "en": "train journey / ride",
  "ex": "Die Zugfahrt von Vernay nach Bern dauert 40 Minuten.",
  "ar": "سفر بالقطار ، رحلة القطار"
 },
 {
  "id": "bordbistro",
  "thema": "im Zug",
  "aufgabe": "5a",
  "type": "noun",
  "de": "das Bordbistro, -s",
  "speak": "das Bordbistro, die Bordbistros",
  "en": "on-board bistro / dining car",
  "ex": "Darf ich fragen, wo ich das Bordbistro finde?",
  "ar": "المطعم الصغير على متن قطار"
 },
 {
  "id": "kinderabteil",
  "thema": "im Zug",
  "aufgabe": "4a",
  "type": "noun",
  "de": "das Kinderabteil, -e",
  "speak": "das Kinderabteil, die Kinderabteile",
  "en": "family/children's compartment",
  "ex": "Ein Mann mit zwei Kindern fragt, wo hier das Kinderabteil ist.",
  "ar": "قسم الأطفال"
 },
 {
  "id": "monatskarte",
  "thema": "im Zug",
  "aufgabe": "3c ÜB",
  "type": "noun",
  "de": "die Monatskarte, -n",
  "speak": "die Monatskarte, die Monatskarten",
  "en": "monthly pass",
  "ex": "Für Pendler ist eine Monatskarte viel günstiger.",
  "ar": "التذكرة الشهرية"
 },
 {
  "id": "platzreservierung",
  "thema": "im Zug",
  "aufgabe": "9a",
  "type": "noun",
  "de": "die Platzreservierung, -en",
  "speak": "die Platzreservierung, die Platzreservierungen",
  "en": "seat reservation",
  "ex": "Wie viel kostet eine Platzreservierung im ICE?",
  "ar": "حجز مكان ، حجز مقعد"
 },
 {
  "id": "pendeln",
  "thema": "im Zug",
  "aufgabe": "11a",
  "type": "verb",
  "de": "pendeln",
  "speak": "pendeln",
  "en": "to commute",
  "ex": "Hajo pendelt jeden Tag mit dem Zug nach Neuwied.",
  "ar": "يتأرجح ، يسافر ذهابا وإيابا بشكل متكرر (غالبا عندما يكون السكن بعيدا عن محل العمل)"
 },
 {
  "id": "brauchen",
  "thema": "im Zug",
  "aufgabe": "11a",
  "type": "verb",
  "de": "brauchen (Wie lange brauchst du zur Arbeit?)",
  "speak": "brauchen",
  "en": "to take (time) / need",
  "ex": "Wie lange brauchst du mit dem Fahrrad zur Arbeit?",
  "ar": "يحتاج إلى (كم من الوقت تحتاجه فى طريقك إلى العمل)"
 },
 {
  "id": "weiterfahren",
  "thema": "im Zug",
  "aufgabe": "4a",
  "type": "verb",
  "de": "weiter|fahren, er fährt weiter, ist weitergefahren",
  "speak": "weiterfahren, er fährt weiter, ist weitergefahren",
  "en": "to drive/travel on, continue",
  "ex": "Der Mann fragt, warum der Zug nicht weiterfährt.",
  "ar": "يواصل السفر ، يستمر في السفر"
 },
 {
  "id": "weitergehen",
  "thema": "im Zug",
  "aufgabe": "4a",
  "type": "verb",
  "de": "weiter|gehen, er geht weiter, ist weitergegangen",
  "speak": "weitergehen, er geht weiter, ist weitergegangen",
  "en": "to continue / go on",
  "ex": "Mensch, wann geht es endlich weiter?",
  "ar": "يواصل ، يواصل السير"
 },
 {
  "id": "mensch_wann",
  "thema": "im Zug",
  "aufgabe": "4a",
  "type": "other",
  "de": "Mensch, wann geht es weiter?",
  "speak": "Mensch, wann geht es weiter?",
  "en": "Man, when are we moving on?",
  "ex": "Der Zug steht schon 30 Minuten! Mensch, wann geht es weiter?",
  "ar": "الإنسان ، بنى آدم ؛ يا هذا (ياهذا، متى سنواصل؟)"
 },
 {
  "id": "schlange",
  "thema": "im Zug",
  "aufgabe": "11c",
  "type": "noun",
  "de": "die Schlange, -n",
  "speak": "die Schlange, die Schlangen",
  "en": "queue / line",
  "ex": "Am Schalter steht eine lange Schlange.",
  "ar": "الأفعى ؛ الطابور"
 },
 {
  "id": "vorn",
  "thema": "im Zug",
  "aufgabe": "11c",
  "type": "other",
  "de": "vorn, vorne",
  "speak": "vorne",
  "en": "at the front / in front",
  "ex": "Wer eine Stunde braucht, steht in der Schlange ganz vorn.",
  "ar": "في الأمام"
 },
 {
  "id": "hinten",
  "thema": "im Zug",
  "aufgabe": "11c",
  "type": "other",
  "de": "hinten",
  "speak": "hinten",
  "en": "at the back / behind",
  "ex": "Wer nur fünf Minuten läuft, steht ganz hinten.",
  "ar": "فى الخلف ، فى الوراء"
 },
 {
  "id": "abfliegen",
  "thema": "rund ums Flugzeug",
  "aufgabe": "3c ÜB",
  "type": "verb",
  "de": "ab|fliegen, er fliegt ab, ist abgeflogen",
  "speak": "abfliegen, er fliegt ab, ist abgeflogen",
  "en": "to depart (plane) / take off",
  "ex": "Unser Flugzeug fliegt pünktlich um 10:15 Uhr ab.",
  "ar": "أقلع ، سافر بالطائرة"
 },
 {
  "id": "abflug",
  "thema": "rund ums Flugzeug",
  "aufgabe": "3c ÜB",
  "type": "noun",
  "de": "der Abflug, \"-e",
  "speak": "der Abflug, die Abflüge",
  "en": "departure (flight)",
  "ex": "Zwei Stunden vor dem Abflug müssen wir am Flughafen sein.",
  "ar": "الإقلاع (للطائرة)"
 },
 {
  "id": "buchen",
  "thema": "rund ums Flugzeug",
  "aufgabe": "3c ÜB",
  "type": "verb",
  "de": "buchen",
  "speak": "buchen",
  "en": "to book",
  "ex": "Wir haben schon gestern den Flug nach Rom gebucht.",
  "ar": "يحجز"
 },
 {
  "id": "landen",
  "thema": "rund ums Flugzeug",
  "aufgabe": "3c ÜB",
  "type": "verb",
  "de": "landen",
  "speak": "landen",
  "en": "to land",
  "ex": "Die Maschine landet in zwanzig Minuten in München.",
  "ar": "يهبط ، ينزل ، يحط على الأرض"
 },
 {
  "id": "beschreibung",
  "thema": "einen Weg beschreiben",
  "aufgabe": "8f",
  "type": "noun",
  "de": "die Beschreibung, -en",
  "speak": "die Beschreibung, die Beschreibungen",
  "en": "description",
  "ex": "Mit dieser Beschreibung findest du den Weg sofort.",
  "ar": "الوصف"
 },
 {
  "id": "wegbeschreibung",
  "thema": "einen Weg beschreiben",
  "aufgabe": "9a",
  "type": "noun",
  "de": "die Wegbeschreibung, -en",
  "speak": "die Wegbeschreibung, die Wegbeschreibungen",
  "en": "directions",
  "ex": "Meike gibt Jana am Telefon eine genaue Wegbeschreibung.",
  "ar": "وصف الطريق",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "an_vorbei",
  "thema": "einen Weg beschreiben",
  "aufgabe": "8c",
  "type": "other",
  "de": "an ... vorbei (+ D.)",
  "speak": "an ... vorbei",
  "en": "past (+ dative)",
  "ex": "Geh am Kaufhaus und an der Bäckerei vorbei.",
  "ar": "مرورا على ، مرورا بـ (امشى مرورا بالمتجر.)"
 },
 {
  "id": "gegenueber_von",
  "thema": "einen Weg beschreiben",
  "aufgabe": "8c",
  "type": "other",
  "de": "gegenüber von (+ D.)",
  "speak": "gegenüber von",
  "en": "opposite / across from (+ dative)",
  "ex": "Gegenüber von der Kirche ist das Kaufhaus Müller.",
  "ar": "مُقَابل ، تجاه ، أمام"
 },
 {
  "id": "dorthin",
  "thema": "einen Weg beschreiben",
  "aufgabe": "10a",
  "type": "other",
  "de": "dorthin",
  "speak": "dorthin",
  "en": "there / to that place",
  "ex": "Die Menschen müssen zur Arbeit. Wie kommen sie dorthin?",
  "ar": "إلى هناك"
 },
 {
  "id": "richtung",
  "thema": "einen Weg beschreiben",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Richtung, -en",
  "speak": "die Richtung, die Richtungen",
  "en": "direction",
  "ex": "Die Fahrt dauert etwa 50 Minuten – in eine Richtung!",
  "ar": "اِتِّجَاه"
 },
 {
  "id": "vorwaerts",
  "thema": "einen Weg beschreiben",
  "aufgabe": "3c ÜB",
  "type": "other",
  "de": "vorwärts",
  "speak": "vorwärts",
  "en": "forwards",
  "ex": "Im Stau geht es nur sehr langsam vorwärts.",
  "ar": "إلى الأمام"
 },
 {
  "id": "rueckwaerts",
  "thema": "einen Weg beschreiben",
  "aufgabe": "3c ÜB",
  "type": "other",
  "de": "rückwärts",
  "speak": "rückwärts",
  "en": "backwards / in reverse",
  "ex": "Vorsicht, der Bus fährt jetzt ein Stück rückwärts.",
  "ar": "إلى الوراء ، إلى الخلف"
 },
 {
  "id": "geradeaus",
  "thema": "einen Weg beschreiben",
  "aufgabe": "8c",
  "type": "other",
  "de": "Geh immer geradeaus.",
  "speak": "Geh immer geradeaus.",
  "en": "Go straight ahead.",
  "ex": "Du gehst durch den Park, immer geradeaus.",
  "ar": "سر دائما في هذا الطريق مباشرة."
 },
 {
  "id": "vorbeigehen",
  "thema": "einen Weg beschreiben",
  "aufgabe": "8c",
  "type": "verb",
  "de": "vorbei|gehen, er geht vorbei, ist vorbeigegangen",
  "speak": "vorbeigehen, er geht vorbei, ist vorbeigegangen",
  "en": "to walk past",
  "ex": "Er ist einfach am Museum vorbeigegangen.",
  "ar": "يسير مارا بـ ، يمر على"
 },
 {
  "id": "kreuzung",
  "thema": "einen Weg beschreiben",
  "aufgabe": "8c",
  "type": "noun",
  "de": "die Kreuzung, -en",
  "speak": "die Kreuzung, die Kreuzungen",
  "en": "intersection / crossroads",
  "ex": "An der nächsten Kreuzung gehen Sie nach rechts.",
  "ar": "تقاطع الطريق ، مفترق الطرق"
 },
 {
  "id": "ampel",
  "thema": "einen Weg beschreiben",
  "aufgabe": "1 ÜB",
  "type": "noun",
  "de": "die Ampel, -n",
  "speak": "die Ampel, die Ampeln",
  "en": "traffic light",
  "ex": "Wird die blöde Ampel denn nie grün?!",
  "ar": "إشارة المرور الضوئية"
 },
 {
  "id": "halten",
  "thema": "einen Weg beschreiben",
  "aufgabe": "1 ÜB",
  "type": "verb",
  "de": "halten, er hält, hat gehalten (Lukas hält an der Ampel.)",
  "speak": "halten, er hält, hat gehalten",
  "en": "to stop",
  "ex": "Lukas muss an der roten Ampel halten.",
  "ar": "يقف ، يتوقف (يجب أن يتوقف لوكاس عند إشارة المرور.)"
 },
 {
  "id": "einzeichnen",
  "thema": "einen Weg beschreiben",
  "aufgabe": "8e",
  "type": "verb",
  "de": "ein|zeichnen",
  "speak": "einzeichnen",
  "en": "to draw in / mark on a map",
  "ex": "Zeichnen Sie den Weg in den Stadtplan ein.",
  "ar": "يرسم"
 },
 {
  "id": "bestimmen",
  "thema": "einen Weg beschreiben",
  "aufgabe": "8f",
  "type": "verb",
  "de": "bestimmen",
  "speak": "bestimmen",
  "en": "to determine / choose",
  "ex": "Bestimmen Sie den Startpunkt auf dem Plan.",
  "ar": "يحدد ، يقرر"
 },
 {
  "id": "wohnungsschluessel",
  "thema": "einen Weg beschreiben",
  "aufgabe": "9a",
  "type": "noun",
  "de": "der Wohnungsschlüssel, -",
  "speak": "der Wohnungsschlüssel, die Wohnungsschlüssel",
  "en": "apartment key",
  "ex": "Den Wohnungsschlüssel gebe ich meiner Nachbarin.",
  "ar": "مفتاح الشقة ، مفتاح المنزل"
 },
 {
  "id": "kundenservice",
  "thema": "einen Service nutzen",
  "aufgabe": "6c",
  "type": "noun",
  "de": "der Kundenservice, -s",
  "speak": "der Kundenservice",
  "en": "customer service",
  "ex": "Kann ich den Kundenservice immer telefonisch erreichen?",
  "ar": "خدمة العملاء"
 },
 {
  "id": "telefonisch",
  "thema": "einen Service nutzen",
  "aufgabe": "6c",
  "type": "adj",
  "de": "telefonisch",
  "speak": "telefonisch",
  "en": "by telephone",
  "ex": "Der Service ist rund um die Uhr telefonisch erreichbar.",
  "ar": "تليفونياً ، هاتفياً"
 },
 {
  "id": "erreichen",
  "thema": "einen Service nutzen",
  "aufgabe": "6c",
  "type": "verb",
  "de": "erreichen",
  "speak": "erreichen",
  "en": "to reach / contact",
  "ex": "Ich konnte Leon am Handy leider nicht erreichen.",
  "ar": "يتواصل مع ، يلحق بـ ، يصل إلى ؛ يحقق"
 },
 {
  "id": "loesen",
  "thema": "einen Service nutzen",
  "aufgabe": "10a",
  "type": "verb",
  "de": "lösen (ein Problem lösen)",
  "speak": "ein Problem lösen",
  "en": "to solve (a problem)",
  "ex": "Es gibt viele Ideen, wie man das Verkehrsproblem lösen kann.",
  "ar": "يحل"
 },
 {
  "id": "registrieren",
  "thema": "einen Service nutzen",
  "aufgabe": "6a",
  "type": "verb",
  "de": "registrieren (sich) (bei + D.)",
  "speak": "sich registrieren",
  "en": "to register / sign up",
  "ex": "Sie laden die App herunter und registrieren sich.",
  "ar": "يُسجل"
 },
 {
  "id": "pin",
  "thema": "einen Service nutzen",
  "aufgabe": "6a",
  "type": "noun",
  "de": "die PIN, -s",
  "speak": "die PIN, die PINs",
  "en": "PIN code",
  "ex": "Wenn Sie ein Fahrzeug gefunden haben, bekommen Sie eine PIN.",
  "ar": "رقم التعريف الشخصى ، الرقم السرى"
 },
 {
  "id": "erfragen",
  "thema": "einen Service nutzen",
  "aufgabe": "kurz und klar",
  "type": "verb",
  "de": "erfragen",
  "speak": "erfragen",
  "en": "to inquire about / ask for",
  "ex": "Wie kann man am Schalter höflich Informationen erfragen?",
  "ar": "يستعلم ، يستفسر"
 },
 {
  "id": "direkt",
  "thema": "einen Service nutzen",
  "aufgabe": "6c",
  "type": "adj",
  "de": "direkt (ein direkter Fragesatz)",
  "speak": "direkt",
  "en": "direct",
  "ex": "Markieren Sie die direkten und indirekten Fragesätze.",
  "ar": "مباشر (جملة استفهامية مباشرة)"
 },
 {
  "id": "expertin",
  "thema": "von Untersuchungen berichten",
  "aufgabe": "10a",
  "type": "noun",
  "de": "die Expertin, -nen",
  "speak": "die Expertin, die Expertinnen",
  "en": "expert (female)",
  "ex": "Eine Verkehrsexpertin erklärt neue Konzepte für Großstädte.",
  "ar": "الخبيرة"
 },
 {
  "id": "experte",
  "thema": "von Untersuchungen berichten",
  "aufgabe": "10a",
  "type": "noun",
  "de": "der Experte, -n",
  "speak": "der Experte, die Experten",
  "en": "expert (male)",
  "ex": "Experten sagen, dass sich der Verkehr ändern muss.",
  "ar": "الخبير"
 },
 {
  "id": "prozent",
  "thema": "von Untersuchungen berichten",
  "aufgabe": "10a",
  "type": "noun",
  "de": "das Prozent, -e",
  "speak": "das Prozent, die Prozente",
  "en": "percent",
  "ex": "68 Prozent der Berufstätigen fahren mit dem Auto.",
  "ar": "النسبة المئوية"
 },
 {
  "id": "etwa",
  "thema": "von Untersuchungen berichten",
  "aufgabe": "11a",
  "type": "other",
  "de": "etwa (etwa ein Drittel)",
  "speak": "etwa",
  "en": "about / approximately",
  "ex": "Insgesamt dauert die Fahrt etwa 50 Minuten.",
  "ar": "حوالى ، تقريباً"
 },
 {
  "id": "untersuchung",
  "thema": "von Untersuchungen berichten",
  "aufgabe": "10a",
  "type": "noun",
  "de": "die Untersuchung, -en",
  "speak": "die Untersuchung, die Untersuchungen",
  "en": "study / survey / investigation",
  "ex": "Untersuchungen zeigen, dass viele E-Bikes nur in der Freizeit nutzen.",
  "ar": "البحث ، الدراسة ؛ الفحص ، التحليل"
 },
 {
  "id": "zeigen",
  "thema": "von Untersuchungen berichten",
  "aufgabe": "10a",
  "type": "verb",
  "de": "zeigen (Untersuchungen zeigen, dass ...)",
  "speak": "zeigen",
  "en": "to show",
  "ex": "Die Grafik zeigt, wie lange Menschen zur Arbeit brauchen.",
  "ar": "يعرض ، يُظهر ، يُرِى (تُظهر الأبحاث، أن ...)"
 },
 {
  "id": "meinung",
  "thema": "die Meinung sagen",
  "aufgabe": "10c",
  "type": "noun",
  "de": "die Meinung, -en (Ich bin der Meinung, dass ...)",
  "speak": "die Meinung, Ich bin der Meinung",
  "en": "opinion",
  "ex": "Ich bin der Meinung, dass E-Bikes sehr praktisch sind.",
  "ar": "الرأى (أرى أنّ ...)"
 },
 {
  "id": "recht_haben",
  "thema": "die Meinung sagen",
  "aufgabe": "2",
  "type": "other",
  "de": "Du hast recht. (recht haben)",
  "speak": "Du hast recht.",
  "en": "You're right.",
  "ex": "Oh ja, du hast recht. Das Konzert beginnt gleich.",
  "ar": "لديه الحق ، رأيه صواب"
 },
 {
  "id": "gegen",
  "thema": "die Meinung sagen",
  "aufgabe": "10c",
  "type": "other",
  "de": "gegen (+ A.) (Ich bin gegen Autos im Stadtzentrum.)",
  "speak": "gegen",
  "en": "against (+ accusative)",
  "ex": "Ich bin gegen Autos im Stadtzentrum, weil die Luft schlecht wird.",
  "ar": "ضد (أنا ضد أن تكون السيارات في وسط المدينة.)"
 },
 {
  "id": "dafuer_sein",
  "thema": "die Meinung sagen",
  "aufgabe": "10c",
  "type": "verb",
  "de": "dafür sein",
  "speak": "dafür sein",
  "en": "to be in favor of it",
  "ex": "Ich bin dafür, weil breite Radwege sehr sicher sind.",
  "ar": "يؤيد ذلك ، يوافق على ذلك"
 },
 {
  "id": "dagegen_sein",
  "thema": "die Meinung sagen",
  "aufgabe": "10c",
  "type": "verb",
  "de": "dagegen sein",
  "speak": "dagegen sein",
  "en": "to be against it",
  "ex": "Eine Maut für die Innenstadt? Viele Autofahrer sind dagegen.",
  "ar": "ضد ذلك ، يعارض ذلك"
 },
 {
  "id": "es_geht_anders",
  "thema": "die Meinung sagen",
  "aufgabe": "10a",
  "type": "other",
  "de": "Es geht auch anders.",
  "speak": "Es geht auch anders.",
  "en": "There is another way. / Things can be different.",
  "ex": "Immer nur Stau? Kopenhagen zeigt: Es geht auch anders.",
  "ar": "هذا يصح أيضا بطريقة أخري."
 },
 {
  "id": "sinnvoll",
  "thema": "die Meinung sagen",
  "aufgabe": "10c",
  "type": "adj",
  "de": "sinnvoll",
  "speak": "sinnvoll",
  "en": "sensible / meaningful",
  "ex": "Für mich ist eine Kombination aus Bus und Rad sinnvoll.",
  "ar": "مفيد"
 },
 {
  "id": "unpraktisch",
  "thema": "die Meinung sagen",
  "aufgabe": "10c",
  "type": "adj",
  "de": "unpraktisch",
  "speak": "unpraktisch",
  "en": "impractical",
  "ex": "Bei Regen ist das Fahrrad manchmal unpraktisch.",
  "ar": "غَيْرُ عَمَلِيّ"
 },
 {
  "id": "artikel",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "10a",
  "type": "noun",
  "de": "der Artikel, - (ein Artikel in der Zeitung)",
  "speak": "der Artikel, die Artikel",
  "en": "article",
  "ex": "Lesen Sie den Artikel über Verkehrsprobleme in Städten.",
  "ar": "المقال ، المقالة (أقرأ مقالا في الجريدة.)"
 },
 {
  "id": "dh",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11a",
  "type": "other",
  "de": "d. h. (das heißt)",
  "speak": "das heißt",
  "en": "i.e. / that means",
  "ex": "Ich wohne auf dem Land und fahre nach Bern, d. h. ich pendle.",
  "ar": "أي أنه، هذا يعنى"
 },
 {
  "id": "kinderwagen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Kinderwagen, -",
  "speak": "der Kinderwagen, die Kinderwagen",
  "en": "stroller / pram",
  "ex": "Darf ich fragen, wo es Platz für einen Kinderwagen gibt?",
  "ar": "عربة الأطفال"
 },
 {
  "id": "mama",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4a",
  "type": "noun",
  "de": "die Mama, -s",
  "speak": "die Mama, die Mamas",
  "en": "mom / mummy",
  "ex": "Das Kind fragt seinen Vater, wann sie bei Mama sind.",
  "ar": "ماما ، أُم ، أُمى"
 },
 {
  "id": "stadtbesichtigung",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "die Stadtbesichtigung, -en",
  "speak": "die Stadtbesichtigung, die Stadtbesichtigungen",
  "en": "city sightseeing tour",
  "ex": "Am Nachmittag machen wir eine Stadtbesichtigung.",
  "ar": "جولة فى المدينة"
 },
 {
  "id": "konzertsaal",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1a",
  "type": "noun",
  "de": "der Konzertsaal, -säle",
  "speak": "der Konzertsaal, die Konzertsäle",
  "en": "concert hall",
  "ex": "Treffpunkt ist morgen um 19:15 Uhr vor dem Konzertsaal.",
  "ar": "قاعة الحفلات الموسيقية"
 },
 {
  "id": "klatschen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "13c",
  "type": "verb",
  "de": "klatschen",
  "speak": "klatschen",
  "en": "to clap / applaud",
  "ex": "Als die Frau ihr Telefonat beendet hat, haben alle geklatscht.",
  "ar": "يصفق بيديه"
 },
 {
  "id": "gewitter",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11a",
  "type": "noun",
  "de": "das Gewitter, -",
  "speak": "das Gewitter, die Gewitter",
  "en": "thunderstorm",
  "ex": "Anna fährt immer Rad, nur bei Gewitter und Glatteis nicht.",
  "ar": "العاصفة ؛ البرق والرعد"
 },
 {
  "id": "glatteis",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11a",
  "type": "noun",
  "de": "das Glatteis (Sg.)",
  "speak": "das Glatteis",
  "en": "black ice",
  "ex": "Bei Glatteis ist Fahrradfahren viel zu gefährlich.",
  "ar": "جليد ، صقيع"
 },
 {
  "id": "kaution",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6c",
  "type": "noun",
  "de": "die Kaution, -en",
  "speak": "die Kaution, die Kautionen",
  "en": "deposit (security)",
  "ex": "Simon fragt, ob für den E-Scooter eine Kaution nötig ist.",
  "ar": "الضمان المالى ، التأمين"
 },
 {
  "id": "ob",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6c",
  "type": "other",
  "de": "ob (Ich möchte gern wissen, ob der Zug pünktlich ist.)",
  "speak": "ob",
  "en": "whether / if",
  "ex": "Weißt du, ob man mit Kreditkarte zahlen kann?",
  "ar": "لو ، إذا ، عما إذا"
 },
 {
  "id": "ganz_schoen_schnell",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1",
  "type": "other",
  "de": "Ganz schön schnell!",
  "speak": "Ganz schön schnell!",
  "en": "Pretty fast!",
  "ex": "Der neue ICE fährt ganz schön schnell!",
  "ar": "جميل ، حسن ؛ جداً ، حقاً (أنت سريع حقاً.)"
 },
 {
  "id": "schon_mal",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7",
  "type": "other",
  "de": "schon mal",
  "speak": "schon mal",
  "en": "ever / before",
  "ex": "Bist du schon mal mit einem E-Scooter gefahren?",
  "ar": "ذات مرة"
 },
 {
  "id": "sms",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8a",
  "type": "noun",
  "de": "die SMS, -",
  "speak": "die SMS",
  "en": "text message (SMS)",
  "ex": "Jana schickt Meike vor ihrer Reise eine SMS.",
  "ar": "الرسالة النصية القصيرة"
 },
 {
  "id": "tarif",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6a",
  "type": "noun",
  "de": "der Tarif, -e",
  "speak": "der Tarif, die Tarife",
  "en": "tariff / fare / rate",
  "ex": "Unsere Tarife finden Sie online und in der App.",
  "ar": "التعريفة"
 },
 {
  "id": "werbung",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6a",
  "type": "noun",
  "de": "die Werbung, -en",
  "speak": "die Werbung, die Werbungen",
  "en": "advertisement / ad",
  "ex": "Lesen Sie die Werbung für das Fahrzeug-Sharing „Flexi“.",
  "ar": "الدعاية والإعلان"
 },
 {
  "id": "sogar",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11a",
  "type": "other",
  "de": "sogar",
  "speak": "sogar",
  "en": "even",
  "ex": "Manchmal dauert die Fahrt sogar eine ganze Stunde.",
  "ar": "حتى"
 },
 {
  "id": "elektrisch",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "10a",
  "type": "adj",
  "de": "elektrisch",
  "speak": "elektrisch",
  "en": "electric",
  "ex": "E-Scooter und E-Bikes sind elektrische Fahrzeuge.",
  "ar": "كهربائي ، كهربي"
 },
 {
  "id": "allgemein",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "10c",
  "type": "adj",
  "de": "allgemein",
  "speak": "allgemein",
  "en": "general / in general",
  "ex": "Allgemein finde ich öffentliche Verkehrsmittel sehr gut.",
  "ar": "عام ، بشكل عام"
 },
 {
  "id": "ewig",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4a",
  "type": "adj",
  "de": "ewig",
  "speak": "ewig",
  "en": "forever / eternal",
  "ex": "Das dauert ja ewig! Wann fährt der Zug endlich?",
  "ar": "أبدى ، أزلى ، خالد (وهنا بمعنى مدة طويلة)"
 },
 {
  "id": "nervig",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4a",
  "type": "adj",
  "de": "nervig",
  "speak": "nervig",
  "en": "annoying",
  "ex": "Im Stau zu stehen, ist einfach nervig!",
  "ar": "مزعج ، يدعو للعصبية"
 },
 {
  "id": "noetig",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6c",
  "type": "adj",
  "de": "nötig",
  "speak": "nötig",
  "en": "necessary",
  "ex": "Ist für das Leihen ein Führerschein nötig?",
  "ar": "ضرورى ، مهم"
 },
 {
  "id": "ungeduldig",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4a",
  "type": "adj",
  "de": "ungeduldig",
  "speak": "ungeduldig",
  "en": "impatient",
  "ex": "Die Fahrgäste im stehenden Zug werden langsam ungeduldig.",
  "ar": "غير صبور ، قليل الصبر"
 },
 {
  "id": "unterschiedlich",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6c",
  "type": "adj",
  "de": "unterschiedlich",
  "speak": "unterschiedlich",
  "en": "different",
  "ex": "Markieren Sie die Fragesätze in unterschiedlichen Farben.",
  "ar": "مختلف ، متنوع"
 },
 {
  "id": "setzen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "10a",
  "type": "verb",
  "de": "setzen (sich)",
  "speak": "sich setzen",
  "en": "to sit down",
  "ex": "Die U-Bahn ist so voll, dass man sich nicht setzen kann.",
  "ar": "أَجْلَسَ"
 },
 {
  "id": "ueberlegen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "13d",
  "type": "verb",
  "de": "überlegen (sich)",
  "speak": "sich überlegen",
  "en": "to think about / consider",
  "ex": "Überlegen Sie sich einen Anfang und einen Schluss für die Geschichte.",
  "ar": "يفكر ، يتدبر"
 },
 {
  "id": "versprechen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1a",
  "type": "verb",
  "de": "versprechen, er verspricht, hat versprochen",
  "speak": "versprechen, er verspricht, hat versprochen",
  "en": "to promise",
  "ex": "Bin um sieben pünktlich da, versprochen!",
  "ar": "يعد بـ"
 },
 {
  "id": "vorhaben",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1a",
  "type": "verb",
  "de": "vor|haben, er hat vor, hat vorgehabt",
  "speak": "vorhaben, er hat vor, hat vorgehabt",
  "en": "to plan / intend",
  "ex": "Was haben Tamara und Leon morgen Abend vor?",
  "ar": "ينوى ، يقصد ، يعتزم"
 },
 {
  "id": "zusammenfassen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8a",
  "type": "verb",
  "de": "zusammen|fassen",
  "speak": "zusammenfassen",
  "en": "to summarize",
  "ex": "Fassen Sie die SMS von Jana in einem Satz zusammen.",
  "ar": "يُلخّص ، يختصر"
 },
 {
  "id": "fragesatz",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4b",
  "type": "noun",
  "de": "der Fragesatz, \"-e",
  "speak": "der Fragesatz, die Fragesätze",
  "en": "interrogative sentence / question",
  "ex": "Bei einem indirekten Fragesatz steht das Verb am Ende.",
  "ar": "الجملة الاستفهامية"
 },
 {
  "id": "indirekt",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4b",
  "type": "adj",
  "de": "indirekt (ein indirekter Fragesatz)",
  "speak": "indirekt",
  "en": "indirect",
  "ex": "Formulieren Sie aus den direkten Fragen indirekte Fragesätze.",
  "ar": "غير مباشر (جملة استفهامية غير مباشرة)"
 },
 {
  "id": "redewiedergabe",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4b",
  "type": "noun",
  "de": "die Redewiedergabe, -n",
  "speak": "die Redewiedergabe",
  "en": "reported speech",
  "ex": "Bei der Redewiedergabe wird oft das Pronomen gewechselt.",
  "ar": "نقل الكلام ، الحديث على لسان شخص آخر"
 },
 {
  "id": "wortgrenze",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "die Wortgrenze, -n",
  "speak": "die Wortgrenze, die Wortgrenzen",
  "en": "word boundary",
  "ex": "Markieren Sie die Wortgrenzen in den langen Wörtern.",
  "ar": "حد الكلمة"
 },
 {
  "id": "immer",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8c",
  "type": "other",
  "de": "immer (Geh immer geradeaus.)",
  "speak": "immer",
  "en": "always / keep going (straight)",
  "ex": "Geh am Kaufhaus vorbei und dann immer geradeaus.",
  "ar": "دائماً (سر دائما في هذا الطريق مباشرة.)"
 }
];
  const PAGE_MAP = {"kb_1a": 6, "kb_1b": 6, "kb_1c": 6, "kb_2": 7, "kb_3": 7, "kb_4a": 8, "kb_4b": 8, "kb_5a": 8, "kb_5b": 8, "kb_6a": 9, "kb_6b": 9, "kb_6c": 9, "kb_6d": 9, "kb_7": 9, "kb_8a": 10, "kb_8b": 10, "kb_8c": 10, "kb_8d": 10, "kb_8e": 10, "kb_8f": 10, "kb_9a": 10, "kb_9b": 10, "kb_10a": 11, "kb_10b": 11, "kb_10c": 11, "kb_10d": 11, "kb_11a": 12, "kb_11b": 12, "kb_11c": 12, "kb_12a": 12, "kb_12b": 12, "kb_12c": 12, "kb_13a": 13, "kb_13b": 13, "kb_13c": 13, "kb_13d": 13, "kb_13e": 13, "kb_14": 14, "kb_15": 14, "kb_16a": 14, "kb_16b": 14, "kb_16c": 14, "kb_16d": 14, "ub_1": 78, "ub_2": 78, "ub_3a": 78, "ub_3b": 79, "ub_3c": 79, "ub_4a": 79, "ub_4b": 79, "ub_4c": 80, "ub_4d": 80, "ub_5a": 80, "ub_5b": 80, "ub_6a": 81, "ub_6b": 81, "ub_7": 81, "ub_8a": 82, "ub_8b": 82, "ub_8c": 83, "ub_8d": 83, "ub_8e": 83, "ub_8f": 83, "ub_9a": 84, "ub_9b": 84, "ub_9c": 84, "ub_10a": 84, "ub_10b": 84, "ub_10c": 85, "ub_10d": 85, "ub_11a": 85, "ub_11b": 85, "ub_12": 86, "ub_13": 86, "ub_r1": 87, "ub_r2": 87, "ub_r3": 87, "ub_lws": 89};
  const tasksById = {};
  const allTasks = [];
  MODULES.forEach(mod => {
    mod.tasks.forEach(t => { t.moduleId = mod.id; t.moduleShort = mod.short; t.bookPage = PAGE_MAP[t.id] || null; tasksById[t.id] = t; allTasks.push(t); });
  });
  const kbPages = [
 {
  "page": 6,
  "word": "sechs",
  "side": "even",
  "topic": "Ganz schön mobil",
  "tasks": [
   "kb_1a",
   "kb_1b",
   "kb_1c"
  ],
  "img": "assets/kap7_v2/bg/kb06.webp"
 },
 {
  "page": 7,
  "word": "sieben",
  "side": "odd",
  "topic": "Ganz schön mobil",
  "tasks": [
   "kb_2",
   "kb_3"
  ],
  "img": "assets/kap7_v2/bg/kb07.webp"
 },
 {
  "page": 8,
  "word": "acht",
  "side": "even",
  "topic": "Unterwegs · Informationen erfragen",
  "tasks": [
   "kb_4a",
   "kb_4b",
   "kb_5a",
   "kb_5b"
  ],
  "img": "assets/kap7_v2/bg/kb08.webp"
 },
 {
  "page": 9,
  "word": "neun",
  "side": "odd",
  "topic": "Flexibel durch die Stadt",
  "tasks": [
   "kb_6a",
   "kb_6b",
   "kb_6c",
   "kb_6d",
   "kb_7"
  ],
  "img": "assets/kap7_v2/bg/kb09.webp"
 },
 {
  "page": 10,
  "word": "zehn",
  "side": "even",
  "topic": "So findest du zu mir",
  "tasks": [
   "kb_8a",
   "kb_8b",
   "kb_8c",
   "kb_8d",
   "kb_8e",
   "kb_8f",
   "kb_9a",
   "kb_9b"
  ],
  "img": "assets/kap7_v2/bg/kb10.webp"
 },
 {
  "page": 11,
  "word": "elf",
  "side": "odd",
  "topic": "Durch die Stadt",
  "tasks": [
   "kb_10a",
   "kb_10b",
   "kb_10c",
   "kb_10d"
  ],
  "img": "assets/kap7_v2/bg/kb11.webp"
 },
 {
  "page": 12,
  "word": "zwölf",
  "side": "even",
  "topic": "Der Weg zur Arbeit in D-A-CH",
  "tasks": [
   "kb_11a",
   "kb_11b",
   "kb_11c",
   "kb_12a",
   "kb_12b",
   "kb_12c"
  ],
  "img": "assets/kap7_v2/bg/kb12.webp"
 },
 {
  "page": 13,
  "word": "dreizehn",
  "side": "odd",
  "topic": "Zug-Geschichten",
  "tasks": [
   "kb_13a",
   "kb_13b",
   "kb_13c",
   "kb_13d",
   "kb_13e"
  ],
  "img": "assets/kap7_v2/bg/kb13.webp"
 },
 {
  "page": 14,
  "word": "vierzehn",
  "side": "even",
  "topic": "Die Netzwerk-WG",
  "tasks": [
   "kb_14",
   "kb_15",
   "kb_16a",
   "kb_16b",
   "kb_16c",
   "kb_16d"
  ],
  "img": "assets/kap7_v2/bg/kb14.webp"
 },
 {
  "page": 15,
  "word": "fünfzehn",
  "side": "odd",
  "topic": "Kurz und klar",
  "tasks": [],
  "img": "assets/kap7_v2/bg/kb15.webp"
 }
];
  const ubPages = [
 {
  "page": 78,
  "word": "achtundsiebzig",
  "side": "even",
  "topic": "Ganz schön mobil",
  "tasks": [
   "ub_1",
   "ub_2",
   "ub_3a"
  ],
  "img": "assets/kap7_v2/bg/ub78.webp"
 },
 {
  "page": 79,
  "word": "neunundsiebzig",
  "side": "odd",
  "topic": "Ganz schön mobil",
  "tasks": [
   "ub_3b",
   "ub_3c",
   "ub_4a",
   "ub_4b"
  ],
  "img": "assets/kap7_v2/bg/ub79.webp"
 },
 {
  "page": 80,
  "word": "achtzig",
  "side": "even",
  "topic": "Unterwegs · Informationen erfragen",
  "tasks": [
   "ub_4c",
   "ub_4d",
   "ub_5a",
   "ub_5b"
  ],
  "img": "assets/kap7_v2/bg/ub80.webp"
 },
 {
  "page": 81,
  "word": "einundachtzig",
  "side": "odd",
  "topic": "Flexibel durch die Stadt",
  "tasks": [
   "ub_6a",
   "ub_6b",
   "ub_7"
  ],
  "img": "assets/kap7_v2/bg/ub81.webp"
 },
 {
  "page": 82,
  "word": "zweiundachtzig",
  "side": "even",
  "topic": "So findest du zu mir",
  "tasks": [
   "ub_8a",
   "ub_8b"
  ],
  "img": "assets/kap7_v2/bg/ub82.webp"
 },
 {
  "page": 83,
  "word": "dreiundachtzig",
  "side": "odd",
  "topic": "So findest du zu mir",
  "tasks": [
   "ub_8c",
   "ub_8d",
   "ub_8e",
   "ub_8f"
  ],
  "img": "assets/kap7_v2/bg/ub83.webp"
 },
 {
  "page": 84,
  "word": "vierundachtzig",
  "side": "even",
  "topic": "Aussprache · Durch die Stadt",
  "tasks": [
   "ub_9a",
   "ub_9b",
   "ub_9c",
   "ub_10a",
   "ub_10b"
  ],
  "img": "assets/kap7_v2/bg/ub84.webp"
 },
 {
  "page": 85,
  "word": "fünfundachtzig",
  "side": "odd",
  "topic": "Der Weg zur Arbeit in D-A-CH",
  "tasks": [
   "ub_10c",
   "ub_10d",
   "ub_11a",
   "ub_11b"
  ],
  "img": "assets/kap7_v2/bg/ub85.webp"
 },
 {
  "page": 86,
  "word": "sechsundachtzig",
  "side": "even",
  "topic": "Grafik · Zug-Geschichten",
  "tasks": [
   "ub_12",
   "ub_13"
  ],
  "img": "assets/kap7_v2/bg/ub86.webp"
 },
 {
  "page": 87,
  "word": "siebenundachtzig",
  "side": "odd",
  "topic": "Das kann ich nach Kapitel 7",
  "tasks": [
   "ub_r1",
   "ub_r2",
   "ub_r3"
  ],
  "img": "assets/kap7_v2/bg/ub87.webp"
 },
 {
  "page": 88,
  "word": "achtundachtzig",
  "side": "even",
  "topic": "Lernwortschatz",
  "tasks": [],
  "img": "assets/kap7_v2/bg/ub88.webp"
 },
 {
  "page": 89,
  "word": "neunundachtzig",
  "side": "odd",
  "topic": "Lernwortschatz",
  "tasks": [
   "ub_lws"
  ],
  "img": "assets/kap7_v2/bg/ub89.webp"
 }
];
  window.BOOK_CHAPTER_DATA = {
    config: CHAPTER_CONFIG, audioTracks: AUDIO_TRACKS, videoScenes: VIDEO_SCENES,
    grammarCards: GRAMMAR_CARDS, redemittelCards: REDEMITTEL_CARDS, modules: MODULES,
    tasksById, allTasks, vocabData: VOCAB_DATA, onlineExercises: ONLINE_EXERCISES,
    extraMedia: EXTRA_MEDIA, kbPages, ubPages
  };
})();
