/* Netzwerk neu A2 · Kapitel 8 "Gelernt ist gelernt!" — chapter data (v2 engine). Same task ids and storage key as the classic "Kapitel 8.html". */
(() => {
  "use strict";
  const CHAPTER_CONFIG = {
 "nr": 8,
 "title": "Gelernt ist gelernt!",
 "storageKey": "netzwerk_interactive_kap8_v1",
 "backupName": "netzwerk_neu_a2_kapitel8_backup.json",
 "mediaSubtitle": "9 Kursbuch-Tracks, 4 Übungsbuch-Tracks (mit offiziellen Transkripten), die Video-Szenen 20 bis 22 der Netzwerk-WG und Phonetik-Clip 3",
 "kbAudioTitle": "Kursbuch Audio-Tracks (KB 2.10 – 2.18)",
 "kbAudioSub": "Original Klett Audios · offizielle Transkripte",
 "ubAudioTitle": "Übungsbuch Audio-Tracks (ÜB 2.10 – 2.13)",
 "ubAudioSub": "Original Klett Audios · offizielle Transkripte",
 "videoTitle": "Die Netzwerk-WG · Video-Szenen 20 bis 22 (KB S. 24)",
 "kkSub": "Redemittel und Grammatik aus Kursbuch S. 25 und Übungsbuch R1–R3 (S. 99) auf einen Blick",
 "vocabSub": "Offizielle Wortliste (ÜB Lernwortschatz S. 100–101)",
 "canDoItems": [
  {
   "id": "c1",
   "txt": "Ich kann über eigene Lernerfahrungen sprechen und einen Chat über Lernen verstehen (KB 1–2; ÜB 1–2, R1)."
  },
  {
   "id": "c2",
   "txt": "Ich kann Lernprobleme verstehen und beschreiben sowie passende Ratschläge mit „sollte“ (Konjunktiv II) und Imperativ geben (KB 3–5; ÜB 3–5, R2)."
  },
  {
   "id": "c3",
   "txt": "Ich kann Berichte über den Berufsalltag mit Sprache verstehen (KB 6; ÜB 6, R3)."
  },
  {
   "id": "c4",
   "txt": "Ich kann mit „Was für ein/e?“ detaillierte Informationen erfragen und darauf antworten sowie b, d, g am Wortende richtig aussprechen (KB 7–8; ÜB 7–8)."
  },
  {
   "id": "c5",
   "txt": "Ich kann Texte und ein Interview zu sozialen Projekten („Voneinander lernen“) verstehen und darüber berichten (KB 9; ÜB 9)."
  },
  {
   "id": "c6",
   "txt": "Ich kann eine kurze Präsentation mit Einleitung, Hauptteil und Schluss verstehen, vorbereiten und halten (KB 10–14; ÜB 10–11)."
  }
 ],
 "coverTopic": "Auftakt: Gelernt ist gelernt!",
 "pageImages": true,
 "specialPages": {
  "kurzKlar": {
   "src": "KB",
   "page": 25
  },
  "rueckblick": {
   "src": "UB",
   "page": 99
  },
  "lernwortschatz": {
   "src": "UB",
   "pages": [
    100,
    101
   ]
  }
 }
};
  const AUDIO_TRACKS = {
 "kb_2_10": {
  "id": "kb_2_10",
  "code": "KB 2.10",
  "title": "Finn Steger lernt schwimmen (KB 1c)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-010.mp3",
  "transcript": [
   {
    "sp": "Finn Steger",
    "txt": "Ich kann gut schwimmen, ich schwimme super schnell. Ulli hat mir Schwimmen gezeigt. Ulli ist die Mama von meiner Freundin Clara. Ich wollte so gut schwimmen wie Clara."
   },
   {
    "sp": "Finn Steger",
    "txt": "Ich habe es zuerst mit Papa probiert. Das hat keinen Spaß gemacht, aber mit Ulli habe ich Spaß im Wasser. Sie hat mir gezeigt, wie es geht."
   },
   {
    "sp": "Finn Steger",
    "txt": "Am Anfang wollte ich nicht ins Wasser springen, ich hatte ein bisschen Angst. Aber dann habe ich es einfach so wie Clara gemacht. Clara springt auch immer ins Wasser."
   },
   {
    "sp": "Finn Steger",
    "txt": "Es ist total leicht und ich kann es jetzt echt gut."
   }
  ],
  "source": "KB",
  "dur": "00:41"
 },
 "kb_2_11": {
  "id": "kb_2_11",
  "code": "KB 2.11",
  "title": "Moritz Ambach lernt Chinesisch (KB 1c)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-011.mp3",
  "transcript": [
   {
    "sp": "Moritz Ambach",
    "txt": "Vor fünf Jahren war ich beruflich in China und weil mich das Land so fasziniert hat, wollte ich unbedingt Chinesisch lernen."
   },
   {
    "sp": "Moritz Ambach",
    "txt": "Zuerst habe ich allein gelernt, also mit so einem Computerprogramm. Das war aber absolut nichts für mich, so allein vor dem Computer ohne Lehrer und andere Leute."
   },
   {
    "sp": "Moritz Ambach",
    "txt": "Also habe ich einen Kurs gemacht. Und dann noch einen und noch einen. Jetzt mache ich den zehnten Kurs."
   },
   {
    "sp": "Moritz Ambach",
    "txt": "Es macht Spaß, aber es ist nicht leicht, besonders die Aussprache und die Schrift natürlich. Da heißt es: üben, üben, üben …"
   }
  ],
  "source": "KB",
  "dur": "00:48"
 },
 "kb_2_12": {
  "id": "kb_2_12",
  "code": "KB 2.12",
  "title": "Miriam Polat und der Gemeinschaftsgarten (KB 1c)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-012.mp3",
  "transcript": [
   {
    "sp": "Miriam Polat",
    "txt": "Ich wollte schon immer einen Garten haben. Vor drei Jahren sind wir in dieses Viertel gezogen und da gibt es die „Gartenfreunde“, also einen Gemeinschaftsgarten."
   },
   {
    "sp": "Miriam Polat",
    "txt": "Alle Mitglieder pflanzen und pflegen einen Teil gemeinsam und alle haben auch einen kleinen Teil für sich allein."
   },
   {
    "sp": "Miriam Polat",
    "txt": "Ich habe zuerst gedacht, das ist alles ganz leicht und habe einfach Blumen und Gemüse gepflanzt. Im ersten Jahr ist viel kaputt gegangen."
   },
   {
    "sp": "Miriam Polat",
    "txt": "Ich habe dann viel in Büchern gelesen und auch immer wieder die anderen gefragt."
   },
   {
    "sp": "Miriam Polat",
    "txt": "Im zweiten Jahr war es dann schon besser und jetzt sieht mein Gartenteil ziemlich gut aus."
   }
  ],
  "source": "KB",
  "dur": "00:42"
 },
 "kb_2_13": {
  "id": "kb_2_13",
  "code": "KB 2.13",
  "title": "Gut gesagt: Ich verstehe das nicht. (KB 3b)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-013.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Oh je! Ich kapier das nicht!"
   },
   {
    "sp": "●",
    "txt": "Ich check’s nicht! Kannst du es mir noch mal erklären?"
   },
   {
    "sp": "△",
    "txt": "Ich blick’s nicht! Ich lerne besser morgen weiter."
   }
  ],
  "source": "KB",
  "dur": "00:24"
 },
 "kb_2_14": {
  "id": "kb_2_14",
  "code": "KB 2.14",
  "title": "Ein Interview mit Magdalena Duda (KB 7a)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-014.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Frau Duda, Sie sind freiberufliche Übersetzerin. Erzählen Sie doch mal von Ihrer Arbeit. Was für Aufträge gibt es da?"
   },
   {
    "sp": "●",
    "txt": "Ich bekomme ganz unterschiedliche Aufträge. Mal übersetze ich Dokumente für Behörden, mal Verträge für Firmen, mal Werbetexte. Das ist wirklich sehr unterschiedlich."
   },
   {
    "sp": "○",
    "txt": "Welche Aufträge machen Ihnen denn am meisten Spaß?"
   },
   {
    "sp": "●",
    "txt": "Filme. Ich habe gerade die Übersetzung von einem Kinderfilm fertig gemacht. Der ist wirklich süß!"
   },
   {
    "sp": "○",
    "txt": "Filme, das klingt ja interessant. Was für ein Filmprojekt möchten Sie denn gern mal übersetzen?"
   },
   {
    "sp": "●",
    "txt": "Einen Film mit meinem Lieblingsschauspieler. Bradley Cooper in einem lustigen Film mit viel Herz und Schmerz."
   },
   {
    "sp": "○",
    "txt": "Wenn wir schon bei Filmen sind: Welcher deutsche Film gefällt Ihnen denn am besten?"
   },
   {
    "sp": "●",
    "txt": "Das kann ich gar nicht so genau sagen, viele Filme sind gut. Vielleicht „Das Leben der Anderen“. Den habe ich öfter gesehen."
   },
   {
    "sp": "○",
    "txt": "Und wie lange dauert es, wenn Sie einen Film übersetzen? Mit was für einem Film sind Sie am schnellsten fertig?"
   },
   {
    "sp": "●",
    "txt": "Am schnellsten? Ganz einfach: ein Stummfilm, ganz ohne Worte. Nein, im Ernst: Wenn eine Übersetzung gut werden soll, dann braucht man Zeit. Schnell ist nicht immer auch gut."
   }
  ],
  "source": "KB",
  "dur": "01:28"
 },
 "kb_2_15": {
  "id": "kb_2_15",
  "code": "KB 2.15",
  "title": "Aussprache: b, d und g am Wortende (KB 8a)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-015.mp3",
  "transcript": [
   {
    "sp": "1a",
    "txt": "Ich habe einen neuen Auftrag."
   },
   {
    "sp": "1b",
    "txt": "Ich hatte schon viele Aufträge."
   },
   {
    "sp": "2a",
    "txt": "Das war ein schöner Tag."
   },
   {
    "sp": "2b",
    "txt": "Ich wünsche dir schöne Tage."
   },
   {
    "sp": "3a",
    "txt": "Benno ist ein guter Freund."
   },
   {
    "sp": "3b",
    "txt": "Ich besuche meine Freunde."
   },
   {
    "sp": "4a",
    "txt": "Kommst du heute Abend?"
   },
   {
    "sp": "4b",
    "txt": "Ich mag die warmen Abende im Sommer."
   },
   {
    "sp": "5a",
    "txt": "Wo warst du im Urlaub?"
   },
   {
    "sp": "5b",
    "txt": "Die Urlaube am Meer waren immer schön."
   },
   {
    "sp": "6a",
    "txt": "„machen“ ist ein wichtiges Verb."
   },
   {
    "sp": "6b",
    "txt": "Sie hat heute viele neue Verben gelernt."
   }
  ],
  "source": "KB",
  "dur": "01:15"
 },
 "kb_2_16": {
  "id": "kb_2_16",
  "code": "KB 2.16",
  "title": "Aussprache: Sätze nachsprechen (KB 8c)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-016.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Der letzte Arbeitstag! Heute Abend beginnt der Urlaub!"
   },
   {
    "sp": "2.",
    "txt": "Komm am Montag und unterschreib den Vertrag."
   },
   {
    "sp": "3.",
    "txt": "Bleib doch noch und hilf mir."
   },
   {
    "sp": "4.",
    "txt": "Gib mir bitte mehr Zeit für den Auftrag."
   }
  ],
  "source": "KB",
  "dur": "00:29"
 },
 "kb_2_17": {
  "id": "kb_2_17",
  "code": "KB 2.17",
  "title": "Interview über das Projekt „Repair-Café“ (KB 9c–d)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-017.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Schönen Nachmittag, liebe Hörerinnen und Hörer. Ich begrüße Sie zur heutigen Sendung „In unserer Stadt“. Ich habe heute einen Gast: Andreas Stamm vom Verein „Nachbarn für Nachbarn“."
   },
   {
    "sp": "●",
    "txt": "Guten Tag!"
   },
   {
    "sp": "○",
    "txt": "Herr Stamm, was machen Sie denn im Verein?"
   },
   {
    "sp": "●",
    "txt": "Also, bei „Nachbarn für Nachbarn” gibt es viele Projekte, eigentlich für jedes Alter und viele unterschiedliche Interessen. Ich bin im Repair-Café aktiv."
   },
   {
    "sp": "●",
    "txt": "Ich organisiere die Treffen dort und helfe auch bei den Reparaturen."
   },
   {
    "sp": "○",
    "txt": "Und was ist das genau, ein Repair-Café?"
   },
   {
    "sp": "●",
    "txt": "Also, das ist ein super Projekt. Wie viele Geräte haben Sie denn zum Beispiel zu Hause, die ein bisschen kaputt sind und die Sie eigentlich wegwerfen wollen?"
   },
   {
    "sp": "○",
    "txt": "Äh, also, ich weiß nicht genau, aber im Moment ist meine Kaffeemaschine kaputt und …"
   },
   {
    "sp": "●",
    "txt": "Ja, sehen Sie. Und Sie haben eben nie gelernt, wie man sie reparieren kann."
   },
   {
    "sp": "●",
    "txt": "Wenn Sie in unserem Viertel wohnen, können Sie Ihre Kaffeemaschine zu uns bringen und wir reparieren sie dann – entweder mit Ihnen zusammen oder auch alleine."
   },
   {
    "sp": "○",
    "txt": "Das ist ja toll! Und was kostet das dann?"
   },
   {
    "sp": "●",
    "txt": "Die Reparatur selbst kostet nichts. Wenn wir Material dafür brauchen und bestellen, dann müssen Sie das natürlich zahlen. Aber das besprechen wir dann alles gemeinsam."
   },
   {
    "sp": "○",
    "txt": "Klingt super! Kann man denn alles reparieren?"
   },
   {
    "sp": "●",
    "txt": "Nein, leider nicht. Aber wir versuchen fast alles. Wenn wir etwas wirklich nicht reparieren können, dann helfen wir bei der Wahl von einem neuen Gerät."
   },
   {
    "sp": "○",
    "txt": "Das ist ein toller Service. Wer kann denn alles bei Ihnen mitmachen?"
   },
   {
    "sp": "●",
    "txt": "Im Prinzip jeder. Sie sagen uns, was Sie gut können, und wir kontaktieren Sie dann, wenn wir Ihre Hilfe brauchen."
   },
   {
    "sp": "○",
    "txt": "Und kann man bei Ihnen auch lernen, wie man etwas repariert?"
   },
   {
    "sp": "●",
    "txt": "Auf alle Fälle. Wir erklären gern alles und freuen uns über interessierte Nachbarn. Egal, ob Sie Hilfe brauchen oder anbieten: Auf unserer Webseite stehen immer alle Infos."
   },
   {
    "sp": "○",
    "txt": "Dann habe ich noch eine ganz praktische Frage: Wo ist eigentlich das Café?"
   },
   {
    "sp": "●",
    "txt": "Das Café ist neben der Sporthalle. Kommen Sie einfach am Dienstag oder Freitag zwischen 17 und 20 Uhr vorbei!"
   },
   {
    "sp": "○",
    "txt": "Das klingt toll! Vielen Dank, dass Sie in der Sendung waren."
   },
   {
    "sp": "●",
    "txt": "Gern. Danke, es hat Spaß gemacht."
   },
   {
    "sp": "○",
    "txt": "Jetzt machen wir eine kurze Pause, dann geht es gleich weiter mit unserem …"
   }
  ],
  "source": "KB",
  "dur": "03:03"
 },
 "kb_2_18": {
  "id": "kb_2_18",
  "code": "KB 2.18",
  "title": "Präsentation zum Projekt „Lernkoffer“ (KB 10a)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-018.mp3",
  "transcript": [
   {
    "sp": "Sprecher",
    "txt": "Hallo, ich möchte euch heute ein Projekt vorstellen. Ich habe das Projekt „Lernkoffer“ gewählt, weil es mir gut gefällt und weil ein Freund von mir aktiv mitmacht."
   },
   {
    "sp": "Sprecher",
    "txt": "Nun, was ist das genau, das Projekt „Lernkoffer“? Freiwillige Erwachsene helfen Schülern und Schülerinnen mit ihrem speziellen Lernkoffer beim Lernen."
   },
   {
    "sp": "Sprecher",
    "txt": "Ich möchte drei wichtige Punkte von „Lernkoffer” vorstellen. Zuerst stelle ich euch das Projekt vor und erkläre, wie es funktioniert."
   },
   {
    "sp": "Sprecher",
    "txt": "Dann spreche ich über die Gründe, warum es das Projekt gibt, und meine Meinung dazu."
   },
   {
    "sp": "Sprecher",
    "txt": "Zum ersten Punkt: Das Projekt funktioniert so: Zusammen mit Schulen haben Freiwillige Lernkoffer für verschiedene Klassen zusammengestellt."
   },
   {
    "sp": "Sprecher",
    "txt": "Die Freiwilligen nehmen zuerst an einem Wochenendkurs teil, dann können sie mit dem Lernkoffer in die Schulen gehen."
   },
   {
    "sp": "Sprecher",
    "txt": "Dort helfen sie am Nachmittag Schülern in kleinen Gruppen. Die Schüler können sich vormittags für die Gruppenarbeit anmelden."
   },
   {
    "sp": "Sprecher",
    "txt": "Ich gebe euch ein Beispiel: Eine Schülerin war krank und versteht jetzt das Thema im Unterricht nicht."
   },
   {
    "sp": "Sprecher",
    "txt": "Der Lehrer hat keine Zeit, ihr alles noch mal zu erklären – der oder die Freiwillige aber schon!"
   },
   {
    "sp": "Sprecher",
    "txt": "Der zweite Punkt: Warum gibt es das Projekt? Oft sind die Klassen zu groß und der Lehrer oder die Lehrerin kann nicht immer alles so erklären, dass alle es verstehen."
   },
   {
    "sp": "Sprecher",
    "txt": "Die Freiwilligen unterstützen also die Lehrenden in ihrer Arbeit und erklären am Nachmittag alles noch mal in Ruhe."
   },
   {
    "sp": "Sprecher",
    "txt": "So bekommen die Schüler und Schülerinnen mehr Zeit zum Lernen und können bei Schwierigkeiten nachfragen. Das ist sehr nützlich und macht allen Spaß."
   },
   {
    "sp": "Sprecher",
    "txt": "Und zum dritten Punkt: Was ist wichtig? Die Lehrenden und Freiwilligen sprechen regelmäßig miteinander."
   },
   {
    "sp": "Sprecher",
    "txt": "Ich finde diese Gespräche wichtig, denn nur so kann die Arbeit im Projekt erfolgreich sein. Die Schüler und Schülerinnen finden es auf alle Fälle toll."
   },
   {
    "sp": "Sprecher",
    "txt": "Mir gefällt besonders, dass im Projekt „Lernkoffer“ die schwächeren Schüler und Schülerinnen schnell Hilfe bekommen und wieder mehr Spaß in der Schule haben."
   },
   {
    "sp": "Sprecher",
    "txt": "Was kann noch wichtiger sein? Also, kurz gesagt: Das Projekt hilft Schülern und Lehrern und ich hoffe, dass es das Projekt noch viele Jahre lang gibt. Vielen Dank!"
   },
   {
    "sp": "Sprecher",
    "txt": "Habt ihr noch Fragen?"
   }
  ],
  "source": "KB",
  "dur": "02:37"
 },
 "ub_2_10": {
  "id": "ub_2_10",
  "code": "ÜB 2.10",
  "title": "Radiosendung: Was macht euch Stress? (ÜB 4b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-010.mp3",
  "transcript": [
   {
    "sp": "Moderation (○)",
    "txt": "… und ich begrüße Sie wieder bei Radio 93.3 zu unserer täglichen Umfrage."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Der Sommer ist da, die Studierenden stehen kurz vor den Semesterferien – und wir haben sie gefragt: Was macht euch Stress?"
   },
   {
    "sp": "Moderation (○)",
    "txt": "Als Erstes sprechen wir mit Claudio von der Technischen Universität Berlin. Hallo Claudio."
   },
   {
    "sp": "Claudio (●)",
    "txt": "Hallo, also, ich habe nächste Woche Zwischenprüfungen und ich bin total im Stress. Ich kann nachts schon nicht mehr schlafen."
   },
   {
    "sp": "Claudio (●)",
    "txt": "Besonders schlimm finde ich, dass wir so viele Prüfungen auf einmal haben. Nächste Woche habe ich drei Prüfungen und dann noch mal zwei."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Das klingt wirklich anstrengend. Bist du denn gut vorbereitet?"
   },
   {
    "sp": "Claudio (●)",
    "txt": "Ich glaube schon, aber ich bin immer ziemlich nervös."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Dann viel Erfolg, Claudio, du schaffst das schon! Und unsere nächste Anruferin ist Romy. Hallo Romy."
   },
   {
    "sp": "Romy (△)",
    "txt": "Hallo, ja, hier ist Romy aus Rostock. Also, ich habe nächste Woche eine schwierige mündliche Prüfung und ich habe total Angst vor mündlichen Prüfungen."
   },
   {
    "sp": "Romy (△)",
    "txt": "Wenn ich Zeit zum Denken und Schreiben habe, dann habe ich kein Problem. Aber in der mündlichen Prüfung muss man die Antwort sofort wissen."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Du hast also Angst davor, dass dir die Antwort nicht gleich einfällt."
   },
   {
    "sp": "Romy (△)",
    "txt": "Genau, und dann werde ich nur noch nervöser."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Immer cool bleiben, Romy. Du schaffst das bestimmt! Vor dem nächsten Lied nehmen wir noch Giorgios dran. Giorgios, was ist dein Problem?"
   },
   {
    "sp": "Giorgios (□)",
    "txt": "Mein Problem ist, dass ich im letzten halben Jahr viel gejobbt habe und deshalb oft nicht in den Kursen war. Da fehlt mir jetzt natürlich der Stoff."
   },
   {
    "sp": "Giorgios (□)",
    "txt": "Wenn ich dann im Kurs bin, blicke ich es oft einfach nicht. Ich lerne viel, aber vielleicht reicht das nicht."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Können dir denn die anderen Studenten nicht helfen?"
   },
   {
    "sp": "Giorgios (□)",
    "txt": "Hm, ich weiß nicht. Ich glaube, dass die oft auch nicht alles verstehen. Aber wahrscheinlich doch mehr als ich!"
   },
   {
    "sp": "Moderation (○)",
    "txt": "Na ja, ich hoffe jedenfalls, dass ihr trotzdem alle die Prüfungen gut schafft und danach in den Ferien ausruhen könnt. Jetzt hören wir aber erst mal Musik und dann geht es …"
   }
  ],
  "source": "UB",
  "dur": "02:19"
 },
 "ub_2_11": {
  "id": "ub_2_11",
  "code": "ÜB 2.11",
  "title": "Radio-Interview zum Tag der Sprachen (ÜB 6b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-011.mp3",
  "transcript": [
   {
    "sp": "Moderation (○)",
    "txt": "Schönen guten Morgen hier bei unserer Sendung. Heute ist der internationale Tag der Sprachen."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Und ich freue mich sehr, dass ich heute zwei Gäste hier bei mir im Studio habe. Beide haben interessante Berufe im Bereich „Sprache“."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Bei mir im Studio sind Mira Devi und Jonas Wellmann. Vielen Dank fürs Kommen!"
   },
   {
    "sp": "Wellmann / Devi",
    "txt": "Hallo. / Guten Tag."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Frau Devi, was bedeutet Sprache in Ihrem Beruf?"
   },
   {
    "sp": "Mira Devi (△)",
    "txt": "Also, ich arbeite eigentlich den ganzen Tag mit Sprache: Ich lese Texte und Artikel, ich höre viel Radio und bin auch viel im Internet. Ich bin nämlich Journalistin."
   },
   {
    "sp": "Mira Devi (△)",
    "txt": "Ich schreibe für ein Politikprogramm im Fernsehen und suche ständig nach Informationen und Nachrichten."
   },
   {
    "sp": "Mira Devi (△)",
    "txt": "Meine Themen sind „Politik“ und manchmal mache ich auch etwas zu „Wirtschaft“."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Das klingt interessant. Aber sitzen Sie dann den ganzen Tag vor dem Computer?"
   },
   {
    "sp": "Mira Devi (△)",
    "txt": "Nein, nein, ich arbeite natürlich am Computer, aber ich bin auch oft unterwegs."
   },
   {
    "sp": "Mira Devi (△)",
    "txt": "Ich mache viele Interviews, gehe zu Veranstaltungen, telefoniere mit Menschen oder bespreche etwas mit meinen Kollegen."
   },
   {
    "sp": "Mira Devi (△)",
    "txt": "Das mache ich meistens auf Deutsch und manchmal auch auf Englisch. Leider kann ich keine anderen Sprachen so gut, aber es gibt ja auch tolle Programme zum Übersetzen."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Das stimmt! Herr Wellmann, was ist denn Ihr Beruf?"
   },
   {
    "sp": "Jonas Wellmann (●)",
    "txt": "Ich bin Flugbegleiter und fliege heute noch nach Mailand."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Mailand, wie schön! Das klingt ja nach einem interessanten Beruf. Erzählen Sie mal. Welche Sprachen brauchen Sie denn bei Ihrer Arbeit?"
   },
   {
    "sp": "Jonas Wellmann (●)",
    "txt": "Also, ich spreche Deutsch, Englisch, Spanisch und ein bisschen Italienisch. Ohne Englisch geht gar nichts. Und im Moment mache ich einen Russischkurs."
   },
   {
    "sp": "Jonas Wellmann (●)",
    "txt": "Viele unserer Fluggäste kommen aus Russland. Mein Beruf ist schon toll."
   },
   {
    "sp": "Jonas Wellmann (●)",
    "txt": "Also, es stimmt schon, was viele sagen: Er ist anstrengend, manchmal auch stressig, aber eben auch sehr interessant!"
   },
   {
    "sp": "Jonas Wellmann (●)",
    "txt": "Ich habe mit Menschen aus aller Welt zu tun, das gefällt mir sehr gut."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Ihre Arbeit macht Ihnen wohl wirklich Spaß. Aber gibt es denn auch etwas, das Ihnen an Ihren Berufen nicht gefällt? Frau Devi, wie ist das bei Ihnen?"
   },
   {
    "sp": "Mira Devi (△)",
    "txt": "Also, im Prinzip bin ich sehr zufrieden. Ich verdiene ganz gut und muss nur manchmal am Wochenende oder nachts arbeiten. Das passt schon."
   },
   {
    "sp": "Mira Devi (△)",
    "txt": "Ein Nachteil bei mir ist, dass ich viel unterwegs bin. Ich muss öfters nach Berlin oder Brüssel."
   },
   {
    "sp": "Mira Devi (△)",
    "txt": "Eigentlich ist das ja schön, aber für mich gerade nicht gut, denn ich habe Familie und meine kleine Tochter vermisse ich sehr, wenn ich unterwegs bin."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Was ist der Nachteil an Ihrem Beruf, Herr Wellmann?"
   },
   {
    "sp": "Jonas Wellmann (●)",
    "txt": "Das Gehalt passt bei mir auch und das viele Reisen ist für mich okay. Nachteile gibt es aber natürlich auch als Flugbegleiter."
   },
   {
    "sp": "Jonas Wellmann (●)",
    "txt": "Eigentlich gibt es zwei große Nachteile: Meine Arbeitszeiten sind ganz anders als die von meinen Freunden."
   },
   {
    "sp": "Jonas Wellmann (●)",
    "txt": "Oft bin ich mehrere Tage und auch am Wochenende unterwegs – immer dann, wenn meine Freunde Zeit haben und etwas mit mir unternehmen möchten."
   },
   {
    "sp": "Jonas Wellmann (●)",
    "txt": "Und das andere ist, dass ich überall in der Welt bin, aber ich kann mir selten etwas ansehen, weil ich keine Zeit dafür habe."
   },
   {
    "sp": "Jonas Wellmann (●)",
    "txt": "Ich sehe also wenig von den Städten und Ländern. Das finde ich besonders schade."
   }
  ],
  "source": "UB",
  "dur": "03:26"
 },
 "ub_2_12": {
  "id": "ub_2_12",
  "code": "ÜB 2.12",
  "title": "Aussprache: b, d, g am Wortende (ÜB 8a)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-012.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Hast du den spannenden Film über Finnland gesehen?"
   },
   {
    "sp": "2.",
    "txt": "Spannend? Ich mag Filme über andere Länder, aber das war nicht spannend."
   },
   {
    "sp": "3.",
    "txt": "Am Dienstag hab’ ich einen dringenden Auftrag bekommen."
   },
   {
    "sp": "4.",
    "txt": "Vor dem Urlaub ist immer alles dringend, aber dann hast du zehn Tage Pause von den Aufträgen."
   },
   {
    "sp": "5.",
    "txt": "Am Abend hab’ ich fast immer frei – das find’ ich an meinem Job super."
   },
   {
    "sp": "6.",
    "txt": "Manche Kollegen müssen auch an den Abenden und am Wochenende arbeiten."
   }
  ],
  "source": "UB",
  "dur": "00:58"
 },
 "ub_2_13": {
  "id": "ub_2_13",
  "code": "ÜB 2.13",
  "title": "Präsentation: Das Projekt „Vorleser“ (ÜB 10c)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-013.mp3",
  "transcript": [
   {
    "sp": "Sprecher",
    "txt": "Hallo, ich möchte euch das Projekt „Vorleser“ vorstellen. Das ist ein Projekt hier bei uns in der Stadt."
   },
   {
    "sp": "Sprecher",
    "txt": "Ich habe das Projekt gewählt, weil es mir gut gefällt und weil ein Freund von mir mitmacht."
   },
   {
    "sp": "Sprecher",
    "txt": "Nun, was ist das genau, das Projekt „Vorleser“? Zuerst spreche ich über das Projekt selbst, dann spreche ich über die Gründe, warum es das Projekt gibt."
   },
   {
    "sp": "Sprecher",
    "txt": "Zum ersten Punkt: Das Projekt ist ganz einfach: Junge Leute lesen alten Menschen ein- oder zweimal pro Woche eine Geschichte oder einen Text aus der Zeitung vor."
   },
   {
    "sp": "Sprecher",
    "txt": "Dann reden sie mit ihnen und erfahren etwas aus ihrer Welt. Mir gefällt besonders, dass beide Seiten sich so besser kennenlernen."
   },
   {
    "sp": "Sprecher",
    "txt": "Das Projekt gibt es seit fünf Jahren, weil man die Kommunikation zwischen Jung und Alt verbessern wollte."
   },
   {
    "sp": "Sprecher",
    "txt": "Kurz gesagt: „Vorleser“ heißt also nicht: Die Jungen unterhalten die Alten. Beide Seiten werden aktiv und hören der anderen Seite zu. Vielen Dank! Gibt es noch Fragen?"
   }
  ],
  "source": "UB",
  "dur": "01:10"
 }
};
  const VIDEO_SCENES = [
 {
  "id": "vid_20",
  "nr": 20,
  "title": "Luca lernt Griechisch.",
  "ref": "KB 12b",
  "lines": [
   {
    "sp": "Luca",
    "txt": "Begrüßungen … Okay. Kaliméra – Guten Morgen. Kalispéra – Guten Tag. Guten Abend – Kalispéra. Heizung – Kalorifér. Kaliméra. Kalispéra. Kaliníchta. Kaliníchta. Jassu."
   },
   {
    "sp": "Max",
    "txt": "Was machst du denn da?"
   }
  ],
  "src": "assets/videos/NWn_A2_Film_020_UT.mp4",
  "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1010toc20012-2&type=video&assetPage=24",
  "duration": "02:00"
 },
 {
  "id": "vid_21",
  "nr": 21,
  "title": "Die Präsentation",
  "ref": "KB 13a–b",
  "lines": [
   {
    "sp": "Max",
    "txt": "Hey Luca, das ist Fiona. Sie kommt aus Griechenland."
   },
   {
    "sp": "Luca",
    "txt": "Ah, kaliméra, Fiona."
   },
   {
    "sp": "Fiona",
    "txt": "Jassu, Luca."
   },
   {
    "sp": "Max",
    "txt": "Ich habe gesagt, dass wir mit ihr Deutsch üben."
   },
   {
    "sp": "Luca",
    "txt": "Super! Und du kannst mit mir Griechisch üben."
   },
   {
    "sp": "Fiona",
    "txt": "Klar, mache ich gern. Nächste Woche habe ich eine Präsentation im Deutschkurs. Helft ihr mir?"
   },
   {
    "sp": "Max",
    "txt": "Ja, klar. Und was ist das Thema?"
   },
   {
    "sp": "Fiona",
    "txt": "Ich soll etwas über Griechenland erzählen. Aber ich mag keine Präsentationen. So frei vor einer Gruppe zu sprechen, das finde ich schwer."
   },
   {
    "sp": "Max",
    "txt": "Ach, komm, wir helfen dir. Wir können das zusammen vorbereiten."
   },
   {
    "sp": "Luca",
    "txt": "Ich helfe auch gerne. Das lernst du bestimmt schnell. Wir können das gleich ausprobieren. Ich hab’ Zeit."
   },
   {
    "sp": "Fiona",
    "txt": "Sehr gerne."
   },
   {
    "sp": "Luca",
    "txt": "Ich habe eine Idee. Wir zeigen dir immer zwei Varianten und du sagst uns, welche dir besser gefällt und warum."
   },
   {
    "sp": "Fiona",
    "txt": "Super Idee! Hoffentlich kann ich das."
   },
   {
    "sp": "Max",
    "txt": "Okay, wir sind bereit. Wir haben ja jetzt kein Thema vorbereitet, deswegen erzählen wir einfach ein paar Sachen über München. Luca?"
   },
   {
    "sp": "Luca",
    "txt": "Hallo! Ich möchte euch heute etwas über München, meine Heimatstadt, erzählen. München ist heute die drittgrößte Stadt in Deutschland und über 850 Jahre alt."
   },
   {
    "sp": "Max",
    "txt": "Hallo! Ich möchte euch heute etwas über München, meine Heimatstadt, erzählen. München ist heute die drittgrößte Stadt in Deutschland und ist schon über 850 Jahre alt."
   },
   {
    "sp": "Fiona",
    "txt": "Luca hat das super gemacht. … Nein. Also, Max, das war echt gut. Bei Luca hat man eigentlich nichts verstanden und er hat auch so gestresst ausgesehen."
   },
   {
    "sp": "Fiona",
    "txt": "Bei dir war alles klar und ich finde es sehr gut, dass du uns angeschaut hast."
   },
   {
    "sp": "Max",
    "txt": "Danke für das Kompliment."
   }
  ],
  "src": "assets/videos/NWn_A2_Film_021_UT.mp4",
  "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1012toc20014-2&type=video&assetPage=24",
  "duration": "02:32"
 },
 {
  "id": "vid_22",
  "nr": 22,
  "title": "Machen wir weiter.",
  "ref": "KB 14b",
  "lines": [
   {
    "sp": "Max",
    "txt": "Machen wir weiter. München liegt im Süden Deutschlands und ist auch bei Touristen sehr beliebt. Jedes Jahr kommen über 5 Millionen Touristen nach München."
   },
   {
    "sp": "Luca",
    "txt": "München liegt … im Süden Deutschlands und ist … auch bei Touristen sehr … Dings … beliebt. Jedes Jahr ko… kommen über 5 Millionen Touristen nach München. So, was war jetzt besser?"
   }
  ],
  "src": "assets/videos/NWn_A2_Film_022_UT.mp4",
  "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1013toc20015-2&type=video&assetPage=24",
  "duration": "00:45"
 }
];
  const ONLINE_EXERCISES = [
 {
  "id": "ou_1",
  "nr": 1,
  "kbRef": "KB 1c",
  "kbPage": 17,
  "taskId": "kb_1c",
  "title": "Gelernt ist gelernt!",
  "instruction": "Hören Sie die drei Personen (KB 2.10–12) und wählen Sie die richtige Antwort.",
  "type": "select",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k08/",
  "items": [
   {
    "q": "1. Finn Steger hat schwimmen von seinem Vater gelernt.",
    "opts": [
     "richtig",
     "falsch"
    ],
    "ans": "falsch"
   },
   {
    "q": "2. Finn schwimmt genauso gut wie Clara.",
    "opts": [
     "richtig",
     "falsch"
    ],
    "ans": "falsch"
   },
   {
    "q": "3. Moritz Ambach lernt am liebsten in einer Gruppe.",
    "opts": [
     "richtig",
     "falsch"
    ],
    "ans": "richtig"
   },
   {
    "q": "4. Moritz findet die Aussprache schwierig.",
    "opts": [
     "richtig",
     "falsch"
    ],
    "ans": "richtig"
   },
   {
    "q": "5. Miriam Polat arbeitet zusammen mit anderen in einem Garten.",
    "opts": [
     "richtig",
     "falsch"
    ],
    "ans": "richtig"
   },
   {
    "q": "6. Miriam hatte schon immer Erfolg bei der Arbeit im Garten.",
    "opts": [
     "richtig",
     "falsch"
    ],
    "ans": "falsch"
   }
  ]
 },
 {
  "id": "ou_2",
  "nr": 2,
  "kbRef": "KB 4d",
  "kbPage": 19,
  "taskId": "kb_4c_4d",
  "title": "Ratschläge",
  "instruction": "Was sollte Herr Lehmann machen? Ordnen Sie zu. Zwei Ausdrücke sind zu viel.",
  "type": "select",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k08/",
  "items": [
   {
    "q": "1. Er sollte ___ machen.",
    "opts": [
     "beim Lernen das Handy",
     "die Aktivität",
     "eine Lerngruppe",
     "früh mit dem Lernen",
     "kleine Pausen",
     "nicht so spät ins Bett",
     "nicht so viel Kaffee",
     "ruhige Musik",
     "zusammen mit anderen"
    ],
    "ans": "kleine Pausen"
   },
   {
    "q": "2. Er sollte ___ trinken.",
    "opts": [
     "beim Lernen das Handy",
     "die Aktivität",
     "eine Lerngruppe",
     "früh mit dem Lernen",
     "kleine Pausen",
     "nicht so spät ins Bett",
     "nicht so viel Kaffee",
     "ruhige Musik",
     "zusammen mit anderen"
    ],
    "ans": "nicht so viel Kaffee"
   },
   {
    "q": "3. Er sollte ___ ausmachen.",
    "opts": [
     "beim Lernen das Handy",
     "die Aktivität",
     "eine Lerngruppe",
     "früh mit dem Lernen",
     "kleine Pausen",
     "nicht so spät ins Bett",
     "nicht so viel Kaffee",
     "ruhige Musik",
     "zusammen mit anderen"
    ],
    "ans": "beim Lernen das Handy"
   },
   {
    "q": "4. Er sollte ___ anfangen.",
    "opts": [
     "beim Lernen das Handy",
     "die Aktivität",
     "eine Lerngruppe",
     "früh mit dem Lernen",
     "kleine Pausen",
     "nicht so spät ins Bett",
     "nicht so viel Kaffee",
     "ruhige Musik",
     "zusammen mit anderen"
    ],
    "ans": "früh mit dem Lernen"
   },
   {
    "q": "5. Er sollte ___ gehen.",
    "opts": [
     "beim Lernen das Handy",
     "die Aktivität",
     "eine Lerngruppe",
     "früh mit dem Lernen",
     "kleine Pausen",
     "nicht so spät ins Bett",
     "nicht so viel Kaffee",
     "ruhige Musik",
     "zusammen mit anderen"
    ],
    "ans": "nicht so spät ins Bett"
   },
   {
    "q": "6. Er sollte ___ lernen.",
    "opts": [
     "beim Lernen das Handy",
     "die Aktivität",
     "eine Lerngruppe",
     "früh mit dem Lernen",
     "kleine Pausen",
     "nicht so spät ins Bett",
     "nicht so viel Kaffee",
     "ruhige Musik",
     "zusammen mit anderen"
    ],
    "ans": "zusammen mit anderen"
   },
   {
    "q": "7. Er sollte ___ hören.",
    "opts": [
     "beim Lernen das Handy",
     "die Aktivität",
     "eine Lerngruppe",
     "früh mit dem Lernen",
     "kleine Pausen",
     "nicht so spät ins Bett",
     "nicht so viel Kaffee",
     "ruhige Musik",
     "zusammen mit anderen"
    ],
    "ans": "ruhige Musik"
   }
  ]
 },
 {
  "id": "ou_3",
  "nr": 3,
  "kbRef": "KB 7b",
  "kbPage": 21,
  "taskId": "kb_7b",
  "title": "Was für ein/e?",
  "instruction": "Ergänzen Sie die Sätze.",
  "type": "select",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k08/",
  "items": [
   {
    "q": "1. ○ Mit ___ App machst du Sport? ● Mit der Yoga-App „Namaste“.",
    "opts": [
     "Was für",
     "Was für ein",
     "Was für eine",
     "was für einem",
     "Was für einen",
     "was für einer"
    ],
    "ans": "was für einer"
   },
   {
    "q": "2. ○ ___ Fahrrad wünschst du dir? ● Ein Mountainbike.",
    "opts": [
     "Was für",
     "Was für ein",
     "Was für eine",
     "was für einem",
     "Was für einen",
     "was für einer"
    ],
    "ans": "Was für ein"
   },
   {
    "q": "3. ○ ___ Filme siehst du gern? ● Ich sehe gern Thriller.",
    "opts": [
     "Was für",
     "Was für ein",
     "Was für eine",
     "was für einem",
     "Was für einen",
     "was für einer"
    ],
    "ans": "Was für"
   },
   {
    "q": "4. ○ Mit ___ Buch lernst du Deutsch? ● Mit „Netzwerk neu“ natürlich.",
    "opts": [
     "Was für",
     "Was für ein",
     "Was für eine",
     "was für einem",
     "Was für einen",
     "was für einer"
    ],
    "ans": "was für einem"
   },
   {
    "q": "5. ○ ___ Computer kaufst du dir? ● Ich kaufe mir einen Laptop.",
    "opts": [
     "Was für",
     "Was für ein",
     "Was für eine",
     "was für einem",
     "Was für einen",
     "was für einer"
    ],
    "ans": "Was für einen"
   },
   {
    "q": "6. ○ ___ Haarfarbe steht mir? ● Ich finde, schwarz steht dir super.",
    "opts": [
     "Was für",
     "Was für ein",
     "Was für eine",
     "was für einem",
     "Was für einen",
     "was für einer"
    ],
    "ans": "Was für eine"
   }
  ]
 },
 {
  "id": "ou_4",
  "nr": 4,
  "kbRef": "KB 10b",
  "kbPage": 23,
  "taskId": "kb_10b",
  "title": "Präsentation",
  "instruction": "Ordnen Sie die Redemittel den Teilen einer Präsentation zu.",
  "type": "classify",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k08/",
  "options": [
   "Einleitung",
   "Hauptteil",
   "Schluss"
  ],
  "optionLabels": {
   "Einleitung": "Einleitung",
   "Hauptteil": "Hauptteil",
   "Schluss": "Schluss"
  },
  "items": [
   {
    "txt": "1. Mein Thema ist …",
    "ans": "Einleitung"
   },
   {
    "txt": "2. Mir gefällt besonders, dass …",
    "ans": "Hauptteil"
   },
   {
    "txt": "3. Ich möchte Ihnen … vorstellen: …",
    "ans": "Einleitung"
   },
   {
    "txt": "4. Vielen Dank.",
    "ans": "Schluss"
   },
   {
    "txt": "5. Kurz gesagt: …",
    "ans": "Schluss"
   },
   {
    "txt": "6. Haben Sie Fragen?",
    "ans": "Schluss"
   },
   {
    "txt": "7. Zum ersten Punkt: …",
    "ans": "Hauptteil"
   },
   {
    "txt": "8. Ich gebe Ihnen ein Beispiel: …",
    "ans": "Hauptteil"
   },
   {
    "txt": "9. Ich finde wichtig, dass …",
    "ans": "Hauptteil"
   },
   {
    "txt": "10. Ich habe das Thema … gewählt, weil …",
    "ans": "Einleitung"
   },
   {
    "txt": "11. Gibt es noch Fragen?",
    "ans": "Schluss"
   },
   {
    "txt": "12. Zuerst spreche ich über …, dann über …",
    "ans": "Einleitung"
   }
  ]
 }
];
  const EXTRA_MEDIA = {
 "clipsOverview": [
  {
   "label": "Video 20",
   "title": "Luca lernt Griechisch",
   "kbRef": "KB 12b",
   "src": "KB",
   "page": 24,
   "vidId": "vid_20",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1010toc20012-2&type=video&assetPage=24",
   "duration": "02:00"
  },
  {
   "label": "Video 21",
   "title": "Die Präsentation",
   "kbRef": "KB 13a–b",
   "src": "KB",
   "page": 24,
   "vidId": "vid_21",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1012toc20014-2&type=video&assetPage=24",
   "duration": "02:32"
  },
  {
   "label": "Video 22",
   "title": "Machen wir weiter",
   "kbRef": "KB 14b",
   "src": "KB",
   "page": 24,
   "vidId": "vid_22",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1013toc20015-2&type=video&assetPage=24",
   "duration": "00:45"
  },
  {
   "label": "Phonetik-Clip 03",
   "title": "b, d und g am Wortende",
   "kbRef": "KB 8a",
   "src": "KB",
   "page": 21,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1031toc20033&type=video&assetPage=21"
  }
 ],
 "wortschatzModules": [
  {
   "id": "ws8_16",
   "title": "Wortschatz üben · KB 1b",
   "detail": "Klett Flipquiz auf Allango",
   "src": "KB",
   "page": 16,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1923toc20038&type=html&assetPage=16"
  },
  {
   "id": "ws8_92",
   "title": "Wortschatz üben · ÜB 4a",
   "detail": "Klett Flipquiz auf Allango",
   "src": "UB",
   "page": 92,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1933toc20048&type=html&assetPage=92"
  }
 ],
 "klettDecks": []
};
  const GRAMMAR_CARDS = {
 "g_sollte": {
  "id": "g_sollte",
  "title": "1. Konjunktiv II: sollte (Ratschläge)",
  "subtitle": "KB S. 19 und 25 — Formen, Satzklammer und Imperativ",
  "headers": [
   "Person",
   "Form von sollte",
   "Beispielsatz"
  ],
  "rows": [
   [
    "ich",
    "sollte",
    "Ich sollte nicht mehr so spät am Abend lernen."
   ],
   [
    "du",
    "solltest",
    "Du solltest viel Wasser trinken."
   ],
   [
    "er / es / sie / man",
    "sollte",
    "Man sollte auch Freizeit einplanen."
   ],
   [
    "wir",
    "sollten",
    "Wir sollten einen Lernplan machen."
   ],
   [
    "ihr",
    "solltet",
    "Ihr solltet zusammen lernen."
   ],
   [
    "sie / Sie",
    "sollten",
    "Sie sollten unbedingt Pausen machen."
   ]
  ],
  "notes": [
   "Die Formen von „sollte“ im Konjunktiv II sind genauso wie die Formen im Präteritum.",
   "Satzklammer: sollte (Modalverb auf Position 2) + … + Infinitiv am Satzende.",
   "Ratschläge kann man auch im Imperativ formulieren: „Mach mal Pause!“, „Trink viel Wasser!“ oder mit „könnte“ / „würde“."
  ],
  "anhang": [
   {
    "page": 164,
    "img": "assets/kap8_v2/anhang/Anhang_S164.webp"
   }
  ]
 },
 "g_was_fuer_ein": {
  "id": "g_was_fuer_ein",
  "title": "2. Interrogativartikel: Was für ein/e?",
  "subtitle": "KB S. 21 und 25 — Nominativ, Akkusativ, Dativ und Plural",
  "headers": [
   "Kasus",
   "der (mask.)",
   "das (neutr.)",
   "die (fem.)",
   "die (Plural)"
  ],
  "rows": [
   [
    "Nominativ",
    "was für ein",
    "was für ein",
    "was für eine",
    "was für –"
   ],
   [
    "Akkusativ",
    "was für einen",
    "was für ein",
    "was für eine",
    "was für –"
   ],
   [
    "Dativ",
    "was für einem",
    "was für einem",
    "was für einer",
    "was für –"
   ]
  ],
  "notes": [
   "Die Antwort auf Fragen mit „Was für ein/e?“ hat meistens den unbestimmten Artikel (im Plural ohne Artikel): „Am liebsten eine romantische Komödie.“ / „Mit einem Stummfilm.“ / „Filme.“",
   "Bei Präpositionen steht die Präposition vor „was“: „Mit was für einem Film …?“, „Über was für einen Auftrag …?“"
  ],
  "anhang": [
   {
    "page": 166,
    "img": "assets/kap8_v2/anhang/Anhang_S166.webp"
   }
  ]
 },
 "g_auslautverhaertung": {
  "id": "g_auslautverhaertung",
  "title": "3. Aussprache: b, d, g am Wortende",
  "subtitle": "KB 8a, S. 21 · ÜB 8a, S. 96",
  "headers": [
   "Man schreibt am Wortende",
   "Man spricht",
   "Beispiele (Singular → Plural)"
  ],
  "rows": [
   [
    "b",
    "[p]",
    "der Urlaub [p] → die Urlaube [b] · bleib, gib, hab‘"
   ],
   [
    "d",
    "[t]",
    "der Freund [t] → die Freunde [d] · der Abend, spannend, dringend"
   ],
   [
    "g",
    "[k]",
    "der Tag [k] → die Tage [g] · der Auftrag, der Vertrag"
   ]
  ],
  "notes": [
   "Am Wort- oder Silbenende spricht man b, d, g hart als [p], [t], [k].",
   "Kommt eine Endung dazu (z. B. im Plural: Freunde, Tage, Aufträge), spricht man wieder weich [b], [d], [g]."
  ]
 }
};
  const REDEMITTEL_CARDS = {
 "r_ratschlaege": {
  "id": "r_ratschlaege",
  "title": "1. Über Lernprobleme sprechen und Ratschläge geben (KB 3–5, S. 18, 19 und 25)",
  "groups": [
   {
    "h": "Lernprobleme beschreiben",
    "list": [
     "Ich bin in der Prüfung sehr nervös.",
     "Ich vergesse zu viel von dem Stoff.",
     "Ich muss so viel lernen.",
     "Manche Sachen sind zu schwierig."
    ]
   },
   {
    "h": "Gut gesagt: Ich verstehe das nicht (KB 3b)",
    "list": [
     "Oh je! Ich kapier das nicht!",
     "Ich check’s nicht! Kannst du es mir noch mal erklären?",
     "Ich blick’s nicht! Ich lerne besser morgen weiter."
    ]
   },
   {
    "h": "Ratschläge geben",
    "list": [
     "Du kannst mit den Prüfenden sprechen.",
     "Mach mehr Pausen!",
     "Du solltest einen Zeitplan machen.",
     "Man sollte mit anderen zusammen lernen."
    ]
   }
  ]
 },
 "r_praesentation": {
  "id": "r_praesentation",
  "title": "2. Eine kurze Präsentation halten (KB 10b, S. 23 und 25)",
  "groups": [
   {
    "h": "Phase 1 · Einleitung",
    "list": [
     "Ich möchte Ihnen/euch … vorstellen: …",
     "Mein Thema ist …",
     "Ich habe das Thema … gewählt, weil …",
     "Zuerst spreche ich über …, dann über …"
    ]
   },
   {
    "h": "Phase 2 · Hauptteil",
    "list": [
     "Zum ersten/zweiten/… Punkt: …",
     "Ich gebe Ihnen/euch ein Beispiel: …",
     "Mir gefällt besonders, dass …",
     "Ich finde wichtig, dass …"
    ]
   },
   {
    "h": "Phase 3 · Schluss",
    "list": [
     "Kurz gesagt: …",
     "Vielen Dank.",
     "Haben Sie / Habt ihr Fragen?",
     "Gibt es noch Fragen?"
    ]
   }
  ]
 },
 "r_tipps_lernen": {
  "id": "r_tipps_lernen",
  "title": "3. Tipps für Präsentationen (KB 11a, 14a, S. 23 und 24)",
  "groups": [
   {
    "h": "Beim Vorbereiten",
    "list": [
     "einen interessanten Inhalt wählen",
     "eine Gliederung machen",
     "Stichpunkte notieren (nicht alles aufschreiben)",
     "vor der Präsentation mehrmals üben"
    ]
   },
   {
    "h": "Beim Vortragen",
    "list": [
     "frei sprechen, nicht vom Zettel ablesen",
     "laut, klar und deutlich sprechen",
     "beim Sprechen Pausen machen",
     "die Zuhörer/innen ansehen und direkt ansprechen",
     "viel lächeln und ruhig atmen",
     "Bilder zeigen"
    ]
   }
  ]
 }
};
  const MODULES = [
 {
  "id": "mod1",
  "short": "1. Lernen & Erfahrungen",
  "title": "Modul 1 · Gelernt ist gelernt: Einstieg & Lernerfahrungen (KB S. 16–17 · ÜB S. 90–91)",
  "sub": "Über Lernerfahrungen sprechen, Berichte & Chats über Hobbys und Sprachenlernen verstehen",
  "tasks": [
   {
    "id": "kb_1a",
    "source": "KB",
    "badge": "KB 1a",
    "title": "Kann man das leicht lernen oder ist das schwierig?",
    "instruction": "Sehen Sie die Fotos an. Was meinen Sie: Kann man das leicht lernen oder ist das schwierig?",
    "images": [
     {
      "src": "assets/kap8/kb_1a_finn.webp",
      "caption": "A · Finn Steger (Schwimmen)",
      "size": "sm"
     },
     {
      "src": "assets/kap8/kb_1a_miriam.webp",
      "caption": "B · Miriam Polat (Gartenarbeit)",
      "size": "sm"
     },
     {
      "src": "assets/kap8/kb_1a_moritz.webp",
      "caption": "C · Moritz Ambach (Chinesisch)",
      "size": "sm"
     },
     {
      "src": "assets/kap8/kb_1a_vera.webp",
      "caption": "D · Vera Stojka (Gitarre)",
      "size": "sm"
     },
     {
      "src": "assets/kap8/kb_1a_karl.webp",
      "caption": "E · Karl Eberl (Fotos bearbeiten)",
      "size": "sm"
     }
    ],
    "type": "writing",
    "promptText": "Ich glaube, die chinesische Schrift ist sehr schwierig, weil ...\nSchwimmen lernt man leicht, wenn ...",
    "solutionText": "KB 1a Beispielideen:\n• A (Schwimmen): Am Anfang hat man manchmal Angst vor dem Wasser, aber mit einem Kurs lernt man es schnell.\n• B (Gartenarbeit): Im Internet oder in Büchern gibt es Tipps, aber man braucht Erfahrung.\n• C (Chinesisch): Die chinesische Schrift und die Aussprache sind ziemlich schwierig.\n• D (Gitarre): Gitarre spielen ist nicht so leicht; man muss regelmäßig üben.\n• E (Fotos bearbeiten): Am Computer braucht man am Anfang Hilfe, aber dann geht es gut."
   },
   {
    "id": "kb_1b",
    "source": "KB",
    "badge": "KB 1b",
    "title": "Lesen Sie die Texte: Was lernen Karl Eberl und Vera Stojka?",
    "instruction": "Lesen Sie die Texte. Was lernen Karl Eberl und Vera Stojka? Ergänzen Sie die Tabelle.",
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:12px;\">\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Forum · carlos tanasan &amp; Vera0815 (Vera Stojka)</div>\n          <div style=\"margin-bottom:6px;\"><strong>carlos tanasan:</strong> Ich möchte gern Gitarre spielen. Wie habt ihr das gelernt?</div>\n          <div><strong>Vera0815:</strong> Ich habe Gitarre spielen gelernt, weil ich Lieder von meinen Lieblingsbands spielen wollte. Ich habe ein gebrauchtes Instrument gekauft und mit Videos aus dem Internet begonnen. Es gibt sehr viele. Das war als Einführung super. Ich habe einige probiert und dann den besten Kanal abonniert. Gitarre ist nicht so einfach! Man braucht viel Disziplin, wenn man allein lernt. Und üben muss man sowieso. Jetzt kann ich es ein bisschen und spiele manchmal mit einem Freund. Er ist sehr gut! Zusammen spielen macht richtig Spaß. Und er zeigt mir auch, wie ich besser werden kann. Vielleicht lerne ich auch noch Klavier.</div>\n        </div>\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Karl Eberl (65)</div>\n          <div>„Ich habe schon immer gern fotografiert und habe meine Kamera überall dabei. Ich besitze eine große Menge von Fotos. Jetzt will ich lernen, wie man Fotos bearbeitet, denn ich bin pensioniert und habe endlich Zeit. Meine Frau beschwert sich manchmal über die Qualität von den alten Fotos … und sie hat recht! In meiner Firma habe ich auch am Computer gearbeitet, weil es notwendig war. Aber das Bearbeiten von Fotos ist etwas Neues für mich. Unsere Kursleiterin macht das ganz prima. Sie gibt uns Aufgaben und hilft, wenn wir nicht weiterwissen. Eigentlich ist es gar nicht so schwer!“</div>\n        </div>\n      </div>",
    "type": "cloze",
    "items": [
     {
      "pre": "Karl Eberl — Was?",
      "ans": "Fotos bearbeiten",
      "alt": [
       "Bilder bearbeiten"
      ]
     },
     {
      "pre": "Karl Eberl — Wie?",
      "ans": "in einem Kurs",
      "alt": [
       "im Kurs",
       "mit einer Kursleiterin"
      ]
     },
     {
      "pre": "Karl Eberl — Warum?",
      "ans": "weil seine Frau sich über die Qualität der alten Fotos beschwert",
      "alt": [
       "seine Frau beschwert sich über die Qualität der alten Fotos",
       "er hat Zeit und seine Frau beschwert sich"
      ]
     },
     {
      "pre": "Karl Eberl — Einfach/schwierig?",
      "ans": "eigentlich nicht so schwer",
      "alt": [
       "gar nicht so schwer",
       "nicht schwer",
       "einfach"
      ]
     },
     {
      "pre": "Vera Stojka — Was?",
      "ans": "Gitarre spielen"
     },
     {
      "pre": "Vera Stojka — Wie?",
      "ans": "mit Videos aus dem Internet",
      "alt": [
       "gebrauchtes Instrument gekauft, mit Videos aus dem Internet, mit einem Freund"
      ]
     },
     {
      "pre": "Vera Stojka — Warum?",
      "ans": "sie wollte die Lieder von ihren Lieblingsbands spielen",
      "alt": [
       "weil sie Lieder von ihren Lieblingsbands spielen wollte"
      ]
     },
     {
      "pre": "Vera Stojka — Einfach/schwierig?",
      "ans": "nicht so einfach",
      "alt": [
       "nicht einfach",
       "man braucht viel Disziplin"
      ]
     }
    ],
    "solutionText": "KB 1b:\n• Karl Eberl: Was: Fotos/Bilder bearbeiten | Wie: in einem Kurs (Kursleiterin gibt Aufgaben und hilft) | Warum: weil seine Frau sich über die Qualität der alten Fotos beschwert (und er pensioniert ist/Zeit hat) | Einfach/schwierig: eigentlich nicht so schwer.\n• Vera Stojka: Was: Gitarre spielen | Wie: gebrauchtes Instrument gekauft, mit Videos aus dem Internet begonnen (besten Kanal abonniert), Freund zeigt ihr, wie sie besser werden kann | Warum: wollte Lieder von ihren Lieblingsbands spielen | Einfach/schwierig: nicht so einfach (man braucht viel Disziplin, man muss üben)."
   },
   {
    "id": "kb_1c",
    "source": "KB",
    "badge": "KB 1c · 🎧 2.10–12",
    "title": "Und die anderen Personen? Finn Steger, Moritz Ambach & Miriam Polat",
    "audioId": "kb_2_10",
    "stimulusHtml": "",
    "instruction": "Und die anderen Personen? Hören Sie und ergänzen Sie die Informationen in der Tabelle in 1b.",
    "type": "cloze",
    "items": [
     {
      "pre": "Finn Steger — Was?",
      "ans": "schwimmen",
      "alt": [
       "gut schwimmen",
       "(gut) schwimmen"
      ]
     },
     {
      "pre": "Finn Steger — Wie?",
      "ans": "mit der Mutter von seiner Freundin",
      "alt": [
       "mit Ulli",
       "Ulli hat es ihm gezeigt"
      ]
     },
     {
      "pre": "Finn Steger — Warum?",
      "ans": "er wollte so gut schwimmen wie seine Freundin",
      "alt": [
       "so gut schwimmen wie Clara"
      ]
     },
     {
      "pre": "Finn Steger — Einfach/schwierig?",
      "ans": "am Anfang schwierig, jetzt leicht",
      "alt": [
       "jetzt leicht",
       "total leicht"
      ]
     },
     {
      "pre": "Moritz Ambach — Was?",
      "ans": "Chinesisch lernen"
     },
     {
      "pre": "Moritz Ambach — Wie?",
      "ans": "zuerst allein mit Computerprogramm, später 10 Sprachkurse",
      "alt": [
       "zuerst Computerprogramm, dann Kurse",
       "in Kursen"
      ]
     },
     {
      "pre": "Moritz Ambach — Warum?",
      "ans": "war beruflich in China und das Land hat ihn fasziniert",
      "alt": [
       "das Land hat ihn fasziniert"
      ]
     },
     {
      "pre": "Moritz Ambach — Einfach/schwierig?",
      "ans": "nicht leicht",
      "alt": [
       "schwer",
       "besonders Aussprache und Schrift schwer"
      ]
     },
     {
      "pre": "Miriam Polat — Was?",
      "ans": "einen Garten haben",
      "alt": [
       "Blumen und Gemüse pflanzen",
       "gärtnern"
      ]
     },
     {
      "pre": "Miriam Polat — Wie?",
      "ans": "einfach angefangen, Bücher gelesen und andere gefragt",
      "alt": [
       "Bücher gelesen und andere gefragt"
      ]
     },
     {
      "pre": "Miriam Polat — Warum?",
      "ans": "wollte schon immer einen Garten haben",
      "alt": [
       "Gemeinschaftsgarten im Viertel"
      ]
     },
     {
      "pre": "Miriam Polat — Einfach/schwierig?",
      "ans": "nicht leicht",
      "alt": [
       "schwierig",
       "am Anfang schwierig"
      ]
     }
    ],
    "solutionText": "KB 1c:\n• Finn Steger: (gut) schwimmen | mit Ulli (Mutter von Freundin Clara) | wollte so gut schwimmen wie Clara | am Anfang schwierig (Angst ins Wasser zu springen), jetzt leicht.\n• Moritz Ambach: Chinesisch lernen | zuerst allein mit Computerprogramm, später insgesamt 10 Sprachkurse | war beruflich in China, Land hat ihn fasziniert | allein sehr schwer, auch sonst nicht leicht (besonders Aussprache und Schrift).\n• Miriam Polat: einen Garten haben (Blumen/Gemüse pflanzen) | einfach angefangen, dann Bücher gelesen und andere gefragt | wollte schon immer einen Garten haben (Gemeinschaftsgarten) | nicht leicht.",
    "audioIds": [
     "kb_2_10",
     "kb_2_11",
     "kb_2_12"
    ]
   },
   {
    "id": "kb_2",
    "source": "KB",
    "badge": "KB 2",
    "title": "Über eigene Lernerfahrungen sprechen & berichten",
    "instruction": "Was haben Sie wann gelernt? Wie? Was war einfach, was schwierig? Was möchten Sie noch lernen? Sprechen Sie und berichten Sie dann.",
    "type": "writing",
    "promptText": "- Was haben Sie wann gelernt (zwei Beispiele)?\n- Wie haben Sie das gelernt?\n- Was war einfach? Was war schwierig?\n- Was möchten Sie gern noch lernen? Warum?",
    "solutionText": "KB 2 Beispielbericht:\nVor zwei Jahren habe ich Kochen gelernt, weil ich allein gewohnt habe. Ich habe Videos im Internet geschaut und Rezepte ausprobiert. Einfache Gerichte waren leicht, aber Backen war schwierig. Ich möchte gern noch Spanisch lernen, weil ich oft nach Spanien reise."
   },
   {
    "id": "ub_1a",
    "source": "ÜB",
    "badge": "ÜB 1a",
    "title": "Wortschatz zuordnen: Musik, Schwimmen, Foto, Garten, Sprache",
    "images": [
     {
      "src": "assets/kap8/ub_1a_musik.webp",
      "caption": "Musik",
      "size": "sm"
     },
     {
      "src": "assets/kap8/ub_1a_schwimmen.webp",
      "caption": "Schwimmen",
      "size": "sm"
     },
     {
      "src": "assets/kap8/ub_1a_foto.webp",
      "caption": "Fotografieren",
      "size": "sm"
     },
     {
      "src": "assets/kap8/ub_1a_garten.webp",
      "caption": "Gartenarbeit",
      "size": "sm"
     },
     {
      "src": "assets/kap8/ub_1a_sprache.webp",
      "caption": "Sprachenlernen",
      "size": "sm"
     }
    ],
    "instruction": "Welche Ausdrücke passen zu welchem Foto? Ordnen Sie zu.",
    "type": "matching",
    "options": [
     "Musik",
     "Schwimmen",
     "Fotografieren",
     "Gartenarbeit",
     "Sprachenlernen"
    ],
    "items": [
     {
      "q": "1. die Aussprache üben",
      "ans": "Sprachenlernen"
     },
     {
      "q": "2. einen Badeanzug tragen",
      "ans": "Schwimmen"
     },
     {
      "q": "3. in einer Band sein",
      "ans": "Musik"
     },
     {
      "q": "4. Gemüse und Blumen pflanzen",
      "ans": "Gartenarbeit"
     },
     {
      "q": "5. Gitarre spielen",
      "ans": "Musik"
     },
     {
      "q": "6. ein Lied singen",
      "ans": "Musik"
     },
     {
      "q": "7. im Garten arbeiten",
      "ans": "Gartenarbeit"
     },
     {
      "q": "8. Bilder bearbeiten",
      "ans": "Fotografieren"
     },
     {
      "q": "9. die Schrift lernen",
      "ans": "Sprachenlernen"
     },
     {
      "q": "10. im See schwimmen",
      "ans": "Schwimmen"
     },
     {
      "q": "11. mit der Kamera fotografieren",
      "ans": "Fotografieren"
     },
     {
      "q": "12. Wörter wiederholen",
      "ans": "Sprachenlernen"
     },
     {
      "q": "13. einen Schwimmkurs machen",
      "ans": "Schwimmen"
     }
    ],
    "solutionText": "ÜB 1a:\n• Musik: in einer Band sein, Gitarre spielen, ein Lied singen\n• Schwimmen: einen Badeanzug tragen, im See schwimmen, einen Schwimmkurs machen\n• Fotografieren: Bilder bearbeiten, mit der Kamera fotografieren\n• Gartenarbeit: Gemüse und Blumen pflanzen, im Garten arbeiten\n• Sprachenlernen: die Aussprache üben, die Schrift lernen, Wörter wiederholen"
   },
   {
    "id": "ub_1b",
    "source": "ÜB",
    "badge": "ÜB 1b",
    "title": "Chat von Fabian und Hanna: Was sind ihre neuen Hobbys und warum?",
    "instruction": "Lesen Sie den Chat von Fabian und Hanna. Welche Hobbys haben sie jetzt? Warum? Markieren Sie im Text und ergänzen Sie.",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.55;\">\n        <strong>Fabian:</strong> Hi Hanna, hast du Hunger? Ich koche heute!<br>\n        <strong>Hanna:</strong> 😊 Seit wann kannst du kochen?<br>\n        <strong>Fabian:</strong> Ich hatte keine Lust mehr auf Pizza und Brote, also habe ich einen Kochkurs gemacht. Und war total zufrieden, ist nicht schwer! Ich koche jetzt oft und gern.<br>\n        <strong>Hanna:</strong> Wow, das finde ich super. Aber ich kann erst heute Abend, bin am See!<br>\n        <strong>Fabian:</strong> Oh, das Wetter ist aber nicht so gut. Was machst du, wenn es so windig ist?<br>\n        <strong>Hanna:</strong> Meine Segelstunde fängt gleich an und der Wind ist super! 👍<br>\n        <strong>Fabian:</strong> Seit wann machst du einen Kurs?<br>\n        <strong>Hanna:</strong> Seit einem Monat, jeden Samstag. Ich liebe das Wasser und den Wind! Da ist Segeln perfekt für mich! Und mein Lehrer ist super, bald kann ich allein segeln.<br>\n        <strong>Fabian:</strong> Dann komm doch nach dem Kurs und wir essen zusammen! Um sechs?<br>\n        <strong>Hanna:</strong> Das klingt wunderbar! Dann bin ich um sechs bei dir! Freu mich!\n      </div>",
    "type": "book-flow",
    "flowParts": [
     "1. Fabian ",
     {
      "num": "(1a)",
      "blank": 0
     },
     " jetzt gern, weil ",
     {
      "num": "(1b)",
      "blank": 1
     },
     ".\n",
     "2. Hanna lernt ",
     {
      "num": "(2a)",
      "blank": 2
     },
     ", weil ",
     {
      "num": "(2b)",
      "blank": 3
     },
     "."
    ],
    "items": [
     {
      "ans": "kocht"
     },
     {
      "ans": "er keine Lust mehr auf Pizza und Brote hatte"
     },
     {
      "ans": "segeln"
     },
     {
      "ans": "sie das Wasser und den Wind liebt"
     }
    ],
    "solutionText": "ÜB 1b:\n• Fabian kocht jetzt gern, weil er keine Lust mehr auf Pizza und Brote hatte.\n• Hanna lernt segeln, weil sie das Wasser und den Wind liebt."
   },
   {
    "id": "ub_1c",
    "source": "ÜB",
    "badge": "ÜB 1c",
    "title": "Zu wem passen die Sätze? Fabian oder Hanna",
    "instruction": "Zu wem passen die Sätze? Ergänzen Sie Fabian oder Hanna.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "Fabian",
     "Hanna"
    ],
    "rows": [
     {
      "label": "1. … wollte etwas in seinem Alltag ändern.",
      "ans": "Fabian"
     },
     {
      "label": "2. … ist zufrieden mit dem Lehrer.",
      "ans": "Hanna"
     },
     {
      "label": "3. … findet das neue Hobby leicht.",
      "ans": "Fabian"
     },
     {
      "label": "4. … ist schon fertig mit dem Kurs.",
      "ans": "Fabian"
     },
     {
      "label": "5. … ist gern draußen.",
      "ans": "Hanna"
     },
     {
      "label": "6. … wartet auf die andere Person.",
      "ans": "Fabian"
     }
    ],
    "solutionText": "ÜB 1c: 1. Fabian · 2. Hanna · 3. Fabian · 4. Fabian · 5. Hanna · 6. Fabian"
   },
   {
    "id": "ub_2a",
    "source": "ÜB",
    "badge": "ÜB 2a",
    "title": "Mindmap: Wie kann man Sprachen lernen?",
    "sideImg": {
     "src": "assets/kap8/ub_2a_mindmap.webp",
     "caption": "ÜB 2a · Mindmap „Sprachen lernen“"
    },
    "instruction": "Wie kann man Sprachen lernen? Ergänzen Sie die Mindmap.",
    "type": "book-flow",
    "flowParts": [
     "1. Mit welchen Medien? z. B. mit einem Buch, ",
     {
      "num": "(1)",
      "blank": 0
     },
     "\n",
     "2. Mit wem? z. B. ",
     {
      "num": "(2)",
      "blank": 1
     },
     "\n",
     "3. Wo? z. B. an der Uni, ",
     {
      "num": "(3)",
      "blank": 2
     },
     "\n",
     "4. Wann und wie oft? z. B. ",
     {
      "num": "(4)",
      "blank": 3
     }
    ],
    "items": [
     {
      "ans": "mit einer App",
      "alt": [
       "mit Videos",
       "mit Liedern",
       "am Computer",
       "im Internet"
      ]
     },
     {
      "ans": "mit Freunden",
      "alt": [
       "im Kurs",
       "mit einer Partnerin",
       "mit einem Lehrer",
       "allein"
      ]
     },
     {
      "ans": "in der Sprachschule",
      "alt": [
       "zu Hause",
       "unterwegs",
       "in der Bücherei",
       "im Kurs"
      ]
     },
     {
      "ans": "jeden Tag",
      "alt": [
       "dreimal pro Woche",
       "morgens",
       "abends",
       "am Wochenende"
      ]
     }
    ],
    "solutionText": "ÜB 2a Lösungsvorschläge:\n• Mit welchen Medien?: mit einem Buch, mit einer App, mit Videos/Filmen, mit Lernkarten\n• Mit wem?: im Kurs mit anderen, mit Freunden, mit einem Tandempartner, allein\n• Wo?: an der Uni, in der Sprachschule, zu Hause, in der U-Bahn\n• Wann und wie oft?: jeden Tag 20 Minuten, dreimal pro Woche, abends"
   },
   {
    "id": "ub_2b",
    "source": "ÜB",
    "badge": "ÜB 2b",
    "title": "Wie lernen Sie Deutsch? (Mindestens fünf Sätze schreiben)",
    "instruction": "Wie lernen Sie Deutsch? Schreiben Sie mindestens fünf Sätze.",
    "type": "writing",
    "promptText": "Ich lerne Deutsch in einem Kurs an der Sprachschule. Jeden Tag wiederhole ich ...",
    "solutionText": "ÜB 2b Beispiel:\nIch lerne Deutsch an der Sprachschule und lerne dort zweimal pro Woche mit meiner Gruppe. Zu Hause übe ich jeden Abend mit einer App und schreibe Vokabelkarten. Außerdem höre ich gern deutsche Podcasts und spreche oft mit meiner Tandempartnerin. Die Aussprache finde ich leicht, aber die Artikel muss ich oft wiederholen."
   }
  ]
 },
 {
  "id": "mod2",
  "short": "2. Lernprobleme & Ratschläge",
  "title": "Modul 2 · Wo ist das Problem? Lernprobleme & Ratschläge (KB S. 18–19 · ÜB S. 91–93)",
  "sub": "Lernprobleme verstehen, Forumsbeiträge lesen, Ratschläge mit „sollte“ & Imperativ formulieren",
  "tasks": [
   {
    "id": "kb_3a",
    "source": "KB",
    "badge": "KB 3a",
    "title": "Forum „Prüfungen – Wer hat kluge Tipps?“: Probleme zuordnen",
    "images": [
     {
      "src": "assets/kap8/kb_3a_lernen.webp",
      "caption": "KB 3a · Nachts um 2:30 Uhr lernen",
      "size": "md"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.55;\">\n        <strong>A · Mona:</strong> Am Ende vom Semester haben wir viele Prüfungen und man muss total viel lernen. Aber immer nur lernen ist auch hart – ich denke immer an zu viele andere Sachen und mache ganz viele Pausen. Am Anfang vom Semester mache ich mir einen schönen Plan und will ganz viel machen, aber am Ende schaffe ich das nicht – manche Themen kapier ich einfach nicht. Ich glaube, ich bin nicht intelligent genug. Was kann ich tun? Ich möchte doch ein Stipendium bekommen.<br><br>\n        <strong>B · Schrauber:</strong> Ich arbeite tagsüber als Mechaniker und lerne abends für die Abschlussprüfung. Ich muss viel lernen, jeden Tag gleich nach der Arbeit mindestens noch zwei Stunden. Dann gehe ich natürlich zu spät ins Bett und schlafe zu wenig. Am nächsten Tag habe ich dann die Hälfte wieder vergessen. Ein Wochenende kenne ich eigentlich auch nicht mehr, weil ich dann auch lernen muss. Wie soll ich das schaffen?<br><br>\n        <strong>C · janjan02:</strong> Nächste Woche habe ich meine praktische Führerscheinprüfung und ich bin total nervös. Ich habe Angst, dass ich einen doofen Fehler beim Fahren mache, weil ich so aufgeregt bin. Mein Herz rast jetzt schon und ich habe Magenschmerzen. Ich hatte nicht viele Fahrstunden, weil ich keine Zeit hatte. Vielleicht habe ich zu wenig Erfahrung? Wer kann mir helfen?\n      </div>",
    "instruction": "Lesen Sie die Beiträge im Forum. Welche Probleme passen zu welchem Beitrag? Ordnen Sie zu.",
    "type": "matching",
    "options": [
     "A (Mona)",
     "B (Schrauber)",
     "C (janjan02)"
    ],
    "items": [
     {
      "q": "1. Angst vor Prüfungen haben",
      "ans": "C (janjan02)"
     },
     {
      "q": "2. sich den Stoff nicht merken können",
      "ans": "B (Schrauber)"
     },
     {
      "q": "3. zu wenig üben",
      "ans": "C (janjan02)"
     },
     {
      "q": "4. Zeitplan nicht realistisch sein",
      "ans": "A (Mona)"
     },
     {
      "q": "5. nicht genug schlafen",
      "ans": "B (Schrauber)"
     },
     {
      "q": "6. sich nicht konzentrieren können",
      "ans": "A (Mona)"
     }
    ],
    "solutionText": "KB 3a: A (Mona): 4, 6 · B (Schrauber): 2, 5 · C (janjan02): 1, 3"
   },
   {
    "id": "kb_3b",
    "source": "KB",
    "badge": "KB 3b · 🎧 2.13",
    "title": "Weitere Lernprobleme sammeln & „Gut gesagt: Ich verstehe das nicht.“",
    "audioId": "kb_2_13",
    "redemittelId": "r_ratschlaege",
    "instruction": "Welche Lernprobleme kennen Sie noch? Sammeln Sie. „Gut gesagt“ (KB 2.13) hilft.",
    "type": "writing",
    "promptText": "Ich verschiebe oft das Lernen, weil ich zu müde bin. ...\nOh je! Ich kapier das nicht! ...",
    "solutionText": "KB 3b Beispiele: Ich kann mir neue Wörter schlecht merken. / Ich schaue beim Lernen ständig aufs Handy. / Wenn ich etwas nicht verstehe („Ich check’s nicht!“ / „Ich blick’s nicht!“), verliere ich schnell die Motivation."
   },
   {
    "id": "kb_3c",
    "source": "KB",
    "badge": "KB 3c",
    "title": "Ein Lernproblem in einem Forumsbeitrag beschreiben",
    "redemittelId": "r_ratschlaege",
    "instruction": "Beschreiben Sie Ihr Lernproblem für das Forum: Was müssen Sie machen? Was ist das Problem? Wie fühlen Sie sich?",
    "type": "writing",
    "promptText": "Hallo zusammen, ich habe nächste Woche ... Mein Problem ist, dass ... Ich fühle mich ...",
    "solutionText": "KB 3c Beispiel: Hallo zusammen, ich habe in zwei Wochen eine wichtige mündliche Deutschprüfung. Mein Problem ist, dass ich beim Sprechen sehr nervös werde und dann die Wörter vergesse. Ich habe Angst vor Fehlern. Wer hat einen guten Tipp für mich?"
   },
   {
    "id": "kb_4a",
    "source": "KB",
    "badge": "KB 4a",
    "title": "Lernproblem gelöst? Antworten den Beiträgen aus 3a zuordnen",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.55;\">\n        <strong>ka_otin13:</strong> Ich glaube, du hast zu viel Angst vor einem Fehler. Du musst nicht alles perfekt machen! Und nervöse Fahrer und Fahrerinnen kennen die Prüfenden – das ist doch ganz normal. Vielleicht solltest du es auch als Chance sehen. Du kannst endlich zeigen, was du kannst.<br><br>\n        <strong>der Lernhelfer:</strong> Natürlich kannst du schon früher für deine Prüfungen lernen und kommst besser zurecht. Ein Tipp: Du solltest nicht deine ganze Zeit verplanen, lass „offene Zeiten“ in deinem Plan. Man sollte auch Aktivitäten wie „Freunde treffen“ und „Sport“ notieren. Dann brauchst du auch nicht so viele Pausen.<br><br>\n        <strong>Erikson123:</strong> Es gibt ein paar kleine Tricks gegen die Angst. Atme tief durch, das hilft schon. Sei freundlich und rede mit dem Prüfer oder der Prüferin. Du kannst auch von deiner Nervosität erzählen. Sie wollen ja auch, dass du es schaffst, und helfen dir vielleicht ein bisschen. Bei mir hat das funktioniert! 😊<br><br>\n        <strong>eule93:</strong> Zum Lernen brauchst du Energie, das ist am wichtigsten. Mach unbedingt eine lange Pause nach der Arbeit und mach etwas ganz anderes, zum Beispiel Sport oder einen Spaziergang im Wald. Und du solltest einen Tag pro Woche freimachen – ganz ohne Arbeit oder Lernen, denn der Kopf braucht auch Erholung! Unternimm etwas mit Verwandten oder Freunden. Übrigens: Man sollte auch viel trinken – am besten Mineralwasser mit Zitrone! Und: Iss regelmäßig, aber kleine Portionen und keine fetten Sachen.\n      </div>",
    "instruction": "Lesen Sie die Antworten im Forum. Zu welchen Beiträgen aus 3a passen sie?",
    "type": "matching",
    "options": [
     "A (Mona)",
     "B (Schrauber)",
     "C (janjan02)"
    ],
    "items": [
     {
      "q": "Antwort von ka_otin13",
      "ans": "C (janjan02)"
     },
     {
      "q": "Antwort von der Lernhelfer",
      "ans": "A (Mona)"
     },
     {
      "q": "Antwort von Erikson123",
      "ans": "C (janjan02)"
     },
     {
      "q": "Antwort von eule93",
      "ans": "B (Schrauber)"
     }
    ],
    "solutionText": "KB 4a: ka_otin13 → C (janjan02) · der Lernhelfer → A (Mona) · Erikson123 → C (janjan02) · eule93 → B (Schrauber)"
   },
   {
    "id": "kb_4b",
    "source": "KB",
    "badge": "KB 4b",
    "title": "Tipps zum Lernen aus den Forumsantworten sammeln (2–10)",
    "instruction": "Lesen Sie die Antworten noch einmal und sammeln Sie Tipps zum Lernen.",
    "type": "writing",
    "promptText": "1. keine Angst vor Fehlern haben (Beispiel)\n2. ...\n3. ...\n...\n10. ...",
    "solutionText": "KB 4b (Offizielle Lösung):\n1. keine Angst vor Fehlern haben\n2. die Prüfung als Chance sehen: zeigen, was man kann\n3. auch „offene Zeiten“ im Lernplan lassen; Aktivitäten wie „Freunde treffen“ und „Sport“ notieren\n4. tief durchatmen\n5. freundlich mit dem Prüfer oder der Prüferin reden\n6. von deiner Nervosität erzählen\n7. eine lange Pause und etwas ganz anderes nach der Arbeit machen\n8. einen Tag pro Woche freimachen\n9. viel trinken (Mineralwasser mit Zitrone)\n10. regelmäßig essen, aber kleine Portionen und keine fetten Sachen"
   },
   {
    "id": "kb_4c_4d",
    "source": "KB",
    "badge": "KB 4c–d",
    "title": "Ratschläge mit „sollte“ (Konjunktiv II) & Imperativ formulieren",
    "grammarId": "g_sollte",
    "redemittelId": "r_ratschlaege",
    "instruction": "4c: Formulieren Sie die Tipps aus 4b mit „sollte“. 4d: Welche Lerntipps haben Sie? Geben Sie Ratschläge.",
    "type": "writing",
    "promptText": "Man sollte keine Angst vor Fehlern haben.\nDu solltest auch offene Zeiten im Lernplan lassen.\n...",
    "solutionText": "KB 4c–d Beispiele:\n• Man sollte die Prüfung als Chance sehen.\n• Du solltest auch Aktivitäten wie Sport in deinem Zeitplan notieren.\n• Du solltest vor der Prüfung tief durchatmen.\n• Man sollte einen Tag pro Woche freimachen und viel Wasser trinken.\n• Imperativ: Mach mal Pause! Trink viel Wasser! Iss keine fetten Sachen!"
   },
   {
    "id": "kb_5",
    "source": "KB",
    "badge": "KB 5",
    "title": "Antwort auf ein Lernproblem schreiben und Ratschläge geben",
    "grammarId": "g_sollte",
    "redemittelId": "r_ratschlaege",
    "instruction": "Schreiben Sie eine Antwort auf ein Lernproblem aus 3c und geben Sie Ratschläge.",
    "type": "writing",
    "promptText": "Das Problem kenne ich auch. Du solltest ...\nDu kannst auch ...\nMan sollte ...",
    "solutionText": "KB 5 Beispiel:\nDas Problem kenne ich auch! Vor mündlichen Prüfungen bin ich auch immer nervös. Du solltest die Prüfung vorher mit Freunden üben. Außerdem kannst du dem Prüfer freundlich sagen, dass du etwas aufgeregt bist. Atme tief durch – du schaffst das bestimmt!"
   },
   {
    "id": "ub_3a_3b",
    "source": "ÜB",
    "badge": "ÜB 3a–b",
    "title": "Selbsttest: Welcher Prüfungstyp sind Sie?",
    "instruction": "Welcher Prüfungstyp sind Sie? Machen Sie den Test und lesen Sie dann die Auswertung. Passt die Beschreibung zu Ihnen?",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.5;\">\n        <strong>1. In einigen Wochen haben Sie eine Prüfung.</strong><br>\n        ▲ Sie machen einen Plan und lernen jeden Tag.<br>\n        ■ Sie lernen am Anfang sehr viel und dann nur noch wenig. Ein paar Tage vor der Prüfung wiederholen Sie die wichtigen Infos.<br>\n        ● Sie lernen, wenn Sie Zeit haben. Mal mehr, mal weniger.<br><br>\n        <strong>2. Ihre Freunde sprechen über Prüfungen.</strong><br>\n        ● Sie erzählen, welche Prüfung besonders leicht für Sie war.<br>\n        ▲ Sie möchten schnell das Thema wechseln.<br>\n        ■ Das Gespräch langweilt Sie.<br><br>\n        <strong>3. Morgen haben Sie eine wichtige Prüfung.</strong><br>\n        ■ Sie lesen heute noch einmal den Stoff durch und gehen früh schlafen.<br>\n        ● Heute ist nicht morgen. Sie treffen heute Abend Freunde und feiern zusammen.<br>\n        ▲ Sie lernen bis spät in die Nacht und schlafen schlecht.<br><br>\n        <strong>4. Nach der Prüfung denken Sie:</strong><br>\n        ▲ Bestimmt habe ich eine schlechte Note.<br>\n        ● Ich bekomme sicher eine gute Note!<br>\n        ■ Endlich vorbei und die Note ist nicht so wichtig!\n      </div>\n      <div class=\"two-col-ref\">\n        <div><strong>▲ Der gestresste Typ:</strong> Sie bereiten sich immer sehr gut vor, aber vor Prüfungen sind Sie sehr nervös. Glauben Sie an sich selbst – Sie können sehr viel! <em>Tipp:</em> Nehmen Sie Prüfungen nicht zu ernst! Jeder hat mal eine schlechte Note.</div>\n        <div><strong>■ Normalo:</strong> Sie finden Prüfungen ganz normal – sie gehören einfach zum Leben. Sie bereiten sich vor, aber Sie lernen nicht zu viel. <em>Tipp:</em> Lernen Sie manchmal etwas mehr und freuen Sie sich über gute Ergebnisse.<br><br><strong>● Der lockere Typ:</strong> Sie haben keine Angst vor Prüfungen und schlechten Noten. In einer Prüfung können Sie endlich zeigen, was Sie alles wissen. <em>Tipp:</em> Sie sollten aufpassen, dass Sie Prüfungen nicht zu leicht nehmen. Bereiten Sie sich immer gut vor!</div>\n      </div>",
    "type": "writing",
    "promptText": "Mein häufigstes Symbol ist ... (z. B. ■ Normalo). Ich bin einverstanden / nicht einverstanden, weil ...",
    "solutionText": "ÜB 3a–b (Individuell): Notieren Sie Ihr Symbol (▲, ■ oder ●) und ob die Beschreibung + Tipp zu Ihren Lerngewohnheiten passt."
   },
   {
    "id": "ub_3c",
    "source": "ÜB",
    "badge": "ÜB 3c",
    "title": "Wortschlange: Sieben Adjektive finden und Gegenteile notieren",
    "stimulusHtml": "<div class=\"note-box\" style=\"font-family:Consolas,monospace;letter-spacing:1px;word-break:break-all;margin-bottom:10px;\">\n        AB<strong>FAUL</strong>CDNERVÖSEFDOOFGHSCHLECHTIJKWENIGLMNSPÄTOPQMÜDEKST<br>\n        <span style=\"font-family:inherit;letter-spacing:normal;\"><em>Wortschlange:</em> ABFAULCDNERVÖSEFDOOFGHSCHLECHTIJKWENIGLMNSPÄTOPQMÜDEKST</span>\n      </div>",
    "wordBank": [
     "viel",
     "gut",
     "ruhig",
     "wach",
     "fleißig",
     "früh",
     "klug"
    ],
    "instruction": "Finden Sie sieben Adjektive in der Wortschlange. Notieren Sie sie mit dem Gegenteil.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. faul ↔",
      "ans": "fleißig"
     },
     {
      "pre": "2. nervös ↔",
      "ans": "ruhig"
     },
     {
      "pre": "3. doof ↔",
      "ans": "klug"
     },
     {
      "pre": "4. schlecht ↔",
      "ans": "gut"
     },
     {
      "pre": "5. wenig ↔",
      "ans": "viel"
     },
     {
      "pre": "6. spät ↔",
      "ans": "früh"
     },
     {
      "pre": "7. müde ↔",
      "ans": "wach"
     }
    ],
    "solutionText": "ÜB 3c: 1. faul – fleißig · 2. nervös – ruhig · 3. doof – klug · 4. schlecht – gut · 5. wenig – viel · 6. spät – früh · 7. müde – wach"
   },
   {
    "id": "ub_4a",
    "source": "ÜB",
    "badge": "ÜB 4a",
    "title": "Anzeige: Lernstudio „Stressfrei“ (Lückentext)",
    "wordBank": [
     "neugierig",
     "Förderung",
     "Sprechstunde",
     "schriftliche",
     "erfahrenen",
     "buchen",
     "Sekretariat"
    ],
    "instruction": "Ergänzen Sie die Anzeige. Achten Sie auf die richtige Form.",
    "type": "book-flow",
    "flowParts": [
     "Lernstudio „Stressfrei“\n",
     "Hast du Probleme beim Lernen? Bist du ",
     {
      "num": "(1)",
      "blank": 0
     },
     " auf neue Ideen und hast du Interesse an einer individuellen ",
     {
      "num": "(2)",
      "blank": 1
     },
     "? Dann komm zu uns!\n",
     "Du kannst in der Gruppe oder auch einzeln lernen. Informiere dich und komm in unsere Beratung. Jeden Tag von 17–18 Uhr hat ein Lehrer / eine Lehrerin ",
     {
      "num": "(3)",
      "blank": 2
     },
     " und kann dir sagen, was für dich am besten ist. Eine Anmeldung ist nicht erforderlich.\n",
     "Angst vor Prüfungen? – Wir üben mit dir mündliche und ",
     {
      "num": "(4)",
      "blank": 3
     },
     " Prüfungen.\n",
     "Am Wochenende bieten wir Workshops mit ",
     {
      "num": "(5)",
      "blank": 4
     },
     " Prüferinnen und Prüfern. Alle unsere Angebote kannst du online ",
     {
      "num": "(6)",
      "blank": 5
     },
     " und bezahlen oder du kommst direkt in unser ",
     {
      "num": "(7)",
      "blank": 6
     },
     " in der Bahnhofsstraße 15. Noch Fragen? Hinterlass eine Mitteilung auf unserer Mailbox, wir rufen zurück."
    ],
    "items": [
     {
      "ans": "neugierig"
     },
     {
      "ans": "Förderung"
     },
     {
      "ans": "Sprechstunde"
     },
     {
      "ans": "schriftliche",
      "alt": [
       "schriftlich"
      ]
     },
     {
      "ans": "erfahrenen",
      "alt": [
       "erfahren"
      ]
     },
     {
      "ans": "buchen"
     },
     {
      "ans": "Sekretariat"
     }
    ],
    "solutionText": "ÜB 4a: 1. neugierig · 2. Förderung · 3. Sprechstunde · 4. schriftliche · 5. erfahrenen · 6. buchen · 7. Sekretariat"
   },
   {
    "id": "ub_4b",
    "source": "ÜB",
    "badge": "ÜB 4b · 🎧 2.10",
    "title": "Radiosendung: Welche Probleme haben Claudio, Romy und Giorgos?",
    "audioId": "ub_2_10",
    "instruction": "Hören Sie die Radiosendung. Welche Probleme haben Claudio, Romy und Giorgos? Notieren Sie.",
    "type": "writing",
    "promptText": "Claudio: kann nicht schlafen, hat ...\nRomy: ...\nGiorgos: ...",
    "solutionText": "ÜB 4b (Offizielle Lösung):\n• Claudio: hat viele Prüfungen auf einmal, ist nervös, kann nachts nicht schlafen.\n• Romy: schwierige mündliche Prüfung, hat Angst vor mündlichen Prüfungen, wird nervös (Antwort muss sofort kommen).\n• Giorgos: war oft nicht in den Kursen (viel gejobbt), viel Stoff verpasst, versteht vieles nicht."
   },
   {
    "id": "ub_4c",
    "source": "ÜB",
    "badge": "ÜB 4c",
    "title": "Lerntipps für Claudio, Romy und Giorgos zuordnen",
    "instruction": "Zu wem passen die Tipps? Ergänzen Sie die Namen Claudio, Romy und Giorgos.",
    "type": "matching",
    "options": [
     "Claudio",
     "Romy",
     "Giorgos"
    ],
    "items": [
     {
      "q": "1. Du solltest die Prüfung mit Freunden üben. Sie fragen dich und du antwortest.",
      "ans": "Romy"
     },
     {
      "q": "2. Du solltest vor dem Schlafen noch einen Spaziergang machen.",
      "ans": "Claudio"
     },
     {
      "q": "3. Du solltest den Prüfenden erzählen, dass du Angst hast. Sie helfen dir bestimmt.",
      "ans": "Romy"
     },
     {
      "q": "4. Du solltest zusammen mit anderen lernen und wiederholen.",
      "ans": "Giorgos"
     }
    ],
    "solutionText": "ÜB 4c: 1. Romy · 2. Claudio · 3. Romy · 4. Giorgos"
   },
   {
    "id": "ub_4d",
    "source": "ÜB",
    "badge": "ÜB 4d",
    "title": "Konjunktiv II: Richtige Form von „sollte“ wählen",
    "grammarId": "g_sollte",
    "images": [
     {
      "src": "assets/kap8/ub_4d_gruppe.webp",
      "caption": "ÜB 4d · In Gruppen lernen",
      "size": "sm"
     }
    ],
    "instruction": "Welche Form von „sollte“ ist richtig? Kreuzen Sie an.",
    "type": "choice",
    "items": [
     {
      "q": "1. Wenn du eine Prüfung hast, … du rechtzeitig mit dem Lernen anfangen.",
      "opts": [
       "solltet",
       "solltest"
      ],
      "ans": "solltest"
     },
     {
      "q": "2. Man … fragen, wenn man etwas nicht versteht.",
      "opts": [
       "sollte",
       "sollten"
      ],
      "ans": "sollte"
     },
     {
      "q": "3. Für das Erklären und Wiederholen … der Lehrer / die Lehrerin sich Zeit nehmen.",
      "opts": [
       "sollte",
       "solltet"
      ],
      "ans": "sollte"
     },
     {
      "q": "4. Die Studenten … in Gruppen lernen.",
      "opts": [
       "sollte",
       "sollten"
      ],
      "ans": "sollten"
     },
     {
      "q": "5. Wenn es sehr stressig ist, … ihr auch Pausen machen.",
      "opts": [
       "sollte",
       "solltet"
      ],
      "ans": "solltet"
     },
     {
      "q": "6. Wir … einen Lernplan machen.",
      "opts": [
       "solltet",
       "sollten"
      ],
      "ans": "sollten"
     },
     {
      "q": "7. Ich … beim Lernen das Handy ausmachen, dann kann ich mich besser konzentrieren.",
      "opts": [
       "sollte",
       "solltest"
      ],
      "ans": "sollte"
     }
    ],
    "solutionText": "ÜB 4d: 1. solltest · 2. sollte · 3. sollte · 4. sollten · 5. solltet · 6. sollten · 7. sollte"
   },
   {
    "id": "ub_4e",
    "source": "ÜB",
    "badge": "ÜB 4e",
    "title": "Beitrag von Mareike03: Formen von „sollte“ ergänzen",
    "grammarId": "g_sollte",
    "instruction": "Lesen Sie den Beitrag im Forum und ergänzen Sie „sollte“ in der richtigen Form.",
    "type": "book-flow",
    "flowParts": [
     "Mareike03: Ich hatte früher auch Lernprobleme, aber seit einem Jahr klappt es besser. Hier sind ein paar von meinen Tricks: 😊\n",
     "Du ",
     {
      "num": "(1)",
      "blank": 0
     },
     " eine Lerngruppe finden und sie regelmäßig treffen.\n",
     "Die Leute aus der Lerngruppe ",
     {
      "num": "(2)",
      "blank": 1
     },
     " dich unterstützen.\n",
     "Ihr ",
     {
      "num": "(3)",
      "blank": 2
     },
     " öfter zusammen lernen, dann versteht ihr den Stoff besser. So macht das Lernen mehr Spaß.\n",
     "Eine Sache mache ich leider immer noch falsch: Ich ",
     {
      "num": "(4)",
      "blank": 3
     },
     " nicht mehr so spät am Abend lernen! Am Morgen habe ich dann alles wieder vergessen … Aber vielleicht ist das nur mein Problem. Ich habe in einer Zeitschrift noch andere interessante Tipps gelesen: Man ",
     {
      "num": "(5)",
      "blank": 4
     },
     " verschiedene Lernmethoden ausprobieren – dann merkt man, wie man am besten lernt. Wenn du dir Sachen merken musst, ",
     {
      "num": "(6)",
      "blank": 5
     },
     " du sie aufschreiben und oft wiederholen."
    ],
    "items": [
     {
      "ans": "solltest"
     },
     {
      "ans": "sollten"
     },
     {
      "ans": "solltet"
     },
     {
      "ans": "sollte"
     },
     {
      "ans": "sollte"
     },
     {
      "ans": "solltest"
     }
    ],
    "solutionText": "ÜB 4e: 1. solltest · 2. sollten · 3. solltet · 4. sollte · 5. sollte · 6. solltest"
   },
   {
    "id": "ub_5a",
    "source": "ÜB",
    "badge": "ÜB 5a",
    "title": "Je zwei Ratschläge mit „können“, „sollen“ (Konj. II) und Imperativ",
    "grammarId": "g_sollte",
    "redemittelId": "r_ratschlaege",
    "stimulusHtml": "<div class=\"note-box\"><strong>Ideen:</strong> einen Spaziergang machen | mit anderen im Kurs sprechen | früher schlafen gehen | nicht so viel Kaffee trinken | schöne Musik hören | regelmäßig Pause machen</div>",
    "instruction": "Formulieren Sie insgesamt sechs Ratschläge: zwei mit „solltest“, zwei mit „kannst“ und zwei im Imperativ.",
    "type": "writing",
    "promptText": "Du solltest öfter ...\nDu kannst ...\nSprich mit ...",
    "solutionText": "ÜB 5a Lösungsmuster:\n• Du solltest öfter einen Spaziergang machen.\n• Du solltest nicht so viel Kaffee trinken.\n• Du kannst mit anderen im Kurs sprechen.\n• Du kannst früher schlafen gehen.\n• Hör schöne Musik!\n• Mach regelmäßig Pause!"
   },
   {
    "id": "ub_5b",
    "source": "ÜB",
    "badge": "ÜB 5b",
    "title": "Lernprobleme 1–6 und Ratschläge A–C zuordnen",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.55;\">\n        <strong>Lernprobleme:</strong><br>\n        1. Ich kann mir Wörter schlecht merken.<br>\n        2. Vor der Prüfung muss ich zu viel lernen.<br>\n        3. Wenn ich lernen muss, bin ich schnell müde.<br>\n        4. Meine Freunde rufen mich die ganze Zeit an.<br>\n        5. Ich kann mich nicht konzentrieren, weil es zu Hause zu laut ist.<br>\n        6. Vor jeder Prüfung bin ich total nervös!\n      </div>",
    "instruction": "Zu welchen Lernproblemen passen die Ratschläge A bis C? Ordnen Sie zu.",
    "type": "matching",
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
      "q": "A: Sie sollten früh mit dem Lernen beginnen. Machen Sie sich einen Zeitplan, dann schaffen Sie alles.",
      "ans": "2"
     },
     {
      "q": "B: Du solltest dich gut auf die Prüfung vorbereiten, dann hast du auch keine Angst. Denk positiv, das hilft.",
      "ans": "6"
     },
     {
      "q": "C: Schreiben Sie die Wörter auf Kärtchen und wiederholen Sie diese Wörter. Sie können die Kärtchen mitnehmen und unterwegs wiederholen oder in Ihrem Zimmer aufhängen.",
      "ans": "1"
     }
    ],
    "solutionText": "ÜB 5b: A → 2 · B → 6 · C → 1"
   },
   {
    "id": "ub_5c",
    "source": "ÜB",
    "badge": "ÜB 5c",
    "title": "Ratschläge zu den drei anderen Problemen (3, 4, 5) in 5b schreiben",
    "grammarId": "g_sollte",
    "redemittelId": "r_ratschlaege",
    "instruction": "Schreiben Sie Ratschläge zu den drei anderen Problemen in 5b.",
    "type": "writing",
    "promptText": "3. (schnell müde): Du solltest ...\n4. (Freunde rufen an): ...\n5. (zu laut zu Hause): ...",
    "solutionText": "ÜB 5c Lösungsmuster:\n• 3. Du solltest oft Pausen einplanen. Steh in den Pausen auf und mach kurz das Fenster auf. Und trink viel Wasser, das hilft auch!\n• 4. Das ist doch ganz einfach. Du kannst das Handy ausschalten oder du schreibst allen Freunden eine Nachricht und erklärst, wann sie mit dir sprechen können – und wann nicht!\n• 5. Sie sollten am besten in der Bibliothek lernen oder vielleicht auch im Park, wenn das Wetter schön ist. Sie könnten mit den anderen auch Zeiten ausmachen, wann sie leise sein sollen."
   }
  ]
 },
 {
  "id": "mod3",
  "short": "3. Beruf Sprache & Was für ein/e?",
  "title": "Modul 3 · Beruf Sprache: Berichte, „Was für ein/e?“ & Phonetik (KB S. 20–21 · ÜB S. 94–96)",
  "sub": "Berufe rund um Sprache verstehen, Interrogativartikel „Was für ein/e?“ & Auslautverhärtung (b, d, g)",
  "tasks": [
   {
    "id": "kb_6a",
    "source": "KB",
    "badge": "KB 6a",
    "title": "In welchen Berufen arbeitet man mit Sprache?",
    "instruction": "In welchen Berufen arbeitet man mit Sprache? Sammeln Sie.",
    "type": "writing",
    "promptText": "Man arbeitet mit Sprache als ...",
    "solutionText": "KB 6a Beispiele: Lehrer/in, Übersetzer/in, Dolmetscher/in, Journalist/in, Autor/in, Moderator/in, Schauspieler/in, Anwalt/Anwältin, Logopäde/Logopädin."
   },
   {
    "id": "kb_6b_6c",
    "source": "KB",
    "badge": "KB 6b–c",
    "title": "Lesetext „Mit Sprache arbeiten“: Tom Dahl, Carina Holst & Magdalena Duda",
    "images": [
     {
      "src": "assets/kap8/kb_6b_tom.webp",
      "caption": "Tom Dahl · Gebärdendolmetscher",
      "size": "sm"
     },
     {
      "src": "assets/kap8/kb_6b_carina.webp",
      "caption": "Carina Holst · Programmiererin",
      "size": "sm"
     },
     {
      "src": "assets/kap8/kb_6b_magdalena.webp",
      "caption": "Magdalena Duda · Übersetzerin",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.55;\">\n        <strong>Tom Dahl:</strong> Vor einem Jahr habe ich meine Ausbildung zum Gebärdendolmetscher abgeschlossen. Das ist mein Traumberuf! Ich sorge dafür, dass die Kommunikation zwischen den Menschen klappt. Ich dolmetsche in Konferenzen, bei Behörden oder bei privaten Festen, zum Beispiel bei Hochzeiten auf dem Standesamt. Ich begleite gehörlose Menschen auch zum Arzt. Manchmal ist es auch komisch, wenn ich in ganz privaten Situationen neutral bleiben muss – ich bin ja kein Angehöriger. Das musste ich erst mal lernen. Von Montag bis Mittwoch arbeite ich selbstständig, donnerstags und freitags arbeite ich stundenweise für ein Gebärdentelefon: Ich kommuniziere mit Gehörlosen über Video und gebe die Informationen mündlich an ihre Gesprächspartner/innen weiter.<br><br>\n        <strong>Carina Holst:</strong> Ich habe Sprachwissenschaften studiert. Weil ich danach keine Arbeit gefunden habe, habe ich in mehreren Kursen programmieren gelernt. So bin ich auch zu meinem Job gekommen. Ich habe bei einer Firma ein Praktikum gemacht und da haben sie einen Auftrag bekommen: eine App zum Sprachenlernen. Mein Arbeitgeber hat mich für dieses Projekt in Vollzeit angestellt und jetzt arbeite ich nur noch an dieser App. Ich arbeite mit Autoren zusammen und programmiere Übungen und Aufgaben. Man kann sehr leicht speichern, was die Lernenden in die App sprechen und schreiben, aber wir müssen einen Weg finden, wie die App ihnen sinnvoll Feedback geben kann.<br><br>\n        <strong>Magdalena Duda:</strong> Seit vier Jahren bin ich Übersetzerin. Ich arbeite freiberuflich, bin also meine eigene Chefin. Die Aufträge sind sehr unterschiedlich: offizielle Dokumente, Prospekte, Kataloge oder Verträge für ausländische Firmen. Da lerne ich immer wieder dazu. Und der letzte Auftrag war wieder mal ein Film. Das macht mir am meisten Spaß. Da überlege ich immer, wie eine Figur wohl spricht und welche Ausdrücke zu ihr passen. Manchmal habe ich sehr viel Arbeit. Dann fange ich morgens um 10 Uhr an und arbeite bis Mitternacht. Es kann aber auch sein, dass ich eine Zeit lang nur wenige Aufträge habe. Dann mache ich mir Sorgen, ob ich schnell wieder einen Auftrag bekomme.\n      </div>",
    "instruction": "6b: Lesen Sie die drei Texte und ergänzen Sie die Tabelle (Stichpunkte). 6c: Welchen Beruf finden Sie interessant? Warum?",
    "type": "cloze",
    "items": [
     {
      "pre": "Tom Dahl — Beruf:",
      "ans": "Gebärdendolmetscher"
     },
     {
      "pre": "Tom Dahl — Arbeitszeiten:",
      "ans": "Montag bis Mittwoch selbstständig, Donnerstag und Freitag stundenweise",
      "alt": [
       "Mo–Mi selbstständig, Do–Fr stundenweise",
       "Mo-Mi selbstständig, Do-Fr stundenweise"
      ]
     },
     {
      "pre": "Tom Dahl — Nachteil:",
      "ans": "schwierig neutral zu bleiben",
      "alt": [
       "neutral bleiben müssen",
       "es war schwierig zu lernen neutral zu bleiben"
      ]
     },
     {
      "pre": "Carina Holst — Beruf:",
      "ans": "Programmiererin",
      "alt": [
       "Programmiererin für App zum Sprachenlernen"
      ]
     },
     {
      "pre": "Carina Holst — Arbeitszeiten:",
      "ans": "Vollzeit"
     },
     {
      "pre": "Carina Holst — Nachteil:",
      "ans": "sinnvolles Feedback funktioniert noch nicht gut",
      "alt": [
       "sinnvolles Feedback geben schwierig"
      ]
     },
     {
      "pre": "Magdalena Duda — Beruf:",
      "ans": "freiberufliche Übersetzerin",
      "alt": [
       "Übersetzerin"
      ]
     },
     {
      "pre": "Magdalena Duda — Vorteil:",
      "ans": "ihre eigene Chefin, Filme übersetzen macht Spaß",
      "alt": [
       "eigene Chefin",
       "Filme übersetzen"
      ]
     },
     {
      "pre": "Magdalena Duda — Nachteil:",
      "ans": "manchmal wenige Aufträge",
      "alt": [
       "manchmal wenige Aufträge und Sorgen",
       "unregelmäßige Arbeitszeiten bis Mitternacht"
      ]
     }
    ],
    "solutionText": "KB 6b–c (Offizielle Lösungstabelle):\n• Tom Dahl: Gebärdendolmetscher | Aufgaben: Kommunikation ermöglichen, dolmetschen (Konferenzen, Behörden, private Feiern), zum Arzt begleiten, Gebärdentelefon | Zeiten: Mo–Mi selbstständig, Do–Fr stundenweise fest/angestellt | Vorteil: jeden Tag andere Aufgaben | Nachteil: schwierig zu lernen, neutral zu bleiben.\n• Carina Holst: Programmiererin (App zum Sprachenlernen) | Aufgaben: App programmieren, mit Autoren zusammenarbeiten, Übungen/Aufgaben programmieren | Zeiten: Vollzeit | Vorteil: leicht speichern, was Lernende sprechen/schreiben | Nachteil: sinnvolles Feedback funktioniert noch nicht gut.\n• Magdalena Duda: freiberufliche Übersetzerin | Aufgaben: Dokumente, Prospekte, Kataloge, Verträge, Filme übersetzen | Zeiten: manchmal von 10 Uhr bis Mitternacht | Vorteil: eigene Chefin, Filme übersetzen macht Spaß | Nachteil: manchmal wenige Aufträge und Sorgen."
   },
   {
    "id": "kb_7a",
    "source": "KB",
    "badge": "KB 7a · 🎧 2.14",
    "title": "Interview mit Magdalena Duda: Fragen und Antworten zuordnen",
    "audioId": "kb_2_14",
    "instruction": "Ein Interview mit Magdalena Duda. Was passt zusammen? Ordnen Sie zu und hören Sie zur Kontrolle.",
    "type": "book-two-col",
    "options": [
     "A",
     "B",
     "C",
     "D"
    ],
    "items": [
     {
      "q": "1. Was für Aufträge gibt es für Sie als Übersetzerin?",
      "ans": "B"
     },
     {
      "q": "2. Was für eine Übersetzung haben Sie zuletzt gemacht?",
      "ans": "C"
     },
     {
      "q": "3. Was für ein Filmprojekt möchten Sie gern mal übersetzen?",
      "ans": "D"
     },
     {
      "q": "4. Mit was für einem Film ist man am schnellsten fertig?",
      "ans": "A"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "Da muss ich nicht lange überlegen: mit einem Stummfilm."
     },
     {
      "k": "B",
      "txt": "Ich übersetze zum Beispiel Dokumente, Verträge und Werbetexte."
     },
     {
      "k": "C",
      "txt": "Einen Kinderfilm. Gerade bin ich mit der Übersetzung fertig geworden."
     },
     {
      "k": "D",
      "txt": "Am liebsten eine romantische Komödie mit Bradley Cooper."
     }
    ],
    "solutionText": "KB 7a: 1 B · 2 C · 3 D · 4 A"
   },
   {
    "id": "kb_7b",
    "source": "KB",
    "badge": "KB 7b",
    "title": "Grammatik entdecken: Interrogativartikel „Was für ein/e?“",
    "grammarId": "g_was_fuer_ein",
    "instruction": "Achten Sie auf die Fragewörter in 7a und ergänzen Sie die Tabelle.",
    "type": "book-flow",
    "flowParts": [
     "Nominativ:  der: was für ein  ·  das: was für ein  ·  die: was für eine  ·  Pl.: was für –\n",
     "Akkusativ:  der: was für einen  ·  das: was für ",
     {
      "num": "(1)",
      "blank": 0
     },
     "  ·  die: was für ",
     {
      "num": "(2)",
      "blank": 1
     },
     "  ·  Pl.: was für ",
     {
      "num": "(3)",
      "blank": 2
     },
     "\n",
     "Dativ:      der: was für ",
     {
      "num": "(4)",
      "blank": 3
     },
     "  ·  das: was für einem  ·  die: was für einer  ·  Pl.: was für –"
    ],
    "items": [
     {
      "ans": "ein"
     },
     {
      "ans": "eine"
     },
     {
      "ans": "–",
      "alt": [
       "-",
       "keine Endung"
      ]
     },
     {
      "ans": "einem"
     }
    ],
    "solutionText": "KB 7b: Akkusativ: was für ein (das), was für eine (die), was für – (Plural) · Dativ: was für einem (der)"
   },
   {
    "id": "kb_7c",
    "source": "KB",
    "badge": "KB 7c",
    "title": "Fragen mit „Was für ein/e?“ ergänzen",
    "grammarId": "g_was_fuer_ein",
    "instruction": "Ergänzen Sie die Fragen mit „Was für ein/e?“ in der richtigen Form.",
    "type": "cloze",
    "items": [
     {
      "pre": "1.",
      "post": "Kurs möchtest du besuchen?",
      "ans": "Was für einen"
     },
     {
      "pre": "2.",
      "post": "Filme siehst du gern?",
      "ans": "Was für"
     },
     {
      "pre": "3.",
      "post": "Buch ist das?",
      "ans": "Was für ein"
     },
     {
      "pre": "4. Mit",
      "post": "App hast du schon gelernt?",
      "ans": "was für einer"
     },
     {
      "pre": "5.",
      "post": "Ausbildung findest du am besten?",
      "ans": "Was für eine"
     },
     {
      "pre": "6.",
      "post": "Videos siehst du am liebsten?",
      "ans": "Was für"
     }
    ],
    "solutionText": "KB 7c: 1. Was für einen Kurs · 2. Was für Filme · 3. Was für ein Buch · 4. Mit was für einer App · 5. Was für eine Ausbildung · 6. Was für Videos"
   },
   {
    "id": "kb_7d_7e",
    "source": "KB",
    "badge": "KB 7d–e",
    "title": "Eigene Fragen mit „Was für ein/e?“ stellen und berichten",
    "grammarId": "g_was_fuer_ein",
    "stimulusHtml": "<div class=\"note-box\"><strong>Stichpunkte:</strong> Handy haben | Filme am liebsten sehen | Computer/Auto/… kaufen möchten | Jobs schon gemacht haben | Kleidung am liebsten tragen | in … Konzerte gehen</div>",
    "instruction": "7d: Schreiben Sie mindestens drei Fragen mit „Was für ein/e?“ und fragen Sie andere Personen. 7e: Berichten Sie.",
    "type": "writing",
    "promptText": "1. Was für ein Handy hast du? — Ich habe ein altes Smartphone.\n2. ...\n3. ...",
    "solutionText": "KB 7d–e Lösungsvorschlag:\n• Was für ein Handy hast du? – Ich habe ein gebrauchtes Smartphone.\n• Was für Filme siehst du am liebsten? – Ich sehe am liebsten Dokumentationen.\n• Was für einen Computer möchtest du kaufen? – Einen leichten Laptop.\n• In was für Konzerte gehst du? – Am liebsten in Rockkonzerte."
   },
   {
    "id": "kb_8a",
    "source": "KB",
    "badge": "KB 8a · 🎧 2.15",
    "title": "Aussprache: b, d und g am Wortende",
    "audioId": "kb_2_15",
    "grammarId": "g_auslautverhaertung",
    "instruction": "Aussprache: b, d und g am Wortende. Was hören Sie? Kreuzen Sie an und ergänzen Sie dann die Regel.",
    "type": "book-inline-choice",
    "dialogueLines": [
     {
      "sp": "1.",
      "parts": [
       "a der Auftrag ",
       {
        "pick": 0,
        "opts": [
         "g",
         "k"
        ]
       },
       "  ·  b die Aufträge ",
       {
        "pick": 1,
        "opts": [
         "g",
         "k"
        ]
       }
      ]
     },
     {
      "sp": "2.",
      "parts": [
       "a der Tag ",
       {
        "pick": 2,
        "opts": [
         "g",
         "k"
        ]
       },
       "  ·  b die Tage ",
       {
        "pick": 3,
        "opts": [
         "g",
         "k"
        ]
       }
      ]
     },
     {
      "sp": "3.",
      "parts": [
       "a der Freund ",
       {
        "pick": 4,
        "opts": [
         "d",
         "t"
        ]
       },
       "  ·  b die Freunde ",
       {
        "pick": 5,
        "opts": [
         "d",
         "t"
        ]
       }
      ]
     },
     {
      "sp": "4.",
      "parts": [
       "a der Abend ",
       {
        "pick": 6,
        "opts": [
         "d",
         "t"
        ]
       },
       "  ·  b die Abende ",
       {
        "pick": 7,
        "opts": [
         "d",
         "t"
        ]
       }
      ]
     },
     {
      "sp": "5.",
      "parts": [
       "a der Urlaub ",
       {
        "pick": 8,
        "opts": [
         "b",
         "p"
        ]
       },
       "  ·  b die Urlaube ",
       {
        "pick": 9,
        "opts": [
         "b",
         "p"
        ]
       }
      ]
     },
     {
      "sp": "6.",
      "parts": [
       "a das Verb ",
       {
        "pick": 10,
        "opts": [
         "b",
         "p"
        ]
       },
       "  ·  b die Verben ",
       {
        "pick": 11,
        "opts": [
         "b",
         "p"
        ]
       }
      ]
     },
     {
      "sp": "Regel",
      "parts": [
       "Am Wortende schreibt man b → spricht ",
       {
        "pick": 12,
        "opts": [
         "b",
         "p"
        ]
       },
       "  |  d → spricht ",
       {
        "pick": 13,
        "opts": [
         "d",
         "t"
        ]
       },
       "  |  g → spricht ",
       {
        "pick": 14,
        "opts": [
         "g",
         "k"
        ]
       }
      ]
     }
    ],
    "items": [
     {
      "ans": "k"
     },
     {
      "ans": "g"
     },
     {
      "ans": "k"
     },
     {
      "ans": "g"
     },
     {
      "ans": "t"
     },
     {
      "ans": "d"
     },
     {
      "ans": "t"
     },
     {
      "ans": "d"
     },
     {
      "ans": "p"
     },
     {
      "ans": "b"
     },
     {
      "ans": "p"
     },
     {
      "ans": "b"
     },
     {
      "ans": "p"
     },
     {
      "ans": "t"
     },
     {
      "ans": "k"
     }
    ],
    "solutionText": "KB 8a: 1a k, 1b g · 2a k, 2b g · 3a t, 3b d · 4a t, 4b d · 5a p, 5b b · 6a p, 6b b · Regel: b → p, d → t, g → k."
   },
   {
    "id": "kb_8b_8c",
    "source": "KB",
    "badge": "KB 8b–c · 🎧 2.16",
    "title": "Aussprache üben: Singular/Plural & Sätze nachsprechen",
    "audioId": "kb_2_16",
    "grammarId": "g_auslautverhaertung",
    "instruction": "8b: Lesen Sie die Wörter laut. 8c: Hören Sie die Sätze und sprechen Sie nach.",
    "type": "writing",
    "promptText": "1. Der letzte Arbeitstag! Heute Abend beginnt der Urlaub!\n2. Komm am Montag und unterschreib den Vertrag.\n3. Bleib doch noch und hilf mir.\n4. Gib mir bitte mehr Zeit für den Auftrag.\n\nEigener Übungssatz:",
    "solutionText": "KB 8b–c: Hart am Wortende gesprochen: Arbeitsta[k], Aben[t], Urlau[p], Monta[k], unterschrei[p], Vertra[k], Blei[p], un[t], Gi[p], Auftra[k]."
   },
   {
    "id": "ub_6a",
    "source": "ÜB",
    "badge": "ÜB 6a",
    "title": "Beruf Dolmetscherin: Wörter in der richtigen Form ergänzen",
    "wordBank": [
     "Dolmetscherin",
     "Ausbildung",
     "freiberuflich",
     "Vollzeit",
     "Kommunikation",
     "ausländischen",
     "Aufträge",
     "begleitet",
     "Behörde",
     "Ausdruck",
     "klappt"
    ],
    "instruction": "Ergänzen Sie die Wörter in der richtigen Form.",
    "type": "book-flow",
    "flowParts": [
     "1. Als ",
     {
      "num": "(1a)",
      "blank": 0
     },
     " sollte man mindestens zwei Sprachen sehr gut können. Dann muss man noch eine ",
     {
      "num": "(1b)",
      "blank": 1
     },
     " machen oder studieren.\n",
     "2. Viele arbeiten ",
     {
      "num": "(2a)",
      "blank": 2
     },
     ", denn es gibt nur wenige Stellen für Angestellte in ",
     {
      "num": "(2b)",
      "blank": 3
     },
     ", also mit 38–40 Stunden pro Woche.\n",
     "3. Ohne Dolmetscher funktioniert die ",
     {
      "num": "(3a)",
      "blank": 4
     },
     " nicht oder schlechter. Für den Kontakt mit ",
     {
      "num": "(3b)",
      "blank": 5
     },
     " Firmen und Geschäftspartnern sind Dolmetscher wichtig.\n",
     "4. Man bekommt oft sehr unterschiedliche ",
     {
      "num": "(4)",
      "blank": 6
     },
     ": Dokumente übersetzen oder Gespräche und Präsentationen direkt dolmetschen.\n",
     "5. Manchmal ",
     {
      "num": "(5a)",
      "blank": 7
     },
     " man Personen zu einem wichtigen Termin oder auch, wenn sie zu einer ",
     {
      "num": "(5b)",
      "blank": 8
     },
     " müssen, zum Beispiel für einen neuen Ausweis.\n",
     "6. Man muss die Sprachen wirklich gut beherrschen, denn jeder ",
     {
      "num": "(6a)",
      "blank": 9
     },
     " muss genau passen. Es kann sonst leicht passieren, dass die Kommunikation nicht problemlos ",
     {
      "num": "(6b)",
      "blank": 10
     },
     "."
    ],
    "items": [
     {
      "ans": "Dolmetscherin"
     },
     {
      "ans": "Ausbildung"
     },
     {
      "ans": "freiberuflich"
     },
     {
      "ans": "Vollzeit"
     },
     {
      "ans": "Kommunikation"
     },
     {
      "ans": "ausländischen",
      "alt": [
       "ausländisch"
      ]
     },
     {
      "ans": "Aufträge"
     },
     {
      "ans": "begleitet",
      "alt": [
       "begleiten"
      ]
     },
     {
      "ans": "Behörde"
     },
     {
      "ans": "Ausdruck"
     },
     {
      "ans": "klappt"
     }
    ],
    "solutionText": "ÜB 6a: 1. Dolmetscherin, Ausbildung · 2. freiberuflich, Vollzeit · 3. Kommunikation, ausländischen · 4. Aufträge · 5. begleitet, Behörde · 6. Ausdruck, klappt"
   },
   {
    "id": "ub_6b",
    "source": "ÜB",
    "badge": "ÜB 6b · 🎧 2.11",
    "title": "Radio-Interview zum Tag der Sprachen (Mira Devi & Jonas Wellmann)",
    "audioId": "ub_2_11",
    "images": [
     {
      "src": "assets/kap8/ub_6b_mira.webp",
      "caption": "Mira Devi · Journalistin",
      "size": "sm"
     },
     {
      "src": "assets/kap8/ub_6b_jonas.webp",
      "caption": "Jonas Wellmann · Flugbegleiter",
      "size": "sm"
     }
    ],
    "instruction": "Hören Sie das Radio-Interview. Was ist richtig: a, b oder c? Kreuzen Sie an.",
    "type": "choice",
    "items": [
     {
      "q": "1. Mira Devi …",
      "opts": [
       "a schreibt für eine Fernsehsendung.",
       "b ist Politikerin.",
       "c hat eine Radiosendung."
      ],
      "ans": "a schreibt für eine Fernsehsendung."
     },
     {
      "q": "2. Mira Devi …",
      "opts": [
       "a muss viele Sprachen sprechen.",
       "b ist viel mit anderen Menschen in Kontakt.",
       "c arbeitet meistens im Büro."
      ],
      "ans": "b ist viel mit anderen Menschen in Kontakt."
     },
     {
      "q": "3. Jonas Wellmann findet seinen Beruf …",
      "opts": [
       "a sehr gut.",
       "b zu stressig.",
       "c nicht sehr spannend."
      ],
      "ans": "a sehr gut."
     },
     {
      "q": "4. Der Nachteil am Beruf von Frau Devi …",
      "opts": [
       "a sind die Arbeitszeiten.",
       "b ist die Bezahlung.",
       "c sind die Reisen."
      ],
      "ans": "c sind die Reisen."
     },
     {
      "q": "5. Der Nachteil am Beruf von Jonas Wellmann …",
      "opts": [
       "a sind die langen Arbeitszeiten.",
       "b ist die kurze Zeit in fremden Städten.",
       "c ist die Bezahlung."
      ],
      "ans": "b ist die kurze Zeit in fremden Städten."
     }
    ],
    "solutionText": "ÜB 6b: 1 a · 2 b · 3 a · 4 c · 5 b"
   },
   {
    "id": "ub_7a",
    "source": "ÜB",
    "badge": "ÜB 7a",
    "title": "Was für ein/e? Fragen an eine Journalistin ergänzen",
    "grammarId": "g_was_fuer_ein",
    "exampleLine": "1. ○ Was für einen Text schreiben Sie gerade? ● Einen Bericht für eine Zeitung.",
    "instruction": "„Was für ein/e?“ Fragen an eine Journalistin. Ergänzen Sie in der richtigen Form.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. ○",
      "post": "Interviews machen Sie? ● Meistens kurze Interviews mit Politikern.",
      "ans": "Was für"
     },
     {
      "pre": "3. ○",
      "post": "Themen interessieren Sie? ● Politische Themen hier in meiner Stadt.",
      "ans": "Was für"
     },
     {
      "pre": "4. ○ Über",
      "post": "Auftrag freuen Sie sich am meisten? ● Über einen Auftrag zu einem spannenden Thema.",
      "ans": "was für einen"
     },
     {
      "pre": "5. ○ Mit",
      "post": "Kollegen arbeiten Sie gern zusammen? ● Mit neugierigen Kollegen.",
      "ans": "was für"
     },
     {
      "pre": "6. ○ In",
      "post": "Team fühlen Sie sich wohl? ● In einem Team mit Profis.",
      "ans": "was für einem"
     },
     {
      "pre": "7. ○",
      "post": "Ausbildung haben Sie gemacht? ● Eine Ausbildung als Journalistin.",
      "ans": "Was für eine"
     },
     {
      "pre": "8. ○ Für",
      "post": "Firma möchten Sie mal arbeiten? ● Für einen Fernsehsender.",
      "ans": "was für eine"
     }
    ],
    "solutionText": "ÜB 7a: 2. Was für Interviews · 3. Was für Themen · 4. Über was für einen Auftrag · 5. Mit was für Kollegen · 6. In was für einem Team · 7. Was für eine Ausbildung · 8. Für was für eine Firma"
   },
   {
    "id": "ub_7b",
    "source": "ÜB",
    "badge": "ÜB 7b",
    "title": "Was für ein/e? wählen und den unbestimmten Artikel ergänzen",
    "grammarId": "g_was_fuer_ein",
    "sideImg": {
     "src": "assets/kap8/ub_7b_gespraech.webp",
     "caption": "ÜB 7b · Gespräch über Tests, Bücher & Projekte"
    },
    "instruction": "Kreuzen Sie die richtige Form an und ergänzen Sie den unbestimmten Artikel oder –.",
    "type": "book-flow",
    "flowParts": [
     "1. ○ Was für ",
     {
      "num": "(1a)",
      "blank": 0
     },
     " Test hast du nächste Woche?  ● ",
     {
      "num": "(1b)",
      "blank": 1
     },
     " Grammatiktest, da muss ich noch ein bisschen lernen.\n\n",
     "2. ○ Was für ",
     {
      "num": "(2a)",
      "blank": 2
     },
     " Präsentation musst du machen?  ● ",
     {
      "num": "(2b)",
      "blank": 3
     },
     " Firmen-Präsentation für den neuen Kunden.\n\n",
     "3. ○ Kannst du mir ein Buch für die Reise empfehlen?  ● Was für ",
     {
      "num": "(3a)",
      "blank": 4
     },
     " Bücher liest du denn gern?  ○ Am liebsten ",
     {
      "num": "(3b)",
      "blank": 5
     },
     " spannende Bücher.\n\n",
     "4. ○ Von was für ",
     {
      "num": "(4a)",
      "blank": 6
     },
     " Projekt hat Sarah erzählt?  ● Ach, von ",
     {
      "num": "(4b)",
      "blank": 7
     },
     " interessanten Projekt mit einem ausländischen Kunden.\n\n",
     "5. ○ Wir wollen mit der Firma einen Ausflug machen.  ● Was für ",
     {
      "num": "(5a)",
      "blank": 8
     },
     " Ausflug wollt ihr machen?  ○ Wahrscheinlich machen wir ",
     {
      "num": "(5b)",
      "blank": 9
     },
     " Tagesausflug nach Frankfurt."
    ],
    "items": [
     {
      "ans": "einen"
     },
     {
      "ans": "Einen",
      "alt": [
       "einen"
      ]
     },
     {
      "ans": "eine"
     },
     {
      "ans": "Eine",
      "alt": [
       "eine"
      ]
     },
     {
      "ans": "–",
      "alt": [
       "-"
      ]
     },
     {
      "ans": "–",
      "alt": [
       "-"
      ]
     },
     {
      "ans": "einem"
     },
     {
      "ans": "einem"
     },
     {
      "ans": "einen"
     },
     {
      "ans": "einen"
     }
    ],
    "solutionText": "ÜB 7b: 1. einen / Einen · 2. eine / Eine · 3. – / – · 4. einem / einem · 5. einen / einen"
   },
   {
    "id": "ub_7c",
    "source": "ÜB",
    "badge": "ÜB 7c",
    "title": "Partner-Tabelle: Fragen mit „Was für ein/e?“ zu Henrik, Lili & Murat",
    "grammarId": "g_was_fuer_ein",
    "stimulusHtml": "<div class=\"two-col-ref\" style=\"margin-bottom:10px;\">\n        <div><strong>Teil A:</strong><br>• <strong>Henrik:</strong> Prüfung = in Englisch | Tipp = Lernplan machen<br>• <strong>Lili:</strong> Problem = nicht alles verstehen<br>• <strong>Murat:</strong> Prüfung = mündliche Prüfung</div>\n        <div><strong>Teil B:</strong><br>• <strong>Henrik:</strong> Problem = zu wenig Zeit<br>• <strong>Lili:</strong> Prüfung = schriftlichen Kurstest | Tipp = in der Gruppe lernen<br>• <strong>Murat:</strong> Problem = sehr nervös sein | Tipp = mit Freunden üben</div>\n      </div>",
    "instruction": "Fragen Sie mit „Was für ein/e?“ und ergänzen Sie die Informationen. Allein: Ergänzen Sie Tabelle A mit den Informationen aus Tabelle B.",
    "type": "cloze",
    "items": [
     {
      "pre": "Henrik — Problem?",
      "ans": "zu wenig Zeit"
     },
     {
      "pre": "Lili — Prüfung?",
      "ans": "schriftlichen Kurstest",
      "alt": [
       "schriftlicher Kurstest",
       "ein schriftlicher Kurstest",
       "einen schriftlichen Kurstest",
       "schriftlichen Kurztest",
       "ein schriftlicher Kurztest",
       "einen schriftlichen Kurztest"
      ]
     },
     {
      "pre": "Lili — Tipp?",
      "ans": "in der Gruppe lernen"
     },
     {
      "pre": "Murat — Problem?",
      "ans": "sehr nervös sein",
      "alt": [
       "er ist sehr nervös",
       "nervös sein"
      ]
     },
     {
      "pre": "Murat — Tipp?",
      "ans": "mit Freunden üben"
     },
     {
      "pre": "Beispielfrage für Lili (Prüfung):",
      "ans": "Was für eine Prüfung macht Lili?",
      "alt": [
       "Was für eine Prüfung macht Lili"
      ]
     }
    ],
    "solutionText": "ÜB 7c: Henrik (Problem: zu wenig Zeit) · Lili (Prüfung: schriftlichen Kurstest, Tipp: in der Gruppe lernen) · Murat (Problem: sehr nervös sein, Tipp: mit Freunden üben)."
   },
   {
    "id": "ub_8a_8b",
    "source": "ÜB",
    "badge": "ÜB 8a–b · 🎧 2.12",
    "title": "Aussprache: b, d, g am Wortende in Sätzen (ÜB 8a–b)",
    "audioId": "ub_2_12",
    "grammarId": "g_auslautverhaertung",
    "instruction": "8a: Wie spricht man b, d und g? Hören Sie zur Kontrolle. 8b: Lesen Sie die Sätze laut.",
    "type": "book-inline-choice",
    "dialogueLines": [
     {
      "sp": "1.",
      "parts": [
       "Hast du den spannenden Film über Finnland gesehen? — spannen",
       {
        "pick": 0,
        "opts": [
         "d",
         "t"
        ]
       },
       "en / Finnlan",
       {
        "pick": 1,
        "opts": [
         "d",
         "t"
        ]
       }
      ]
     },
     {
      "sp": "2.",
      "parts": [
       "Spannend? Ich mag Filme über andere Länder, aber das war nicht spannend. — Spannen",
       {
        "pick": 2,
        "opts": [
         "d",
         "t"
        ]
       },
       " / ma",
       {
        "pick": 3,
        "opts": [
         "g",
         "k"
        ]
       },
       " / spannen",
       {
        "pick": 4,
        "opts": [
         "d",
         "t"
        ]
       }
      ]
     },
     {
      "sp": "3.",
      "parts": [
       "Am Dienstag hab‘ ich einen dringenden Auftrag bekommen. — Diensta",
       {
        "pick": 5,
        "opts": [
         "g",
         "k"
        ]
       },
       " / ha",
       {
        "pick": 6,
        "opts": [
         "b",
         "p"
        ]
       },
       "‘ / dringen",
       {
        "pick": 7,
        "opts": [
         "d",
         "t"
        ]
       },
       "en / Auftra",
       {
        "pick": 8,
        "opts": [
         "g",
         "k"
        ]
       }
      ]
     },
     {
      "sp": "4.",
      "parts": [
       "Vor dem Urlaub ist immer alles dringend, aber dann hast du zehn Tage Pause von den Aufträgen. — Urlau",
       {
        "pick": 9,
        "opts": [
         "b",
         "p"
        ]
       },
       " / dringen",
       {
        "pick": 10,
        "opts": [
         "d",
         "t"
        ]
       },
       " / Ta",
       {
        "pick": 11,
        "opts": [
         "g",
         "k"
        ]
       },
       "e / Aufträ",
       {
        "pick": 12,
        "opts": [
         "g",
         "k"
        ]
       },
       "en"
      ]
     },
     {
      "sp": "5.",
      "parts": [
       "Am Abend hab‘ ich fast immer frei – das find‘ ich an meinem Job super. — Aben",
       {
        "pick": 13,
        "opts": [
         "d",
         "t"
        ]
       },
       " / Jo",
       {
        "pick": 14,
        "opts": [
         "b",
         "p"
        ]
       }
      ]
     },
     {
      "sp": "6.",
      "parts": [
       "Manche Kollegen müssen auch an den Abenden und am Wochenende arbeiten. — Aben",
       {
        "pick": 15,
        "opts": [
         "d",
         "t"
        ]
       },
       "en / un",
       {
        "pick": 16,
        "opts": [
         "d",
         "t"
        ]
       }
      ]
     }
    ],
    "items": [
     {
      "ans": "d"
     },
     {
      "ans": "t"
     },
     {
      "ans": "t"
     },
     {
      "ans": "k"
     },
     {
      "ans": "t"
     },
     {
      "ans": "k"
     },
     {
      "ans": "b"
     },
     {
      "ans": "d"
     },
     {
      "ans": "k"
     },
     {
      "ans": "p"
     },
     {
      "ans": "t"
     },
     {
      "ans": "g"
     },
     {
      "ans": "g"
     },
     {
      "ans": "t"
     },
     {
      "ans": "p"
     },
     {
      "ans": "d"
     },
     {
      "ans": "t"
     }
    ],
    "solutionText": "ÜB 8a: 1. spannen[d]en, Finnlan[t] · 2. Spannen[t], ma[k], spannen[t] · 3. Diensta[k], ha[b]’, dringen[d]en, Auftra[k] · 4. Urlau[p], dringen[t], Ta[g]e, Aufträ[g]en · 5. Aben[t], Jo[p] · 6. Aben[d]en, un[t]"
   },
   {
    "id": "ub_8c",
    "source": "ÜB",
    "badge": "ÜB 8c",
    "title": "Diktat & Sätze mit b, d, g am Wortende schreiben",
    "images": [
     {
      "src": "assets/kap8/ub_8c_diktat.webp",
      "caption": "ÜB 8c · Sätze schreiben und diktieren",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\"><strong>Wörter:</strong> am Freitagabend | Frau Demir | Herr Rode | Kino | Band | Ticket | Konzert | spannend | keine Zeit | Job | Aufträge | anstrengend | fremd | haben | und | treffen | er/sie mag | Geld | Geburtstag | bald | Montag | Urlaub | Koffer packen | Strand | Wald | gehen | plötzlich | Freund | Ausland | Kind</div>",
    "instruction": "Schreiben Sie drei Sätze mit Wörtern aus dem Kasten und lesen Sie sie laut.",
    "type": "writing",
    "promptText": "Am Freitagabend geht mein Freund ...",
    "solutionText": "ÜB 8c Beispiele:\n1. Am Freitagabend geht mein Freund ins Kino und trifft Frau Demir.\n2. Am Montag fährt Herr Rode in den Urlaub und packt schnell seinen Koffer.\n3. Das Konzert mit der Band war spannend, aber mein Job ist bald sehr anstrengend."
   }
  ]
 },
 {
  "id": "mod4",
  "short": "4. Voneinander lernen & Präsentation",
  "title": "Modul 4 · Voneinander lernen & Präsentation (KB S. 22–23 · ÜB S. 96–98)",
  "sub": "Soziale Projekte („Repair-Café“, „Lernkoffer“, „Vorleser“), Zeitungsartikel lesen & Präsentation aufbauen",
  "tasks": [
   {
    "id": "kb_9a",
    "source": "KB",
    "badge": "KB 9a",
    "title": "Webseite „Nachbarn für Nachbarn“: Projekte verstehen",
    "images": [
     {
      "src": "assets/kap8/kb_9a_grosseltern.webp",
      "caption": "Großeltern werden und finden",
      "size": "sm"
     },
     {
      "src": "assets/kap8/kb_9a_essen.webp",
      "caption": "Tausche Essen für Hilfe",
      "size": "sm"
     },
     {
      "src": "assets/kap8/kb_9a_repair.webp",
      "caption": "Repair-Café",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.55;\">\n        <strong>Nachbarn für Nachbarn — Wir machen das Leben in unserem Viertel besser!</strong><br>\n        <em>Das sind wir:</em> Unser Verein existiert schon seit 10 Jahren und aktuell gibt es über 20 verschiedene Projekte und mehr als 50 Freiwillige. Unsere Idee ist einfach: Jede/r hat Talente und wir können alle voneinander lernen und uns helfen.<br><br>\n        <strong>1. Großeltern werden und finden:</strong> Sie sind schon in Rente und haben viel Zeit? Sie haben Kinder und brauchen einen Babysitter? Wir bringen Familien und Senioren zusammen! In unserer Bücherei können „Großeltern“ und „Enkel“ zusammen spielen, lernen und Spaß haben.<br>\n        <strong>2. Tausche Essen für Hilfe:</strong> Wir alle brauchen mal Hilfe: im Garten, beim Putzen oder Spülen, am PC oder beim Sprachenlernen für den Urlaub. Und jede/r kann mal helfen – und bekommt als Dankeschön für den Service eine Einladung zum Essen.<br>\n        <strong>3. Repair-Café:</strong> Wir werfen so viele Dinge weg, weil die Reparatur zu teuer ist. In unserem Repair-Café möchten wir das ändern. Bringen Sie Ihr kaputtes „Ding“. Sie können hier lernen, wie Sie es selbst reparieren. Wir haben das passende Werkzeug.\n      </div>",
    "instruction": "Lesen Sie die Webseite. Was ist „Nachbarn für Nachbarn“? Welche Projekte gibt es? Antworten Sie kurz.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Seit wann existiert der Verein?",
      "ans": "seit 10 Jahren",
      "alt": [
       "10 Jahre",
       "seit zehn Jahren"
      ]
     },
     {
      "pre": "2. Wie viele Projekte und Freiwillige gibt es?",
      "ans": "über 20 Projekte und über 50 Freiwillige",
      "alt": [
       "über 20 Projekte, mehr als 50 Freiwillige"
      ]
     },
     {
      "pre": "3. Projekt 1 bringt zusammen:",
      "ans": "Familien und Senioren",
      "alt": [
       "Senioren als Babysitter und Familien",
       "Großeltern und Enkel"
      ]
     },
     {
      "pre": "4. Projekt 2 tauscht Hilfe gegen:",
      "ans": "eine Einladung zum Essen",
      "alt": [
       "Essen"
      ]
     },
     {
      "pre": "5. Projekt 3 (Repair-Café) hilft beim:",
      "ans": "Reparieren",
      "alt": [
       "Dinge selbst reparieren",
       "Reparieren mit passendem Werkzeug"
      ]
     }
    ],
    "solutionText": "KB 9a: Den Verein „Nachbarn für Nachbarn“ gibt es seit 10 Jahren (>20 Projekte, >50 Freiwillige). Man kann mitmachen oder ein eigenes Projekt starten: Senioren als Babysitter in Familien bringen; Hilfe gegen Essen tauschen; Dinge gemeinsam mit passendem Werkzeug reparieren."
   },
   {
    "id": "kb_9b_9c",
    "source": "KB",
    "badge": "KB 9b–c · 🎧 2.17",
    "title": "Interview „Repair-Café“: Erwartete und gehörte Fragen",
    "audioId": "kb_2_17",
    "instruction": "9b: Sie hören gleich ein Interview über das Projekt „Repair-Café“. Welche Fragen erwarten Sie? 9c: Hören Sie. Welche Fragen beantwortet das Interview?",
    "type": "writing",
    "promptText": "Erwartete Fragen (9b): Wer repariert die Sachen? ...\nIm Interview beantwortet (9c): ...",
    "solutionText": "KB 9b–c (Offizielle Lösung):\nIm Interview werden beantwortet: Wer repariert die Sachen? · Wer kann seine Sachen dorthin bringen? · Welche Sachen bringen die Leute? · Wie viel kostet eine Reparatur? · Wer kann mitmachen? · Kann man dort selbst etwas lernen? · Gibt es eine Website? · Wo ist das Café? · Wann hat das Café geöffnet?"
   },
   {
    "id": "kb_9d",
    "source": "KB",
    "badge": "KB 9d · 🎧 2.17",
    "title": "Interview „Repair-Café“: Fünf Detailfragen beantworten",
    "audioId": "kb_2_17",
    "instruction": "Hören Sie noch einmal und beantworten Sie die Fragen.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Was macht Andreas Stamm?",
      "ans": "Er organisiert die Treffen und hilft bei Reparaturen.",
      "alt": [
       "organisiert die Treffen im Repair-Café und hilft bei Reparaturen"
      ]
     },
     {
      "pre": "2. Wie viel kostet eine Reparatur?",
      "ans": "Die Reparatur ist umsonst, nur Material muss man bezahlen.",
      "alt": [
       "nichts, nur das Material",
       "umsonst, nur Material zahlen"
      ]
     },
     {
      "pre": "3. Was passiert, wenn man etwas nicht reparieren kann?",
      "ans": "Sie helfen bei der Wahl von einem neuen Gerät.",
      "alt": [
       "Hilfe bei der Wahl von einem neuen Gerät"
      ]
     },
     {
      "pre": "4. Wer kann beim Repair-Café mitmachen?",
      "ans": "jeder",
      "alt": [
       "im Prinzip jeder"
      ]
     },
     {
      "pre": "5. Wo ist das Café?",
      "ans": "neben der Sporthalle"
     }
    ],
    "solutionText": "KB 9d:\n1. Andreas Stamm organisiert die Treffen im Repair-Café und hilft auch bei Reparaturen.\n2. Die Reparatur selbst ist umsonst, man muss nur das Material bezahlen.\n3. Das Repair-Café hilft bei der Wahl von einem neuen Gerät.\n4. Jeder.\n5. Neben der Sporthalle."
   },
   {
    "id": "kb_9e",
    "source": "KB",
    "badge": "KB 9e",
    "title": "Ähnliche soziale Projekte recherchieren & berichten",
    "instruction": "Welche ähnlichen Projekte kennen Sie? Recherchieren und berichten Sie.",
    "type": "writing",
    "promptText": "Projektname: ...\nWo gibt es das? ...\nWas machen die Leute? ...",
    "solutionText": "KB 9e Beispiel: „Leihladen / Bibliothek der Dinge“ in Berlin oder Wien: Nachbarn können dort Werkzeuge, Nähmaschinen oder Campingausrüstung kostenlos ausleihen, statt alles neu zu kaufen."
   },
   {
    "id": "kb_10a",
    "source": "KB",
    "badge": "KB 10a · 🎧 2.18",
    "title": "Präsentation zum Projekt „Lernkoffer“: Richtig oder falsch?",
    "audioId": "kb_2_18",
    "instruction": "Hören Sie eine kurze Präsentation zum Projekt „Lernkoffer“. Sind die Sätze richtig oder falsch?",
    "type": "tf",
    "items": [
     {
      "q": "1. Die „Lernkoffer“ sind für Lehrer und Lehrerinnen.",
      "ans": "falsch"
     },
     {
      "q": "2. Vor der Arbeit mit den Lernkoffern besucht man einen Kurs.",
      "ans": "richtig"
     },
     {
      "q": "3. Die Freiwilligen helfen in den Pausen.",
      "ans": "falsch"
     },
     {
      "q": "4. Lehrende und Freiwillige arbeiten eng zusammen.",
      "ans": "richtig"
     }
    ],
    "solutionText": "KB 10a: 1. falsch (für Schülerinnen und Schüler) · 2. richtig · 3. falsch (am Nachmittag) · 4. richtig"
   },
   {
    "id": "kb_10b",
    "source": "KB",
    "badge": "KB 10b",
    "title": "Redemittel für eine Präsentation den Phasen 1–3 zuordnen",
    "redemittelId": "r_praesentation",
    "sideImg": {
     "src": "assets/kap8/kb_10b_praesentation.webp",
     "caption": "KB 10b · Präsentation in drei Phasen"
    },
    "instruction": "Welche Ausdrücke passen zu welcher Phase der Präsentation? Ordnen Sie zu.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "Phase 1: Einleitung",
     "Phase 2: Hauptteil",
     "Phase 3: Schluss"
    ],
    "rows": [
     {
      "label": "1. Ich finde wichtig, dass …",
      "ans": "Phase 2: Hauptteil"
     },
     {
      "label": "2. Ich habe das Thema … gewählt, weil …",
      "ans": "Phase 1: Einleitung"
     },
     {
      "label": "3. Zum ersten Punkt: …",
      "ans": "Phase 2: Hauptteil"
     },
     {
      "label": "4. Mir gefällt besonders, dass …",
      "ans": "Phase 2: Hauptteil"
     },
     {
      "label": "5. Vielen Dank.",
      "ans": "Phase 3: Schluss"
     },
     {
      "label": "6. Haben Sie / Habt ihr Fragen?",
      "ans": "Phase 3: Schluss"
     },
     {
      "label": "7. Mein Thema ist …",
      "ans": "Phase 1: Einleitung"
     },
     {
      "label": "8. Ich gebe Ihnen/euch ein Beispiel: …",
      "ans": "Phase 2: Hauptteil"
     },
     {
      "label": "9. Zuerst spreche ich über …, dann über …",
      "ans": "Phase 1: Einleitung"
     },
     {
      "label": "10. Kurz gesagt: …",
      "ans": "Phase 3: Schluss"
     },
     {
      "label": "11. Ich möchte Ihnen/euch … vorstellen: …",
      "ans": "Phase 1: Einleitung"
     },
     {
      "label": "12. Gibt es noch Fragen?",
      "ans": "Phase 3: Schluss"
     }
    ],
    "solutionText": "KB 10b: Phase 1 (Einleitung): 2, 7, 9, 11 · Phase 2 (Hauptteil): 1, 3, 4, 8 · Phase 3 (Schluss): 5, 6, 10, 12"
   },
   {
    "id": "kb_11a",
    "source": "KB",
    "badge": "KB 11a",
    "title": "Was sollte man bei einer Präsentation beachten?",
    "redemittelId": "r_tipps_lernen",
    "grammarId": "g_sollte",
    "instruction": "Was sollte man bei einer Präsentation beachten? Ordnen Sie zu: beim Vorbereiten oder beim Vortragen.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "beim Vorbereiten",
     "beim Vortragen"
    ],
    "rows": [
     {
      "label": "1. Bilder zeigen (Beispiel)",
      "ans": "beim Vortragen"
     },
     {
      "label": "2. nicht vorlesen",
      "ans": "beim Vortragen"
     },
     {
      "label": "3. die anderen ansehen",
      "ans": "beim Vortragen"
     },
     {
      "label": "4. die Zuhörer/innen direkt ansprechen",
      "ans": "beim Vortragen"
     },
     {
      "label": "5. einen interessanten Inhalt wählen",
      "ans": "beim Vorbereiten"
     },
     {
      "label": "6. eine Gliederung machen",
      "ans": "beim Vorbereiten"
     },
     {
      "label": "7. laut genug sprechen",
      "ans": "beim Vortragen"
     },
     {
      "label": "8. vor der Präsentation üben",
      "ans": "beim Vorbereiten"
     },
     {
      "label": "9. Stichpunkte notieren",
      "ans": "beim Vorbereiten"
     }
    ],
    "solutionText": "KB 11a:\n• beim Vorbereiten: einen interessanten Inhalt wählen, eine Gliederung machen, Stichpunkte notieren, vor der Präsentation üben.\n• beim Vortragen: Bilder zeigen, nicht vorlesen, die anderen ansehen, die Zuhörer/innen direkt ansprechen, laut genug sprechen.\nTipp (KB): Nehmen Sie Ihre Präsentation mit dem Handy auf und hören Sie sie an!"
   },
   {
    "id": "kb_11b",
    "source": "KB",
    "badge": "KB 11b",
    "title": "Eine kurze Präsentation schreiben (Stadt, Beruf oder Hobby)",
    "redemittelId": "r_praesentation",
    "instruction": "Eine kurze Präsentation. Wählen Sie ein Thema und schreiben Sie Ihre Präsentation mit Einleitung, Hauptteil und Schluss.",
    "type": "writing",
    "promptText": "Einleitung: Hallo zusammen, ich möchte euch heute ... vorstellen. Ich habe dieses Thema gewählt, weil ...\nHauptteil: Zuerst spreche ich über ... Ich gebe euch ein Beispiel ...\nSchluss: Kurz gesagt: ... Vielen Dank! Habt ihr noch Fragen?",
    "solutionText": "KB 11b Beispiel: „Hallo zusammen, mein Thema ist mein Hobby Fotografie. Ich habe das Thema gewählt, weil ich gern in der Natur bin. Zum ersten Punkt: Man braucht keine teure Kamera, ein Handy reicht oft. Mir gefällt besonders, dass man schöne Momente behalten kann. Kurz gesagt: Fotografieren macht kreativ. Vielen Dank! Habt ihr Fragen?“"
   },
   {
    "id": "ub_9a",
    "source": "ÜB",
    "badge": "ÜB 9a",
    "title": "Leseerwartungen: „Was Manager von Jugendlichen lernen können“",
    "images": [
     {
      "src": "assets/kap8/ub_9a_workshop.webp",
      "caption": "ÜB 9a · Überschriften und Foto zum Artikel",
      "size": "md"
     }
    ],
    "instruction": "Lesen Sie die Überschrift in 9b und sehen Sie das Foto an. Welche Informationen erwarten Sie im Artikel? Kreuzen Sie an.",
    "type": "writing",
    "promptText": "1. Wo ist der Workshop? / 2. Wer lernt von wem? / 3. Was lernen die Leute? / 4. Wann gibt es Pausen? / 5. Warum sind dort Jugendliche? / 6. Wie alt sind die Jugendlichen? / 7. Wie viele Manager/innen sind da? / 8. Wie lange dauert der Workshop? / 9. Was essen und trinken die Teilnehmenden?\n\nIch erwarte Informationen zu den Fragen:",
    "solutionText": "ÜB 9a/9b: Im Artikel werden tatsächlich beantwortet: 1 (Wo?), 2 (Wer lernt von wem?), 3 (Was lernen die Leute?), 5 (Warum Jugendliche?), 6 (Wie alt?), 7 (Wie viele Manager?), 8 (Wie lange dauert er?). Fragen 4 und 9 werden NICHT beantwortet."
   },
   {
    "id": "ub_9b",
    "source": "ÜB",
    "badge": "ÜB 9b",
    "title": "Zeitungsartikel lesen: In welchen Zeilen stehen die Antworten?",
    "sideImg": {
     "src": "assets/kap8/ub_9b_paula.webp",
     "caption": "ÜB 9b · Paula (12) im Workshop"
    },
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.5;font-size:13px;\">\n        <strong>Zeile 1–9:</strong> „Mir ist wichtig, dass ich wichtig bin.“ – So stellt sich Paula eine Managerin vor. Die „echten“ Teilnehmenden im Managerkurs lachen. Ob sie (Z. 5) wirklich so sind? An diesem Wochenende können sie über diese und andere Sätze nachdenken und kontrollieren: Ist das vielleicht wahr?<br>\n        <strong>Zeile 10–21:</strong> Paula ist 12 Jahre alt und dieses Wochenende ist für sie ganz anders als ein normales Wochenende. Zusammen mit 15 anderen Jugendlichen zwischen 12 und 15 Jahren besucht sie ein Wochenende lang mit 21 (Z. 15) Managern und Managerinnen aus der Wirtschaft einen Workshop in einem alten Fabrikgebäude in Berlin. Aber auch für die Erwachsenen ist es eine ganz neue Erfahrung, denn in diesem Workshop sind sie wieder die Schüler/innen und lernen (Z. 20) von den Jugendlichen. Die Jugendlichen zeigen den Teilnehmenden, wie sie Probleme lösen: Sie sind kreativ und offen für neue Lösungen.<br>\n        <strong>Zeile 22–30:</strong> Für die Erwachsenen ist es spannend, dass die Jugendlichen anders denken und dass man nicht gleich Nein (Z. 25) zu neuen Ideen sagen sollte. Sie sehen, dass Jugendliche nicht so gestresst sind und auch deshalb Probleme ganz anders lösen – und das oft erfolgreich.<br>\n        <strong>Zeile 31–44:</strong> Nach dem Kennenlernen spielen die Jugendlichen Manager. Sie bekommen Zettel mit Problemen aus dem echten Arbeitsleben von den Teilnehmenden. Zum Beispiel die Frage, wie man (Z. 35) für ein Produkt besser Werbung machen kann. Auch die Jugendlichen diskutieren länger, aber sie haben Spaß dabei und die Manager und Managerinnen hören zu. Am Ende des Seminars haben die Jugendlichen zu allen Fragen Antworten (Z. 40) gefunden. Und die Manager? Die möchten die Jugendlichen wiedersehen und noch mal einen Workshop zusammen machen – und in Zukunft auch mal andere Ideen ausprobieren.\n      </div>",
    "instruction": "Lesen Sie den Artikel. In welchen Zeilen finden Sie Antworten auf die Fragen aus 9a? Schreiben Sie „–“, wenn es keine Information gibt.",
    "type": "cloze",
    "items": [
     {
      "pre": "Frage 2 (Wer lernt von wem?) → Zeile:",
      "ans": "18-20",
      "alt": [
       "18–20",
       "Zeile 18-20",
       "Zeile 18–20"
      ]
     },
     {
      "pre": "Frage 3 (Was lernen die Leute?) → Zeile:",
      "ans": "23-26",
      "alt": [
       "23–26",
       "Zeile 23-26",
       "Zeile 23–26",
       "20-26"
      ]
     },
     {
      "pre": "Frage 4 (Wann gibt es Pausen?) → Zeile:",
      "ans": "–",
      "alt": [
       "-"
      ]
     },
     {
      "pre": "Frage 5 (Warum sind dort Jugendliche?) → Zeile:",
      "ans": "26-30",
      "alt": [
       "26–30",
       "Zeile 26-30",
       "Zeile 26–30"
      ]
     },
     {
      "pre": "Frage 6 (Wie alt sind die Jugendlichen?) → Zeile:",
      "ans": "13-14",
      "alt": [
       "13–14",
       "Zeile 13-14",
       "Zeile 13–14",
       "10-14"
      ]
     },
     {
      "pre": "Frage 7 (Wie viele Manager/innen?) → Zeile:",
      "ans": "14-15",
      "alt": [
       "14–15",
       "Zeile 14-15",
       "Zeile 14–15"
      ]
     },
     {
      "pre": "Frage 8 (Wie lange dauert der Workshop?) → Zeile:",
      "ans": "5-6 / 14",
      "alt": [
       "5–6 / 14",
       "14",
       "5-6",
       "5–6",
       "Zeile 5-6",
       "Zeile 14"
      ]
     },
     {
      "pre": "Frage 9 (Was essen/trinken sie?) → Zeile:",
      "ans": "–",
      "alt": [
       "-"
      ]
     }
    ],
    "solutionText": "ÜB 9b: 1. Zeile 16–17 · 2. Zeile 18–20 · 3. Zeile 23–26 · 4. – · 5. Zeile 26–30 · 6. Zeile 13–14 · 7. Zeile 14–15 · 8. Zeile 5–6 und 14 · 9. –"
   },
   {
    "id": "ub_9c",
    "source": "ÜB",
    "badge": "ÜB 9c",
    "title": "Mail von Sonnie an Tabea mit Infos aus dem Artikel ergänzen",
    "instruction": "Ergänzen Sie die E-Mail mit Informationen aus dem Artikel in 9b.",
    "type": "book-flow",
    "flowParts": [
     "Hallo Tabea,\n",
     "ich habe einen interessanten Artikel über einen Workshop für Personen im Management gelesen.\n",
     "Stell dir vor: In dem Workshop zeigen ",
     {
      "num": "(1)",
      "blank": 0
     },
     " einer Gruppe von ",
     {
      "num": "(2)",
      "blank": 1
     },
     ", wie sie besser arbeiten können. Das hört sich verrückt an, oder? Die Jugendlichen sind zwischen ",
     {
      "num": "(3)",
      "blank": 2
     },
     " und ",
     {
      "num": "(4)",
      "blank": 3
     },
     " Jahre alt. An dem ",
     {
      "num": "(5)",
      "blank": 4
     },
     " haben 21 Manager und Managerinnen teilgenommen. Der Workshop war in ",
     {
      "num": "(6)",
      "blank": 5
     },
     " in einer alten Fabrik und hat zwei ",
     {
      "num": "(7)",
      "blank": 6
     },
     " gedauert. Die Jugendlichen haben ",
     {
      "num": "(8)",
      "blank": 7
     },
     " gespielt und Lösungen für echte ",
     {
      "num": "(9)",
      "blank": 8
     },
     " gefunden. Die Erwachsenen haben gelernt, dass man Probleme sehr kreativ lösen kann. Sie sind jetzt offener für neue ",
     {
      "num": "(10)",
      "blank": 9
     },
     ".\n",
     "Das könnten wir mal für unser Team ausprobieren! Ich bin mir sicher, dass jeder bei so einem Workshop etwas Neues lernen kann.\n",
     "Viele Grüße, Sonnie"
    ],
    "items": [
     {
      "ans": "Jugendliche",
      "alt": [
       "16 Jugendliche"
      ]
     },
     {
      "ans": "Managern",
      "alt": [
       "Managern und Managerinnen",
       "Erwachsenen"
      ]
     },
     {
      "ans": "12"
     },
     {
      "ans": "15"
     },
     {
      "ans": "Workshop",
      "alt": [
       "Seminar"
      ]
     },
     {
      "ans": "Berlin"
     },
     {
      "ans": "Tage"
     },
     {
      "ans": "Manager",
      "alt": [
       "Managerinnen und Manager"
      ]
     },
     {
      "ans": "Probleme",
      "alt": [
       "Fragen"
      ]
     },
     {
      "ans": "Lösungen",
      "alt": [
       "Ideen"
      ]
     }
    ],
    "solutionText": "ÜB 9c: 1. Jugendliche · 2. Managern · 3. 12 · 4. 15 · 5. Workshop · 6. Berlin · 7. Tage · 8. Manager · 9. Probleme · 10. Lösungen"
   },
   {
    "id": "ub_10a",
    "source": "ÜB",
    "badge": "ÜB 10a",
    "title": "Präsentationswortschatz: Was passt nicht?",
    "images": [
     {
      "src": "assets/kap8/ub_10a_team.webp",
      "caption": "ÜB 10a · Präsentation gemeinsam vorbereiten",
      "size": "sm"
     }
    ],
    "instruction": "Welches Wort passt nicht? Streichen Sie durch.",
    "type": "choice",
    "items": [
     {
      "q": "1. Informationen:",
      "opts": [
       "sammeln",
       "recherchieren",
       "suchen",
       "machen"
      ],
      "ans": "machen"
     },
     {
      "q": "2. Berichte:",
      "opts": [
       "hören",
       "probieren",
       "lesen",
       "schreiben"
      ],
      "ans": "probieren"
     },
     {
      "q": "3. Projekte:",
      "opts": [
       "planen",
       "beschreiben",
       "lesen",
       "machen"
      ],
      "ans": "lesen"
     },
     {
      "q": "4. Präsentationen:",
      "opts": [
       "halten",
       "vorbereiten",
       "sprechen",
       "hören"
      ],
      "ans": "sprechen"
     },
     {
      "q": "5. Stichwörter:",
      "opts": [
       "notieren",
       "sammeln",
       "ordnen",
       "lösen"
      ],
      "ans": "lösen"
     }
    ],
    "solutionText": "ÜB 10a (passt nicht): 1. machen · 2. probieren · 3. lesen · 4. sprechen · 5. lösen"
   },
   {
    "id": "ub_10b_10c",
    "source": "ÜB",
    "badge": "ÜB 10b–c · 🎧 2.13",
    "title": "Präsentation „Vorleser“: Ausdrücke A–G zuordnen & kontrollieren",
    "audioId": "ub_2_13",
    "redemittelId": "r_praesentation",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\">\n        <strong>Ausdrücke A–G:</strong><br>\n        <strong>A</strong> Zum ersten Punkt: … · <strong>B</strong> … ich möchte euch das Projekt „Vorleser“ vorstellen. · <strong>C</strong> Kurz gesagt: … · <strong>D</strong> Ich habe das Projekt gewählt, weil … · <strong>E</strong> Zuerst spreche ich über … · <strong>F</strong> Vielen Dank! Gibt es noch Fragen? · <strong>G</strong> Mir gefällt besonders, dass …\n      </div>",
    "instruction": "10b: Lesen Sie den Auszug aus der Präsentation. Welcher Ausdruck A–G passt wo? 10c: Hören Sie zur Kontrolle.",
    "type": "book-flow",
    "flowParts": [
     "Hallo, (1) ",
     {
      "num": "(1)",
      "blank": 0
     },
     " Das ist ein Projekt hier bei uns in der Stadt. (2) ",
     {
      "num": "(2)",
      "blank": 1
     },
     " es mir gut gefällt und weil ein Freund von mir mitmacht. Nun, was ist das genau, das Projekt „Vorleser“?\n",
     "(3) ",
     {
      "num": "(3)",
      "blank": 2
     },
     " das Projekt selbst, dann spreche ich über die Gründe, warum es das Projekt gibt.\n",
     "(4) ",
     {
      "num": "(4)",
      "blank": 3
     },
     " Das Projekt ist ganz einfach: Junge Leute lesen alten Menschen ein- oder zweimal pro Woche eine Geschichte oder einen Text aus der Zeitung vor. Dann reden sie mit ihnen und erfahren etwas aus ihrer Welt. (5) ",
     {
      "num": "(5)",
      "blank": 4
     },
     " beide Seiten sich so besser kennenlernen. Das Projekt gibt es seit fünf Jahren, weil man die Kommunikation zwischen Jung und Alt verbessern wollte.\n",
     "(6) ",
     {
      "num": "(6)",
      "blank": 5
     },
     " „Vorleser“ heißt also nicht: Die Jungen unterhalten die Alten. Beide Seiten werden aktiv und hören der anderen Seite zu. (7) ",
     {
      "num": "(7)",
      "blank": 6
     }
    ],
    "items": [
     {
      "ans": "B"
     },
     {
      "ans": "D"
     },
     {
      "ans": "E"
     },
     {
      "ans": "A"
     },
     {
      "ans": "G"
     },
     {
      "ans": "C"
     },
     {
      "ans": "F"
     }
    ],
    "solutionText": "ÜB 10b–c: 1 B · 2 D · 3 E · 4 A · 5 G · 6 C · 7 F"
   },
   {
    "id": "ub_11a",
    "source": "ÜB",
    "badge": "ÜB 11a",
    "title": "Zeichnung ansehen: Was ist bei Toms Präsentation nicht gut?",
    "images": [
     {
      "src": "assets/kap8/ub_11a_tom.webp",
      "caption": "ÜB 11a · Toms Präsentation",
      "size": "lg"
     }
    ],
    "instruction": "Sehen Sie die Zeichnung an. Was ist bei Toms Präsentation nicht gut? Notieren Sie.",
    "type": "writing",
    "promptText": "Tom: spricht nicht frei, Text in Präsentation zu klein, ...\nDie anderen: ...",
    "solutionText": "ÜB 11a Lösungsmuster:\n• Tom: ist nervös, spricht zu leise, liest vom Zettel ab (Zettel fallen herunter), sieht die anderen nicht an, Text in der Präsentation ist viel zu klein.\n• Die anderen: hören nicht zu, sprechen miteinander, haben kein Interesse, sehen aus dem Fenster, schlafen."
   },
   {
    "id": "ub_11b",
    "source": "ÜB",
    "badge": "ÜB 11b",
    "title": "Tipps für Tom und die Zuhörer schreiben",
    "grammarId": "g_sollte",
    "redemittelId": "r_tipps_lernen",
    "instruction": "Schreiben Sie Tipps mit „sollte“ für Tom und für die anderen.",
    "type": "writing",
    "promptText": "Tom sollte die Präsentation vorher mehrmals üben. Er sollte ...\nDie anderen sollten ...",
    "solutionText": "ÜB 11b (Offizielle Lösung):\nTom sollte laut und frei sprechen. Er sollte nur Stichpunkte auf die Zettel notieren und dann die Zuhörer ansehen und lächeln. Er sollte die Schrift/Präsentation größer machen. Die anderen sollten ihn freundlich unterstützen. Sie sollten zuhören und Fragen stellen."
   }
  ]
 },
 {
  "id": "mod5",
  "short": "5. Netzwerk-WG & Rückblick",
  "title": "Modul 5 · Die Netzwerk-WG & Rückblick R1–R3 (KB S. 24–25 · ÜB S. 99–101)",
  "sub": "Video-Szenen 20–22 (Griechisch lernen & Präsentieren), Can-Do-Rückblick R1–R3 & Lernwortschatz",
  "tasks": [
   {
    "id": "kb_12a",
    "source": "KB",
    "badge": "KB 12a",
    "title": "Wie lernen Sie Wörter? Lernstrategien reflektieren",
    "images": [
     {
      "src": "assets/kap8/kb_12a_luca.webp",
      "caption": "KB 12a · Luca lernt Griechisch",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.55;\">\n        1. im Kurs mit anderen lernen · 2. Vokabelkarten schreiben · 3. eine App benutzen · 4. im Wörterbuch nachschlagen · 5. Übungen machen · 6. hören und nachsprechen · 7. Videos/Filme sehen · 8. allein am Computer üben · 9. lesen und wiederholen · 10. Gegenstände beschriften · 11. Wörter mit Beispielsätzen lernen · 12. mit einem Partner / einer Partnerin sprechen · 13. Lieder hören · 14. …\n      </div>",
    "instruction": "Wie lernen Sie Wörter? Welche Methoden passen zu Ihnen? Berichten Sie.",
    "type": "writing",
    "promptText": "Ich lerne Wörter am liebsten mit ... (Nr. ...), weil ...",
    "solutionText": "KB 12a Beispiel: Ich schreibe gern Vokabelkarten (2), lerne Wörter mit Beispielsätzen (11) und spreche viel mit einer Partnerin (12), weil ich mir die Wörter im Kontext besser merken kann."
   },
   {
    "id": "kb_12b",
    "source": "KB",
    "badge": "KB 12b · 20",
    "title": "Netzwerk-WG Szene 20: Luca lernt Griechisch",
    "videoId": "vid_20",
    "instruction": "Luca lernt Griechisch. Sehen Sie Szene 20. Welche Methoden aus 12a benutzt er?",
    "type": "writing",
    "promptText": "Luca nutzt die Methoden Nr. ...",
    "solutionText": "KB 12b (Offizielle Lösung): 2 (Vokabelkarten schreiben), 3 (App benutzen), 4 (Wörterbuch nachschlagen), 5 (Übungen machen), 6 (hören und nachsprechen), 9 (lesen und wiederholen), 10 (Gegenstände beschriften), evtl. auch 14."
   },
   {
    "id": "kb_13a",
    "source": "KB",
    "badge": "KB 13a · 21",
    "title": "Netzwerk-WG Szene 21: Die Präsentation",
    "videoId": "vid_21",
    "images": [
     {
      "src": "assets/kap8/kb_13a_wg.webp",
      "caption": "KB 13a · Luca, Max und Fiona in der WG",
      "size": "md"
     }
    ],
    "instruction": "Die Präsentation. Sehen Sie Szene 21. Was machen Luca und Max für Fiona? Warum?",
    "type": "writing",
    "promptText": "Luca und Max helfen Fiona bei ...",
    "solutionText": "KB 13a (Offizielle Lösung): Sie helfen Fiona bei der Vorbereitung ihrer Präsentation für den Deutschkurs. Sie zeigen ihr zwei Möglichkeiten. Fiona findet es schwer, vor der Gruppe frei zu sprechen."
   },
   {
    "id": "kb_13b",
    "source": "KB",
    "badge": "KB 13b · 21",
    "title": "Szene 21–22: Wer macht das? Luca (L) oder Max (M)?",
    "videoId": "vid_21",
    "instruction": "Wer macht was bei der Präsentation: Luca (L) oder Max (M)? Ordnen Sie zu.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "L (Luca)",
     "M (Max)"
    ],
    "rows": [
     {
      "label": "1. Er spricht leise.",
      "ans": "L (Luca)"
     },
     {
      "label": "2. Er liest vom Zettel ab.",
      "ans": "L (Luca)"
     },
     {
      "label": "3. Er spricht klar und deutlich.",
      "ans": "M (Max)"
     },
     {
      "label": "4. Er sitzt und spricht.",
      "ans": "L (Luca)"
     },
     {
      "label": "5. Er sieht die anderen an.",
      "ans": "M (Max)"
     },
     {
      "label": "6. Er ist nervös.",
      "ans": "L (Luca)"
     },
     {
      "label": "7. Er lächelt viel und bewegt sich.",
      "ans": "M (Max)"
     },
     {
      "label": "8. Er macht Pausen beim Sprechen.",
      "ans": "M (Max)"
     }
    ],
    "solutionText": "KB 13b: L (Luca): 1, 2, 4, 6 · M (Max): 3, 5, 7, 8"
   },
   {
    "id": "kb_14a",
    "source": "KB",
    "badge": "KB 14a",
    "title": "Zehn Regeln für eine interessante Präsentation sammeln",
    "redemittelId": "r_tipps_lernen",
    "instruction": "Was ist wichtig für eine interessante Präsentation? Sammeln Sie zehn Regeln.",
    "type": "writing",
    "promptText": "1. laut sprechen\n2. ...\n3. ...",
    "solutionText": "KB 14a (Offizielle Lösung):\n1. laut sprechen · 2. die anderen ansehen · 3. sich bewegen · 4. klar und deutlich sprechen · 5. beim Sprechen Pausen machen · 6. nicht vom Zettel ablesen · 7. im Stehen präsentieren · 8. sich entspannen · 9. ruhig atmen · 10. viel lächeln"
   },
   {
    "id": "kb_14b_14c",
    "source": "KB",
    "badge": "KB 14b–c · 22",
    "title": "Netzwerk-WG Szene 22: Machen wir weiter.",
    "videoId": "vid_22",
    "images": [
     {
      "src": "assets/kap8/kb_14a_fiona.webp",
      "caption": "KB 14b · Fiona bewertet beide Präsentationen",
      "size": "sm"
     }
    ],
    "instruction": "14b: Sehen Sie Szene 22. Welche Regeln aus 14a haben Luca und Max beachtet? 14c: Was finden Sie besonders wichtig?",
    "type": "writing",
    "promptText": "Max hat ... Luca hat ...",
    "solutionText": "KB 14b (Offizielle Lösung): Max hat alle Tipps umgesetzt (klar gesprochen, die anderen angeschaut, ruhig und flüssig vorgetragen), Luca keine (war gestresst, hat gestockt/„Dings“ gesagt)."
   },
   {
    "id": "ub_r1",
    "source": "ÜB",
    "badge": "ÜB R1",
    "title": "Rückblick R1: Wie und wann haben Sie das gelernt?",
    "images": [
     {
      "src": "assets/kap8/ub_r1_themen.webp",
      "caption": "ÜB R1 · Schreiben, Fahrrad fahren, Deutsch, Kochen, Rechnen/Mathe",
      "size": "lg"
     }
    ],
    "instruction": "Wählen Sie zwei oder drei Aktivitäten von den Fotos (Schreiben, Radfahren, Deutsch, Kochen, Mathematik) und beschreiben Sie, wann und wie Sie sie gelernt haben.",
    "type": "writing",
    "promptText": "Fahrrad fahren habe ich mit fünf Jahren gelernt. Mein Vater hat mir geholfen ...",
    "solutionText": "ÜB R1 Beispiel: Kochen habe ich mit 19 Jahren gelernt, als ich meine erste eigene Wohnung hatte. Am Anfang habe ich einfache Rezepte aus einem Kochbuch ausprobiert."
   },
   {
    "id": "ub_r2",
    "source": "ÜB",
    "badge": "ÜB R2",
    "title": "Rückblick R2: Lernprobleme beschreiben & Tipps geben",
    "grammarId": "g_sollte",
    "redemittelId": "r_ratschlaege",
    "stimulusHtml": "<div class=\"two-col-ref\" style=\"margin-bottom:10px;\">\n        <div><strong>A · Problem:</strong> Prüfung in 10 Tagen · schon viel gelernt, aber nicht alles · nächste Woche Fußball-Trainingscamp (keine Zeit zum Lernen)<br><strong>Tipps für B:</strong> weniger ist mehr (das Wichtige gut lernen) · in den Pausen etwas Schönes machen (Eis essen, Freunde treffen)</div>\n        <div><strong>B · Problem:</strong> Prüfung in 5 Tagen · sehr viel Lernstoff · Lernplan zeigt: jeden Tag 9 Stunden lernen → am Morgen alles vergessen, immer müde<br><strong>Tipps für A:</strong> Lernkärtchen schreiben · Kärtchen mit ins Trainingscamp nehmen und in Pausen lernen</div>\n      </div>",
    "instruction": "Schreiben Sie für Situation A oder B einen kurzen Dialog: Beschreiben Sie das Problem und formulieren Sie passende Tipps.",
    "type": "writing",
    "promptText": "A: Ich habe in 10 Tagen eine Prüfung, aber nächste Woche habe ich ein Fußball-Trainingscamp ...\nB: Du solltest ...",
    "solutionText": "ÜB R2 Beispiel (Dialog):\n• Zu A: Schreib Lernkärtchen! Du solltest die Kärtchen mit ins Trainingscamp nehmen und in den Pausen ein paar Karten lernen.\n• Zu B: Weniger ist mehr – du solltest nicht alles lernen, sondern das Wichtige gut wiederholen. Und in den Pausen solltest du etwas Schönes machen, z. B. ein Eis essen oder Freunde treffen."
   },
   {
    "id": "ub_r3",
    "source": "ÜB",
    "badge": "ÜB R3",
    "title": "Rückblick R3: Bericht über den Berufsalltag (Cihan, Lehrer)",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.55;\">\n        <strong>Cihan, Lehrer:</strong> Seit zwei Jahren bin ich mit der Uni fertig und arbeite jetzt an einem Gymnasium. Ich unterrichte fünf Tage in der Woche, meistens von acht bis eins. Der Unterricht macht mir viel Spaß, es ist oft auch lustig in meinen Stunden. Anschließend bereite ich noch die nächsten Stunden vor und bespreche mich mit anderen Lehrern. Ich habe noch wenig Erfahrung, da helfen mir die Besprechungen. Feierabend habe ich so ab 17 Uhr.\n      </div>",
    "instruction": "Lesen Sie den kurzen Bericht von Cihan und beantworten Sie die vier Fragen.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Wo arbeitet Cihan?",
      "ans": "an einem Gymnasium",
      "alt": [
       "in einer Schule",
       "in einem Gymnasium",
       "Gymnasium"
      ]
     },
     {
      "pre": "2. Wie sind seine Arbeitszeiten?",
      "ans": "fünf Tage in der Woche, von 8 bis 17 Uhr",
      "alt": [
       "fünf Tage in der Woche, von acht bis siebzehn Uhr",
       "Mo-Fr von 8 bis 17 Uhr",
       "von acht bis siebzehn Uhr"
      ]
     },
     {
      "pre": "3. Mit wem arbeitet er zusammen?",
      "ans": "mit anderen Lehrern"
     },
     {
      "pre": "4. Was macht er gern in der Arbeit?",
      "ans": "Er unterrichtet gern.",
      "alt": [
       "unterrichten",
       "der Unterricht macht ihm Spaß"
      ]
     }
    ],
    "solutionText": "ÜB R3 (Offizielle Lösung):\n1. Cihan arbeitet in einer Schule / an einem Gymnasium.\n2. Er arbeitet fünf Tage in der Woche – von acht bis siebzehn Uhr.\n3. Cihan arbeitet mit anderen Lehrern zusammen.\n4. Er unterrichtet gern."
   },
   {
    "id": "ub_lws",
    "source": "ÜB",
    "badge": "ÜB LWS",
    "title": "Lernwortschatz (ÜB S. 101): Passende Verben ergänzen",
    "instruction": "Ergänzen Sie zu jedem der vier Nomen aus dem Lernwortschatz die passenden Verben (mindestens eins pro Zeile).",
    "type": "cloze",
    "items": [
     {
      "pre": "1. den Stoff",
      "ans": "lernen",
      "alt": [
       "wiederholen",
       "verstehen",
       "vergessen"
      ]
     },
     {
      "pre": "2. einen Ratschlag",
      "ans": "geben",
      "alt": [
       "bekommen",
       "geben, bekommen"
      ]
     },
     {
      "pre": "3. einen Zeitplan",
      "ans": "machen",
      "alt": [
       "brauchen",
       "haben",
       "machen, brauchen, haben"
      ]
     },
     {
      "pre": "4. eine Präsentation",
      "ans": "halten",
      "alt": [
       "hören",
       "machen",
       "vorbereiten",
       "halten, hören, machen, vorbereiten"
      ]
     }
    ],
    "solutionText": "ÜB LWS (Offizielle Lösung):\n1. den Stoff lernen (auch: wiederholen, verstehen)\n2. einen Ratschlag geben, bekommen\n3. einen Zeitplan machen, brauchen, haben\n4. eine Präsentation halten, hören, machen, vorbereiten"
   }
  ]
 }
];
  const VOCAB_DATA = [
 {
  "id": "gitarre",
  "thema": "Lernen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Gitarre, -n",
  "speak": "die Gitarre, die Gitarren",
  "en": "guitar",
  "ex": "Vera hat mit Videos aus dem Internet Gitarre spielen gelernt.",
  "ar": "الجيتار"
 },
 {
  "id": "klavier",
  "thema": "Lernen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "das Klavier, -e",
  "speak": "das Klavier, die Klaviere",
  "en": "piano",
  "ex": "Vielleicht lerne ich später auch noch Klavier.",
  "ar": "البيانو ، العزف على البيانو"
 },
 {
  "id": "instrument",
  "thema": "Lernen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "das Instrument, -e (ein Instrument spielen)",
  "speak": "das Instrument, die Instrumente",
  "en": "instrument (to play an instrument)",
  "ex": "Ich habe ein gebrauchtes Instrument gekauft.",
  "ar": "آلة"
 },
 {
  "id": "interesse",
  "thema": "Lernen",
  "aufgabe": "4a ÜB",
  "type": "noun",
  "de": "das Interesse, -n",
  "speak": "das Interesse, die Interessen",
  "en": "interest",
  "ex": "Hast du Interesse an einer individuellen Förderung?",
  "ar": "الإهتمام ، المصلحة"
 },
 {
  "id": "klug",
  "thema": "Lernen",
  "aufgabe": "3a",
  "type": "adj",
  "de": "klug",
  "speak": "klug",
  "en": "clever / smart",
  "ex": "Prüfungen – wer hat kluge Tipps?",
  "ar": "ذكى ، فطن"
 },
 {
  "id": "intelligent",
  "thema": "Lernen",
  "aufgabe": "3a",
  "type": "adj",
  "de": "intelligent",
  "speak": "intelligent",
  "en": "intelligent",
  "ex": "Manchmal denke ich, ich bin nicht intelligent genug.",
  "ar": "ذكى ، فَطن ، نبيه"
 },
 {
  "id": "buecherei",
  "thema": "Lernen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "die Bücherei, -en",
  "speak": "die Bücherei, die Büchereien",
  "en": "library",
  "ex": "In unserer Bücherei können Großeltern und Enkel zusammen lernen.",
  "ar": "مكتبة الكتب"
 },
 {
  "id": "kursleiter",
  "thema": "Lernen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "der Kursleiter, -",
  "speak": "der Kursleiter, die Kursleiter",
  "en": "course instructor (male)",
  "ex": "Unser Kursleiter hilft uns, wenn wir nicht weiterwissen.",
  "ar": "مشرف على الدورة ، مُدير الدورة الدراسية ، مدير الكورس"
 },
 {
  "id": "lehrende",
  "thema": "Lernen",
  "aufgabe": "10a",
  "type": "noun",
  "de": "der/die Lehrende, -n",
  "speak": "der Lehrende, die Lehrende, die Lehrenden",
  "en": "teacher / instructor",
  "ex": "Lehrende und Freiwillige arbeiten im Projekt eng zusammen.",
  "ar": "المُعلم ، المُعلمة"
 },
 {
  "id": "lernende",
  "thema": "Lernen",
  "aufgabe": "6b",
  "type": "noun",
  "de": "der/die Lernende, -n",
  "speak": "der Lernende, die Lernende, die Lernenden",
  "en": "learner / student",
  "ex": "Man kann speichern, was die Lernenden in die App sprechen.",
  "ar": "الشخص المتعلم"
 },
 {
  "id": "sprechstunde",
  "thema": "Lernen",
  "aufgabe": "4a ÜB",
  "type": "noun",
  "de": "die Sprechstunde, -n",
  "speak": "die Sprechstunde, die Sprechstunden",
  "en": "office hours / consultation hour",
  "ex": "Jeden Tag von 17 bis 18 Uhr hat ein Lehrer Sprechstunde.",
  "ar": "وقت الاستشارة ، مواعيد المقابلة"
 },
 {
  "id": "sekretariat",
  "thema": "Lernen",
  "aufgabe": "4a ÜB",
  "type": "noun",
  "de": "das Sekretariat, -e",
  "speak": "das Sekretariat, die Sekretariate",
  "en": "administrative office / secretariat",
  "ex": "Du kannst dich direkt in unserem Sekretariat anmelden.",
  "ar": "سِكِرْتَارِية"
 },
 {
  "id": "erfahren",
  "thema": "Lernen",
  "aufgabe": "4a ÜB",
  "type": "adj",
  "de": "erfahren",
  "speak": "erfahren",
  "en": "experienced",
  "ex": "Wir bieten Workshops mit erfahrenen Prüferinnen und Prüfern.",
  "ar": "ذو خبرة ، خبير ، مُحنَّك ، مُجَرَّبٌ (رئيسى في العمل مُحَنَّك جدا.)"
 },
 {
  "id": "neugierig",
  "thema": "Lernen",
  "aufgabe": "4a ÜB",
  "type": "adj",
  "de": "neugierig",
  "speak": "neugierig",
  "en": "curious",
  "ex": "Bist du neugierig auf neue Ideen?",
  "ar": "فضولى"
 },
 {
  "id": "kompliziert",
  "thema": "Lernen",
  "aufgabe": "1b",
  "type": "adj",
  "de": "kompliziert",
  "speak": "kompliziert",
  "en": "complicated",
  "ex": "Die chinesische Schrift ist kompliziert.",
  "ar": "مُعَقد"
 },
 {
  "id": "hart",
  "thema": "Lernen",
  "aufgabe": "3a",
  "type": "adj",
  "de": "hart",
  "speak": "hart",
  "en": "hard / tough",
  "ex": "Immer nur lernen ist auch hart.",
  "ar": "جاف ، جامد ، خشن ، قاس"
 },
 {
  "id": "kapieren",
  "thema": "Lernen",
  "aufgabe": "3a",
  "type": "verb",
  "de": "kapieren",
  "speak": "kapieren",
  "en": "to get / grasp (colloquial)",
  "ex": "Oh je, manche Themen kapier ich einfach nicht!",
  "ar": "أَدْرَكَ ، فهم ، استوعب"
 },
 {
  "id": "kursleiterin",
  "thema": "Lernen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Kursleiterin, -nen",
  "speak": "die Kursleiterin, die Kursleiterinnen",
  "en": "course teacher (f.)",
  "ex": "Unsere Kursleiterin macht das ganz prima.",
  "ar": "مديرة الكورس ، مشرفة على الدورة ، مُديرة الدورة الدراسية"
 },
 {
  "id": "weiterwissen",
  "thema": "Lernen",
  "aufgabe": "1b",
  "type": "verb",
  "de": "weiter|wissen, er weiß weiter, hat weitergewusst",
  "speak": "weiterwissen, er weiß weiter, hat weitergewusst",
  "en": "to know what to do next",
  "ex": "Sie gibt uns Aufgaben und hilft, wenn wir nicht weiterwissen.",
  "ar": "يستمر في التعلم"
 },
 {
  "id": "blicken",
  "thema": "Lernen",
  "aufgabe": "3a",
  "type": "verb",
  "de": "blicken",
  "speak": "blicken",
  "en": "to look / to get it (informal)",
  "ex": "Wenn ich dann im Kurs bin, blicke ich es oft einfach nicht.",
  "ar": "ينظر، يتَطَلَّعَ ؛ يبدو"
 },
 {
  "id": "checken",
  "thema": "Lernen",
  "aufgabe": "3a",
  "type": "verb",
  "de": "checken",
  "speak": "checken",
  "en": "to check / to get it (informal)",
  "ex": "Wie funktioniert das? Ich check’s nicht!",
  "ar": "يفحص ؛ يفهم ، يستوعب (كيف يعمل هذا؟ أنا لا أفهمه!)"
 },
 {
  "id": "lernproblem",
  "thema": "Lernen",
  "aufgabe": "3b",
  "type": "noun",
  "de": "das Lernproblem, -e",
  "speak": "das Lernproblem, die Lernprobleme",
  "en": "learning problem",
  "ex": "Welche Lernprobleme kennen Sie noch?",
  "ar": "مشكلة في التعلم ، مشكلة تعليمية ، مشكلة دراسية"
 },
 {
  "id": "dazulernen",
  "thema": "Lernen",
  "aufgabe": "6b",
  "type": "verb",
  "de": "dazu|lernen",
  "speak": "dazulernen",
  "en": "to learn more",
  "ex": "Im Beruf kann man immer etwas dazulernen.",
  "ar": "يضيف إلى تعليمه ، يتعلم شيئا جديدا"
 },
 {
  "id": "sprachenlernen",
  "thema": "Lernen",
  "aufgabe": "6b",
  "type": "noun",
  "de": "das Sprachenlernen (Sg.)",
  "speak": "das Sprachenlernen",
  "en": "language learning",
  "ex": "Die Firma macht eine App zum Sprachenlernen.",
  "ar": "تعلم اللغات"
 },
 {
  "id": "sprachwissenschaft",
  "thema": "Lernen",
  "aufgabe": "6b",
  "type": "noun",
  "de": "die Sprachwissenschaft, -en",
  "speak": "die Sprachwissenschaft, die Sprachwissenschaften",
  "en": "linguistics",
  "ex": "Carina Holst hat Sprachwissenschaften studiert.",
  "ar": "علم اللغة"
 },
 {
  "id": "prueferin",
  "thema": "Prüfungen",
  "aufgabe": "4a",
  "type": "noun",
  "de": "die Prüferin, -nen",
  "speak": "die Prüferin, die Prüferinnen",
  "en": "examiner (female)",
  "ex": "Sei freundlich und rede mit dem Prüfer oder der Prüferin.",
  "ar": "سيدة مُرَاقِبّة ، سيدة مُمْتَحِنة"
 },
 {
  "id": "muendlich",
  "thema": "Prüfungen",
  "aufgabe": "4a ÜB",
  "type": "adj",
  "de": "mündlich",
  "speak": "mündlich",
  "en": "oral",
  "ex": "Romy hat Angst vor der mündlichen Prüfung.",
  "ar": "شفهى ، شفوى"
 },
 {
  "id": "schriftlich",
  "thema": "Prüfungen",
  "aufgabe": "4a ÜB",
  "type": "adj",
  "de": "schriftlich",
  "speak": "schriftlich",
  "en": "written",
  "ex": "Wir üben mit dir mündliche und schriftliche Prüfungen.",
  "ar": "كتابى"
 },
 {
  "id": "schrift",
  "thema": "Prüfungen",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Schrift, -en",
  "speak": "die Schrift, die Schriften",
  "en": "script / writing system",
  "ex": "Ich glaube, die chinesische Schrift ist sehr schwierig.",
  "ar": "الخط ، الكتابة ، نظام الكتابة"
 },
 {
  "id": "einfuehrung",
  "thema": "Prüfungen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Einführung, -en",
  "speak": "die Einführung, die Einführungen",
  "en": "introduction",
  "ex": "Die Videos aus dem Internet waren als Einführung super.",
  "ar": "مُقَدِّمَة ، مدخل"
 },
 {
  "id": "stoff",
  "thema": "Prüfungen",
  "aufgabe": "3a",
  "type": "noun",
  "de": "der Stoff, -e",
  "speak": "der Stoff, die Stoffe",
  "en": "study material / subject matter",
  "ex": "Ich kann mir den Stoff nicht merken.",
  "ar": "المادة ؛ القماش"
 },
 {
  "id": "disziplin",
  "thema": "Prüfungen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Disziplin (Sg.)",
  "speak": "die Disziplin",
  "en": "discipline",
  "ex": "Man braucht viel Disziplin, wenn man allein lernt.",
  "ar": "اِنْضِباط ، نظام"
 },
 {
  "id": "stipendium",
  "thema": "Prüfungen",
  "aufgabe": "3a",
  "type": "noun",
  "de": "das Stipendium, Stipendien",
  "speak": "das Stipendium, die Stipendien",
  "en": "scholarship",
  "ex": "Mona lernt viel, weil sie ein Stipendium bekommen möchte.",
  "ar": "منحة (دراسية)"
 },
 {
  "id": "abschlusspruefung",
  "thema": "Prüfungen",
  "aufgabe": "3a",
  "type": "noun",
  "de": "die Abschlussprüfung, -en",
  "speak": "die Abschlussprüfung, die Abschlussprüfungen",
  "en": "final exam",
  "ex": "Er lernt abends für die Abschlussprüfung.",
  "ar": "الامتحان النهائي ، امتحان نهاية الدراسة"
 },
 {
  "id": "fahrstunde",
  "thema": "Prüfungen",
  "aufgabe": "3a",
  "type": "noun",
  "de": "die Fahrstunde, -n",
  "speak": "die Fahrstunde, die Fahrstunden",
  "en": "driving lesson",
  "ex": "Ich hatte nicht viele Fahrstunden, weil ich keine Zeit hatte.",
  "ar": "حصة لتعلم القيادة"
 },
 {
  "id": "nervositaet",
  "thema": "Prüfungen",
  "aufgabe": "4a",
  "type": "noun",
  "de": "die Nervosität (Sg.)",
  "speak": "die Nervosität",
  "en": "nervousness",
  "ex": "Du kannst auch von deiner Nervosität erzählen.",
  "ar": "التَوَتُّر ، العصبية"
 },
 {
  "id": "pruefende",
  "thema": "Prüfungen",
  "aufgabe": "4a",
  "type": "noun",
  "de": "der/die Prüfende, -n",
  "speak": "der Prüfende, die Prüfende",
  "en": "examiner",
  "ex": "Du solltest den Prüfenden erzählen, dass du Angst hast.",
  "ar": "الشخص المُمْتَحِن"
 },
 {
  "id": "pruefer",
  "thema": "Prüfungen",
  "aufgabe": "4a",
  "type": "noun",
  "de": "der Prüfer, -",
  "speak": "der Prüfer, die Prüfer",
  "en": "examiner (m.)",
  "ex": "Du kannst dem Prüfer freundlich sagen, dass du etwas aufgeregt bist.",
  "ar": "مُرَاقِبٌ ، مُمْتَحِن"
 },
 {
  "id": "stressfrei",
  "thema": "Prüfungen",
  "aufgabe": "4a ÜB",
  "type": "adj",
  "de": "stressfrei",
  "speak": "stressfrei",
  "en": "stress-free",
  "ex": "Mit einem guten Plan kann man stressfrei lernen.",
  "ar": "خالي من الضغط ، خالي من الإجهاد ، خالي من الضغوط"
 },
 {
  "id": "ratschlag",
  "thema": "Ratschläge geben",
  "aufgabe": "4b",
  "type": "noun",
  "de": "der Ratschlag, \"-e",
  "speak": "der Ratschlag, die Ratschläge",
  "en": "piece of advice",
  "ex": "Kannst du mir einen guten Ratschlag geben?",
  "ar": "النصيحة ، المشورة"
 },
 {
  "id": "beratung",
  "thema": "Ratschläge geben",
  "aufgabe": "4a ÜB",
  "type": "noun",
  "de": "die Beratung, -en",
  "speak": "die Beratung, die Beratungen",
  "en": "counseling / consultation",
  "ex": "Informiere dich und komm in unsere Beratung.",
  "ar": "المشورة ، الاستشارة"
 },
 {
  "id": "foerderung",
  "thema": "Ratschläge geben",
  "aufgabe": "4a ÜB",
  "type": "noun",
  "de": "die Förderung, -en",
  "speak": "die Förderung, die Förderungen",
  "en": "support / tutoring / promotion",
  "ex": "Im Lernstudio gibt es eine individuelle Förderung.",
  "ar": "دعم ، تشجيع ، تعزيز"
 },
 {
  "id": "bieten",
  "thema": "Ratschläge geben",
  "aufgabe": "4a ÜB",
  "type": "verb",
  "de": "bieten, er bietet, hat geboten",
  "speak": "bieten, er bietet, hat geboten",
  "en": "to offer",
  "ex": "Am Wochenende bieten wir Workshops mit erfahrenen Prüferinnen und Prüfern.",
  "ar": "يُقدم ، يعرض"
 },
 {
  "id": "feedback",
  "thema": "Ratschläge geben",
  "aufgabe": "6b",
  "type": "noun",
  "de": "das Feedback, -s",
  "speak": "das Feedback, die Feedbacks",
  "en": "feedback",
  "ex": "Die App soll den Lernenden sinnvoll Feedback geben.",
  "ar": "ملاحظات وتَعْلِيقات (على شيء تم فعله)"
 },
 {
  "id": "trick",
  "thema": "Ratschläge geben",
  "aufgabe": "4a",
  "type": "noun",
  "de": "der Trick, -s",
  "speak": "der Trick, die Tricks",
  "en": "trick / tip",
  "ex": "Es gibt ein paar kleine Tricks gegen die Prüfungsangst.",
  "ar": "الحيلة ، الخُدعة"
 },
 {
  "id": "zeitplan",
  "thema": "Ratschläge geben",
  "aufgabe": "3a",
  "type": "noun",
  "de": "der Zeitplan, \"-e",
  "speak": "der Zeitplan, die Zeitpläne",
  "en": "schedule / timetable",
  "ex": "Du solltest dir einen realistischen Zeitplan machen.",
  "ar": "جدول زمني"
 },
 {
  "id": "realistisch",
  "thema": "Ratschläge geben",
  "aufgabe": "3a",
  "type": "adj",
  "de": "realistisch",
  "speak": "realistisch",
  "en": "realistic",
  "ex": "Ein Zeitplan muss realistisch sein.",
  "ar": "وَاقِعِيّ"
 },
 {
  "id": "energie",
  "thema": "Ratschläge geben",
  "aufgabe": "4a",
  "type": "noun",
  "de": "die Energie, -n",
  "speak": "die Energie, die Energien",
  "en": "energy",
  "ex": "Zum Lernen brauchst du Energie, das ist am wichtigsten.",
  "ar": "الطاقة"
 },
 {
  "id": "lassen",
  "thema": "Ratschläge geben",
  "aufgabe": "4a",
  "type": "verb",
  "de": "lassen, er lässt, hat gelassen (Lass offene Zeiten in deinem Zeitplan!)",
  "speak": "lassen, er lässt, hat gelassen",
  "en": "to leave (room/time)",
  "ex": "Du solltest offene Zeiten in deinem Zeitplan lassen.",
  "ar": "يجعل ، يدع ، يترك ، يُبقى (اجعل أوقاتا فارغة أو حرة في جدولك التعليمى.)"
 },
 {
  "id": "unternehmen",
  "thema": "Ratschläge geben",
  "aufgabe": "4a",
  "type": "verb",
  "de": "unternehmen, er unternimmt, hat unternommen",
  "speak": "unternehmen, er unternimmt, hat unternommen",
  "en": "to undertake / do (activities)",
  "ex": "Unternimm am Wochenende etwas mit Verwandten oder Freunden.",
  "ar": "يقوم بـ"
 },
 {
  "id": "verschieben",
  "thema": "Ratschläge geben",
  "aufgabe": "3b",
  "type": "verb",
  "de": "verschieben, er verschiebt, hat verschoben",
  "speak": "verschieben, er verschiebt, hat verschoben",
  "en": "to postpone / put off",
  "ex": "Ich verschiebe oft das Lernen, weil ich zu müde bin.",
  "ar": "يؤجل"
 },
 {
  "id": "durchatmen",
  "thema": "Ratschläge geben",
  "aufgabe": "4a",
  "type": "verb",
  "de": "durch|atmen",
  "speak": "durchatmen",
  "en": "to breathe deeply",
  "ex": "Du solltest vor der Prüfung tief durchatmen.",
  "ar": "يتنفس بعمق"
 },
 {
  "id": "freimachen",
  "thema": "Ratschläge geben",
  "aufgabe": "4a",
  "type": "verb",
  "de": "frei|machen",
  "speak": "freimachen",
  "en": "to take time off",
  "ex": "Man sollte einen Tag pro Woche freimachen.",
  "ar": "يجعل وقتا فارغا أو خاليا (بدون عمل) ، يفرّغ (وقتا)"
 },
 {
  "id": "lernhelfer",
  "thema": "Ratschläge geben",
  "aufgabe": "4a",
  "type": "noun",
  "de": "der Lernhelfer, -",
  "speak": "der Lernhelfer, die Lernhelfer",
  "en": "study helper (m.)",
  "ex": "Der Lernhelfer gibt Mona einen Ratschlag.",
  "ar": "مُساعِد في التعلم أو الدراسة"
 },
 {
  "id": "lernhelferin",
  "thema": "Ratschläge geben",
  "aufgabe": "4a",
  "type": "noun",
  "de": "die Lernhelferin, -nen",
  "speak": "die Lernhelferin, die Lernhelferinnen",
  "en": "study helper (f.)",
  "ex": "Die Lernhelferin erklärt den Stoff noch einmal.",
  "ar": "مُساعِدة في التعلم أو الدراسة"
 },
 {
  "id": "verplanen",
  "thema": "Ratschläge geben",
  "aufgabe": "4a",
  "type": "verb",
  "de": "verplanen",
  "speak": "verplanen",
  "en": "to plan every minute",
  "ex": "Du solltest nicht deine ganze Zeit verplanen.",
  "ar": "يخطط تخطيطا محكما (غير قابل بعد للتعديل)"
 },
 {
  "id": "direkt",
  "thema": "Ratschläge geben",
  "aufgabe": "4a ÜB",
  "type": "adj",
  "de": "direkt (Komm direkt zu uns!)",
  "speak": "direkt",
  "en": "directly",
  "ex": "Komm direkt zu uns!",
  "ar": "مباشرة (تعال مباشرة إلينا!)"
 },
 {
  "id": "einplanen",
  "thema": "Ratschläge geben",
  "aufgabe": "4d",
  "type": "verb",
  "de": "ein|planen",
  "speak": "einplanen",
  "en": "to plan in",
  "ex": "Du solltest oft Pausen einplanen.",
  "ar": "يخَطِّط"
 },
 {
  "id": "geben_ratschlag",
  "thema": "Ratschläge geben",
  "aufgabe": "5",
  "type": "verb",
  "de": "geben, er gibt, hat gegeben (einen Ratschlag geben)",
  "speak": "geben, er gibt, hat gegeben",
  "en": "to give (advice)",
  "ex": "Der Lernhelfer gibt Mona einen Ratschlag.",
  "ar": "يعطي (يعطى نصيحة)"
 },
 {
  "id": "arbeitgeber",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "noun",
  "de": "der Arbeitgeber, -",
  "speak": "der Arbeitgeber, die Arbeitgeber",
  "en": "employer",
  "ex": "Mein Arbeitgeber hat mich für dieses Projekt angestellt.",
  "ar": "صاحب العمل ، رب العمل"
 },
 {
  "id": "anstellen",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "verb",
  "de": "an|stellen",
  "speak": "anstellen",
  "en": "to employ / hire",
  "ex": "Die Firma hat Carina in Vollzeit angestellt.",
  "ar": "يوظَّف ، يُشغَّل (الشركة وظفتنى لهذا المشروع.)"
 },
 {
  "id": "vollzeit",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "noun",
  "de": "die Vollzeit (Sg.) (Ich bin in Vollzeit angestellt.)",
  "speak": "die Vollzeit",
  "en": "full-time",
  "ex": "Es gibt nur wenige Stellen für Angestellte in Vollzeit.",
  "ar": "وظيفة بدوام كامل"
 },
 {
  "id": "freiberuflich",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "adj",
  "de": "freiberuflich",
  "speak": "freiberuflich",
  "en": "freelance / self-employed",
  "ex": "Magdalena arbeitet seit vier Jahren freiberuflich.",
  "ar": "يمارس أعمال حرة (كمصدر للدخل)"
 },
 {
  "id": "stundenweise",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "adj",
  "de": "stundenweise",
  "speak": "stundenweise",
  "en": "hourly / by the hour",
  "ex": "Donnerstags und freitags arbeitet er stundenweise.",
  "ar": "بعض الساعات ، لبضعة ساعات وليس باستمرار"
 },
 {
  "id": "auftrag",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "noun",
  "de": "der Auftrag, \"-e",
  "speak": "der Auftrag, die Aufträge",
  "en": "assignment / order / contract",
  "ex": "Der letzte Auftrag für die Übersetzerin war ein Film.",
  "ar": "المهمة ، المأمورية ، الطلبية"
 },
 {
  "id": "pc",
  "thema": "Berufsalltag",
  "aufgabe": "9a",
  "type": "noun",
  "de": "der PC, -s",
  "speak": "der PC, die PCs",
  "en": "PC / personal computer",
  "ex": "Viele Menschen brauchen Hilfe am PC.",
  "ar": "الكمبيوتر ، الحاسوب"
 },
 {
  "id": "autorin",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "noun",
  "de": "die Autorin, -nen",
  "speak": "die Autorin, die Autorinnen",
  "en": "author (female)",
  "ex": "Carina arbeitet im Projekt mit Autoren und Autorinnen zusammen.",
  "ar": "المؤلفة ، الكَاتِبَة"
 },
 {
  "id": "babysitter",
  "thema": "Berufsalltag",
  "aufgabe": "9a",
  "type": "noun",
  "de": "der Babysitter, -",
  "speak": "der Babysitter, die Babysitter",
  "en": "babysitter",
  "ex": "Sie haben Kinder und brauchen einen Babysitter?",
  "ar": "جليس الأطفال (عند غياب الوالدين)"
 },
 {
  "id": "auslaendisch",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "adj",
  "de": "ausländisch (ausländische Partner)",
  "speak": "ausländisch",
  "en": "foreign",
  "ex": "Sie übersetzt Verträge für ausländische Firmen.",
  "ar": "أجنبى"
 },
 {
  "id": "konferenz",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "noun",
  "de": "die Konferenz, -en",
  "speak": "die Konferenz, die Konferenzen",
  "en": "conference",
  "ex": "Tom dolmetscht oft in internationalen Konferenzen.",
  "ar": "المؤتمر"
 },
 {
  "id": "workshop",
  "thema": "Berufsalltag",
  "aufgabe": "4a ÜB",
  "type": "noun",
  "de": "der Workshop, -s",
  "speak": "der Workshop, die Workshops",
  "en": "workshop",
  "ex": "Am Wochenende gibt es einen Workshop in Berlin.",
  "ar": "ورشة عمل ، حلقة عمل"
 },
 {
  "id": "zusammenarbeiten",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "verb",
  "de": "zusammen|arbeiten",
  "speak": "zusammenarbeiten",
  "en": "to collaborate / work together",
  "ex": "Lehrende und Freiwillige arbeiten eng zusammen.",
  "ar": "يتعَاوَن"
 },
 {
  "id": "pensioniert",
  "thema": "Berufsalltag",
  "aufgabe": "1b",
  "type": "adj",
  "de": "pensioniert",
  "speak": "pensioniert",
  "en": "retired",
  "ex": "Karl Eberl ist pensioniert und hat jetzt endlich Zeit.",
  "ar": "متقاعد ، على المعاش"
 },
 {
  "id": "rente",
  "thema": "Berufsalltag",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Rente, -n",
  "speak": "die Rente, die Renten",
  "en": "pension / retirement",
  "ex": "Sie sind schon in Rente und haben viel Zeit?",
  "ar": "التقاعد ، معاش التقاعد"
 },
 {
  "id": "seniorin",
  "thema": "Berufsalltag",
  "aufgabe": "9a",
  "type": "noun",
  "de": "die Seniorin, -nen",
  "speak": "die Seniorin, die Seniorinnen",
  "en": "senior citizen (female)",
  "ex": "Wir bringen Familien und Senioren zusammen.",
  "ar": "امرأة مسنة"
 },
 {
  "id": "dolmetschen",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "verb",
  "de": "dolmetschen",
  "speak": "dolmetschen",
  "en": "to interpret (spoken/sign language)",
  "ex": "Ich dolmetsche bei Behörden oder privaten Festen.",
  "ar": "يترجم شفهيا"
 },
 {
  "id": "dolmetscher",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "noun",
  "de": "der Dolmetscher, -",
  "speak": "der Dolmetscher, die Dolmetscher",
  "en": "interpreter (male)",
  "ex": "Ohne Dolmetscher funktioniert die Kommunikation oft nicht.",
  "ar": "مترجم فوري ، مترجم شفوي",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "uebersetzen",
  "thema": "Berufsalltag",
  "aufgabe": "7a",
  "type": "verb",
  "de": "übersetzen",
  "speak": "übersetzen",
  "en": "to translate",
  "ex": "Was für ein Filmprojekt möchten Sie gern mal übersetzen?",
  "ar": "يترجم"
 },
 {
  "id": "uebersetzung",
  "thema": "Berufsalltag",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Übersetzung, -en",
  "speak": "die Übersetzung, die Übersetzungen",
  "en": "translation",
  "ex": "Gerade bin ich mit der Übersetzung eines Kinderfilms fertig.",
  "ar": "الترجمة"
 },
 {
  "id": "begleiten",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "verb",
  "de": "begleiten (Ich begleite gehörlose Menschen.)",
  "speak": "begleiten",
  "en": "to accompany",
  "ex": "Ich begleite gehörlose Menschen auch zum Arzt.",
  "ar": "يرافق ، يصحب"
 },
 {
  "id": "gehoerlos",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "adj",
  "de": "gehörlos",
  "speak": "gehörlos",
  "en": "deaf",
  "ex": "Er arbeitet als Gebärdendolmetscher für gehörlose Menschen.",
  "ar": "أصَمُّ"
 },
 {
  "id": "neutral_bleiben",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "other",
  "de": "neutral bleiben",
  "speak": "neutral bleiben",
  "en": "to remain neutral",
  "ex": "In ganz privaten Situationen muss ein Dolmetscher neutral bleiben.",
  "ar": "يبقى ، يظل ، يمكث (يبقى محايداً)"
 },
 {
  "id": "kommunizieren",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "verb",
  "de": "kommunizieren",
  "speak": "kommunizieren",
  "en": "to communicate",
  "ex": "Ich kommuniziere mit Gehörlosen über Video.",
  "ar": "يتواصل"
 },
 {
  "id": "kommunikation",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "noun",
  "de": "die Kommunikation (Sg.)",
  "speak": "die Kommunikation",
  "en": "communication",
  "ex": "Ich sorge dafür, dass die Kommunikation klappt.",
  "ar": "التواصل ، اِتِّصَالٌ"
 },
 {
  "id": "weiterarbeiten",
  "thema": "Berufsalltag",
  "aufgabe": "3c",
  "type": "verb",
  "de": "weiter|arbeiten",
  "speak": "weiterarbeiten",
  "en": "to continue working",
  "ex": "Nach einer Pause kann man besser weiterarbeiten.",
  "ar": "يستمر في العمل ، يواصل العمل"
 },
 {
  "id": "autor",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "noun",
  "de": "der Autor, -en",
  "speak": "der Autor, die Autoren",
  "en": "author (m.)",
  "ex": "Der Autor hat schon viele Bücher geschrieben.",
  "ar": "المُؤَلِّفُ ، الكَاتِبُ"
 },
 {
  "id": "gebaerdendolmetscher",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "noun",
  "de": "der Gebärdendolmetscher, -",
  "speak": "der Gebärdendolmetscher, die Gebärdendolmetscher",
  "en": "sign language interpreter (m.)",
  "ex": "Tom Dahl hat eine Ausbildung zum Gebärdendolmetscher gemacht.",
  "ar": "مترجم لغة الإشارة"
 },
 {
  "id": "gebaerdendolmetscherin",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "noun",
  "de": "die Gebärdendolmetscherin, -nen",
  "speak": "die Gebärdendolmetscherin, die Gebärdendolmetscherinnen",
  "en": "sign language interpreter (f.)",
  "ex": "Die Gebärdendolmetscherin begleitet gehörlose Menschen.",
  "ar": "مترجمة لغة الإشارة"
 },
 {
  "id": "gebaerdentelefon",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "noun",
  "de": "das Gebärdentelefon, -e",
  "speak": "das Gebärdentelefon, die Gebärdentelefone",
  "en": "sign language telephone",
  "ex": "Gehörlose Menschen können mit dem Gebärdentelefon kommunizieren.",
  "ar": "تليفون يناسب لغة الإشارة"
 },
 {
  "id": "geben_feedback",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "verb",
  "de": "geben, er gibt, hat gegeben (Feedback geben)",
  "speak": "geben, er gibt, hat gegeben",
  "en": "to give (feedback)",
  "ex": "Die App muss den Lernenden sinnvoll Feedback geben.",
  "ar": "يعطي (يعطى ملاحظات وتعليقات على شيء تم فعله)"
 },
 {
  "id": "gehoerlose",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "noun",
  "de": "der/die Gehörlose, -n",
  "speak": "der Gehörlose, die Gehörlose",
  "en": "deaf person",
  "ex": "Tom Dahl dolmetscht für Gehörlose.",
  "ar": "شخص أَصَمّ ، شخص مصاب بالصَمَم"
 },
 {
  "id": "gespraechspartner",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "noun",
  "de": "der Gesprächspartner, -",
  "speak": "der Gesprächspartner, die Gesprächspartner",
  "en": "person you talk to (m.)",
  "ex": "Man sollte den Gesprächspartner beim Sprechen ansehen.",
  "ar": "المحاور ، الشريك فى الحوار"
 },
 {
  "id": "gespraechspartnerin",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "noun",
  "de": "die Gesprächspartnerin, -nen",
  "speak": "die Gesprächspartnerin, die Gesprächspartnerinnen",
  "en": "person you talk to (f.)",
  "ex": "Meine Gesprächspartnerin spricht sehr schnell.",
  "ar": "السيدة المحاورة ، السيدة المشاركة فى الحوار"
 },
 {
  "id": "weitergeben",
  "thema": "Berufsalltag",
  "aufgabe": "6b",
  "type": "verb",
  "de": "weiter|geben, er gibt weiter, hat weitergegeben",
  "speak": "weitergeben, er gibt weiter, hat weitergegeben",
  "en": "to pass on",
  "ex": "Er gibt die Information an die Kollegen weiter.",
  "ar": "ينقل ، يمَرَّرَ"
 },
 {
  "id": "filmprojekt",
  "thema": "Berufsalltag",
  "aufgabe": "7a",
  "type": "noun",
  "de": "das Filmprojekt, -e",
  "speak": "das Filmprojekt, die Filmprojekte",
  "en": "film project",
  "ex": "Was für ein Filmprojekt möchten Sie gern mal übersetzen?",
  "ar": "مشروع فيلم"
 },
 {
  "id": "babysitterin",
  "thema": "Berufsalltag",
  "aufgabe": "9a",
  "type": "noun",
  "de": "die Babysitterin, -nen",
  "speak": "die Babysitterin, die Babysitterinnen",
  "en": "babysitter (f.)",
  "ex": "Die Babysitterin kommt heute um sieben Uhr.",
  "ar": "جليسة الأطفال (عند غياب الوالدين)"
 },
 {
  "id": "senior",
  "thema": "Berufsalltag",
  "aufgabe": "9a",
  "type": "noun",
  "de": "der Senior, -en",
  "speak": "der Senior, die Senioren",
  "en": "senior citizen (m.)",
  "ex": "Viele Senioren haben Zeit und helfen gern.",
  "ar": "المُسن ، الكبير أو المتقدم فى السن"
 },
 {
  "id": "aktion",
  "thema": "anderen helfen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "die Aktion, -en",
  "speak": "die Aktion, die Aktionen",
  "en": "campaign / activity / event",
  "ex": "Machen Sie bei einer Aktion in unserem Verein mit!",
  "ar": "الحركة، النشاط ، الفاعلية"
 },
 {
  "id": "starten",
  "thema": "anderen helfen",
  "aufgabe": "9a",
  "type": "verb",
  "de": "starten",
  "speak": "starten",
  "en": "to start / launch",
  "ex": "Oder starten Sie ein eigenes neues Projekt!",
  "ar": "يبدأ ، ينطلق"
 },
 {
  "id": "freiwillige",
  "thema": "anderen helfen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "der/die Freiwillige, -n",
  "speak": "der Freiwillige, die Freiwillige, die Freiwilligen",
  "en": "volunteer",
  "ex": "Über 50 Freiwillige helfen im Verein mit.",
  "ar": "الشخص المتطوع"
 },
 {
  "id": "sorgen",
  "thema": "anderen helfen",
  "aufgabe": "6b",
  "type": "verb",
  "de": "sorgen (für)",
  "speak": "sorgen",
  "en": "to take care (of) / ensure",
  "ex": "Ich sorge dafür, dass alle Informationen ankommen.",
  "ar": "يعتنى بـ ، يهتم بـ"
 },
 {
  "id": "service",
  "thema": "anderen helfen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "der Service, -s",
  "speak": "der Service, die Services",
  "en": "service",
  "ex": "Als Dankeschön für den Service gibt es eine Einladung zum Essen.",
  "ar": "الخدمة"
 },
 {
  "id": "reparieren",
  "thema": "anderen helfen",
  "aufgabe": "9a",
  "type": "verb",
  "de": "reparieren",
  "speak": "reparieren",
  "en": "to repair / fix",
  "ex": "Im Repair-Café lernen Sie, wie man Geräte selbst repariert.",
  "ar": "يُصلّح"
 },
 {
  "id": "reparatur",
  "thema": "anderen helfen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "die Reparatur, -en",
  "speak": "die Reparatur, die Reparaturen",
  "en": "repair",
  "ex": "Wir werfen viele Dinge weg, weil die Reparatur zu teuer ist.",
  "ar": "التصليح"
 },
 {
  "id": "werkzeug",
  "thema": "anderen helfen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "das Werkzeug, -e",
  "speak": "das Werkzeug, die Werkzeuge",
  "en": "tool",
  "ex": "Für alle Reparaturen haben wir das passende Werkzeug da.",
  "ar": "العدة ، الآلة اليدوية ، الأداة"
 },
 {
  "id": "wegwerfen",
  "thema": "anderen helfen",
  "aufgabe": "9a",
  "type": "verb",
  "de": "weg|werfen, er wirft weg, hat weggeworfen",
  "speak": "wegwerfen, er wirft weg, hat weggeworfen",
  "en": "to throw away",
  "ex": "Wir werfen leider viel zu viele kaputte Dinge weg.",
  "ar": "يلْقَى ، يرمي ، يتخلص من"
 },
 {
  "id": "gebraucht",
  "thema": "anderen helfen",
  "aufgabe": "1b",
  "type": "adj",
  "de": "gebraucht (Ich kaufe oft gebrauchte Sachen.)",
  "speak": "gebraucht",
  "en": "used / second-hand",
  "ex": "Vera hat eine gebrauchte Gitarre gekauft.",
  "ar": "مُستعمل"
 },
 {
  "id": "voneinander",
  "thema": "anderen helfen",
  "aufgabe": "9a",
  "type": "other",
  "de": "voneinander (Wir haben viel voneinander gelernt.)",
  "speak": "voneinander",
  "en": "from one another / each other",
  "ex": "Manager und Jugendliche können voneinander lernen.",
  "ar": "من بعضهم البعض ، من بعضنا البعض"
 },
 {
  "id": "repair_cafe",
  "thema": "anderen helfen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "das Repair-Café, -s",
  "speak": "das Repair-Café, die Repair-Cafés",
  "en": "repair café",
  "ex": "Ich bin im Repair-Café aktiv.",
  "ar": "مقهى لتصليح الأجهزة (غالبا ما يتعلم فيها الشخص التصليح بنفسه ويقدم بها حلويات ومشروبات)"
 },
 {
  "id": "zusammenbringen",
  "thema": "anderen helfen",
  "aufgabe": "9a",
  "type": "verb",
  "de": "zusammen|bringen, er bringt zusammen, hat zusammengebracht",
  "speak": "zusammenbringen, er bringt zusammen, hat zusammengebracht",
  "en": "to bring together",
  "ex": "Das Projekt bringt alte und junge Menschen zusammen.",
  "ar": "يُجْمّع"
 },
 {
  "id": "praesentation_halten",
  "thema": "eine Präsentation halten",
  "aufgabe": "10b",
  "type": "verb",
  "de": "eine Präsentation halten",
  "speak": "eine Präsentation halten",
  "en": "to give a presentation",
  "ex": "Nächste Woche muss Fiona eine kurze Präsentation halten.",
  "ar": "يلقى (محاضرة، كلمة ، خطبة) ، يقدم (غدا يجب على أن أقدم عرضا.)"
 },
 {
  "id": "vortragen",
  "thema": "eine Präsentation halten",
  "aufgabe": "11a",
  "type": "verb",
  "de": "vor|tragen, er trägt vor, er hat vorgetragen",
  "speak": "vortragen, er trägt vor, hat vorgetragen",
  "en": "to present / recite / deliver",
  "ex": "Beim Vortragen sollte man die Zuhörer ansehen.",
  "ar": "يلقى محاضرة ، يحاضر"
 },
 {
  "id": "beachten",
  "thema": "eine Präsentation halten",
  "aufgabe": "11a",
  "type": "verb",
  "de": "beachten (Was soll man beachten?)",
  "speak": "beachten",
  "en": "to pay attention to / observe",
  "ex": "Was sollte man bei einer Präsentation beachten?",
  "ar": "يلاحظ ، يراعى ، يلتفت إلى"
 },
 {
  "id": "einleitung",
  "thema": "eine Präsentation halten",
  "aufgabe": "10b",
  "type": "noun",
  "de": "die Einleitung, -en",
  "speak": "die Einleitung, die Einleitungen",
  "en": "introduction",
  "ex": "In der Einleitung nennt man das Thema und die Gliederung.",
  "ar": "مقدمة ، استهلال"
 },
 {
  "id": "gliederung",
  "thema": "eine Präsentation halten",
  "aufgabe": "10b",
  "type": "noun",
  "de": "die Gliederung, -en",
  "speak": "die Gliederung, die Gliederungen",
  "en": "outline / structure",
  "ex": "Machen Sie vor dem Vortrag eine klare Gliederung.",
  "ar": "تَقْسِيمٌ ، عناصر ، مخطط"
 },
 {
  "id": "hauptteil",
  "thema": "eine Präsentation halten",
  "aufgabe": "10b",
  "type": "noun",
  "de": "der Hauptteil, -e",
  "speak": "der Hauptteil, die Hauptteile",
  "en": "main part / body",
  "ex": "Im Hauptteil geben Sie Beispiele und sagen Ihre Meinung.",
  "ar": "الجزء الرئيسي"
 },
 {
  "id": "inhalt",
  "thema": "eine Präsentation halten",
  "aufgabe": "11a",
  "type": "noun",
  "de": "der Inhalt, -e",
  "speak": "der Inhalt, die Inhalte",
  "en": "content",
  "ex": "Der Inhalt von dem Vortrag war sehr interessant.",
  "ar": "المحتوى"
 },
 {
  "id": "punkt",
  "thema": "eine Präsentation halten",
  "aufgabe": "10b",
  "type": "noun",
  "de": "der Punkt, -e",
  "speak": "der Punkt, die Punkte",
  "en": "point / item",
  "ex": "Zum ersten Punkt möchte ich euch das Projekt erklären.",
  "ar": "الدرجة ، النقطة"
 },
 {
  "id": "schluss",
  "thema": "eine Präsentation halten",
  "aufgabe": "10b",
  "type": "noun",
  "de": "der Schluss, \"-e",
  "speak": "der Schluss, die Schlüsse",
  "en": "conclusion / end",
  "ex": "Am Schluss fassen Sie kurz zusammen und bedanken sich.",
  "ar": "الخاتمة ، النهاية",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "fluessig",
  "thema": "eine Präsentation halten",
  "aufgabe": "11b",
  "type": "adj",
  "de": "flüssig",
  "speak": "flüssig",
  "en": "fluent / smooth",
  "ex": "Üben Sie mehrmals, damit Sie frei und flüssig sprechen.",
  "ar": "سلس، بطلاقة ؛ سائل ، مائع (هل تتحدث الألمانية بطلاقة؟)"
 },
 {
  "id": "zuhoererin",
  "thema": "eine Präsentation halten",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Zuhörerin, -nen",
  "speak": "die Zuhörerin, die Zuhörerinnen",
  "en": "listener / audience member (female)",
  "ex": "Sprechen Sie Ihre Zuhörerinnen und Zuhörer direkt an!",
  "ar": "المستمعة"
 },
 {
  "id": "phase",
  "thema": "eine Präsentation halten",
  "aufgabe": "10b",
  "type": "noun",
  "de": "die Phase, -n",
  "speak": "die Phase, die Phasen",
  "en": "phase",
  "ex": "Eine Präsentation hat drei Phasen.",
  "ar": "مرحلة ، فترة"
 },
 {
  "id": "ablesen",
  "thema": "eine Präsentation halten",
  "aufgabe": "11a",
  "type": "verb",
  "de": "ab|lesen, er liest ab, hat abgelesen",
  "speak": "ablesen, er liest ab, hat abgelesen",
  "en": "to read out (from notes)",
  "ex": "Man sollte nicht vom Zettel ablesen.",
  "ar": "يقرأ (من شيء مكتوب)"
 },
 {
  "id": "anhoeren",
  "thema": "eine Präsentation halten",
  "aufgabe": "11a",
  "type": "verb",
  "de": "an|hören",
  "speak": "anhören",
  "en": "to listen to",
  "ex": "Hören Sie sich die Präsentation noch einmal an.",
  "ar": "يستمع إلى"
 },
 {
  "id": "ansprechen",
  "thema": "eine Präsentation halten",
  "aufgabe": "11a",
  "type": "verb",
  "de": "an|sprechen, er spricht an, hat angesprochen",
  "speak": "ansprechen, er spricht an, hat angesprochen",
  "en": "to address / speak to",
  "ex": "Sprechen Sie die Zuhörer direkt an.",
  "ar": "يخاطب"
 },
 {
  "id": "aufnehmen",
  "thema": "eine Präsentation halten",
  "aufgabe": "11a",
  "type": "verb",
  "de": "auf|nehmen, er nimmt auf, hat aufgenommen (Nehmen Sie sich mit dem Handy auf.)",
  "speak": "aufnehmen, er nimmt auf, hat aufgenommen",
  "en": "to record",
  "ex": "Nehmen Sie sich mit dem Handy auf.",
  "ar": "يسجل (صوت ، فيديو) ، يلتقط (صورة) (صور نفسك بالموبايل.)"
 },
 {
  "id": "zuhoerer",
  "thema": "eine Präsentation halten",
  "aufgabe": "11a",
  "type": "noun",
  "de": "der Zuhörer, -",
  "speak": "der Zuhörer, die Zuhörer",
  "en": "listener (m.)",
  "ex": "Er sollte die Zuhörer ansehen und lächeln.",
  "ar": "المستمع"
 },
 {
  "id": "angehoerige",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6b",
  "type": "noun",
  "de": "der/die Angehörige, -",
  "speak": "der Angehörige, die Angehörige, die Angehörigen",
  "en": "relative / family member",
  "ex": "Als Dolmetscher bin ich kein Angehöriger und muss neutral bleiben.",
  "ar": "قريب ، فرد من العائلة"
 },
 {
  "id": "standesamt",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6b",
  "type": "noun",
  "de": "das Standesamt, \"-er",
  "speak": "das Standesamt, die Standesämter",
  "en": "registry office",
  "ex": "Tom dolmetscht manchmal auch bei Hochzeiten auf dem Standesamt.",
  "ar": "مصلحة الأحوال الشخصية أو المدنية"
 },
 {
  "id": "forum",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3a",
  "type": "noun",
  "de": "das Forum, Foren",
  "speak": "das Forum, die Foren",
  "en": "forum",
  "ex": "Im Forum fragen Studierende nach klugen Lerntipps.",
  "ar": "المنتدى"
 },
 {
  "id": "abonnieren",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b",
  "type": "verb",
  "de": "abonnieren",
  "speak": "abonnieren",
  "en": "to subscribe to",
  "ex": "Vera hat den besten Gitarren-Kanal im Internet abonniert.",
  "ar": "يشترك فى ، يقوم بعمل اشتراك"
 },
 {
  "id": "mailbox",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4a ÜB",
  "type": "noun",
  "de": "die Mailbox, -en",
  "speak": "die Mailbox, die Mailboxen",
  "en": "voicemail / inbox",
  "ex": "Hinterlassen Sie bei Fragen eine Mitteilung auf unserer Mailbox.",
  "ar": "صندوق البريد"
 },
 {
  "id": "mitteilung",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4a ÜB",
  "type": "noun",
  "de": "die Mitteilung, -en",
  "speak": "die Mitteilung, die Mitteilungen",
  "en": "message / notice",
  "ex": "Vielen Dank für Ihre Mitteilung, wir rufen zurück.",
  "ar": "الخبر ، الرسالة"
 },
 {
  "id": "existieren",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9a",
  "type": "verb",
  "de": "existieren",
  "speak": "existieren",
  "en": "to exist",
  "ex": "Unser Verein „Nachbarn für Nachbarn“ existiert schon seit 10 Jahren.",
  "ar": "موجود ، كائن"
 },
 {
  "id": "zurechtkommen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4a",
  "type": "verb",
  "de": "zurecht|kommen, er kommt zurecht, ist zurechtgekommen",
  "speak": "zurechtkommen, er kommt zurecht, ist zurechtgekommen",
  "en": "to manage / cope / get along",
  "ex": "Wenn du früher lernst, kommst du besser zurecht.",
  "ar": "يدبر أمره بمفرده"
 },
 {
  "id": "beschweren",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b",
  "type": "verb",
  "de": "beschweren (sich)",
  "speak": "sich beschweren",
  "en": "to complain",
  "ex": "Meine Frau beschwert sich manchmal über die alten Fotos.",
  "ar": "يشتكى"
 },
 {
  "id": "dabei_haben",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b",
  "type": "verb",
  "de": "dabei haben",
  "speak": "dabei haben",
  "en": "to have with one",
  "ex": "Karl hat seine Kamera fast überall dabei.",
  "ar": "لديه ، فى حوزته"
 },
 {
  "id": "putzen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9a",
  "type": "verb",
  "de": "putzen",
  "speak": "putzen",
  "en": "to clean",
  "ex": "Manchmal braucht man Hilfe im Garten oder beim Putzen.",
  "ar": "يمسح ، ينظف ، يلمع"
 },
 {
  "id": "spuelen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9a",
  "type": "verb",
  "de": "spülen",
  "speak": "spülen",
  "en": "to wash dishes / rinse",
  "ex": "Nach dem gemeinsamen Essen müssen wir noch spülen.",
  "ar": "يغسل ، يشطف (الأطباق ، الأوانى)"
 },
 {
  "id": "tief",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4a",
  "type": "adj",
  "de": "tief",
  "speak": "tief",
  "en": "deep / deeply",
  "ex": "Vor der Prüfung solltest du erst einmal tief durchatmen.",
  "ar": "عميق"
 },
 {
  "id": "fett",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4a",
  "type": "adj",
  "de": "fett",
  "speak": "fett",
  "en": "fatty / greasy",
  "ex": "Iss beim Lernen lieber kleine Portionen und keine fetten Sachen.",
  "ar": "سمين ، بدين ؛ غامق (الكمبيوتر)"
 },
 {
  "id": "einzeln",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4a ÜB",
  "type": "adj",
  "de": "einzeln",
  "speak": "einzeln",
  "en": "individual / individually",
  "ex": "Im Lernstudio kannst du in der Gruppe oder einzeln lernen.",
  "ar": "منفردا ، على حدة"
 },
 {
  "id": "erforderlich",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4a ÜB",
  "type": "adj",
  "de": "erforderlich",
  "speak": "erforderlich",
  "en": "required / necessary",
  "ex": "Für die offene Sprechstunde ist keine Anmeldung erforderlich.",
  "ar": "مطلوب ، ضرورى ، لازم"
 },
 {
  "id": "haelfte",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3a",
  "type": "noun",
  "de": "die Hälfte, -n",
  "speak": "die Hälfte, die Hälften",
  "en": "half",
  "ex": "Am nächsten Tag habe ich leider die Hälfte wieder vergessen.",
  "ar": "النصف ، الشطر"
 },
 {
  "id": "menge",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Menge, -n",
  "speak": "die Menge, die Mengen",
  "en": "amount / quantity / lot",
  "ex": "Ich besitze eine große Menge von alten Fotos.",
  "ar": "كَمِّيَّة"
 },
 {
  "id": "qualitaet",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Qualität, -en",
  "speak": "die Qualität, die Qualitäten",
  "en": "quality",
  "ex": "Mit dem Programm kann man die Qualität der Fotos verbessern.",
  "ar": "الجودة ، النوعية"
 },
 {
  "id": "katalog",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6b",
  "type": "noun",
  "de": "der Katalog, -e",
  "speak": "der Katalog, die Kataloge",
  "en": "catalog",
  "ex": "Die Übersetzerin übersetzt oft Kataloge für Firmen.",
  "ar": "كَتَالُوج"
 },
 {
  "id": "prospekt",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6b",
  "type": "noun",
  "de": "der Prospekt, -e",
  "speak": "der Prospekt, die Prospekte",
  "en": "brochure / flyer",
  "ex": "Sie übersetzt Dokumente, Prospekte und Verträge.",
  "ar": "الكتالوج ، النشرة"
 },
 {
  "id": "herz",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3a",
  "type": "noun",
  "de": "das Herz, -en",
  "speak": "das Herz, die Herzen",
  "en": "heart",
  "ex": "Vor der Prüfung bin ich nervös und mein Herz rast.",
  "ar": "القلب ، الفؤاد"
 },
 {
  "id": "figur",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6b",
  "type": "noun",
  "de": "die Figur, -en",
  "speak": "die Figur, die Figuren",
  "en": "character / figure",
  "ex": "Beim Übersetzen von Filmen überlegt sie, wie eine Figur spricht.",
  "ar": "شخصية ؛ شكل ؛ قوام"
 },
 {
  "id": "mineralwasser",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4a",
  "type": "noun",
  "de": "das Mineralwasser, -",
  "speak": "das Mineralwasser",
  "en": "mineral water",
  "ex": "Beim Lernen sollte man viel Mineralwasser trinken.",
  "ar": "مياه معدنية"
 },
 {
  "id": "zitrone",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4a",
  "type": "noun",
  "de": "die Zitrone, -n",
  "speak": "die Zitrone, die Zitronen",
  "en": "lemon",
  "ex": "Am besten trinkst du Mineralwasser mit Zitrone.",
  "ar": "الليمونة"
 },
 {
  "id": "portion",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4a",
  "type": "noun",
  "de": "die Portion, -en",
  "speak": "die Portion, die Portionen",
  "en": "portion / serving",
  "ex": "Iss regelmäßig, aber nur kleine Portionen.",
  "ar": "طبق أكل ؛ حصة ، جزء"
 },
 {
  "id": "tagsueber",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3a",
  "type": "other",
  "de": "tagsüber",
  "speak": "tagsüber",
  "en": "during the day",
  "ex": "Ich arbeite tagsüber als Mechaniker und lerne abends.",
  "ar": "خلال النهار ، أثناء النهار"
 },
 {
  "id": "mitternacht",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6b",
  "type": "noun",
  "de": "die Mitternacht (Sg.) (um Mitternacht)",
  "speak": "die Mitternacht",
  "en": "midnight",
  "ex": "Manchmal arbeite ich von morgens um 10 bis Mitternacht.",
  "ar": "منتصف الليل (في منتصف الليل)"
 },
 {
  "id": "wald",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4a",
  "type": "noun",
  "de": "der Wald, \"-er",
  "speak": "der Wald, die Wälder",
  "en": "forest / woods",
  "ex": "Mach nach der Arbeit einen Spaziergang im Wald!",
  "ar": "الغابة"
 },
 {
  "id": "notwendig",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b",
  "type": "adj",
  "de": "notwendig",
  "speak": "notwendig",
  "en": "necessary",
  "ex": "In meiner Firma war die Arbeit am Computer notwendig.",
  "ar": "ضرورى ، حتمى ، لازم"
 },
 {
  "id": "prima",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b",
  "type": "adj",
  "de": "prima",
  "speak": "prima",
  "en": "great / wonderful",
  "ex": "Unsere Kursleiterin macht den Kurs ganz prima.",
  "ar": "رائع ، ممتاز"
 },
 {
  "id": "sowieso",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b",
  "type": "other",
  "de": "sowieso",
  "speak": "sowieso",
  "en": "anyway / in any case",
  "ex": "Und üben muss man am Anfang sowieso.",
  "ar": "بأية حال ، على كل حال"
 },
 {
  "id": "uebrigens",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4a",
  "type": "other",
  "de": "übrigens",
  "speak": "übrigens",
  "en": "by the way",
  "ex": "Übrigens: Man sollte beim Lernen auch viel trinken!",
  "ar": "بالمناسبة ، على فكرة"
 },
 {
  "id": "chinesisch",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1a",
  "type": "adj",
  "de": "chinesisch",
  "speak": "chinesisch",
  "en": "Chinese",
  "ex": "Ich glaube, die chinesische Schrift ist sehr schwierig.",
  "ar": "صِينِيٌّ"
 },
 {
  "id": "bearbeiten",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b",
  "type": "verb",
  "de": "bearbeiten",
  "speak": "bearbeiten",
  "en": "to edit / work on",
  "ex": "Er bearbeitet Fotos am Computer.",
  "ar": "يعالج ، يتناول ، يفحص ؛ يحرر ، يعدل (هو يُعدّل صوراً على الكمبيوتر.)"
 },
 {
  "id": "kanal",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "der Kanal, \"-e",
  "speak": "der Kanal, die Kanäle",
  "en": "channel",
  "ex": "Ich habe den besten Kanal abonniert.",
  "ar": "القناة"
 },
 {
  "id": "magenschmerzen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3a",
  "type": "noun",
  "de": "die Magenschmerzen (Pl.)",
  "speak": "die Magenschmerzen",
  "en": "stomach ache",
  "ex": "Mein Herz rast jetzt schon und ich habe Magenschmerzen.",
  "ar": "آلام في المعدة ، مغص في البطن"
 },
 {
  "id": "rasen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3a",
  "type": "verb",
  "de": "rasen",
  "speak": "rasen",
  "en": "to race / speed",
  "ex": "Mein Herz rast jetzt schon.",
  "ar": "يسرع (بالسيارة)، يمر سريعا (الوقت)؛ يغلى من الغضب"
 },
 {
  "id": "damit",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3c",
  "type": "other",
  "de": "damit",
  "speak": "damit",
  "en": "with it",
  "ex": "Ein Paket? Was machst du damit?",
  "ar": "بذلك ، بهذا ؛ لكى (علبة؟ ماذا تفعل بها؟)"
 },
 {
  "id": "faszinieren",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6b",
  "type": "verb",
  "de": "faszinieren",
  "speak": "faszinieren",
  "en": "to fascinate",
  "ex": "China hat ihn fasziniert.",
  "ar": "يجذب، يفتن ، يسحر"
 },
 {
  "id": "lang",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6b",
  "type": "adj",
  "de": "lang (eine Zeit lang)",
  "speak": "lang",
  "en": "for (a while)",
  "ex": "Es kann sein, dass ich eine Zeit lang nur wenige Aufträge habe.",
  "ar": "طويل ؛ طوال ، طيلة ، لمدة (لمدة من الزمن)"
 },
 {
  "id": "wohl",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6b",
  "type": "other",
  "de": "wohl (Ich überlege, wie es dir wohl geht.)",
  "speak": "wohl",
  "en": "probably / I wonder",
  "ex": "Ich überlege, wie es dir wohl geht.",
  "ar": "ربما ، من الممكن ، محتمل (أنا أفكر، كيف من الممكن أن يكون حالك.)"
 },
 {
  "id": "kinderfilm",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Kinderfilm, -e",
  "speak": "der Kinderfilm, die Kinderfilme",
  "en": "children’s film",
  "ex": "Ich habe gerade die Übersetzung von einem Kinderfilm fertig gemacht.",
  "ar": "فيلم للأطفال"
 },
 {
  "id": "stummfilm",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Stummfilm, -e",
  "speak": "der Stummfilm, die Stummfilme",
  "en": "silent film",
  "ex": "Ganz einfach: ein Stummfilm, ganz ohne Worte.",
  "ar": "فيلم صامت"
 },
 {
  "id": "was_fuer_ein",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7a",
  "type": "other",
  "de": "was für ein, was für eine",
  "speak": "was für ein, was für eine",
  "en": "what kind of",
  "ex": "Was für einen Film übersetzen Sie?",
  "ar": "أى"
 }
];
  const PAGE_MAP = {"kb_1a": 16, "kb_1b": 16, "kb_1c": 17, "kb_2": 17, "kb_3a": 18, "kb_3b": 18, "kb_3c": 18, "kb_4a": 19, "kb_4b": 19, "kb_4c_4d": 19, "kb_5": 19, "kb_6a": 20, "kb_6b_6c": 20, "kb_7a": 21, "kb_7b": 21, "kb_7c": 21, "kb_7d_7e": 21, "kb_8a": 21, "kb_8b_8c": 21, "kb_9a": 22, "kb_9b_9c": 22, "kb_9d": 22, "kb_9e": 22, "kb_10a": 23, "kb_10b": 23, "kb_11a": 23, "kb_11b": 23, "kb_12a": 24, "kb_12b": 24, "kb_13a": 24, "kb_13b": 24, "kb_14a": 24, "kb_14b_14c": 24, "ub_1a": 90, "ub_1b": 90, "ub_1c": 90, "ub_2a": 91, "ub_2b": 91, "ub_3a_3b": 91, "ub_3c": 92, "ub_4a": 92, "ub_4b": 92, "ub_4c": 92, "ub_4d": 92, "ub_4e": 93, "ub_5a": 93, "ub_5b": 93, "ub_5c": 93, "ub_6a": 94, "ub_6b": 94, "ub_7a": 95, "ub_7b": 95, "ub_7c": 95, "ub_8a_8b": 96, "ub_8c": 96, "ub_9a": 96, "ub_9b": 97, "ub_9c": 97, "ub_10a": 98, "ub_10b_10c": 98, "ub_11a": 98, "ub_11b": 98, "ub_r1": 99, "ub_r2": 99, "ub_r3": 99, "ub_lws": 101};
  const tasksById = {};
  const allTasks = [];
  MODULES.forEach(mod => {
    mod.tasks.forEach(t => { t.moduleId = mod.id; t.moduleShort = mod.short; t.bookPage = PAGE_MAP[t.id] || null; tasksById[t.id] = t; allTasks.push(t); });
  });
  const kbPages = [
 {
  "page": 16,
  "word": "sechzehn",
  "side": "even",
  "topic": "Gelernt ist gelernt!",
  "tasks": [
   "kb_1a",
   "kb_1b"
  ],
  "img": "assets/kap8_v2/bg/kb16.webp"
 },
 {
  "page": 17,
  "word": "siebzehn",
  "side": "odd",
  "topic": "Gelernt ist gelernt!",
  "tasks": [
   "kb_1c",
   "kb_2"
  ],
  "img": "assets/kap8_v2/bg/kb17.webp"
 },
 {
  "page": 18,
  "word": "achtzehn",
  "side": "even",
  "topic": "Wo ist das Problem?",
  "tasks": [
   "kb_3a",
   "kb_3b",
   "kb_3c"
  ],
  "img": "assets/kap8_v2/bg/kb18.webp"
 },
 {
  "page": 19,
  "word": "neunzehn",
  "side": "odd",
  "topic": "Wo ist das Problem?",
  "tasks": [
   "kb_4a",
   "kb_4b",
   "kb_4c_4d",
   "kb_5"
  ],
  "img": "assets/kap8_v2/bg/kb19.webp"
 },
 {
  "page": 20,
  "word": "zwanzig",
  "side": "even",
  "topic": "Beruf Sprache",
  "tasks": [
   "kb_6a",
   "kb_6b_6c"
  ],
  "img": "assets/kap8_v2/bg/kb20.webp"
 },
 {
  "page": 21,
  "word": "einundzwanzig",
  "side": "odd",
  "topic": "Beruf Sprache",
  "tasks": [
   "kb_7a",
   "kb_7b",
   "kb_7c",
   "kb_7d_7e",
   "kb_8a",
   "kb_8b_8c"
  ],
  "img": "assets/kap8_v2/bg/kb21.webp"
 },
 {
  "page": 22,
  "word": "zweiundzwanzig",
  "side": "even",
  "topic": "Voneinander lernen",
  "tasks": [
   "kb_9a",
   "kb_9b_9c",
   "kb_9d",
   "kb_9e"
  ],
  "img": "assets/kap8_v2/bg/kb22.webp"
 },
 {
  "page": 23,
  "word": "dreiundzwanzig",
  "side": "odd",
  "topic": "Mein Thema ist …",
  "tasks": [
   "kb_10a",
   "kb_10b",
   "kb_11a",
   "kb_11b"
  ],
  "img": "assets/kap8_v2/bg/kb23.webp"
 },
 {
  "page": 24,
  "word": "vierundzwanzig",
  "side": "even",
  "topic": "Die Netzwerk-WG",
  "tasks": [
   "kb_12a",
   "kb_12b",
   "kb_13a",
   "kb_13b",
   "kb_14a",
   "kb_14b_14c"
  ],
  "img": "assets/kap8_v2/bg/kb24.webp"
 },
 {
  "page": 25,
  "word": "fünfundzwanzig",
  "side": "odd",
  "topic": "Kurz und klar",
  "tasks": [],
  "img": "assets/kap8_v2/bg/kb25.webp"
 }
];
  const ubPages = [
 {
  "page": 90,
  "word": "neunzig",
  "side": "even",
  "topic": "Gelernt ist gelernt!",
  "tasks": [
   "ub_1a",
   "ub_1b",
   "ub_1c"
  ],
  "img": "assets/kap8_v2/bg/ub90.webp"
 },
 {
  "page": 91,
  "word": "einundneunzig",
  "side": "odd",
  "topic": "Sprachen lernen · Wo ist das Problem?",
  "tasks": [
   "ub_2a",
   "ub_2b",
   "ub_3a_3b"
  ],
  "img": "assets/kap8_v2/bg/ub91.webp"
 },
 {
  "page": 92,
  "word": "zweiundneunzig",
  "side": "even",
  "topic": "Wo ist das Problem?",
  "tasks": [
   "ub_3c",
   "ub_4a",
   "ub_4b",
   "ub_4c",
   "ub_4d"
  ],
  "img": "assets/kap8_v2/bg/ub92.webp"
 },
 {
  "page": 93,
  "word": "dreiundneunzig",
  "side": "odd",
  "topic": "Wo ist das Problem?",
  "tasks": [
   "ub_4e",
   "ub_5a",
   "ub_5b",
   "ub_5c"
  ],
  "img": "assets/kap8_v2/bg/ub93.webp"
 },
 {
  "page": 94,
  "word": "vierundneunzig",
  "side": "even",
  "topic": "Beruf Sprache",
  "tasks": [
   "ub_6a",
   "ub_6b"
  ],
  "img": "assets/kap8_v2/bg/ub94.webp"
 },
 {
  "page": 95,
  "word": "fünfundneunzig",
  "side": "odd",
  "topic": "Beruf Sprache",
  "tasks": [
   "ub_7a",
   "ub_7b",
   "ub_7c"
  ],
  "img": "assets/kap8_v2/bg/ub95.webp"
 },
 {
  "page": 96,
  "word": "sechsundneunzig",
  "side": "even",
  "topic": "Aussprache · Voneinander lernen",
  "tasks": [
   "ub_8a_8b",
   "ub_8c",
   "ub_9a"
  ],
  "img": "assets/kap8_v2/bg/ub96.webp"
 },
 {
  "page": 97,
  "word": "siebenundneunzig",
  "side": "odd",
  "topic": "Voneinander lernen",
  "tasks": [
   "ub_9b",
   "ub_9c"
  ],
  "img": "assets/kap8_v2/bg/ub97.webp"
 },
 {
  "page": 98,
  "word": "achtundneunzig",
  "side": "even",
  "topic": "Mein Thema ist …",
  "tasks": [
   "ub_10a",
   "ub_10b_10c",
   "ub_11a",
   "ub_11b"
  ],
  "img": "assets/kap8_v2/bg/ub98.webp"
 },
 {
  "page": 99,
  "word": "neunundneunzig",
  "side": "odd",
  "topic": "Das kann ich nach Kapitel 8",
  "tasks": [
   "ub_r1",
   "ub_r2",
   "ub_r3"
  ],
  "img": "assets/kap8_v2/bg/ub99.webp"
 },
 {
  "page": 100,
  "word": "einhundert",
  "side": "even",
  "topic": "Lernwortschatz",
  "tasks": [],
  "img": "assets/kap8_v2/bg/ub100.webp"
 },
 {
  "page": 101,
  "word": "einhunderteins",
  "side": "odd",
  "topic": "Lernwortschatz",
  "tasks": [
   "ub_lws"
  ],
  "img": "assets/kap8_v2/bg/ub101.webp"
 }
];
  window.BOOK_CHAPTER_DATA = {
    config: CHAPTER_CONFIG, audioTracks: AUDIO_TRACKS, videoScenes: VIDEO_SCENES,
    grammarCards: GRAMMAR_CARDS, redemittelCards: REDEMITTEL_CARDS, modules: MODULES,
    tasksById, allTasks, vocabData: VOCAB_DATA, onlineExercises: ONLINE_EXERCISES,
    extraMedia: EXTRA_MEDIA, kbPages, ubPages
  };
})();
