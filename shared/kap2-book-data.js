/* ============================================================================
   NETZWERK NEU A2 · KAPITEL 2 "Nach der Schulzeit" — chapter data (v2 engine)
   ----------------------------------------------------------------------------
   Same task ids and storage key as the classic "Kapitel 2.html"
   (netzwerk_interactive_kap2_v1), so progress is shared. Contents checked
   against the Allango pages (Netzwerk neu A2.1: KB S. 16–25, ÜB S. 90–101),
   the official Lösungen and the official audio/video transcripts.
   Exercise items on the pages come from shared/pages/kap2-fields.js.
   ========================================================================== */
(() => {
  "use strict";
  const CHAPTER_CONFIG = {
 "nr": 2,
 "title": "Nach der Schulzeit",
 "storageKey": "netzwerk_interactive_kap2_v1",
 "backupName": "netzwerk_neu_a2_kapitel2_backup.json",
 "mediaSubtitle": "10 Kursbuch-Tracks, 6 Übungsbuch-Tracks (mit offiziellen Transkripten) & die Video-Szenen 4 und 5 der Netzwerk-WG",
 "kbAudioTitle": "Kursbuch Audio-Tracks (KB 1.8 – 1.17)",
 "kbAudioSub": "Original Klett Audios · offizielle Transkripte",
 "ubAudioTitle": "Übungsbuch Audio-Tracks (ÜB 1.11 – 1.16)",
 "ubAudioSub": "Original Klett Audios · offizielle Transkripte",
 "videoTitle": "Die Netzwerk-WG · Video-Szenen 4 und 5 (KB S. 24)",
 "kkSub": "Redemittel und Grammatik aus Kursbuch S. 25 und Übungsbuch R1–R3 (S. 99) auf einen Blick",
 "vocabSub": "Offizielle Wortliste (ÜB Lernwortschatz S. 100–101)",
 "canDoItems": [
  {
   "id": "c1",
   "txt": "Ich kann Berichte aus der Schulzeit verstehen (KB 3a; ÜB 3)."
  },
  {
   "id": "c2",
   "txt": "Ich kann über die Schulzeit sprechen (KB 4, 5; ÜB 3–5)."
  },
  {
   "id": "c3",
   "txt": "Ich kann die eigene Meinung sagen (KB 8c, 9; ÜB 8)."
  },
  {
   "id": "c4",
   "txt": "… einen Kommentar über meine Schulzeit schreiben (KB 5; ÜB 5)."
  },
  {
   "id": "c5",
   "txt": "… eine Radiosendung über Schule und die Zeit danach verstehen (KB 7b–c)."
  },
  {
   "id": "c6",
   "txt": "… ein Gespräch über Pläne verstehen (KB 8b–c)."
  },
  {
   "id": "c7",
   "txt": "… eine Universität oder Ausbildung präsentieren (KB 10; ÜB 10)."
  },
  {
   "id": "c8",
   "txt": "… Informationen über das Schulsystem in Deutschland verstehen (KB 11a–c; ÜB 11)."
  },
  {
   "id": "c9",
   "txt": "… das Schulsystem in meinem Land erklären (KB 11d)."
  },
  {
   "id": "c10",
   "txt": "… über meine Traumschule berichten (KB 12)."
  },
  {
   "id": "c11",
   "txt": "… eine Mail über meine Schulzeit schreiben (ÜB 11c)."
  }
 ],
 "searchExample": "KB 3c, ÜB 7e, Modalverben",
 "coverTopic": "Auftakt: Nach der Schulzeit",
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
 },
 "pageImages": true
};
  const AUDIO_TRACKS = {
 "kb_1_8": {
  "id": "kb_1_8",
  "code": "KB 1.8",
  "title": "1. Ayla Kaya (KB 1c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-008.mp3",
  "transcript": [{"sp": "○", "txt": "Hallo Ayla, wie geht’s?", "start": 2.8, "end": 4.7}, {"sp": "●", "txt": "Ganz gut. Und dir?", "start": 4.7, "end": 6.7}, {"sp": "○", "txt": "Auch gut. Schön so ein Klassentreffen. Jetzt sind es schon fünf Jahre, dass wir Abitur gemacht haben. Sag mal, was hast du denn nach der Schule gemacht? Du wolltest doch Kunst studieren, oder?", "start": 6.7, "end": 18.3}, {"sp": "●", "txt": "Genau, ich wollte etwas Kreatives machen. Zuerst habe ich ein Praktikum bei einer Werbeagentur gemacht, also in der Grafik-Abteilung.", "start": 18.3, "end": 26.3}, {"sp": "○", "txt": "Ach, wirklich? Und, hat dir das Spaß gemacht?", "start": 26.3, "end": 29.1}, {"sp": "●", "txt": "Ja, das hat mir sehr gut gefallen, und deshalb habe ich dann in Augsburg Grafik studiert.", "start": 29.4, "end": 34.7}, {"sp": "○", "txt": "Ah, gut. Und was machst du jetzt?", "start": 34.7, "end": 37.5}, {"sp": "●", "txt": "Jetzt arbeite ich seit einem Jahr als Grafikerin bei einer Zeitschrift. Das ist toll. Und du?", "start": 37.7, "end": 43.9}, {"sp": "○", "txt": "Also, ich habe nach der Schule …", "start": 43.9, "end": 46.2}]
 },
 "kb_1_9": {
  "id": "kb_1_9",
  "code": "KB 1.9",
  "title": "2. Luis Mürrle (KB 1c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-009.mp3",
  "transcript": [{"sp": "○", "txt": "Du, Luis, was hast du eigentlich nach der Schule gemacht? Hast du gleich eine Ausbildung angefangen?", "start": 2.2, "end": 10.1}, {"sp": "●", "txt": "Nee, nach der Schule habe ich erst mal überhaupt nicht gewusst, was ich machen soll: eine Ausbildung oder studieren? Ich hatte keine Ahnung. Dann bin ich ein Jahr durch Südamerika gereist.", "start": 10.3, "end": 22.9}, {"sp": "○", "txt": "Echt? Klingt ja interessant. Wie war das?", "start": 22.9, "end": 27.3}, {"sp": "●", "txt": "Echt cool. Ich habe viel gesehen und viele Leute aus der ganzen Welt kennengelernt.", "start": 27.3, "end": 32.9}, {"sp": "○", "txt": "Und was machst du jetzt?", "start": 32.9, "end": 34.6}, {"sp": "●", "txt": "Na ja, ich bin zurückgekommen und habe erst noch zwei Jahre auf Messen gejobbt. Und jetzt mache ich eine Ausbildung zum Altenpfleger. Das gefällt mir total gut. Und sag mal, was machst du denn jetzt?", "start": 34.6, "end": 48.4}, {"sp": "○", "txt": "Ich bin seit ein paar Jahren …", "start": 48.6, "end": 50.9}]
 },
 "kb_1_10": {
  "id": "kb_1_10",
  "code": "KB 1.10",
  "title": "3. Simone Kowalski (KB 1c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-010.mp3",
  "transcript": [{"sp": "○", "txt": "Hey Simone, was machst du denn jetzt? Hast du nicht eine Ausbildung gemacht? Was war das noch mal?", "start": 1.8, "end": 9.5}, {"sp": "●", "txt": "Nee. Nach der Schule war ich erst mal ein Jahr als Au-pair in England.", "start": 9.5, "end": 14.3}, {"sp": "○", "txt": "Ach, Au-pair in England. Interessant.", "start": 14.3, "end": 18.6}, {"sp": "●", "txt": "Ja, ich studiere Informatik und ohne Englisch geht da gar nichts. Und in der Schule war ich ja nicht so gut in Englisch.", "start": 18.6, "end": 26.1}, {"sp": "○", "txt": "Wo studierst du denn?", "start": 26.1, "end": 28.3}, {"sp": "●", "txt": "In Dresden. Sag mal, hast du eigentlich mal Leo getroffen?", "start": 28.3, "end": 33.1}, {"sp": "○", "txt": "Ja, letzte Woche erst …", "start": 33.1, "end": 35.2}]
 },
 "kb_1_11": {
  "id": "kb_1_11",
  "code": "KB 1.11",
  "title": "4. Pablo Esposito (KB 1c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-011.mp3",
  "transcript": [{"sp": "○", "txt": "Na, was hast du denn nach der Schule gemacht, Pablo?", "start": 1.1, "end": 5.1}, {"sp": "●", "txt": "Na ja, ich wollte schnell Geld verdienen. Deshalb habe ich als Verkäufer in einem großen Sportgeschäft gearbeitet.", "start": 5.4, "end": 12.0}, {"sp": "○", "txt": "Und bist du da immer noch?", "start": 12.0, "end": 14.0}, {"sp": "●", "txt": "Nee, nach drei Jahren wollte ich doch etwas anderes tun.", "start": 14.0, "end": 17.6}, {"sp": "○", "txt": "Und was?", "start": 17.6, "end": 18.6}, {"sp": "●", "txt": "Ich mache jetzt eine Ausbildung zum Hotelkaufmann. Das ist klasse! Und ich reise ja selbst auch gern.", "start": 18.6, "end": 25.2}, {"sp": "○", "txt": "In welchem Hotel denn? Hier in der Stadt?", "start": 25.2, "end": 28.1}, {"sp": "●", "txt": "Ja, im Hotel am Marktplatz. Kennst du …?", "start": 28.1, "end": 33.0}]
 },
 "kb_1_12": {
  "id": "kb_1_12",
  "code": "KB 1.12",
  "title": "5. Frida Müller (KB 1c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-012.mp3",
  "transcript": [{"sp": "○", "txt": "Ach, Frida, wir haben uns ja lange nicht gesehen.", "start": 2.7, "end": 6.5}, {"sp": "●", "txt": "Ja, das stimmt.", "start": 6.5, "end": 8.2}, {"sp": "○", "txt": "Wolltest du nicht Medizin studieren?", "start": 8.2, "end": 11.0}, {"sp": "●", "txt": "Doch. Ich wollte gleich nach der Schule an die Uni, aber ich habe ja keinen Studienplatz bekommen.", "start": 11.0, "end": 18.0}, {"sp": "○", "txt": "Echt? Wie schade!", "start": 18.0, "end": 20.3}, {"sp": "●", "txt": "Ja, aber dann habe ich einfach erst mal eine Ausbildung zur Krankenschwester gemacht.", "start": 20.3, "end": 26.0}, {"sp": "○", "txt": "Und, hat dir das Spaß gemacht?", "start": 26.3, "end": 28.4}, {"sp": "●", "txt": "Ja, das war gut und hat mir noch mal gezeigt, dass Medizin das Richtige für mich ist.", "start": 28.5, "end": 34.2}, {"sp": "●", "txt": "Und nach drei Jahren Ausbildung habe ich endlich einen Studienplatz für Medizin bekommen. In Ulm. Also, jetzt studiere ich doch noch.", "start": 34.2, "end": 43.7}, {"sp": "○", "txt": "Ach, das ist ja super.", "start": 43.7, "end": 45.8}, {"sp": "●", "txt": "Und du?", "start": 45.8, "end": 46.7}, {"sp": "○", "txt": "Also, ich habe erst einmal …", "start": 46.7, "end": 48.5}]
 },
 "kb_1_13": {
  "id": "kb_1_13",
  "code": "KB 1.13",
  "title": "Gut gesagt: Sie sind überrascht (KB 4c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-013.mp3",
  "transcript": [{"sp": "", "txt": "Gut gesagt: Sie sind überrascht.", "start": 0.5, "end": 4.4}, {"sp": "○", "txt": "Physik und Musik waren meine Lieblingsfächer.", "start": 6.4, "end": 9.6}, {"sp": "●", "txt": "Ach, nee!", "start": 10.6, "end": 11.9}, {"sp": "○", "txt": "Wir hatten jeden Tag Sportunterricht.", "start": 15.0, "end": 17.4}, {"sp": "●", "txt": "Echt?", "start": 17.6, "end": 18.6}, {"sp": "○", "txt": "Wir sind erst um 9 Uhr zur Schule gegangen.", "start": 22.1, "end": 25.0}, {"sp": "●", "txt": "Ehrlich?", "start": 25.1, "end": 26.3}, {"sp": "○", "txt": "Wir hatten nie Hausaufgaben!", "start": 28.6, "end": 31.0}, {"sp": "●", "txt": "Ach, komm!", "start": 31.0, "end": 32.4}]
 },
 "kb_1_14": {
  "id": "kb_1_14",
  "code": "KB 1.14",
  "title": "Aussprache e: Wörter 1–12 (KB 6a)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-014.mp3",
  "transcript": [{"sp": "", "txt": "1 Schule", "start": 0.5, "end": 3.5}, {"sp": "", "txt": "2 heute", "start": 5.7, "end": 8.8}, {"sp": "", "txt": "3 Medizin", "start": 11.6, "end": 15.1}, {"sp": "", "txt": "4 Weg", "start": 17.0, "end": 20.2}, {"sp": "", "txt": "5 Hausaufgabe", "start": 22.2, "end": 25.2}, {"sp": "", "txt": "6 sehr", "start": 27.7, "end": 30.4}, {"sp": "", "txt": "7 Geschichte", "start": 32.2, "end": 35.2}, {"sp": "", "txt": "8 Note", "start": 37.4, "end": 40.0}, {"sp": "", "txt": "9 Idee", "start": 42.1, "end": 44.3}, {"sp": "", "txt": "10 Beruf", "start": 46.6, "end": 49.2}, {"sp": "", "txt": "11 Gespräch", "start": 51.4, "end": 54.9}, {"sp": "", "txt": "12 wollte", "start": 57.3, "end": 60.3}]
 },
 "kb_1_15": {
  "id": "kb_1_15",
  "code": "KB 1.15",
  "title": "Aussprache e: Sätze 1–3 (KB 6b)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-015.mp3",
  "transcript": [{"sp": "", "txt": "1. Nach der Schule durfte ich meine Freunde besuchen.", "start": 0.0, "end": 4.1}, {"sp": "", "txt": "2. Ich habe am Nachmittag viele Kurse gemacht.", "start": 6.5, "end": 9.8}, {"sp": "", "txt": "3. Ich musste auch am Wochenende lernen.", "start": 12.1, "end": 15.1}]
 },
 "kb_1_16": {
  "id": "kb_1_16",
  "code": "KB 1.16",
  "title": "Radiosendung „Schule aus – und nun?“ (KB 7b–c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-016.mp3",
  "transcript": [{"sp": "○", "txt": "Hallo zu unserer Sendung zum Thema „Schule aus – und nun?“.", "start": 0.0, "end": 4.8}, {"sp": "○", "txt": "Letzte Woche haben wir Ihnen Schülerinnen und Schüler präsentiert, die erst einmal ein Jahr Pause gemacht haben.", "start": 4.8, "end": 10.9}, {"sp": "○", "txt": "Diese Woche erzählen Maike, Vida und Sara von ihrer Entscheidung. Alle drei haben gleich mit einer Arbeit oder einem Studium begonnen.", "start": 11.1, "end": 19.6}, {"sp": "○", "txt": "Maike, du hast eine Ausbildung angefangen, oder?", "start": 19.7, "end": 23.4}, {"sp": "●", "txt": "Genau, ich mache jetzt seit einem Jahr eine Ausbildung als Gärtnerin. Die dauert insgesamt drei Jahre.", "start": 23.9, "end": 30.5}, {"sp": "○", "txt": "Warum hast du dich dafür entschieden?", "start": 30.8, "end": 33.0}, {"sp": "●", "txt": "Das hat mehrere Gründe: Erstens wollte ich gern gleich nach der Schule Geld verdienen und allein wohnen.", "start": 33.1, "end": 39.8}, {"sp": "●", "txt": "Und zweitens liebe ich die Natur und Blumen und bin gern draußen. Ich muss auch lernen und am Ende eine Prüfung machen, aber das ist schon okay.", "start": 40.0, "end": 50.2}, {"sp": "○", "txt": "Was gefällt dir besonders gut?", "start": 50.6, "end": 52.7}, {"sp": "●", "txt": "Die Ausbildung ist sehr praktisch, das ist perfekt für mich.", "start": 53.4, "end": 57.1}, {"sp": "○", "txt": "Und du, Sara? Im FSJ, also dem Freiwilligen Sozialen Jahr, bekommst du auch schon etwas Geld, oder?", "start": 57.1, "end": 64.5}, {"sp": "△", "txt": "Ja, aber nur ein bisschen und das war nicht der Grund für meine Entscheidung. Ich wollte einfach nicht gleich nach der Schule wieder lernen.", "start": 64.5, "end": 73.5}, {"sp": "△", "txt": "Später mache ich dann wahrscheinlich eine Ausbildung oder vielleicht studiere ich. Ich weiß es noch nicht.", "start": 73.9, "end": 80.5}, {"sp": "△", "txt": "Ich habe ja jetzt noch ein Jahr Zeit für die Entscheidung.", "start": 80.9, "end": 84.2}, {"sp": "○", "txt": "Erzähl uns doch mal kurz, was du so machst.", "start": 84.6, "end": 87.5}, {"sp": "△", "txt": "Also, ich mache ein Soziales Jahr. Ich betreue Tatjana, sie ist 12 und sitzt im Rollstuhl. Sie ist witzig und wir verstehen uns gut.", "start": 87.6, "end": 98.9}, {"sp": "△", "txt": "Ich bringe sie zur Schule und helfe ihr in der Freizeit. Ihre Eltern arbeiten beide und haben noch einen fünf Jahre alten Sohn.", "start": 99.0, "end": 108.3}, {"sp": "△", "txt": "Für mich ist die soziale Arbeit eine tolle Erfahrung.", "start": 108.7, "end": 112.0}, {"sp": "○", "txt": "Danke, Sara. Darüber sprechen wir gleich noch länger. Aber jetzt erst mal zu Vida. Vida, du hast direkt nach der Schule dein Studium begonnen.", "start": 112.3, "end": 122.7}, {"sp": "○", "txt": "Jetzt bist du schon seit zwei Jahren an der Uni. Wolltest du keine Pause nach der Schule?", "start": 122.8, "end": 128.1}, {"sp": "□", "txt": "Nein, ich habe gleich mit dem Studium angefangen. Also, ein paar Monate hatte ich schon Pause, da war ich mit Freunden in Kroatien.", "start": 128.1, "end": 137.5}, {"sp": "□", "txt": "Aber dann bin ich von München nach Leipzig gezogen, da war für mich alles neu. Nächstes Jahr mache ich ein Auslandssemester in den Niederlanden.", "start": 137.6, "end": 146.9}, {"sp": "□", "txt": "Also, langweilig ist mir nicht.", "start": 146.9, "end": 149.5}, {"sp": "○", "txt": "Das glaube ich. Und was studierst du?", "start": 149.7, "end": 153.2}, {"sp": "□", "txt": "Internationales Recht, also Jura. Das klingt für andere vielleicht anstrengend und ich muss wirklich viel lernen, aber für mich ist es perfekt.", "start": 153.5, "end": 163.6}, {"sp": "□", "txt": "Meine Eltern unterstützen mich und finanzieren die Wohnung, denn für einen Job habe ich eigentlich keine Zeit.", "start": 163.7, "end": 170.1}, {"sp": "○", "txt": "Ihr seid alle drei glücklich mit eurer Wahl. Habt ihr denn Tipps für die Schülerinnen und Schüler, die …?", "start": 170.2, "end": 176.9}]
 },
 "kb_1_17": {
  "id": "kb_1_17",
  "code": "KB 1.17",
  "title": "Gespräch: Vida, Alex und Fabian (KB 8b–c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-017.mp3",
  "transcript": [{"sp": "○", "txt": "Na, Vida, wie ist es denn eigentlich an der Universität?", "start": 0.0, "end": 4.2}, {"sp": "□", "txt": "Ach, eigentlich ist alles gut. Ich finde das Studentenleben in Leipzig toll! Ich habe viele neue Freunde gefunden und meine Kurse sind spannend. Warum fragst du denn, Alex?", "start": 4.2, "end": 17.2}, {"sp": "○", "txt": "Ach, Fabian und ich überlegen gerade, was wir nach der Schule machen.", "start": 17.2, "end": 21.2}, {"sp": "□", "txt": "Ach ja, ihr seid ja in zwei Monaten mit der Schule fertig.", "start": 21.2, "end": 25.3}, {"sp": "●", "txt": "Das stimmt und ich möchte eigentlich bald eine Ausbildung anfangen. Alex findet das nicht gut.", "start": 25.3, "end": 31.2}, {"sp": "○", "txt": "Genau! Nach dem Schulstress braucht man doch eine Pause, zum Beispiel kann man eine Reise machen.", "start": 31.2, "end": 38.0}, {"sp": "●", "txt": "Das sehe ich anders. Man macht doch nach der Schule sowieso etwas ganz anderes. Deshalb braucht man keine Pause. Wie war das bei dir, Vida? Du hast doch auch gleich studiert.", "start": 38.4, "end": 47.8}, {"sp": "□", "txt": "Also, ich habe schon acht Wochen Urlaub gemacht, danach etwas gejobbt und im Herbst dann gleich studiert. Das war für mich richtig, denke ich. Was willst du denn machen, Alex?", "start": 47.8, "end": 60.0}, {"sp": "○", "txt": "Also, ich weiß noch gar nicht, was ich machen will. Studieren? Ausbildung? Urlaub?", "start": 60.0, "end": 65.5}, {"sp": "□", "txt": "Hm, du kannst ja einfach jobben und reisen, da gibt es viele Programme. Das ist eine gute Alternative zum Studium, finde ich.", "start": 65.5, "end": 75.9}, {"sp": "●", "txt": "So einfach ist das nicht. Man verliert Zeit und alle Freunde haben später schon eine Arbeit und nur du, Alex, bist noch nicht fertig. Dann bist du traurig und unzufrieden.", "start": 76.0, "end": 86.9}, {"sp": "○", "txt": "Das stört mich nicht. Studieren und arbeiten – das kommt früh genug. Das ist meine Meinung. Du kannst das ja anders machen.", "start": 86.9, "end": 94.8}, {"sp": "□", "txt": "Ich habe eine Idee. Ihr könnt mich ja in Leipzig besuchen und ich zeige euch mein Studentenleben dort.", "start": 94.8, "end": 101.1}, {"sp": "○", "txt": "Das ist eine super Idee. Fabian, hast du auch Zeit?", "start": 101.1, "end": 105.0}]
 },
 "ub_1_11": {
  "id": "ub_1_11",
  "code": "ÜB 1.11",
  "title": "Radiosendung: Christian aus Freiburg (ÜB 3c)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-011.mp3",
  "transcript": [{"sp": "○", "txt": "Ja, ja, die Schulzeit. Sie erinnern sich doch bestimmt. Wie war das bei Ihnen? Rufen Sie uns an. Ja, hallo, wen haben wir denn hier?", "start": 0.0, "end": 13.2}, {"sp": "●", "txt": "Hallo, ich bin der Christian aus Freiburg und ich wollte auch was zu meiner Schulzeit erzählen. Also, ich bin immer gern in die Schule gegangen.", "start": 13.2, "end": 23.2}, {"sp": "●", "txt": "Ich hatte einfach Spaß mit meinen Freunden! Es war so lustig! Wir haben uns immer in den Pausen getroffen – und die Schulausflüge waren toll.", "start": 23.4, "end": 33.5}, {"sp": "○", "txt": "Und die Schulfächer?", "start": 33.7, "end": 35.2}, {"sp": "●", "txt": "Ich konnte mir die Vokabeln in den Sprachen nicht merken. Ich musste immer Englisch und Französisch lernen. Die Grammatik habe ich auch nie verstanden.", "start": 35.7, "end": 45.4}, {"sp": "○", "txt": "Und die anderen Fächer?", "start": 45.8, "end": 47.6}, {"sp": "●", "txt": "Na ja, die waren okay. Aber die vielen Hausaufgaben waren schrecklich. Und das Essen in der Schulkantine hat mir meist nicht besonders geschmeckt.", "start": 47.9, "end": 57.6}, {"sp": "○", "txt": "Und was war das Beste an der Schule?", "start": 57.6, "end": 59.8}, {"sp": "●", "txt": "Die Ferien natürlich.", "start": 59.8, "end": 61.6}, {"sp": "○", "txt": "Klar. Also, dann noch einen schönen Tag und viel Spaß …", "start": 61.6, "end": 64.9}]
 },
 "ub_1_12": {
  "id": "ub_1_12",
  "code": "ÜB 1.12",
  "title": "Radiosendung: Sandra aus Münster (ÜB 3d)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-012.mp3",
  "transcript": [{"sp": "○", "txt": "Ja, da habe ich schon wieder jemand in der Leitung. Hallo, wer ist denn da?", "start": 1.4, "end": 7.6}, {"sp": "●", "txt": "Hallo, ich bin Sandra aus Münster.", "start": 7.7, "end": 9.7}, {"sp": "○", "txt": "Hallo Sandra. Und, wie war denn deine Schulzeit so?", "start": 9.9, "end": 13.8}, {"sp": "●", "txt": "Eigentlich war ich gern in der Schule. Meine Klasse war sehr nett und wir hatten gute Lehrer. Aber natürlich war nicht alles gut in der Schule.", "start": 13.8, "end": 23.8}, {"sp": "●", "txt": "In Englisch zum Beispiel war ich gar nicht gut. Ich hatte Probleme mit der Aussprache und immer viel zu große Angst vor Fehlern.", "start": 24.1, "end": 33.5}, {"sp": "●", "txt": "Und in Chemie hatte ich auch oft Probleme. Aber da hat mir ein Freund geholfen. Lustig war es vor allem in den Pausen und auf dem Schulweg.", "start": 34.4, "end": 44.4}, {"sp": "●", "txt": "Wir sind immer mit dem Fahrrad in die Schule gefahren. Da waren wir immer zu viert oder zu fünft und das war sehr schön.", "start": 44.9, "end": 54.0}, {"sp": "○", "txt": "Ach ja, der Weg in die Schule, das war bei mir auch das Beste an der Schule! Danke für deinen Anruf und einen schönen Tag!", "start": 54.0, "end": 62.3}]
 },
 "ub_1_13": {
  "id": "ub_1_13",
  "code": "ÜB 1.13",
  "title": "Aussprache e: Sätze 1–6 (ÜB 6)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-013.mp3",
  "transcript": [{"sp": "", "txt": "1 Malte wollte heute Morgen nicht in die Schule gehen.", "start": 0.0, "end": 4.2}, {"sp": "", "txt": "2 Letzte Woche hatten wir eine Prüfung.", "start": 10.7, "end": 13.4}, {"sp": "", "txt": "3 Welche Fremdsprache hast du in der Schule gelernt?", "start": 19.4, "end": 22.6}, {"sp": "", "txt": "4 Hast du immer gute Noten bekommen?", "start": 30.2, "end": 32.6}, {"sp": "", "txt": "5 Meine Klasse war sehr nett.", "start": 38.6, "end": 40.9}, {"sp": "", "txt": "6 Mein Lieblingsfach war Geschichte.", "start": 46.5, "end": 48.9}]
 },
 "ub_1_14": {
  "id": "ub_1_14",
  "code": "ÜB 1.14",
  "title": "Meinung sagen: fünf Aussagen (ÜB 8b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-014.mp3",
  "transcript": [{"sp": "", "txt": "Die Universitäten sind kostenlos, das ist toll.", "start": 0.2, "end": 4.5}, {"sp": "", "txt": "Drei Jahre eine Ausbildung machen, das finde ich zu lang.", "start": 14.5, "end": 18.5}, {"sp": "", "txt": "Schulabschluss mit 19 Jahren, das ist zu spät!", "start": 28.1, "end": 32.1}, {"sp": "", "txt": "Ein Freiwilliges Soziales Jahr soll jeder machen.", "start": 41.0, "end": 44.5}, {"sp": "", "txt": "Ein Jahr Pause nach der Schule ist schlecht für das Berufsleben.", "start": 54.0, "end": 58.4}]
 },
 "ub_1_15": {
  "id": "ub_1_15",
  "code": "ÜB 1.15",
  "title": "Der letzte Schultag: Marcel und Julia (ÜB 11b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-015.mp3",
  "transcript": [{"sp": "○", "txt": "Das Schuljahr geht zu Ende, die Ferien beginnen. Viele Schülerinnen und Schüler verlassen jetzt aber auch die Schule.", "start": 0.3, "end": 7.2}, {"sp": "○", "txt": "Sie beginnen einen neuen Abschnitt in ihrem Leben. Wie geht es ihnen dabei?", "start": 7.2, "end": 12.4}, {"sp": "○", "txt": "Wir haben mit zwei Schülern gesprochen, Marcel Schneider und Julia Schmidt. Morgen bekommen sie das letzte Schulzeugnis.", "start": 12.4, "end": 19.6}, {"sp": "○", "txt": "Marcel, morgen gehst du zum letzten Mal in die Schule. Wie geht es dir?", "start": 19.6, "end": 24.2}, {"sp": "●", "txt": "Gut! Ich bin froh, weil ich nicht gern in die Schule gegangen bin.", "start": 24.3, "end": 29.2}, {"sp": "○", "txt": "Musstest du so viel lernen?", "start": 29.2, "end": 31.6}, {"sp": "●", "txt": "Nein, eigentlich nicht. Die Noten waren nicht so schlecht. Aber ich hatte wirklich Probleme mit ein paar Lehrern.", "start": 32.0, "end": 38.8}, {"sp": "○", "txt": "Was hast du gern gemacht?", "start": 39.1, "end": 40.9}, {"sp": "●", "txt": "Die Praktika waren gut, die habe ich gern gemacht. Und auch Deutsch und Englisch waren gut, die Lehrerinnen haben mit uns Projekte gemacht und die Stunden waren nicht langweilig.", "start": 40.9, "end": 51.9}, {"sp": "○", "txt": "Was machst du jetzt?", "start": 51.9, "end": 53.4}, {"sp": "●", "txt": "Zuerst einmal drei Wochen Urlaub! Und dann beginne ich eine Ausbildung in einer Bank. Ich möchte Bankkaufmann werden und ich habe auch schon eine Stelle.", "start": 53.5, "end": 63.6}, {"sp": "○", "txt": "War das Zeugnis wichtig?", "start": 63.6, "end": 65.8}, {"sp": "●", "txt": "Na ja, ich habe nicht nur gute Noten. Aber zum Glück habe ich bei der Bank schon ein Praktikum gemacht. Das heißt, die Leute bei der Bank kennen mich und ich glaube, das war wichtig.", "start": 65.8, "end": 76.4}, {"sp": "○", "txt": "Vielen Dank und einen guten Start, Marcel.", "start": 76.4, "end": 78.9}, {"sp": "●", "txt": "Danke.", "start": 78.9, "end": 79.7}, {"sp": "○", "txt": "Und wie geht es dir am letzten Schultag, Julia?", "start": 79.8, "end": 82.6}, {"sp": "△", "txt": "Gut, sehr, sehr gut. Ich bekomme mein Abiturzeugnis und habe jetzt mal drei Monate frei. Das ist prima.", "start": 82.6, "end": 90.5}, {"sp": "○", "txt": "Und dann?", "start": 90.5, "end": 91.7}, {"sp": "△", "txt": "Dann gehe ich nach Brasilien, wir haben dort Bekannte. Und ich kann in ihrer Firma arbeiten. Ich möchte ein Jahr dort bleiben.", "start": 91.9, "end": 100.1}, {"sp": "○", "txt": "Kannst du Portugiesisch?", "start": 100.1, "end": 101.9}, {"sp": "△", "txt": "Ja, ein bisschen kann ich schon. Aber ich lerne das bestimmt ganz schnell, wenn ich in Brasilien bin. Da höre ich die Sprache ja jeden Tag und muss sprechen. Das geht schon.", "start": 101.9, "end": 112.7}, {"sp": "○", "txt": "Was möchtest du danach machen?", "start": 112.9, "end": 114.9}, {"sp": "△", "txt": "Ich weiß noch nicht. Vielleicht studiere ich dann Biologie.", "start": 115.1, "end": 118.8}, {"sp": "○", "txt": "Was hat dir in der Schule Spaß gemacht?", "start": 119.5, "end": 121.9}, {"sp": "△", "txt": "Ich hatte ein paar gute Freundinnen und Freunde in der Schule, das war gut. Aber ich musste ziemlich viel lernen, in Englisch und in Mathematik besonders. Aber das ist jetzt vorbei.", "start": 122.0, "end": 134.7}, {"sp": "○", "txt": "Dann wünsche ich dir einen schönen Sommer und alles Gute für Brasilien!", "start": 134.7, "end": 138.5}, {"sp": "△", "txt": "Danke!", "start": 138.5, "end": 139.5}]
 },
 "ub_1_16": {
  "id": "ub_1_16",
  "code": "ÜB 1.16",
  "title": "Michael Halber und Nina Wenzel (ÜB R1)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-016.mp3",
  "transcript": [{"sp": "○", "txt": "Hi Michael, dich hab’ ich ja lange nicht gesehen.", "start": 0.7, "end": 4.4}, {"sp": "●", "txt": "Ja, stimmt. Wie geht’s dir, Nina?", "start": 4.6, "end": 7.0}, {"sp": "○", "txt": "Gut, und dir?", "start": 7.3, "end": 8.9}, {"sp": "●", "txt": "Auch gut, danke.", "start": 9.2, "end": 10.5}, {"sp": "○", "txt": "Was machst du denn jetzt?", "start": 10.6, "end": 12.3}, {"sp": "●", "txt": "Ich wollte nach der Schule ja weg, nichts wie weg, und ich bin nach Italien gegangen, ich hab’ in Genua einen Job in einem Hotel gefunden.", "start": 12.3, "end": 20.6}, {"sp": "○", "txt": "Ach, stimmt, du warst doch in der Schule immer so gut in Italienisch.", "start": 20.7, "end": 25.1}, {"sp": "●", "txt": "Ja, das hat mir am besten gefallen, und unsere Lehrerin, Frau Wimmer, war auch super.", "start": 25.1, "end": 30.4}, {"sp": "○", "txt": "Bist du in Genua geblieben?", "start": 30.5, "end": 32.4}, {"sp": "●", "txt": "Nein, da war ich nur zwei Jahre. Ich habe dann eine Tourismus-Akademie besucht und eine richtige Ausbildung zum Hotelmanager gemacht.", "start": 32.7, "end": 40.2}, {"sp": "○", "txt": "Und wo arbeitest du denn jetzt?", "start": 40.6, "end": 42.8}, {"sp": "●", "txt": "Im Hotel Zentral in Hamburg. Da bin ich Hotelchef und es gefällt mir wirklich gut. Und du, was machst du?", "start": 42.8, "end": 51.0}, {"sp": "○", "txt": "Ich habe zuerst in unserem Geschäft angefangen.", "start": 51.1, "end": 55.0}, {"sp": "●", "txt": "Ach ja, deine Eltern hatten ja das Kleidergeschäft in der Stadt.", "start": 55.0, "end": 57.6}, {"sp": "○", "txt": "Ja, genau. Ich habe gleich die Ausbildung zur Kauffrau gemacht. Und mein Vater wollte, dass ich auch dort im Geschäft arbeite. Aber das war nichts für mich. Wir haben das Geschäft verkauft.", "start": 57.8, "end": 70.3}, {"sp": "●", "txt": "Und was machst du jetzt? Du hast doch so gut gezeichnet und gemalt. Du warst super in Kunst.", "start": 70.6, "end": 76.5}, {"sp": "○", "txt": "Stimmt, aber ich habe beruflich nichts mit Kunst gemacht. Ich habe studiert und bin Lehrerin geworden.", "start": 76.5, "end": 83.9}, {"sp": "○", "txt": "Jetzt habe ich eine Familie, zwei Kinder und bin Lehrerin an der Grundschule hier. Also, mir geht es richtig gut so. Sollen wir …?", "start": 84.2, "end": 91.9}]
 }
};
  const VIDEO_SCENES = [
 {
  "id": "vid_4",
  "nr": 4,
  "title": "Das Schulprojekt",
  "ref": "KB 13a–c",
  "src": "assets/videos/NWn_A2_Film_004_UT.mp4",
  "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=24&id=978-3-12-607162-8%2F1040toc20207&type=video",
  "lines": [{"sp": "Max", "txt": "So, Sonnenblume, Kresse und Handschuhe!", "start": 14.7, "end": 22.1}, {"sp": "Luca", "txt": "He, was hast du vor? Willst du im Garten arbeiten?", "start": 24.1, "end": 29.2}, {"sp": "Max", "txt": "Nein, ich bin morgen früh in der Schule. Im Schulpraktikum machen wir ein kleines Projekt mit den 7. Klassen.", "start": 29.2, "end": 35.3}, {"sp": "Luca", "txt": "Wir haben damals in der Schule auch ein Projekt mit Studenten gemacht, das war echt cool. Was macht ihr genau?", "start": 35.3, "end": 42.0}, {"sp": "Max", "txt": "Ich mache mit den Schülern einen Mini-Garten. Das macht sicher Spaß. Hoffentlich nicht nur mir.", "start": 42.4, "end": 48.9}, {"sp": "Luca", "txt": "Ciao.", "start": 49.8, "end": 50.5}, {"sp": "Max", "txt": "Tschüs.", "start": 50.6, "end": 51.4}, {"sp": "Max", "txt": "Hey Luca, du bist schon hier?", "start": 64.3, "end": 67.4}, {"sp": "Luca", "txt": "Warum? Ich komme immer um kurz vor sieben von der Nachtschicht aus dem Krankenhaus.", "start": 67.5, "end": 71.9}, {"sp": "Max", "txt": "Was? Schon so spät! Ich komme zu spät. Ah, so ein Mist! Ich muss um Viertel nach in der Schule sein.", "start": 72.0, "end": 80.8}, {"sp": "Luca", "txt": "Ach, nimm doch mein Fahrrad. Mach dich fertig und ich pack‘ schon mal die Sachen für dich ein.", "start": 80.8, "end": 87.6}, {"sp": "Max", "txt": "Boah! Danke, Luca! Echt super von dir.", "start": 102.9, "end": 106.5}, {"sp": "Luca", "txt": "Viel Spaß in der Schule!", "start": 106.5, "end": 108.4}, {"sp": "Max", "txt": "Tschüs.", "start": 108.4, "end": 109.9}],
  "duration": "01:58"
 },
 {
  "id": "vid_5",
  "nr": 5,
  "title": "In der Schule",
  "ref": "KB 14a–b",
  "src": "assets/videos/NWn_A2_Film_005_UT.mp4",
  "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=24&id=978-3-12-607162-8%2F1041toc20208&type=video",
  "lines": [{"sp": "Max", "txt": "Nimm nicht zu viele Samen, nur wenige.", "start": 19.1, "end": 23.3}, {"sp": "Schüler", "txt": "Mach ich doch.", "start": 23.3, "end": 24.9}, {"sp": "Max", "txt": "Und jetzt Erde darüber.", "start": 25.1, "end": 28.0}, {"sp": "Max", "txt": "So machen wir das. Machst du fertig?", "start": 28.2, "end": 32.3}, {"sp": "Schüler", "txt": "Ich werd‘ sicher nicht Gärtner. Das ist so wääh!", "start": 35.4, "end": 38.1}, {"sp": "Max", "txt": "Was willst du denn werden?", "start": 38.4, "end": 39.7}, {"sp": "Schüler", "txt": "Pilot!", "start": 39.7, "end": 41.4}, {"sp": "Max", "txt": "So, und die brauchen jetzt Wasser.", "start": 52.4, "end": 57.5}, {"sp": "Max", "txt": "Ja, das machst du gut! Jetzt kann der Salat wachsen.", "start": 60.3, "end": 64.7}, {"sp": "Schülerin", "txt": "Warum bist du nicht unser Biolehrer?", "start": 64.7, "end": 66.9}, {"sp": "Max", "txt": "Ich bin noch gar kein Lehrer, ich studiere noch.", "start": 67.0, "end": 70.0}, {"sp": "Schülerin", "txt": "Wolltest du schon immer Lehrer werden?", "start": 70.2, "end": 72.1}, {"sp": "Max", "txt": "Nein. Aber dann hab‘ ich ein Freiwilliges Soziales Jahr in einem Hort gemacht. Und ich habe gerne dort gearbeitet und mit den Kindern gelernt und gespielt. Und du? Was möchtest du werden?", "start": 72.1, "end": 83.9}, {"sp": "Schülerin", "txt": "Keine Ahnung. Ich weiß es noch nicht. Vielleicht Pilotin.", "start": 83.9, "end": 87.7}],
  "duration": "01:30"
 },
 {
  "id": "vid_g4_5",
  "nr": "4–5",
  "title": "Szenen 4 und 5 komplett",
  "ref": "KB 13–14",
  "src": "assets/videos/NWn_A2_Film_004-005_UT.mp4",
  "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=19&id=978-3-12-607162-8%2F1039toc20206&type=video",
  "lines": [{"sp": "Max [Sz. 4]", "txt": "So, Sonnenblume, Kresse und Handschuhe!", "start": 14.7, "end": 22.1}, {"sp": "Luca [Sz. 4]", "txt": "He, was hast du vor? Willst du im Garten arbeiten?", "start": 24.1, "end": 29.2}, {"sp": "Max [Sz. 4]", "txt": "Nein, ich bin morgen früh in der Schule. Im Schulpraktikum machen wir ein kleines Projekt mit den 7. Klassen.", "start": 29.2, "end": 35.3}, {"sp": "Luca [Sz. 4]", "txt": "Wir haben damals in der Schule auch ein Projekt mit Studenten gemacht, das war echt cool. Was macht ihr genau?", "start": 35.3, "end": 42.0}, {"sp": "Max [Sz. 4]", "txt": "Ich mache mit den Schülern einen Mini-Garten. Das macht sicher Spaß. Hoffentlich nicht nur mir.", "start": 42.4, "end": 48.9}, {"sp": "Luca [Sz. 4]", "txt": "Ciao.", "start": 49.8, "end": 50.5}, {"sp": "Max [Sz. 4]", "txt": "Tschüs.", "start": 50.6, "end": 51.4}, {"sp": "Max [Sz. 4]", "txt": "Hey Luca, du bist schon hier?", "start": 64.3, "end": 67.4}, {"sp": "Luca [Sz. 4]", "txt": "Warum? Ich komme immer um kurz vor sieben von der Nachtschicht aus dem Krankenhaus.", "start": 67.5, "end": 71.9}, {"sp": "Max [Sz. 4]", "txt": "Was? Schon so spät! Ich komme zu spät. Ah, so ein Mist! Ich muss um Viertel nach in der Schule sein.", "start": 72.0, "end": 80.8}, {"sp": "Luca [Sz. 4]", "txt": "Ach, nimm doch mein Fahrrad. Mach dich fertig und ich pack‘ schon mal die Sachen für dich ein.", "start": 80.8, "end": 87.6}, {"sp": "Max [Sz. 4]", "txt": "Boah! Danke, Luca! Echt super von dir.", "start": 102.9, "end": 106.5}, {"sp": "Luca [Sz. 4]", "txt": "Viel Spaß in der Schule!", "start": 106.5, "end": 108.4}, {"sp": "Max [Sz. 4]", "txt": "Tschüs.", "start": 108.4, "end": 109.9}, {"sp": "Max [Sz. 5]", "txt": "Nimm nicht zu viele Samen, nur wenige.", "start": 130.0, "end": 134.2}, {"sp": "Schüler [Sz. 5]", "txt": "Mach ich doch.", "start": 134.2, "end": 135.8}, {"sp": "Max [Sz. 5]", "txt": "Und jetzt Erde darüber.", "start": 136.0, "end": 138.9}, {"sp": "Max [Sz. 5]", "txt": "So machen wir das. Machst du fertig?", "start": 139.1, "end": 143.2}, {"sp": "Schüler [Sz. 5]", "txt": "Ich werd‘ sicher nicht Gärtner. Das ist so wääh!", "start": 146.3, "end": 149.0}, {"sp": "Max [Sz. 5]", "txt": "Was willst du denn werden?", "start": 149.3, "end": 150.6}, {"sp": "Schüler [Sz. 5]", "txt": "Pilot!", "start": 150.6, "end": 152.3}, {"sp": "Max [Sz. 5]", "txt": "So, und die brauchen jetzt Wasser.", "start": 163.3, "end": 168.4}, {"sp": "Max [Sz. 5]", "txt": "Ja, das machst du gut! Jetzt kann der Salat wachsen.", "start": 171.2, "end": 175.6}, {"sp": "Schülerin [Sz. 5]", "txt": "Warum bist du nicht unser Biolehrer?", "start": 175.6, "end": 177.8}, {"sp": "Max [Sz. 5]", "txt": "Ich bin noch gar kein Lehrer, ich studiere noch.", "start": 177.9, "end": 180.9}, {"sp": "Schülerin [Sz. 5]", "txt": "Wolltest du schon immer Lehrer werden?", "start": 181.1, "end": 183.0}, {"sp": "Max [Sz. 5]", "txt": "Nein. Aber dann hab‘ ich ein Freiwilliges Soziales Jahr in einem Hort gemacht. Und ich habe gerne dort gearbeitet und mit den Kindern gelernt und gespielt. Und du? Was möchtest du werden?", "start": 183.0, "end": 194.8}, {"sp": "Schülerin [Sz. 5]", "txt": "Keine Ahnung. Ich weiß es noch nicht. Vielleicht Pilotin.", "start": 194.8, "end": 198.6}],
  "duration": "03:21"
 }
];
  const ONLINE_EXERCISES = [
 {
  "id": "ou_1",
  "nr": 1,
  "kbRef": "KB 2",
  "kbPage": 17,
  "taskId": "kb_2",
  "title": "Nach der Schule",
  "instruction": "Lesen Sie den Text und wählen Sie: richtig oder falsch? — Text: „Ich heiße Araya und habe vor zwei Jahren die Schule in Thailand abgeschlossen. Ich bin in Chiang Mai zur Schule gegangen. Nach der Schule habe ich ein Praktikum in einem Kindergarten gemacht. Das war super! Die Arbeit mit Kindern macht mir sehr viel Spaß, man kann viel von ihnen lernen. Jetzt mache ich eine Ausbildung in Deutschland zur Erzieherin. Später möchte ich in Thailand in einem deutschsprachigen Kindergarten arbeiten.“",
  "type": "classify",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k02/",
  "options": [
   "richtig",
   "falsch"
  ],
  "optionLabels": {
   "richtig": "✓ richtig",
   "falsch": "✗ falsch"
  },
  "items": [
   {
    "txt": "1. Araya kommt aus Deutschland.",
    "ans": "falsch"
   },
   {
    "txt": "2. Sie ist in Thailand zur Schule gegangen.",
    "ans": "richtig"
   },
   {
    "txt": "3. Sie arbeitet gern mit Kindern.",
    "ans": "richtig"
   },
   {
    "txt": "4. Araya möchte später in Deutschland arbeiten.",
    "ans": "falsch"
   }
  ]
 },
 {
  "id": "ou_2",
  "nr": 2,
  "kbRef": "KB 3c",
  "kbPage": 18,
  "taskId": "kb_3c",
  "title": "Meine Schulzeit",
  "instruction": "Wählen Sie die richtigen Modalverben aus. (Text: „Meine Schulzeit“ – Ich bin in Spanien zur Schule gegangen. …)",
  "type": "select",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k02/",
  "items": [
   {
    "q": "1. Die Schule war sehr nah und ich ___ zu Fuß zur Schule gehen. Das war super!",
    "opts": [
     "konnte",
     "wollte"
    ],
    "ans": "konnte"
   },
   {
    "q": "2. Wir ___ Schuluniform tragen, …",
    "opts": [
     "konnten",
     "mussten"
    ],
    "ans": "mussten"
   },
   {
    "q": "3. … aber ich ___ das nicht. Sie hat mir nicht gefallen.",
    "opts": [
     "musste",
     "wollte"
    ],
    "ans": "wollte"
   },
   {
    "q": "4. Wir hatten immer von 9 bis 16 Uhr Unterricht und ___ auch am Nachmittag in der Schule sein.",
    "opts": [
     "durften",
     "mussten"
    ],
    "ans": "mussten"
   },
   {
    "q": "5. In der Mittagspause ___ wir Sport machen, wenn wir Lust hatten, …",
    "opts": [
     "durften",
     "mussten"
    ],
    "ans": "durften"
   },
   {
    "q": "6. … und ___ dort auch essen.",
    "opts": [
     "konnten",
     "wollten"
    ],
    "ans": "konnten"
   },
   {
    "q": "7. Außerdem ___ bessere Schüler den anderen bei den Hausaufgaben helfen. Das war echt gut!",
    "opts": [
     "sollten",
     "wollten"
    ],
    "ans": "sollten"
   }
  ]
 },
 {
  "id": "ou_3",
  "nr": 3,
  "kbRef": "KB 4a",
  "kbPage": 19,
  "taskId": "kb_4a",
  "title": "Mini-Dialoge",
  "instruction": "Welches Verb passt? Ordnen Sie zu. Zwei Verben passen nicht.",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k02/",
  "wordBank": [
   "gehen",
   "lesen",
   "machen",
   "mitnehmen",
   "suchen",
   "tragen",
   "treffen"
  ],
  "paragraphs": [
   "Wie lange musstest du früher Hausaufgaben {{0}}? – Eine Stunde.",
   "Durftest du am Abend Freunde {{1}}? – Nein, nur am Wochenende.",
   "Musstest du eine Schuluniform {{2}}? – Nein, ich konnte meine Kleidung selbst wählen.",
   "Musstest du viele Bücher in die Schule {{3}}? – Ja, der Rucksack war total voll.",
   "Musstest du am Samstag zur Schule {{4}}? – Ja, leider."
  ],
  "answers": [
   "machen",
   "treffen",
   "tragen",
   "mitnehmen",
   "gehen"
  ]
 },
 {
  "id": "ou_4",
  "nr": 4,
  "kbRef": "KB 7d",
  "kbPage": 20,
  "taskId": "kb_7d",
  "title": "Possessivartikel",
  "instruction": "Ergänzen Sie die Sätze.",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k02/",
  "wordBank": [
   "Ihr",
   "ihre",
   "ihrem",
   "meinem",
   "meiner",
   "Seine",
   "seine",
   "Unsere",
   "unserer"
  ],
  "paragraphs": [
   "Nach {{0}} Schulabschluss war ich ein Jahr in Argentinien. Ich habe mit {{1}} Freundin in einem sozialen Projekt gearbeitet. Sie wollte unbedingt nach Buenos Aires und {{2}} Familie kennenlernen. {{3}} Vater kommt aus Argentinien.",
   "Vor {{4}} Reise waren wir sehr aufgeregt, aber in Argentinien war alles super!",
   "Wir konnten bei {{5}} Cousin wohnen. {{6}} Kinder und {{7}} Frau sind total nett. {{8}} Zeit in Buenos Aires war einfach toll!"
  ],
  "answers": [
   "meinem",
   "meiner",
   "ihre",
   "Ihr",
   "unserer",
   "ihrem",
   "Seine",
   "seine",
   "Unsere"
  ]
 }
];
  const EXTRA_MEDIA = {
 "clipsOverview": [
  {
   "vidId": "vid_4",
   "label": "Video 4",
   "title": "Das Schulprojekt",
   "kbRef": "KB 13a–c",
   "src": "KB",
   "page": 24,
   "duration": "01:58",
   "inPdf": false,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=24&id=978-3-12-607162-8%2F1040toc20207&type=video"
  },
  {
   "vidId": "vid_5",
   "label": "Video 5",
   "title": "In der Schule",
   "kbRef": "KB 14a–b",
   "src": "KB",
   "page": 24,
   "duration": "01:30",
   "inPdf": false,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=24&id=978-3-12-607162-8%2F1041toc20208&type=video"
  },
  {
   "vidId": "vid_g4_5",
   "label": "V04–05 (Gesamtfilm)",
   "title": "Szenen 4 und 5 komplett",
   "kbRef": "KB 5a",
   "src": "KB",
   "page": 19,
   "duration": "03:21",
   "inPdf": false,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=19&id=978-3-12-607162-8%2F1039toc20206&type=video"
  },
  {
   "label": "Phonetik-Clip 01",
   "title": "Aussprache: e",
   "kbRef": "KB 6a",
   "src": "KB",
   "page": 19,
   "inPdf": false,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=19&id=978-3-12-607162-8%2F1059toc20226&type=video"
  }
 ],
 "klettDecks": [
  {
   "id": "ws_1946toc20177",
   "taskId": "kb_1c",
   "book": "Kursbuch",
   "ref": "KB 1c",
   "aufgabe": "1c",
   "tabLabel": "KB 1c · Berufe & Ausbildung",
   "prompt": "Was ist das? Sagen Sie das Wort und drehen Sie die Karte um.",
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=16&id=978-3-12-607162-8%2F1946toc20177&type=html",
   "cards": [
    {
     "nr": 1,
     "img": "assets/icons/noto/emoji_u1f469_200d_2695.svg",
     "de": "die Krankenschwester, -n",
     "speak": "die Krankenschwester",
     "ar": "الممرضة"
    },
    {
     "nr": 2,
     "img": "assets/icons/noto/emoji_u2708.svg",
     "de": "reisen, er/sie reist, ist gereist",
     "speak": "reisen"
    },
    {
     "nr": 3,
     "img": "assets/icons/noto/emoji_u1f476.svg",
     "de": "das Au-pair, -s",
     "speak": "das Au-pair",
     "ar": "فتاة تُقِيم عند أُسرة فى بلد أجنبى وتقوم بأعمال المنزل مقابل تعلم لغة هذه البلد والتعرف على ثقافتها"
    },
    {
     "nr": 4,
     "img": "assets/icons/noto/emoji_u1f6d2.svg",
     "de": "der Verkäufer, -",
     "speak": "der Verkäufer"
    },
    {
     "nr": 5,
     "img": "assets/icons/noto/emoji_u1f4bb.svg",
     "de": "die Informatik (Sg.)",
     "speak": "die Informatik",
     "ar": "علم الكمبيوتر ، تقنية المعلومات"
    },
    {
     "nr": 6,
     "img": "assets/icons/noto/emoji_u1f3e8.svg",
     "de": "der Hotelkaufmann, ¨-er",
     "speak": "der Hotelkaufmann",
     "ar": "موظف فى الفندق"
    },
    {
     "nr": 7,
     "img": "assets/icons/noto/emoji_u1f475.svg",
     "de": "der Altenpfleger, -",
     "speak": "der Altenpfleger",
     "ar": "ممرض لكبار السن ، راعى مسنين"
    },
    {
     "nr": 8,
     "img": "assets/icons/noto/emoji_u1f3a8.svg",
     "de": "die Grafikerin, -nen",
     "speak": "die Grafikerin",
     "ar": "مصممة جرافيك"
    },
    {
     "nr": 9,
     "img": "assets/icons/noto/emoji_u1f9d1_200d_1f4bc.svg",
     "de": "das Praktikum, Praktika",
     "speak": "das Praktikum"
    },
    {
     "nr": 10,
     "img": "assets/icons/noto/emoji_u1f3e2.svg",
     "de": "die Messe, -n",
     "speak": "die Messe",
     "ar": "المعرض"
    },
    {
     "nr": 11,
     "img": "assets/icons/noto/emoji_u1f48a.svg",
     "de": "die Medizin (Sg.)",
     "speak": "die Medizin",
     "ar": "الطب"
    },
    {
     "nr": 12,
     "img": "assets/icons/noto/emoji_u1f4f0.svg",
     "de": "die Zeitschrift, -en",
     "speak": "die Zeitschrift"
    },
    {
     "nr": 13,
     "img": "assets/icons/noto/emoji_u1f4b6.svg",
     "de": "jobben, er/sie jobbt, hat gejobbt",
     "speak": "jobben",
     "ar": "يعمل بصفة مؤقتة ، يعمل عملا مؤقتا"
    }
   ]
  }
 ],
 "wortschatzModules": [
  {
   "id": "ws_1946toc20177",
   "title": "Wortschatz üben · KB Kap. 2, Auftakt",
   "detail": "Klett Flipquiz auf Allango",
   "src": "KB",
   "page": 16,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=16&id=978-3-12-607162-8%2F1946toc20177&type=html"
  },
  {
   "id": "ws_1952toc20183",
   "title": "Wortschatz üben · ÜB Kap. 2, Teil 1",
   "detail": "Klett Flipquiz auf Allango",
   "src": "UB",
   "page": 90,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=90&id=978-3-12-607162-8%2F1952toc20183&type=html"
  },
  {
   "id": "ws_1953toc20184",
   "title": "Wortschatz üben · ÜB Kap. 2, Teil 2",
   "detail": "Klett Flipquiz auf Allango",
   "src": "UB",
   "page": 97,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=97&id=978-3-12-607162-8%2F1953toc20184&type=html"
  }
 ]
};
  const GRAMMAR_CARDS = {
 "modal_praet": {
  "id": "modal_praet",
    "anhang": [{ "page": 161, "img": "assets/kap2_v2/anhang/Anhang_S161.webp" }, { "page": 162, "img": "assets/kap2_v2/anhang/Anhang_S162.webp" }],
  "title": "Modalverben im Präteritum (+ haben / sein)",
  "subtitle": "Über die Schulzeit berichten (KB 3c, S. 20 & 27 · ÜB 3f)",
  "headers": [
   "Person",
   "müssen",
   "können",
   "wollen",
   "dürfen",
   "sollen"
  ],
  "rows": [
   [
    "ich",
    "musste",
    "konnte",
    "wollte",
    "durfte",
    "sollte"
   ],
   [
    "du",
    "musstest",
    "konntest",
    "wolltest",
    "durftest",
    "solltest"
   ],
   [
    "er / es / sie",
    "musste",
    "konnte",
    "wollte",
    "durfte",
    "sollte"
   ],
   [
    "wir",
    "mussten",
    "konnten",
    "wollen → wollten",
    "durften",
    "sollten"
   ],
   [
    "ihr",
    "musstet",
    "konntet",
    "wolltet",
    "durftet",
    "solltet"
   ],
   [
    "sie / Sie",
    "mussten",
    "konnten",
    "wollten",
    "durften",
    "sollten"
   ]
  ],
  "notes": [
   "Merke: Im Präteritum haben die Modalverben <strong>keinen Umlaut</strong> (<em>musste, konnte, durfte</em>) und die 1. und 3. Person Singular sind gleich (<em>ich musste = er/sie musste</em>).",
   "Endungen: <strong>-te, -test, -te, -ten, -tet, -ten</strong>. Auch <em>sein → war/waren</em> und <em>haben → hatte/hatten</em> verwendet man meist im Präteritum."
  ]
 },
 "artikel_kasus": {
  "id": "artikel_kasus",
    "anhang": [{ "page": 163, "img": "assets/kap2_v2/anhang/Anhang_S163.webp" }, { "page": 164, "img": "assets/kap2_v2/anhang/Anhang_S164.webp" }],
  "title": "Bestimmter, unbestimmter & Negationsartikel",
  "subtitle": "Nominativ, Akkusativ und Dativ (KB 7d, S. 22 & 27 · ÜB 7d–e)",
  "headers": [
   "Genus",
   "Nominativ",
   "Akkusativ",
   "Dativ"
  ],
  "rows": [
   [
    "der (mask.)",
    "der / ein / kein / mein Job",
    "den / einen / keinen / meinen Job",
    "dem / einem / keinem / meinem Job"
   ],
   [
    "das (neutr.)",
    "das / ein / kein / mein Jahr",
    "das / ein / kein / mein Jahr",
    "dem / einem / keinem / meinem Jahr"
   ],
   [
    "die (fem.)",
    "die / eine / keine / meine Schule",
    "die / eine / keine / meine Schule",
    "der / einer / keiner / meiner Schule"
   ],
   [
    "die (Plural)",
    "die / – / keine / meine Eltern",
    "die / – / keine / meine Eltern",
    "den / – / keinen / meinen Eltern"
   ]
  ],
  "notes": [
   "Im <strong>Dativ Plural</strong> erhalten Artikel und fast alle Nomen ein <strong>-n</strong>: <em>mit meinen Freund<strong>en</strong>, den Eltern</em>.",
   "Präpositionen mit festem Dativ: <strong>aus, bei, mit, nach, seit, von, zu</strong>."
  ]
 },
 "poss_dativ": {
  "id": "poss_dativ",
    "anhang": [{ "page": 164, "img": "assets/kap2_v2/anhang/Anhang_S164.webp" }],
  "title": "Possessivartikel im Dativ & Kurzformen",
  "subtitle": "Besitz / Zugehörigkeit nach Präpositionen (KB S. 27 · ÜB 7c, 7f)",
  "headers": [
   "Genus",
   "Beispiel mit Präposition",
   "Satzbeispiel"
  ],
  "rows": [
   [
    "der Job",
    "mit ihrem Job",
    "Sie ist mit ihrem Job zufrieden."
   ],
   [
    "das Praktikum",
    "nach seinem Praktikum",
    "Er ist nach seinem Praktikum nach Indien gereist."
   ],
   [
    "die Schule",
    "in deiner Schule",
    "Kann man in deiner Schule Abitur machen?"
   ],
   [
    "die Freunde (Pl.)",
    "mit euren Freunden",
    "Im Sommer fahrt ihr mit euren Freunden nach Berlin."
   ]
  ],
  "notes": [
   "<strong>Häufige Kurzformen (ÜB 7c):</strong> <em>an + dem → <strong>am</strong> · bei + dem → <strong>beim</strong> · in + dem → <strong>im</strong> · von + dem → <strong>vom</strong> · zu + dem → <strong>zum</strong> · zu + der → <strong>zur</strong></em>."
  ]
 },
 "kasus_praep": {
  "id": "kasus_praep",
    "anhang": [{ "page": 167, "img": "assets/kap2_v2/anhang/Anhang_S167.webp" }],
  "title": "Wechselpräpositionen & Zeitangaben",
  "subtitle": "Wo? (Dativ) vs. Wohin? (Akkusativ) im Kontext Schule & Freizeit (ÜB 7d–f)",
  "headers": [
   "Frage / Struktur",
   "Kasus",
   "Beispiele aus Kapitel 2"
  ],
  "rows": [
   [
    "Wo? / Wann? (Ort / Zeit)",
    "Dativ",
    "an einer Berufsfachschule · in einem Kindergarten · am Wochenende · im Urlaub"
   ],
   [
    "Wohin? (Richtung / Ziel)",
    "Akkusativ",
    "in die Bibliothek gehen · in ein Hotel fahren · ins Schwimmbad gehen"
   ],
   [
    "feste Dativ-Präpositionen",
    "Dativ",
    "nach der Arbeit · mit seiner Familie · seit einem Monat · aus dem Studium"
   ]
  ],
  "notes": [
   "Merke: <em>in + das → <strong>ins</strong></em> (Akkusativ: <em>ins Schwimmbad gehen</em>) vs. <em>in + dem → <strong>im</strong></em> (Dativ: <em>im Hotel bleiben</em>)."
  ]
 }
};
  const REDEMITTEL_CARDS = {
 "schulzeit": {
  "id": "schulzeit",
  "title": "Über die Schulzeit sprechen & Kommentare (KB S. 21 & 27)",
  "groups": [
   {
    "h": "Fragen & Antworten zur Schulzeit",
    "list": [
     "Wie lange musstest du Hausaufgaben machen? – Zwei Stunden am Tag.",
     "Konntest du am Wochenende Sport machen? – Ja, da hatte ich Zeit.",
     "Durftest du am Abend Freunde treffen? – Nein, nur am Wochenende.",
     "Musstest du eine Schuluniform tragen? – Nein, ich konnte meine Kleidung selbst wählen."
    ]
   },
   {
    "h": "Gut gesagt: Sie sind überrascht (KB 4c)",
    "list": [
     "Ach, nee!",
     "Echt?",
     "Ehrlich?",
     "Ach, komm!"
    ]
   },
   {
    "h": "Kommentare schreiben (KB 5b)",
    "list": [
     "Das kann ich gut verstehen. Ich habe auch ...",
     "Das war bei mir auch so / nicht so.",
     "Das ist ja lustig / schrecklich / ...!",
     "Das kenne ich auch / gut.",
     "Das ist interessant, denn ich ...",
     "Das überrascht mich, weil ..."
    ]
   }
  ]
 },
 "meinung": {
  "id": "meinung",
  "title": "Die eigene Meinung sagen (KB 8c, S. 27 · ÜB 8)",
  "groups": [
   {
    "h": "seine Meinung sagen",
    "list": [
     "Ich finde ... (nicht) gut / schlecht / toll.",
     "Das ist meine Meinung.",
     "..., denke / finde ich."
    ]
   },
   {
    "h": "zustimmen",
    "list": [
     "Das stimmt.",
     "Das ist richtig.",
     "Genau.",
     "Das ist eine super Idee."
    ]
   },
   {
    "h": "ablehnen",
    "list": [
     "Das stimmt nicht.",
     "So einfach ist das nicht.",
     "Das sehe ich anders.",
     "Ich denke, das geht nicht."
    ]
   }
  ]
 },
 "praesentation": {
  "id": "praesentation",
  "title": "Eine Universität oder Ausbildung präsentieren (KB 10a, S. 27)",
  "groups": [
   {
    "h": "Universität vorstellen",
    "list": [
     "Die Universität in ... gibt es seit ...",
     "Sie hat ... Studenten.",
     "Man kann dort zum Beispiel ... studieren.",
     "Sie ist bekannt für ..."
    ]
   },
   {
    "h": "Ausbildung vorstellen",
    "list": [
     "Die Ausbildung zum/zur ... dauert ...",
     "Man macht die Ausbildung in einem Büro / einer Werkstatt / ...",
     "In der Ausbildung lernt man ..."
    ]
   }
  ]
 }
};
  const MODULES = [
 {
  "id": "mod1",
  "short": "1. Nach der Schulzeit",
  "title": "Teil A · Nach der Schulzeit (KB S. 16–17 · ÜB S. 90–91)",
  "sub": "Klassentreffen, fünf Lebenswege, Interview",
  "tasks": [
   {
    "id": "kb_1a",
    "source": "KB",
    "badge": "KB 1a",
    "title": "Sehen Sie das Bild an. Was machen die Leute? Beschreiben Sie.",
    "instruction": "Betrachten Sie das große Klassentreffen-Bild (KB S. 16–17) und beschreiben Sie, was die Personen gerade tun.",
    "type": "writing",
    "items": [],
    "solutionText": "Beispiele: Die Leute sprechen in Gruppen oder zu zweit. Sie holen Essen am Buffet. Sie trinken etwas. Ein Mann zeigt Fotos auf dem Smartphone. Eine Frau langweilt sich. Eine Frau hebt Essen auf. An einer Tafel hängen viele Zettel."
   },
   {
    "id": "kb_1b",
    "source": "KB",
    "badge": "KB 1b",
    "title": "Was feiern die Leute? Worüber sprechen sie? Vermuten Sie.",
    "instruction": "Schauen Sie auf das Plakat im Bild und vermuten Sie, was gefeiert wird und worüber die Gäste sprechen.",
    "type": "writing",
    "items": [],
    "solutionText": "Die Leute feiern ihr 5-jähriges Abitur und haben ein Klassentreffen. Sie sprechen über die Zeit nach der Schule und über ihre Ausbildung und ihre Berufe."
   },
   {
    "id": "kb_1c",
    "source": "KB",
    "badge": "KB 1c",
    "title": "Hören Sie die fünf Gespräche und ergänzen Sie die Steckbriefe.",
    "instruction": "Hören Sie KB 1.8–1.12 (alle 5 Gespräche inkl. Transkript auch in der Mediathek) und ergänzen Sie die Steckbriefe 1–5 mit den Ausdrücken aus dem Wortkasten.",
    "type": "k2items",
    "items": [
     {
      "q": "1 Ayla Kaya · nach der Schule (dann)",
      "ans": "Grafik studieren",
      "opts": [
       "Informatik studieren",
       "Krankenschwester",
       "Grafikerin bei einer Zeitschrift",
       "als Verkäufer arbeiten",
       "Altenpfleger",
       "Hotelkaufmann",
       "Au-pair in England",
       "Praktikum bei einer Werbeagentur",
       "Grafik studieren",
       "durch Südamerika reisen",
       "auf Messen jobben",
       "Medizin studieren"
      ]
     },
     {
      "q": "1 Ayla Kaya · jetzt",
      "ans": "Grafikerin bei einer Zeitschrift",
      "opts": [
       "Informatik studieren",
       "Krankenschwester",
       "Grafikerin bei einer Zeitschrift",
       "als Verkäufer arbeiten",
       "Altenpfleger",
       "Hotelkaufmann",
       "Au-pair in England",
       "Praktikum bei einer Werbeagentur",
       "Grafik studieren",
       "durch Südamerika reisen",
       "auf Messen jobben",
       "Medizin studieren"
      ]
     },
     {
      "q": "2 Luis Mürrle · nach der Schule",
      "ans": "durch Südamerika reisen",
      "alt": [
       "auf Messen jobben"
      ],
      "opts": [
       "Informatik studieren",
       "Krankenschwester",
       "Grafikerin bei einer Zeitschrift",
       "als Verkäufer arbeiten",
       "Altenpfleger",
       "Hotelkaufmann",
       "Au-pair in England",
       "Praktikum bei einer Werbeagentur",
       "Grafik studieren",
       "durch Südamerika reisen",
       "auf Messen jobben",
       "Medizin studieren"
      ]
     },
     {
      "q": "2 Luis Mürrle · dann",
      "ans": "auf Messen jobben",
      "alt": [
       "durch Südamerika reisen"
      ],
      "opts": [
       "Informatik studieren",
       "Krankenschwester",
       "Grafikerin bei einer Zeitschrift",
       "als Verkäufer arbeiten",
       "Altenpfleger",
       "Hotelkaufmann",
       "Au-pair in England",
       "Praktikum bei einer Werbeagentur",
       "Grafik studieren",
       "durch Südamerika reisen",
       "auf Messen jobben",
       "Medizin studieren"
      ]
     },
     {
      "q": "2 Luis Mürrle · jetzt: Ausbildung zum …",
      "ans": "Altenpfleger",
      "opts": [
       "Informatik studieren",
       "Krankenschwester",
       "Grafikerin bei einer Zeitschrift",
       "als Verkäufer arbeiten",
       "Altenpfleger",
       "Hotelkaufmann",
       "Au-pair in England",
       "Praktikum bei einer Werbeagentur",
       "Grafik studieren",
       "durch Südamerika reisen",
       "auf Messen jobben",
       "Medizin studieren"
      ]
     }
    ],
    "solutionText": "1 Ayla Kaya: nach der Schule: Praktikum bei einer Werbeagentur, Grafik studieren · jetzt: Grafikerin bei einer Zeitschrift\n2 Luis Mürrle: nach der Schule: durch Südamerika gereist, dann 2 Jahre (auf Messen) gejobbt · jetzt: Ausbildung zum Altenpfleger",
    "audioId": "kb_1_8",
    "audioId2": "kb_1_9",
    "audioIds": [
     "kb_1_8",
     "kb_1_9",
     "kb_1_10",
     "kb_1_11",
     "kb_1_12"
    ]
   },
   {
    "id": "kb_1c_2",
    "source": "KB",
    "badge": "KB 1c",
    "title": "Steckbriefe 3–5 ergänzen (Simone, Pablo, Frida).",
    "instruction": "Hören Sie KB 1.8–1.12 (alle 5 Gespräche inkl. Transkript auch in der Mediathek) und ergänzen Sie die Steckbriefe 1–5 mit den Ausdrücken aus dem Wortkasten.",
    "type": "k2items",
    "items": [
     {
      "q": "3 Simone Kowalski · nach der Schule",
      "ans": "Au-pair in England",
      "opts": [
       "Informatik studieren",
       "Krankenschwester",
       "Grafikerin bei einer Zeitschrift",
       "als Verkäufer arbeiten",
       "Altenpfleger",
       "Hotelkaufmann",
       "Au-pair in England",
       "Praktikum bei einer Werbeagentur",
       "Grafik studieren",
       "durch Südamerika reisen",
       "auf Messen jobben",
       "Medizin studieren"
      ]
     },
     {
      "q": "3 Simone Kowalski · jetzt / später",
      "ans": "Informatik studieren",
      "opts": [
       "Informatik studieren",
       "Krankenschwester",
       "Grafikerin bei einer Zeitschrift",
       "als Verkäufer arbeiten",
       "Altenpfleger",
       "Hotelkaufmann",
       "Au-pair in England",
       "Praktikum bei einer Werbeagentur",
       "Grafik studieren",
       "durch Südamerika reisen",
       "auf Messen jobben",
       "Medizin studieren"
      ]
     },
     {
      "q": "4 Pablo Esposito · nach der Schule",
      "ans": "als Verkäufer arbeiten",
      "opts": [
       "Informatik studieren",
       "Krankenschwester",
       "Grafikerin bei einer Zeitschrift",
       "als Verkäufer arbeiten",
       "Altenpfleger",
       "Hotelkaufmann",
       "Au-pair in England",
       "Praktikum bei einer Werbeagentur",
       "Grafik studieren",
       "durch Südamerika reisen",
       "auf Messen jobben",
       "Medizin studieren"
      ]
     },
     {
      "q": "4 Pablo Esposito · jetzt: Ausbildung zum …",
      "ans": "Hotelkaufmann",
      "opts": [
       "Informatik studieren",
       "Krankenschwester",
       "Grafikerin bei einer Zeitschrift",
       "als Verkäufer arbeiten",
       "Altenpfleger",
       "Hotelkaufmann",
       "Au-pair in England",
       "Praktikum bei einer Werbeagentur",
       "Grafik studieren",
       "durch Südamerika reisen",
       "auf Messen jobben",
       "Medizin studieren"
      ]
     },
     {
      "q": "5 Frida Müller · nach der Schule: Ausbildung zur …",
      "ans": "Krankenschwester",
      "opts": [
       "Informatik studieren",
       "Krankenschwester",
       "Grafikerin bei einer Zeitschrift",
       "als Verkäufer arbeiten",
       "Altenpfleger",
       "Hotelkaufmann",
       "Au-pair in England",
       "Praktikum bei einer Werbeagentur",
       "Grafik studieren",
       "durch Südamerika reisen",
       "auf Messen jobben",
       "Medizin studieren"
      ]
     },
     {
      "q": "5 Frida Müller · jetzt",
      "ans": "Medizin studieren",
      "opts": [
       "Informatik studieren",
       "Krankenschwester",
       "Grafikerin bei einer Zeitschrift",
       "als Verkäufer arbeiten",
       "Altenpfleger",
       "Hotelkaufmann",
       "Au-pair in England",
       "Praktikum bei einer Werbeagentur",
       "Grafik studieren",
       "durch Südamerika reisen",
       "auf Messen jobben",
       "Medizin studieren"
      ]
     }
    ],
    "solutionText": "3 Simone Kowalski: nach der Schule: Au-pair in England · später: Informatik studieren\n4 Pablo Esposito: nach der Schule: als Verkäufer (in einem Sportgeschäft) arbeiten · jetzt: Ausbildung zum Hotelkaufmann\n5 Frida Müller: nach der Schule: Ausbildung zur Krankenschwester · jetzt: Medizin studieren",
    "audioId": "kb_1_8",
    "audioId2": "kb_1_9",
    "audioIds": [
     "kb_1_8",
     "kb_1_9",
     "kb_1_10",
     "kb_1_11",
     "kb_1_12"
    ]
   },
   {
    "id": "kb_1d",
    "source": "KB",
    "badge": "KB 1d",
    "title": "Vergleichen Sie Ihre Notizen zu zweit (Sätze im Perfekt).",
    "instruction": "Formulieren Sie zu den fünf Steckbriefen aus 1c ganze Sätze darüber, was die Personen nach der Schule gemacht haben und was sie jetzt tun.",
    "type": "writing",
    "items": [],
    "solutionText": "Beispiel: Ayla Kaya hat nach der Schule ein Praktikum bei einer Werbeagentur gemacht. Dann hat sie Grafik studiert. Jetzt arbeitet sie als Grafikerin bei einer Zeitschrift."
   },
   {
    "id": "kb_2",
    "source": "KB",
    "badge": "KB 2",
    "title": "Interview: Fragen zur Schulzeit & zum Weg danach",
    "instruction": "Bereiten Sie die vier Interviewfragen aus KB 2 mit eigenen Antworten (oder für einen Partner / eine Partnerin) vor und berichten Sie kurz.",
    "type": "k2items",
    "items": [
     {
      "q": "Wo zur Schule gegangen?",
      "ans": "",
      "free": 2
     },
     {
      "q": "Wann abgeschlossen?",
      "ans": "",
      "free": 2
     },
     {
      "q": "Nach der Schule?",
      "ans": "",
      "free": 2
     },
     {
      "q": "Jetzt?",
      "ans": "",
      "free": 2
     }
    ],
    "solutionText": "KB 2 Beispielbericht:\nMaria ist in Kraków zur Schule gegangen und hat 2019 ihr Abitur gemacht. Danach hat sie ein Jahr gejobbt und Informatik studiert. Jetzt arbeitet sie als Softwareentwicklerin."
   },
   {
    "id": "ub_1a",
    "source": "ÜB",
    "badge": "ÜB 1a",
    "title": "Was passt wo? Ordnen Sie die Wörter zu (Schule, Studium, Ausbildung/Beruf).",
    "instruction": "Ordnen Sie jedes Wort einem passenden Bereich zu (bei manchen Wörtern wie „die Note“ oder „das Zeugnis“ gelten mehrere Bereiche als richtig!).",
    "type": "k2items",
    "items": [
     {
      "q": "Schule",
      "ans": "",
      "free": 3
     },
     {
      "q": "Studium",
      "ans": "",
      "free": 3
     },
     {
      "q": "Ausbildung/Beruf",
      "ans": "",
      "free": 3
     }
    ],
    "solutionText": "Schule: das Fach, die Note, das Zeugnis, die Klasse, die Berufsschule, der Schüler / die Schülerin, der Unterricht, das Abitur\nStudium: das Fach, die Note, der Student / die Studentin, studieren, das Zeugnis, die Universität, der Professor / die Professorin, die Vorlesung\nAusbildung/Beruf: die Note, ein Praktikum machen, der/die Auszubildende, der Mitarbeiter / die Mitarbeiterin, das Zeugnis, die Lehre, die Berufsschule, der Schüler / die Schülerin, der Unterricht",
    "options": [
     "Schule",
     "Studium",
     "Ausbildung/Beruf"
    ]
   },
   {
    "id": "ub_1b",
    "source": "ÜB",
    "badge": "ÜB 1b",
    "title": "Schule – und dann? Ordnen Sie Lucas Text zu.",
    "instruction": "Verbinden Sie die Satzanfänge 2–7 mit den passenden Enden A–G.",
    "type": "k2items",
    "items": [
     {
      "q": "2.",
      "ans": "A",
      "opts": [
       "A",
       "B",
       "C",
       "D",
       "E",
       "F",
       "G"
      ]
     },
     {
      "q": "3.",
      "ans": "F",
      "opts": [
       "A",
       "B",
       "C",
       "D",
       "E",
       "F",
       "G"
      ]
     },
     {
      "q": "4.",
      "ans": "G",
      "opts": [
       "A",
       "B",
       "C",
       "D",
       "E",
       "F",
       "G"
      ]
     },
     {
      "q": "5.",
      "ans": "D",
      "opts": [
       "A",
       "B",
       "C",
       "D",
       "E",
       "F",
       "G"
      ]
     },
     {
      "q": "6.",
      "ans": "C",
      "opts": [
       "A",
       "B",
       "C",
       "D",
       "E",
       "F",
       "G"
      ]
     },
     {
      "q": "7.",
      "ans": "B",
      "opts": [
       "A",
       "B",
       "C",
       "D",
       "E",
       "F",
       "G"
      ]
     }
    ],
    "solutionText": "2A, 3F, 4G, 5D, 6C, 7B",
    "options": [
     "A",
     "B",
     "C",
     "D",
     "F",
     "G"
    ]
   },
   {
    "id": "ub_1c",
    "source": "ÜB",
    "badge": "ÜB 1c",
    "title": "Was haben Sie nach der Schule gemacht? Schreiben Sie einen kurzen Text.",
    "instruction": "Schreiben Sie nach dem Vorbild von 1b einen kurzen Text über Ihren eigenen Weg nach der Schule.",
    "type": "writing",
    "items": [],
    "solutionText": "ÜB 1c Beispiel:\nNach der Schule habe ich zuerst einen Sprachkurs gemacht. Dann habe ich Informatik studiert. Das Studium dauert vier Jahre. Jetzt arbeite ich als Programmierer und das gefällt mir sehr gut."
   },
   {
    "id": "ub_2",
    "source": "ÜB",
    "badge": "ÜB 2",
    "title": "Lesen Sie das Interview. Formulieren Sie die passenden Fragen.",
    "instruction": "Ergänzen Sie die passenden Interviewfragen 1–4 zu Maries Antworten.",
    "type": "k2items",
    "items": [
     {
      "q": "1.",
      "ans": "Wo sind Sie zur Schule gegangen?",
      "alt": [
       "Wo sind Sie in die Schule gegangen?",
       "Wo haben Sie die Schule besucht?"
      ]
     },
     {
      "q": "2.",
      "ans": "Wann haben Sie die Schule abgeschlossen?",
      "alt": [
       "Wann haben Sie Abitur gemacht?",
       "Wann haben Sie das Abitur gemacht?"
      ]
     },
     {
      "q": "3.",
      "ans": "Was haben Sie nach der Schule gemacht?",
      "alt": [
       "Was haben Sie dann gemacht?"
      ]
     },
     {
      "q": "4.",
      "ans": "Was machen Sie jetzt?",
      "alt": [
       "Was arbeiten Sie jetzt?",
       "Was machen Sie heute?"
      ]
     }
    ],
    "solutionText": "1. Wo sind Sie zur Schule gegangen?\n2. Wann haben Sie die Schule abgeschlossen? / Wann haben Sie Abitur gemacht?\n3. Was haben Sie nach der Schule gemacht? / Was haben Sie dann gemacht?\n4. Was machen Sie jetzt? / Was arbeiten Sie jetzt?"
   }
  ]
 },
 {
  "id": "mod2",
  "short": "2. Schulzeit & Modalverben",
  "title": "Teil B · Erinnerungen an die Schule (KB S. 18–19 · ÜB S. 91–93)",
  "sub": "Schulplattform, Modalverben im Präteritum, Kommentare, Aussprache e",
  "tasks": [
   {
    "id": "kb_3a",
    "source": "KB",
    "badge": "KB 3a",
    "title": "Erinnerungen an die Schule: Je zwei Einträge auf der Schulplattform passen zusammen.",
    "instruction": "Lesen Sie die Einträge 1–4 und A–D auf der Schulplattform (im Bild oben) und ordnen Sie jedem Eintrag 1–4 die passende Antwort A–D zu.",
    "type": "k2items",
    "items": [
     {
      "q": "Eintrag 1 passt zu …",
      "ans": "D",
      "opts": [
       "A",
       "B",
       "C",
       "D"
      ]
     },
     {
      "q": "Eintrag 2 passt zu …",
      "ans": "C",
      "opts": [
       "A",
       "B",
       "C",
       "D"
      ]
     },
     {
      "q": "Eintrag 3 passt zu …",
      "ans": "A",
      "opts": [
       "A",
       "B",
       "C",
       "D"
      ]
     },
     {
      "q": "Eintrag 4 passt zu …",
      "ans": "B",
      "opts": [
       "A",
       "B",
       "C",
       "D"
      ]
     }
    ],
    "solutionText": "1D, 2C, 3A, 4B",
    "options": [
     "A",
     "B",
     "C",
     "D"
    ]
   },
   {
    "id": "kb_3b",
    "source": "KB",
    "badge": "KB 3b",
    "title": "Markieren/finden Sie in 3a die Modalverben im Präteritum.",
    "instruction": "Ergänzen Sie die sieben Modalverben im Präteritum aus den Einträgen in 3a.",
    "type": "k2items",
    "items": [
     {
      "q": "1 Ole Jansen: Modalverben (mit Komma)",
      "ans": "",
      "set": [
       "wollte",
       "musste",
       "konnte"
      ]
     },
     {
      "q": "2 Sorin Popa: Modalverben (mit Komma)",
      "ans": "",
      "set": [
       "konnte",
       "konnten"
      ]
     },
     {
      "q": "3 Sybille Michel: Modalverben (mit Komma)",
      "ans": "",
      "set": [
       "sollten",
       "mussten",
       "durfte"
      ]
     },
     {
      "q": "4 Nael Sanchez: Modalverben (mit Komma)",
      "ans": "",
      "set": [
       "musste",
       "musste"
      ]
     },
     {
      "q": "B Anna Keindl: Modalverben (mit Komma)",
      "ans": "",
      "set": [
       "musste"
      ]
     },
     {
      "q": "D Emin Özer: Modalverben (mit Komma)",
      "ans": "",
      "set": [
       "konnte",
       "konnte"
      ]
     }
    ],
    "solutionText": "1 Ole: wollte, musste, konnte\n2 Sorin: konnte, konnten\n3 Sybille: sollten, mussten, durfte\n4 Nael: musste, musste\nA –\nB Anna: musste\nC –\nD Emin: konnte, konnte",
    "grammarId": "modal_praet"
   },
   {
    "id": "kb_3c",
    "source": "KB",
    "badge": "KB 3c",
    "title": "Tabelle für die Modalverben können, wollen, dürfen, sollen im Präteritum",
    "instruction": "Ergänzen Sie die Formen von können, wollen, dürfen und sollen im Präteritum (Kontrolle: Kurz und klar / Grammatik-Box).",
    "type": "k2items",
    "items": [
     {
      "q": "wollen · ich",
      "ans": "wollte"
     },
     {
      "q": "sollen · ich",
      "ans": "sollte"
     },
     {
      "q": "können · du",
      "ans": "konntest"
     },
     {
      "q": "wollen · du",
      "ans": "wolltest"
     },
     {
      "q": "dürfen · du",
      "ans": "durftest"
     },
     {
      "q": "sollen · du",
      "ans": "solltest"
     },
     {
      "q": "können · er/es/sie",
      "ans": "konnte"
     },
     {
      "q": "wollen · er/es/sie",
      "ans": "wollte"
     },
     {
      "q": "dürfen · er/es/sie",
      "ans": "durfte"
     },
     {
      "q": "sollen · er/es/sie",
      "ans": "sollte"
     },
     {
      "q": "können · wir",
      "ans": "konnten"
     },
     {
      "q": "wollen · wir",
      "ans": "wollten"
     },
     {
      "q": "dürfen · wir",
      "ans": "durften"
     },
     {
      "q": "sollen · wir",
      "ans": "sollten"
     },
     {
      "q": "können · ihr",
      "ans": "konntet"
     },
     {
      "q": "wollen · ihr",
      "ans": "wolltet"
     },
     {
      "q": "dürfen · ihr",
      "ans": "durftet"
     },
     {
      "q": "sollen · ihr",
      "ans": "solltet"
     },
     {
      "q": "können · sie/Sie",
      "ans": "konnten"
     },
     {
      "q": "wollen · sie/Sie",
      "ans": "wollten"
     },
     {
      "q": "dürfen · sie/Sie",
      "ans": "durften"
     },
     {
      "q": "sollen · sie/Sie",
      "ans": "sollten"
     }
    ],
    "solutionText": "können: ich konnte, du konntest, er/es/sie konnte, wir konnten, ihr konntet, sie/Sie konnten\nwollen: ich wollte, du wolltest, er/es/sie wollte, wir wollten, ihr wolltet, sie/Sie wollten\ndürfen: ich durfte, du durftest, er/es/sie durfte, wir durften, ihr durftet, sie/Sie durften\nsollen: ich sollte, du solltest, er/es/sie sollte, wir sollten, ihr solltet, sie/Sie sollten",
    "grammarId": "modal_praet"
   },
   {
    "id": "kb_4a",
    "source": "KB",
    "badge": "KB 4a",
    "title": "Ihre Schulzeit: Schreiben Sie fünf Fragen mit Modalverben im Präteritum.",
    "instruction": "Formulieren Sie fünf Fragen über die Schulzeit mit Modalverben im Präteritum (z. B. Wann konntest ...? / Durftest du ...? / Musstest du ...?).",
    "type": "k2items",
    "items": [
     {
      "q": "2. Wann konntest …?",
      "ans": "",
      "free": 8
     },
     {
      "q": "3.",
      "ans": "",
      "free": 8
     },
     {
      "q": "4.",
      "ans": "",
      "free": 8
     },
     {
      "q": "5.",
      "ans": "",
      "free": 8
     }
    ],
    "solutionText": "Lösungsvorschlag:\n2. Wann konntest du Freunde treffen?\n3. Wie lange musstest du am Nachmittag in der Schule sein?\n4. Durftest du am Computer lernen?\n5. Was wolltest du in der Schule essen?",
    "grammarId": "modal_praet"
   },
   {
    "id": "kb_4b_c",
    "source": "KB",
    "badge": "KB 4b + 4c",
    "title": "Umfrage im Kurs & Gut gesagt: Sie sind überrascht",
    "instruction": "Hören Sie KB 1.13 (Reaktionen der Überraschung) und notieren Sie zwei bis drei überraschende Ergebnisse über die Schulzeit Ihrer Mitschüler oder Ihrer eigenen Schulzeit.",
    "type": "writing",
    "items": [],
    "solutionText": "Beispiel: Ayaka musste nicht viele Hausaufgaben machen. – Echt? / Ehrlich? / Ach, komm! / Ach, nee!",
    "redemittelId": "schulzeit",
    "audioId": "kb_1_13"
   },
   {
    "id": "kb_5a",
    "source": "KB",
    "badge": "KB 5a",
    "title": "Und Ihre Schulzeit? Schreiben Sie einen Beitrag wie in 3a.",
    "instruction": "Wählen Sie ein Thema (Hausaufgaben, Schulkleidung, Fächer, AGs, Schulweg, Prüfungen, Sport, Freunde, Lehrer, Noten, Klassenfahrten, Projekte) und schreiben Sie Ihren Beitrag.",
    "type": "writing",
    "items": [],
    "solutionText": "KB 5a Beispielbeitrag:\nIch war in meiner Schulzeit in der Basketball-AG. Zweimal pro Woche hatten wir Training und manchmal am Wochenende Spiele. Das war toll, weil wir ein super Team waren. Nur vor den Prüfungen musste ich immer viel für Mathe lernen."
   },
   {
    "id": "kb_5b",
    "source": "KB",
    "badge": "KB 5b",
    "title": "Lesen Sie einen Beitrag und schreiben Sie einen Kommentar.",
    "instruction": "Schreiben Sie mit den Redemitteln aus KB 5b einen passenden Kommentar (z. B. zu einem Beitrag aus 3a oder 5a).",
    "type": "writing",
    "items": [],
    "solutionText": "KB 5b Beispielkommentar:\nDas kann ich gut verstehen! Ich habe auch auf dem Land gewohnt und musste jeden Morgen um halb sieben mit dem Bus fahren. Das war manchmal wirklich schrecklich.",
    "redemittelId": "schulzeit"
   },
   {
    "id": "kb_6a",
    "source": "KB",
    "badge": "KB 6a",
    "title": "Aussprache e: Wo klingt e wie in See, wo wie in danke?",
    "instruction": "Hören Sie KB 1.14 und kreuzen Sie für die Wörter 1–12 an: langes/betontes e wie in „See“ oder kurzes/unbetontes e wie in „danke“ (am Wortende oder in den Präfixen be-, ge-).",
    "type": "k2items",
    "items": [
     {
      "q": "1. Schule",
      "ans": "wie in danke",
      "opts": [
       "wie in See",
       "wie in danke"
      ]
     },
     {
      "q": "2. heute",
      "ans": "wie in danke",
      "opts": [
       "wie in See",
       "wie in danke"
      ]
     },
     {
      "q": "3. Medizin",
      "ans": "wie in See",
      "opts": [
       "wie in See",
       "wie in danke"
      ]
     },
     {
      "q": "4. Weg",
      "ans": "wie in See",
      "opts": [
       "wie in See",
       "wie in danke"
      ]
     },
     {
      "q": "5. Hausaufgabe",
      "ans": "wie in danke",
      "opts": [
       "wie in See",
       "wie in danke"
      ]
     },
     {
      "q": "6. sehr",
      "ans": "wie in See",
      "opts": [
       "wie in See",
       "wie in danke"
      ]
     },
     {
      "q": "7. Geschichte",
      "ans": "wie in danke",
      "opts": [
       "wie in See",
       "wie in danke"
      ]
     },
     {
      "q": "8. Note",
      "ans": "wie in danke",
      "opts": [
       "wie in See",
       "wie in danke"
      ]
     },
     {
      "q": "9. Idee",
      "ans": "wie in See",
      "opts": [
       "wie in See",
       "wie in danke"
      ]
     },
     {
      "q": "10. Beruf",
      "ans": "wie in danke",
      "opts": [
       "wie in See",
       "wie in danke"
      ]
     },
     {
      "q": "11. Gespräch",
      "ans": "wie in danke",
      "opts": [
       "wie in See",
       "wie in danke"
      ]
     },
     {
      "q": "12. wollte",
      "ans": "wie in danke",
      "opts": [
       "wie in See",
       "wie in danke"
      ]
     }
    ],
    "solutionText": "e wie in See: 3, 4, 6, 9\ne wie in danke: 1, 2, 5, 7, 8, 10, 11, 12",
    "audioId": "kb_1_14"
   },
   {
    "id": "kb_6b",
    "source": "KB",
    "badge": "KB 6b",
    "title": "Aussprache: Lesen Sie die Sätze laut und hören Sie zur Kontrolle.",
    "instruction": "Lesen Sie die Sätze 1–3 laut, achten Sie auf das unbetonte e (Wortende, be-, ge-) und prüfen Sie im kurzen Test, welche Wörter ein unbetontes e haben.",
    "type": "writing",
    "items": [],
    "solutionText": "Man betont e nicht am Wortende (Schule, durfte, meine, besuchen, habe, viele, Kurse, musste, Wochenende) und in den Präfixen be- und ge- (besuchen, gemacht).",
    "audioId": "kb_1_15"
   },
   {
    "id": "ub_3a_b",
    "source": "ÜB",
    "badge": "ÜB 3a + 3b",
    "title": "Erinnerungen an die Schule: Tabelle aus KB 3a erstellen",
    "instruction": "Notieren Sie zu den Personen aus KB 3a (Sorin, Sybille, Nael, Kati, Anna, Liam, Emin), was in der Schule gut (😊) und was nicht gut (☹️) war.",
    "type": "k2items",
    "items": [
     {
      "q": "Sorin Popa: ☺ / ☹",
      "ans": "",
      "free": 3
     },
     {
      "q": "Sybille Michel: ☺ / ☹",
      "ans": "",
      "free": 3
     },
     {
      "q": "Nael Sanchez: ☺ / ☹",
      "ans": "",
      "free": 3
     },
     {
      "q": "Kati Grubens: ☺ / ☹",
      "ans": "",
      "free": 3
     },
     {
      "q": "Anna Keindl: ☺ / ☹",
      "ans": "",
      "free": 3
     },
     {
      "q": "Liam Davis: ☺ / ☹",
      "ans": "",
      "free": 3
     },
     {
      "q": "Emin Özer: ☺ / ☹",
      "ans": "",
      "free": 3
     }
    ],
    "solutionText": "Lösungsmuster:\nSorin Popa: ☺ viele Freunde, Riesenspaß · ☹ am Anfang Sprache nicht richtig sprechen\nSybille Michel: ☺ Lehrer toll, Direktor nett · ☹ Englischlehrerin, jeden Tag 30 Wörter lernen, dreimal pro Woche Vokabeltest, keine Fehler machen dürfen\nNael Sanchez: ☹ jeden Tag um sechs Uhr aufstehen\nKati Grubens: ☺ gute Lehrer, Unterricht meistens Spaß machen, Kontakt mit vielen Freunden\nAnna Keindl: ☹ früh aufstehen\nLiam Davis: ☺ Freunde, lustige Erinnerungen, Partys · ☹ Essen in der Cafeteria\nEmin Özer: ☺ nachmittags Freunde treffen, alle paar Wochen Ferien, ausschlafen"
   },
   {
    "id": "ub_3c",
    "source": "ÜB",
    "badge": "ÜB 3c",
    "title": "Radiosendung: Was hat Christian gefallen, was nicht? (3 Ausdrücke bleiben übrig)",
    "instruction": "Hören Sie ÜB 1.11 und ordnen Sie alle neun Ausdrücke zu: Was hat Christian gefallen (😊), was nicht (☹️), und welche drei kommen nicht vor?",
    "type": "k2items",
    "items": [
     {
      "q": "☺ (gefallen)",
      "ans": "",
      "set": [
       "Freunde in der Schule",
       "Pausen",
       "Schulausflüge",
       "Ferien"
      ]
     },
     {
      "q": "☹ (nicht gefallen)",
      "ans": "",
      "set": [
       "Sprachen",
       "Hausaufgaben",
       "Essen in der Schulkantine"
      ]
     }
    ],
    "solutionText": "☺ Freunde in der Schule, Pausen, Schulausflüge, Ferien\n☹ Sprachen, Hausaufgaben, Essen in der Schulkantine",
    "audioId": "ub_1_11"
   },
   {
    "id": "ub_3d",
    "source": "ÜB",
    "badge": "ÜB 3d",
    "title": "Die nächste Anruferin erzählt: haben oder sein im Präteritum",
    "instruction": "Ergänzen Sie Sandras Bericht (1–10) mit war / waren oder hatte / hatten und hören Sie dann ÜB 1.12 zur Kontrolle.",
    "type": "k2items",
    "items": [
     {
      "q": "(1)",
      "ans": "war"
     },
     {
      "q": "(2)",
      "ans": "war"
     },
     {
      "q": "(3)",
      "ans": "hatten"
     },
     {
      "q": "(4)",
      "ans": "war"
     },
     {
      "q": "(5)",
      "ans": "war"
     },
     {
      "q": "(6)",
      "ans": "hatte"
     },
     {
      "q": "(7)",
      "ans": "hatte"
     },
     {
      "q": "(8)",
      "ans": "war"
     },
     {
      "q": "(9)",
      "ans": "waren"
     },
     {
      "q": "(10)",
      "ans": "war"
     }
    ],
    "solutionText": "1. war, 2. war, 3. hatten, 4. war, 5. war, 6. hatte, 7. hatte, 8. war, 9. waren, 10. war",
    "audioId": "ub_1_12"
   },
   {
    "id": "ub_3e",
    "source": "ÜB",
    "badge": "ÜB 3e",
    "title": "Schule früher – und heute? Sätze mit Modalverben im Präsens schreiben",
    "instruction": "Lesen Sie die Aussagen aus der Schulzeit früher und formulieren Sie passende Sätze über die Schule heute mit Modalverben im Präsens.",
    "type": "k2items",
    "items": [
     {
      "q": "2. Heute …",
      "ans": "",
      "free": 10
     },
     {
      "q": "3. Heute …",
      "ans": "",
      "free": 10
     },
     {
      "q": "4. Heute …",
      "ans": "",
      "free": 10
     },
     {
      "q": "5. Heute …",
      "ans": "",
      "free": 10
     }
    ],
    "solutionText": "Lösungsmuster:\n2. Heute können die Schüler am Computer oder Tablet lernen.\n3. Heute müssen die Schüler oft am Nachmittag in der Schule bleiben. / Heute dürfen die Schüler auch oft mittags nach Hause gehen.\n4. Heute müssen die Schüler samstags nicht in die Schule kommen. / Heute können die Schüler am Samstag zu Hause bleiben.\n5. Heute müssen die Schüler zu Hause viele Hausaufgaben machen.",
    "grammarId": "modal_praet"
   },
   {
    "id": "ub_3f",
    "source": "ÜB",
    "badge": "ÜB 3f",
    "title": "Ergänzen Sie die Präteritum-Formen und die Endungen in der Tabelle.",
    "instruction": "Vervollständigen Sie die fehlenden Verbformen (wollen, müssen, können, dürfen, sollen) und Endungen im Präteritum.",
    "type": "k2items",
    "items": [
     {
      "q": "ich · müssen",
      "ans": "musste"
     },
     {
      "q": "ich · können",
      "ans": "konnte"
     },
     {
      "q": "du · sollen",
      "ans": "solltest"
     },
     {
      "q": "du · Endung",
      "ans": "-test",
      "alt": [
       "test"
      ]
     },
     {
      "q": "er/es/sie · wollen",
      "ans": "wollte"
     },
     {
      "q": "er/es/sie · können",
      "ans": "konnte"
     },
     {
      "q": "er/es/sie · dürfen",
      "ans": "durfte"
     },
     {
      "q": "er/es/sie · Endung",
      "ans": "-te",
      "alt": [
       "te"
      ]
     },
     {
      "q": "wir · müssen",
      "ans": "mussten"
     },
     {
      "q": "wir · sollen",
      "ans": "sollten"
     },
     {
      "q": "wir · Endung",
      "ans": "-ten",
      "alt": [
       "ten"
      ]
     },
     {
      "q": "ihr · wollen",
      "ans": "wolltet"
     },
     {
      "q": "ihr · müssen",
      "ans": "musstet"
     },
     {
      "q": "ihr · können",
      "ans": "konntet"
     },
     {
      "q": "ihr · Endung",
      "ans": "-tet",
      "alt": [
       "tet"
      ]
     },
     {
      "q": "sie/Sie · müssen",
      "ans": "mussten"
     },
     {
      "q": "sie/Sie · dürfen",
      "ans": "durften"
     },
     {
      "q": "sie/Sie · Endung",
      "ans": "-ten",
      "alt": [
       "ten"
      ]
     }
    ],
    "solutionText": "ich: wollte, musste, konnte, durfte, sollte · -te\ndu: wolltest, musstest, konntest, durftest, solltest · -test\ner/es/sie: wollte, musste, konnte, durfte, sollte · -te\nwir: wollten, mussten, konnten, durften, sollten · -ten\nihr: wolltet, musstet, konntet, durftet, solltet · -tet\nsie/Sie: wollten, mussten, konnten, durften, sollten · -ten",
    "grammarId": "modal_praet"
   },
   {
    "id": "ub_4a",
    "source": "ÜB",
    "badge": "ÜB 4a",
    "title": "Welche Form ist richtig? Kreuzen Sie an.",
    "instruction": "Wählen Sie in den Gesprächen 1–5 die jeweils richtige Modalverbform im Präteritum aus.",
    "type": "k2items",
    "items": [
     {
      "q": "Musstet / Musste",
      "ans": "Musstet",
      "opts": [
       "Musstet",
       "Musste"
      ]
     },
     {
      "q": "konntest / konnten",
      "ans": "konnten",
      "opts": [
       "konntest",
       "konnten"
      ]
     },
     {
      "q": "Durftet / Durftest",
      "ans": "Durftest",
      "opts": [
       "Durftet",
       "Durftest"
      ]
     },
     {
      "q": "konnte / konnten",
      "ans": "konnte",
      "opts": [
       "konnte",
       "konnten"
      ]
     },
     {
      "q": "wolltest / wollte",
      "ans": "wollte",
      "opts": [
       "wolltest",
       "wollte"
      ]
     },
     {
      "q": "durfte / durften",
      "ans": "durfte",
      "opts": [
       "durfte",
       "durften"
      ]
     },
     {
      "q": "musstet / musste",
      "ans": "musste",
      "opts": [
       "musstet",
       "musste"
      ]
     },
     {
      "q": "Musstest / Musste",
      "ans": "Musstest",
      "opts": [
       "Musstest",
       "Musste"
      ]
     },
     {
      "q": "Konntest / Konntet",
      "ans": "Konntet",
      "opts": [
       "Konntest",
       "Konntet"
      ]
     },
     {
      "q": "konntet / konnte",
      "ans": "konnte",
      "opts": [
       "konntet",
       "konnte"
      ]
     }
    ],
    "solutionText": "1. Musstet; konnten, 2. Durftest, 3. konnte; wollte; durfte; musste, 4. Musstest, 5. Konntet; konnte",
    "grammarId": "modal_praet"
   },
   {
    "id": "ub_4b",
    "source": "ÜB",
    "badge": "ÜB 4b",
    "title": "Präsens oder Präteritum? Ergänzen Sie die Modalverben.",
    "instruction": "Lesen Sie die drei Schulszenen und ergänzen Sie das Modalverb in Klammern in der richtigen Zeitform (Präsens oder Präteritum) und Personalform.",
    "type": "k2items",
    "items": [
     {
      "q": "1.",
      "ans": "Müsst"
     },
     {
      "q": "2.",
      "ans": "Dürfen"
     },
     {
      "q": "3.",
      "ans": "konntest"
     },
     {
      "q": "4.",
      "ans": "wollte"
     },
     {
      "q": "5.",
      "ans": "konnte"
     },
     {
      "q": "6.",
      "ans": "musste"
     },
     {
      "q": "7.",
      "ans": "soll",
      "alt": [
       "sollte"
      ]
     }
    ],
    "solutionText": "1. Müsst; Dürfen, 2. konntest; wollte, 3. konnte; musste; soll",
    "grammarId": "modal_praet"
   },
   {
    "id": "ub_4c",
    "source": "ÜB",
    "badge": "ÜB 4c",
    "title": "Ergänzen Sie die Modalverben im Präteritum.",
    "instruction": "Setzen Sie die angegebenen Modalverben in den Dialogen 1–3 im Präteritum richtig ein.",
    "type": "k2items",
    "items": [
     {
      "q": "(1)",
      "ans": "Wolltest"
     },
     {
      "q": "(2)",
      "ans": "wollte"
     },
     {
      "q": "(3)",
      "ans": "konnte"
     },
     {
      "q": "(4)",
      "ans": "mussten"
     },
     {
      "q": "(5)",
      "ans": "durfte"
     },
     {
      "q": "(6)",
      "ans": "sollte"
     },
     {
      "q": "(7)",
      "ans": "wollte"
     },
     {
      "q": "(8)",
      "ans": "konnte"
     }
    ],
    "solutionText": "1. Wolltest; wollte; konnte, 2. mussten; durfte, 3. sollte; wollte; konnte",
    "grammarId": "modal_praet"
   },
   {
    "id": "ub_5",
    "source": "ÜB",
    "badge": "ÜB 5",
    "title": "Wie war das bei Ihnen? Schreiben Sie mindestens fünf Sätze im Präteritum.",
    "instruction": "Wählen Sie ein Thema (am ersten Arbeitstag, am letzten Schultag, zum ersten Mal allein in die Schule gehen, zum ersten Mal mit einem Freund / einer Freundin in Urlaub fahren, die erste Präsentation machen) und schreiben Sie 5+ Sätze mit Modalverben im Präteritum.",
    "type": "writing",
    "items": [],
    "solutionText": "ÜB 5 Beispiel:\nMit 16 Jahren durfte ich zum ersten Mal mit einer Freundin in Urlaub fahren. Wir mussten selbst die Zugtickets kaufen, aber wir konnten ganz frei entscheiden, wann wir aufstehen wollten. Abends wollten wir lange am Strand bleiben, aber um 23 Uhr sollten wir zurück im Hostel sein.",
    "grammarId": "modal_praet"
   },
   {
    "id": "ub_6",
    "source": "ÜB",
    "badge": "ÜB 6",
    "title": "Aussprache e: Hören Sie und sprechen Sie nach.",
    "instruction": "Aussprache e. Hören Sie ÜB 1.13 und sprechen Sie nach.",
    "type": "writing",
    "items": [],
    "solutionText": "Unbetontes e am Wortende: Malte, wollte, heute, Schule, Letzte, Woche, eine, Welche, Fremdsprache, gute, Meine, Klasse, Geschichte · in den Präfixen be-/ge-: gelernt, bekommen.",
    "audioId": "ub_1_13"
   }
  ]
 },
 {
  "id": "mod3",
  "short": "3. Nach dem Abschluss",
  "title": "Teil C · Schule aus – und nun? (KB S. 20–21 · ÜB S. 94–96)",
  "sub": "Radiosendung, Artikelwörter im Dativ, Meinung sagen, Präsentation",
  "tasks": [
   {
    "id": "kb_7a",
    "source": "KB",
    "badge": "KB 7a",
    "title": "Sehen Sie die Fotos an und ordnen Sie die Wörter zu.",
    "instruction": "Ordnen Sie alle acht Ausdrücke dem passenden Foto A (FSJ), B (Gärtnerin) oder C (Studium) zu.",
    "type": "k2items",
    "items": [
     {
      "q": "sozial aktiv sein",
      "ans": "A",
      "opts": [
       "A",
       "B",
       "C"
      ]
     },
     {
      "q": "an der Universität studieren",
      "ans": "C",
      "opts": [
       "A",
       "B",
       "C"
      ]
     },
     {
      "q": "Menschen mit Behinderung betreuen",
      "ans": "A",
      "opts": [
       "A",
       "B",
       "C"
      ]
     },
     {
      "q": "eine Ausbildung / eine Lehre machen",
      "ans": "B",
      "opts": [
       "A",
       "B",
       "C"
      ]
     },
     {
      "q": "in der Bibliothek lernen",
      "ans": "C",
      "opts": [
       "A",
       "B",
       "C"
      ]
     },
     {
      "q": "im Rollstuhl sitzen",
      "ans": "A",
      "opts": [
       "A",
       "B",
       "C"
      ]
     },
     {
      "q": "Geld verdienen",
      "ans": "B",
      "opts": [
       "A",
       "B",
       "C"
      ]
     },
     {
      "q": "jemandem helfen",
      "ans": "A",
      "opts": [
       "A",
       "B",
       "C"
      ]
     },
     {
      "q": "Vorlesungen besuchen",
      "ans": "C",
      "opts": [
       "A",
       "B",
       "C"
      ]
     }
    ],
    "solutionText": "A: sozial aktiv sein, Menschen mit Behinderung betreuen, im Rollstuhl sitzen, jemandem helfen\nB: einen Beruf / ein Handwerk lernen, eine Ausbildung / eine Lehre machen, Geld verdienen\nC: an der Universität studieren, in der Bibliothek lernen, Vorlesungen besuchen",
    "options": [
     "A",
     "B",
     "C"
    ]
   },
   {
    "id": "kb_7b",
    "source": "KB",
    "badge": "KB 7b",
    "title": "Radiosendung „Schule aus – und nun?“: Ergänzen Sie die Namen.",
    "instruction": "Hören Sie KB 1.16 und ordnen Sie Maike, Vida und Sara den Fotos A, B und C aus 7a zu.",
    "type": "k2items",
    "items": [
     {
      "q": "Foto A",
      "ans": "Sara",
      "opts": [
       "Maike",
       "Vida",
       "Sara"
      ]
     },
     {
      "q": "Foto B",
      "ans": "Maike",
      "opts": [
       "Maike",
       "Vida",
       "Sara"
      ]
     },
     {
      "q": "Foto C",
      "ans": "Vida",
      "opts": [
       "Maike",
       "Vida",
       "Sara"
      ]
     }
    ],
    "solutionText": "Maike: Foto B, Sara: Foto A, Vida: Foto C",
    "audioId": "kb_1_16",
    "options": [
     "Maike",
     "Sara",
     "Vida"
    ]
   },
   {
    "id": "kb_7c",
    "source": "KB",
    "badge": "KB 7c",
    "title": "Hören Sie noch einmal und kreuzen Sie an: richtig oder falsch?",
    "instruction": "Entscheiden Sie anhand von Track KB 1.16 für jeden Satz (1–6): richtig oder falsch?",
    "type": "k2items",
    "items": [
     {
      "q": "1. Seit einem Jahr bin ich mit der Schule fertig.",
      "ans": "richtig",
      "opts": [
       "richtig",
       "falsch"
      ]
     },
     {
      "q": "2. Nach der Schule wollte ich weiter bei meinen Eltern wohnen.",
      "ans": "falsch",
      "opts": [
       "richtig",
       "falsch"
      ]
     },
     {
      "q": "3. Ich wollte eine Pause vom Lernen haben.",
      "ans": "richtig",
      "opts": [
       "richtig",
       "falsch"
      ]
     },
     {
      "q": "4. Ich helfe einer Familie mit einem Kind.",
      "ans": "falsch",
      "opts": [
       "richtig",
       "falsch"
      ]
     },
     {
      "q": "5. Vor zwei Jahren habe ich mit meinem Job angefangen.",
      "ans": "falsch",
      "opts": [
       "richtig",
       "falsch"
      ]
     },
     {
      "q": "6. Meine Eltern zahlen meine Miete.",
      "ans": "richtig",
      "opts": [
       "richtig",
       "falsch"
      ]
     }
    ],
    "solutionText": "1 richtig, 2 falsch, 3 richtig, 4 falsch, 5 falsch, 6 richtig",
    "audioId": "kb_1_16"
   },
   {
    "id": "kb_7d",
    "source": "KB",
    "badge": "KB 7d",
    "title": "Ordnen Sie die Artikelformen in die Tabelle ein (Nominativ, Akkusativ, Dativ).",
    "instruction": "Ergänzen Sie die sechs Lücken in der Grammatik-Tabelle auf KB S. 22 (bestimmter, unbestimmter, Negations- & Possessivartikel).",
    "type": "k2items",
    "items": [
     {
      "q": "Dativ der: dem / einem / … Job",
      "ans": "meinem"
     },
     {
      "q": "Dativ das: dem / … / meinem Jahr",
      "ans": "einem"
     },
     {
      "q": "Akkusativ die: die / … / … Schule",
      "ans": "eine"
     },
     {
      "q": "Akkusativ die: die / eine / … Schule",
      "ans": "meine"
     },
     {
      "q": "Dativ die: … / … / meiner Schule",
      "ans": "der"
     },
     {
      "q": "Dativ die: der / … / meiner Schule",
      "ans": "einer"
     },
     {
      "q": "Nominativ Plural: die / – / … Eltern",
      "ans": "meine"
     },
     {
      "q": "Dativ Plural: den / – / … Eltern",
      "ans": "meinen"
     }
    ],
    "solutionText": "der: dem / einem / meinem Job\ndas: dem / einem / meinem Jahr\ndie (Akk.): die / eine / meine Schule\ndie (Dat.): der / einer / meiner Schule\ndie (Pl.): die / – / meine Eltern · den / – / meinen Eltern",
    "grammarId": "artikel_kasus"
   },
   {
    "id": "kb_7e",
    "source": "KB",
    "badge": "KB 7e",
    "title": "Mit wem machen Sie das? Fragen und Antworten mit „mit“ (+ Dativ)",
    "instruction": "Schreiben Sie zwei eigene Fragen mit „mit wem“ und beantworten Sie diese im Dativ (mit mein-/dein-/sein-/ihr-).",
    "type": "writing",
    "items": [],
    "solutionText": "Beispiel: Mit wem gehst du ins Kino? – Mit meiner Freundin. – Mit wem geht er? – Mit seiner Freundin.",
    "grammarId": "poss_dativ"
   },
   {
    "id": "kb_8a",
    "source": "KB",
    "badge": "KB 8a",
    "title": "Was kann man nach dem Schulabschluss machen? Sammeln Sie Ideen.",
    "instruction": "Sammeln Sie verschiedene Möglichkeiten für die Zeit direkt nach dem Schulabschluss.",
    "type": "writing",
    "items": [],
    "solutionText": "Lösungsvorschlag: Man kann ein FSJ machen. Man kann studieren. Man kann einen Sprachkurs machen. Man kann eine Reise machen."
   },
   {
    "id": "kb_8b",
    "source": "KB",
    "badge": "KB 8b",
    "title": "Hören Sie das Gespräch von Vida, Alex und Fabian und beantworten Sie die Fragen 1–6.",
    "instruction": "Hören Sie Track KB 1.17 und wählen Sie zu den sechs Fragen (1–6) die jeweils passende Antwort aus.",
    "type": "k2items",
    "items": [
     {
      "q": "1. Wie gefällt Vida das Studium in Leipzig?",
      "ans": "",
      "free": 2
     },
     {
      "q": "2. Wann machen Alex und Fabian den Schulabschluss?",
      "ans": "",
      "free": 2
     },
     {
      "q": "3. Warum möchte Alex nicht gleich mit dem Studium anfangen?",
      "ans": "",
      "free": 2
     },
     {
      "q": "4. Was schlägt Vida Alex für die Zeit nach der Schule vor?",
      "ans": "",
      "free": 2
     },
     {
      "q": "5. Warum findet Fabian eine Pause nicht gut?",
      "ans": "",
      "free": 2
     },
     {
      "q": "6. Was möchte Vida mit Alex und Fabian in Leipzig machen?",
      "ans": "",
      "free": 2
     }
    ],
    "solutionText": "1. eigentlich alles gut, Studentenleben toll, viele neue Freunde, Kurse spannend\n2. in zwei Monaten\n3. man braucht eine Pause\n4. Jobben und Reisen, gute Alternative zum Studium\n5. Zeit verlieren, alle arbeiten schon\n6. das Studentenleben zeigen",
    "audioId": "kb_1_17"
   },
   {
    "id": "kb_8c",
    "source": "KB",
    "badge": "KB 8c",
    "title": "Hören Sie noch einmal. Welche Redemittel hören Sie im Gespräch?",
    "instruction": "Hören Sie KB 1.17 noch einmal genau und kreuzen Sie an, welche der 12 Redemittel in diesem Gespräch vorkommen.",
    "type": "k2items",
    "items": [
     {
      "q": "Ich finde … (nicht) gut/schlecht/toll.",
      "ans": "x",
      "tick": true
     },
     {
      "q": "Das stimmt.",
      "ans": "x",
      "tick": true
     },
     {
      "q": "Das stimmt nicht.",
      "ans": "",
      "tick": true
     },
     {
      "q": "Das ist richtig.",
      "ans": "",
      "tick": true
     },
     {
      "q": "So einfach ist das nicht.",
      "ans": "x",
      "tick": true
     },
     {
      "q": "Das ist meine Meinung.",
      "ans": "x",
      "tick": true
     },
     {
      "q": "Genau.",
      "ans": "x",
      "tick": true
     },
     {
      "q": "Das sehe ich anders.",
      "ans": "x",
      "tick": true
     },
     {
      "q": "…, denke/finde ich.",
      "ans": "x",
      "tick": true
     },
     {
      "q": "Das ist eine super Idee.",
      "ans": "x",
      "tick": true
     },
     {
      "q": "Ich denke, das geht nicht.",
      "ans": "",
      "tick": true
     }
    ],
    "solutionText": "seine Meinung sagen: Ich finde … (nicht) gut/schlecht/toll. Das ist meine Meinung. …, denke/finde ich.\nzustimmen: Das stimmt. Genau. Das ist eine super Idee.\nablehnen: So einfach ist das nicht. Das sehe ich anders.",
    "redemittelId": "meinung",
    "audioId": "kb_1_17"
   },
   {
    "id": "kb_9a_b",
    "source": "KB",
    "badge": "KB 9a + 9b",
    "title": "Nach dem Abschluss: Gespräch zu A (Sprachkurs), B (Weltreise) oder C (Ausbildung)",
    "instruction": "Wählen Sie eine Position (A, B oder C) aus den Stichpunkten und schreiben Sie einen kurzen Dialog oder ein Statement mit den Redemitteln aus 8c.",
    "type": "writing",
    "items": [],
    "solutionText": "Redemittel: Ich finde … gut. Das ist meine Meinung. – Das stimmt. Genau. Das ist eine super Idee. – So einfach ist das nicht. Das sehe ich anders. Ich denke, das geht nicht.",
    "redemittelId": "meinung"
   },
   {
    "id": "kb_10a_b",
    "source": "KB",
    "badge": "KB 10a + 10b",
    "title": "Recherchieren und präsentieren Sie eine Universität oder eine Ausbildung.",
    "instruction": "Stellen Sie mithilfe der Redemittel eine Universität oder eine Ausbildung vor und fassen Sie die wichtigsten Informationen (wie für einen Freund / eine Freundin in 10b) zusammen.",
    "type": "k2items",
    "items": [
     {
      "q": "Universität / Ausbildung: …",
      "ans": "",
      "free": 8
     },
     {
      "q": "Wichtige Informationen für einen Freund / eine Freundin",
      "ans": "",
      "free": 8
     }
    ],
    "solutionText": "KB 10a–b Beispielpräsentation:\nDie Universität Leipzig gibt es seit 1409. Sie hat über 30.000 Studierende. Man kann dort zum Beispiel Jura, Medizin oder Informatik studieren. Sie ist bekannt für ihre große Bibliothek und das lebendige Studentenleben.",
    "redemittelId": "praesentation"
   },
   {
    "id": "ub_7a",
    "source": "ÜB",
    "badge": "ÜB 7a",
    "title": "Ordnen Sie die Verben den Ausdrücken 1–8 zu.",
    "instruction": "Wählen Sie für jeden Ausdruck das passende Verb aus dem Wortkasten (bei Nr. 2 und 7 sind auch alternative Verben sinnvoll).",
    "type": "k2items",
    "items": [
     {
      "q": "1. ein Handwerk",
      "ans": "lernen",
      "opts": [
       "besuchen",
       "betreuen",
       "helfen",
       "lernen",
       "machen",
       "sein",
       "sitzen",
       "verdienen"
      ]
     },
     {
      "q": "2. Menschen mit Behinderung",
      "ans": "betreuen",
      "alt": [
       "helfen",
       "besuchen"
      ],
      "opts": [
       "besuchen",
       "betreuen",
       "helfen",
       "lernen",
       "machen",
       "sein",
       "sitzen",
       "verdienen"
      ]
     },
     {
      "q": "3. eine Lehre",
      "ans": "machen",
      "opts": [
       "besuchen",
       "betreuen",
       "helfen",
       "lernen",
       "machen",
       "sein",
       "sitzen",
       "verdienen"
      ]
     },
     {
      "q": "4. Geld",
      "ans": "verdienen",
      "opts": [
       "besuchen",
       "betreuen",
       "helfen",
       "lernen",
       "machen",
       "sein",
       "sitzen",
       "verdienen"
      ]
     },
     {
      "q": "5. Vorlesungen",
      "ans": "besuchen",
      "opts": [
       "besuchen",
       "betreuen",
       "helfen",
       "lernen",
       "machen",
       "sein",
       "sitzen",
       "verdienen"
      ]
     },
     {
      "q": "6. im Rollstuhl",
      "ans": "sitzen",
      "alt": [
       "sein"
      ],
      "opts": [
       "besuchen",
       "betreuen",
       "helfen",
       "lernen",
       "machen",
       "sein",
       "sitzen",
       "verdienen"
      ]
     },
     {
      "q": "7. anderen Menschen",
      "ans": "helfen",
      "opts": [
       "besuchen",
       "betreuen",
       "helfen",
       "lernen",
       "machen",
       "sein",
       "sitzen",
       "verdienen"
      ]
     },
     {
      "q": "8. sozial aktiv",
      "ans": "sein",
      "opts": [
       "besuchen",
       "betreuen",
       "helfen",
       "lernen",
       "machen",
       "sein",
       "sitzen",
       "verdienen"
      ]
     }
    ],
    "solutionText": "1. lernen, 2. besuchen; betreuen; helfen, 3. machen, 4. verdienen, 5. besuchen, 6. sitzen; sein, 7. helfen, 8. sein"
   },
   {
    "id": "ub_7b",
    "source": "ÜB",
    "badge": "ÜB 7b",
    "title": "Karim erzählt von seiner Ausbildung. Lesen Sie die Mail und korrigieren Sie die Sätze.",
    "instruction": "Lesen Sie Karims E-Mail an Chiara und ersetzen Sie die fehlerhaften Teile in den Sätzen 1–5 durch die richtigen Angaben aus dem Text.",
    "type": "k2items",
    "items": [
     {
      "q": "1. Korrektur",
      "ans": "eine Ausbildung",
      "alt": [
       "Karim hat nach dem Schulabschluss eine Ausbildung begonnen.",
       "Er hat eine Ausbildung begonnen."
      ]
     },
     {
      "q": "2. Korrektur",
      "ans": "in einem Kindergarten",
      "alt": [
       "Er macht das Praktikum in einem Kindergarten."
      ]
     },
     {
      "q": "3. Korrektur",
      "ans": "den Kollegen und Kolleginnen",
      "alt": [
       "mit den Kollegen und Kolleginnen",
       "den Kolleginnen und Kollegen",
       "mit den Kolleginnen und Kollegen",
       "Karim versteht sich gut mit den Kollegen und Kolleginnen.",
       "Karim versteht sich gut mit den Kolleginnen und Kollegen."
      ]
     },
     {
      "q": "4. Korrektur",
      "ans": "Am Nachmittag",
      "alt": [
       "Am Nachmittag hat er keine Freizeit.",
       "am Nachmittag"
      ]
     },
     {
      "q": "5. Korrektur",
      "ans": "zu Hause",
      "alt": [
       "noch zu Hause",
       "Karim wohnt noch zu Hause.",
       "Karim wohnt zu Hause.",
       "bei seinen Eltern"
      ]
     }
    ],
    "solutionText": "1. eine Ausbildung, 2. in einem Kindergarten, 3. den Kollegen und Kolleginnen, 4. Am Nachmittag, 5. (noch) zu Hause"
   },
   {
    "id": "ub_7c",
    "source": "ÜB",
    "badge": "ÜB 7c",
    "title": "Artikelwörter und Nomen im Dativ aus Karims Mail einordnen",
    "instruction": "Ordnen Sie die Dativ-Ausdrücke aus Karims E-Mail der richtigen Spalte zu: der (mask.), das (neutr.), die (fem.) oder die (Plural).",
    "type": "k2items",
    "items": [
     {
      "q": "Dativ · der",
      "ans": "",
      "set": [
       "zum Erzieher",
       "einem Monat",
       "einem Kindergarten",
       "am Nachmittag"
      ]
     },
     {
      "q": "Dativ · das",
      "ans": "",
      "set": [
       "dem Abitur",
       "am Wochenende",
       "unserem Lieblingsteam"
      ]
     },
     {
      "q": "Dativ · die",
      "ans": "",
      "set": [
       "an einer Berufsfachschule",
       "meiner Gruppe"
      ]
     },
     {
      "q": "Dativ · die (Pl.)",
      "ans": "",
      "set": [
       "den Kollegen und Kolleginnen",
       "meinen Freunden"
      ]
     }
    ],
    "solutionText": "der: zum Erzieher, einem Monat, einem Kindergarten, am Nachmittag\ndas: dem Abitur, am Wochenende, unserem Lieblingsteam\ndie: an einer Berufsfachschule, meiner Gruppe (meiner Ausbildung)\ndie (Pl.): den Kollegen und Kolleginnen, meinen Freunden",
    "grammarId": "poss_dativ",
    "options": [
     "der (mask.)",
     "das (neutr.)",
     "die (fem.)",
     "die (Plural)"
    ]
   },
   {
    "id": "ub_7d",
    "source": "ÜB",
    "badge": "ÜB 7d",
    "title": "Akkusativ oder Dativ? Ergänzen Sie die Endungen.",
    "instruction": "Ergänzen Sie die vollständigen Artikelwörter (oder Endungen) in Tommys Geschichte 1–5.",
    "type": "k2items",
    "items": [
     {
      "q": "Nach d…",
      "ans": "er"
     },
     {
      "q": "sein… Studium",
      "ans": "–",
      "alt": [
       "-",
       "—",
       "0",
       "/",
       "x",
       "keine",
       "nichts"
      ]
     },
     {
      "q": "in ein… Stadt",
      "ans": "er"
     },
     {
      "q": "i… Norden",
      "ans": "m"
     },
     {
      "q": "In d… Universität",
      "ans": "er"
     },
     {
      "q": "a… Freitag",
      "ans": "m"
     },
     {
      "q": "kein… Seminar",
      "ans": "–",
      "alt": [
       "-",
       "—",
       "0",
       "/",
       "x",
       "keine",
       "nichts"
      ]
     },
     {
      "q": "mit sein… Freunden",
      "ans": "en"
     },
     {
      "q": "in d… Bibliothek",
      "ans": "ie"
     },
     {
      "q": "A… Wochenende",
      "ans": "m"
     },
     {
      "q": "zu sein… Familie",
      "ans": "er"
     },
     {
      "q": "ein… Ausflug",
      "ans": "en"
     }
    ],
    "solutionText": "1. der; sein (–), 2. einer; im, 3. der; am; kein (–), 4. seinen; die, 5. Am; seiner; einen\n(keine Endung: – eintragen)",
    "grammarId": "artikel_kasus"
   },
   {
    "id": "ub_7e",
    "source": "ÜB",
    "badge": "ÜB 7e",
    "title": "Nominativ, Akkusativ oder Dativ? Kreuzen Sie den richtigen Artikel an.",
    "instruction": "Klicken Sie in allen sechs Sätzen jeweils den grammatisch richtigen Artikel an.",
    "type": "k2items",
    "items": [
     {
      "q": "1. Meine / Meinen",
      "ans": "Meine",
      "opts": [
       "Meine",
       "Meinen"
      ]
     },
     {
      "q": "2. die / der",
      "ans": "der",
      "opts": [
       "die",
       "der"
      ]
     },
     {
      "q": "3. eine / einer",
      "ans": "eine",
      "opts": [
       "eine",
       "einer"
      ]
     },
     {
      "q": "4. ein / einem",
      "ans": "ein",
      "opts": [
       "ein",
       "einem"
      ]
     },
     {
      "q": "5. eine / einer",
      "ans": "eine",
      "opts": [
       "eine",
       "einer"
      ]
     },
     {
      "q": "6. einem / einen",
      "ans": "einem",
      "opts": [
       "einem",
       "einen"
      ]
     },
     {
      "q": "7. eine / einer",
      "ans": "einer",
      "opts": [
       "eine",
       "einer"
      ]
     },
     {
      "q": "8. kein / keinem",
      "ans": "kein",
      "opts": [
       "kein",
       "keinem"
      ]
     },
     {
      "q": "9. einem / einen",
      "ans": "einen",
      "opts": [
       "einem",
       "einen"
      ]
     },
     {
      "q": "10. dem / den",
      "ans": "dem",
      "opts": [
       "dem",
       "den"
      ]
     },
     {
      "q": "11. eine / einer",
      "ans": "einer",
      "opts": [
       "eine",
       "einer"
      ]
     },
     {
      "q": "12. keine / keiner",
      "ans": "keine",
      "opts": [
       "keine",
       "keiner"
      ]
     },
     {
      "q": "13. eine / einer",
      "ans": "eine",
      "opts": [
       "eine",
       "einer"
      ]
     },
     {
      "q": "14. die / den",
      "ans": "den",
      "opts": [
       "die",
       "den"
      ]
     },
     {
      "q": "15. eine / einer",
      "ans": "eine",
      "opts": [
       "eine",
       "einer"
      ]
     },
     {
      "q": "16. das / dem",
      "ans": "das",
      "opts": [
       "das",
       "dem"
      ]
     },
     {
      "q": "17. den / die",
      "ans": "die",
      "opts": [
       "den",
       "die"
      ]
     },
     {
      "q": "18. eine / einer",
      "ans": "eine",
      "opts": [
       "eine",
       "einer"
      ]
     },
     {
      "q": "19. eine / einer",
      "ans": "eine",
      "opts": [
       "eine",
       "einer"
      ]
     },
     {
      "q": "20. ein / einen",
      "ans": "einen",
      "opts": [
       "ein",
       "einen"
      ]
     },
     {
      "q": "21. eine / einer",
      "ans": "eine",
      "opts": [
       "eine",
       "einer"
      ]
     },
     {
      "q": "22. meinen / mein",
      "ans": "mein",
      "opts": [
       "meinen",
       "mein"
      ]
     }
    ],
    "solutionText": "1. Meine; der; eine; ein, 2. eine; einem; einer; kein, 3. einen; dem; einer, 4. keine; eine; den, 5. eine; das; die, 6. eine; eine; einen; eine; mein",
    "grammarId": "artikel_kasus"
   },
   {
    "id": "ub_7f",
    "source": "ÜB",
    "badge": "ÜB 7f",
    "title": "Schreiben Sie die Sätze mit den richtigen Artikelformen (Beginn mit markierten Wörtern).",
    "instruction": "Bilden Sie aus den Wortgruppen 2–4 korrekte Sätze und achten Sie auf Dativ/Akkusativ sowie Kurzformen (am, im, ins).",
    "type": "k2items",
    "items": [
     {
      "q": "1.",
      "ans": "Am Wochenende machen wir einen Ausflug mit unseren Freunden.",
      "alt": [
       "Am Wochenende machen wir mit unseren Freunden einen Ausflug.",
       "machen wir einen Ausflug mit unseren Freunden.",
       "machen wir mit unseren Freunden einen Ausflug."
      ]
     },
     {
      "q": "2.",
      "ans": "Nach der Arbeit treffe ich meine Freunde in der Stadt.",
      "alt": [
       "Nach der Arbeit treffe ich in der Stadt meine Freunde."
      ]
     },
     {
      "q": "3.",
      "ans": "Im Urlaub fährt er mit seiner Familie in ein Hotel.",
      "alt": [
       "Im Urlaub fährt er in ein Hotel mit seiner Familie."
      ]
     },
     {
      "q": "4.",
      "ans": "Du kannst im Hotel ins Schwimmbad gehen.",
      "alt": [
       "Du kannst ins Schwimmbad im Hotel gehen.",
       "Du kannst im Hotel in das Schwimmbad gehen."
      ]
     }
    ],
    "solutionText": "1. Am Wochenende machen wir einen Ausflug mit unseren Freunden. / … mit unseren Freunden einen Ausflug.\n2. Nach der Arbeit treffe ich meine Freunde in der Stadt.\n3. Im Urlaub fährt er mit seiner Familie in ein Hotel.\n4. Du kannst im Hotel ins Schwimmbad gehen. / Du kannst ins Schwimmbad im Hotel gehen.",
    "grammarId": "kasus_praep"
   },
   {
    "id": "ub_8a",
    "source": "ÜB",
    "badge": "ÜB 8a",
    "title": "Meinung sagen: Wie heißen die Redemittel? Ordnen Sie die Wörter.",
    "instruction": "Bringen Sie die Wörter 1–5 in die richtige Satzreihenfolge.",
    "type": "k2items",
    "items": [
     {
      "q": "1.",
      "ans": "Das ist meine Meinung.",
      "alt": [
       "Das ist meine Meinung"
      ]
     },
     {
      "q": "2.",
      "ans": "Das sehe ich anders.",
      "alt": [
       "Das sehe ich anders"
      ]
     },
     {
      "q": "3.",
      "ans": "Ich finde das nicht toll.",
      "alt": [
       "Ich finde das nicht toll"
      ]
     },
     {
      "q": "4.",
      "ans": "Das ist richtig.",
      "alt": [
       "Das ist richtig"
      ]
     },
     {
      "q": "5.",
      "ans": "So einfach ist das nicht.",
      "alt": [
       "So einfach ist das nicht"
      ]
     }
    ],
    "solutionText": "1. Das ist meine Meinung.\n2. Das sehe ich anders.\n3. Ich finde das nicht toll.\n4. Das ist richtig.\n5. So einfach ist das nicht.",
    "redemittelId": "meinung"
   },
   {
    "id": "ub_8b",
    "source": "ÜB",
    "badge": "ÜB 8b",
    "title": "Lesen Sie die fünf Aussagen, hören Sie zu und reagieren Sie mit einem Satz aus 8a.",
    "instruction": "Hören Sie Track ÜB 1.14 und formulieren Sie zu mindestens zwei Aussagen Ihre eigene Reaktion mit Redemitteln aus 8a.",
    "type": "k2items",
    "items": [
     {
      "q": "1.",
      "ans": "",
      "free": 4
     },
     {
      "q": "2.",
      "ans": "",
      "free": 4
     },
     {
      "q": "3.",
      "ans": "",
      "free": 4
     },
     {
      "q": "4.",
      "ans": "",
      "free": 4
     },
     {
      "q": "5.",
      "ans": "",
      "free": 4
     }
    ],
    "solutionText": "Mögliche Reaktionen (Sätze aus 8a): Das ist richtig. / Das sehe ich anders. / Ich finde das nicht toll. / So einfach ist das nicht. / Das ist meine Meinung.",
    "redemittelId": "meinung",
    "audioId": "ub_1_14"
   },
   {
    "id": "ub_9",
    "source": "ÜB",
    "badge": "ÜB 9",
    "title": "Welche Wörter passen zusammen? Verbinden Sie und schreiben Sie einen Satz.",
    "instruction": "Bilden Sie die fünf fehlenden Wortverbindungen aus dem Kasten (Beispiel 1: neue Freunde finden) und schreiben Sie dazu eigene Sätze.",
    "type": "k2items",
    "items": [
     {
      "q": "Geld …",
      "ans": "verdienen",
      "opts": [
       "finden",
       "verdienen",
       "nützlich sein",
       "vergessen",
       "kennenlernen",
       "machen",
       "unabhängig sein"
      ]
     },
     {
      "q": "für den Beruf …",
      "ans": "nützlich sein",
      "opts": [
       "finden",
       "verdienen",
       "nützlich sein",
       "vergessen",
       "kennenlernen",
       "machen",
       "unabhängig sein"
      ]
     },
     {
      "q": "den Stress …",
      "ans": "vergessen",
      "opts": [
       "finden",
       "verdienen",
       "nützlich sein",
       "vergessen",
       "kennenlernen",
       "machen",
       "unabhängig sein"
      ]
     },
     {
      "q": "andere Länder …",
      "ans": "kennenlernen",
      "opts": [
       "finden",
       "verdienen",
       "nützlich sein",
       "vergessen",
       "kennenlernen",
       "machen",
       "unabhängig sein"
      ]
     },
     {
      "q": "eine Pause …",
      "ans": "machen",
      "opts": [
       "finden",
       "verdienen",
       "nützlich sein",
       "vergessen",
       "kennenlernen",
       "machen",
       "unabhängig sein"
      ]
     },
     {
      "q": "von den Eltern …",
      "ans": "unabhängig sein",
      "opts": [
       "finden",
       "verdienen",
       "nützlich sein",
       "vergessen",
       "kennenlernen",
       "machen",
       "unabhängig sein"
      ]
     },
     {
      "q": "Ihre Sätze",
      "ans": "",
      "free": 10
     }
    ],
    "solutionText": "Lösungsmuster:\nGeld verdienen: Im Moment verdiene ich noch kein Geld.\nfür den Beruf nützlich sein: Sprachkenntnisse sind für den Beruf nützlich.\nden Stress vergessen: Am Wochenende vergesse ich den Stress sofort.\nandere Länder kennenlernen: Im Urlaub möchte ich andere Länder kennenlernen.\neine Pause machen: Mittags mache ich immer eine Pause.\nvon den Eltern unabhängig sein: Nach dem Studium kann ich von meinen Eltern unabhängig sein.",
    "options": [
     "A",
     "B",
     "C",
     "D",
     "E",
     "F"
    ]
   },
   {
    "id": "ub_10",
    "source": "ÜB",
    "badge": "ÜB 10",
    "title": "Lesen Sie Text A (Universität Bonn) und Text B (Hotelausbildung) und ergänzen Sie 1–10.",
    "instruction": "Ergänzen Sie beide Texte (A und B) mit den zehn Wörtern aus dem Kasten.",
    "type": "k2items",
    "items": [
     {
      "q": "(1)",
      "ans": "Deutschland"
     },
     {
      "q": "(2)",
      "ans": "Jahren"
     },
     {
      "q": "(3)",
      "ans": "bekannt"
     },
     {
      "q": "(4)",
      "ans": "studieren"
     },
     {
      "q": "(5)",
      "ans": "Studenten"
     },
     {
      "q": "(6)",
      "ans": "dauert"
     },
     {
      "q": "(7)",
      "ans": "Prüfungen"
     },
     {
      "q": "(8)",
      "ans": "Mitarbeiter"
     },
     {
      "q": "(9)",
      "ans": "beliebt"
     },
     {
      "q": "(10)",
      "ans": "mir"
     }
    ],
    "solutionText": "1. Deutschland, 2. Jahren, 3. bekannt, 4. studieren, 5. Studenten, 6. dauert, 7. Prüfungen, 8. Mitarbeiter, 9. beliebt, 10. mir"
   }
  ]
 },
 {
  "id": "mod4",
  "short": "4. Schultypen",
  "title": "Teil D · Das Schulsystem (KB S. 22–23 · ÜB S. 97–98)",
  "sub": "Schulsystem in Hessen, vier Schülerporträts, Traumschule, Schulfächer",
  "tasks": [
   {
    "id": "kb_11a",
    "source": "KB",
    "badge": "KB 11a",
    "title": "Das Schulsystem in Hessen. Sehen Sie die Grafik an. Welche Schultypen gibt es? Wie lange dauern sie?",
    "instruction": "Das Schulsystem in Hessen. Sehen Sie die Grafik an. Welche Schultypen gibt es? Wie lange dauern sie? Welchen Abschluss macht man dort?",
    "type": "k2items",
    "items": [
     {
      "q": "Grundschule: … Jahre",
      "ans": "4",
      "opts": [
       "4",
       "5",
       "6",
       "8 oder 9",
       "bis zu 9"
      ]
     },
     {
      "q": "Hauptschule: … Jahre",
      "ans": "5",
      "opts": [
       "4",
       "5",
       "6",
       "8 oder 9",
       "bis zu 9"
      ]
     },
     {
      "q": "Realschule: … Jahre",
      "ans": "6",
      "opts": [
       "4",
       "5",
       "6",
       "8 oder 9",
       "bis zu 9"
      ]
     },
     {
      "q": "Gymnasium: … Jahre",
      "ans": "8 oder 9",
      "opts": [
       "4",
       "5",
       "6",
       "8 oder 9",
       "bis zu 9"
      ]
     },
     {
      "q": "Gesamtschule: … Jahre",
      "ans": "bis zu 9",
      "opts": [
       "4",
       "5",
       "6",
       "8 oder 9",
       "bis zu 9"
      ]
     }
    ],
    "solutionText": "Die Grundschule dauert vier Jahre, die Hauptschule fünf Jahre, die Realschule sechs Jahre, das Gymnasium acht oder neun Jahre. Die Gesamtschule kann man bis zu neun Jahre besuchen.\nHauptschule → Hauptschulabschluss, Realschule → Realschulabschluss, Gymnasium → Abitur, Gesamtschule → alle drei Abschlüsse."
   },
   {
    "id": "kb_11b_c",
    "source": "KB",
    "badge": "KB 11b",
    "title": "Porträts lesen & Tabelle ergänzen: Sebastian, Vanessa, Defne & Darian",
    "instruction": "Lesen Sie die Steckbriefe der vier jungen Leute und ergänzen Sie die passenden Angaben in den Lücken.",
    "type": "k2items",
    "items": [
     {
      "q": "Sebastian Lamm · Schultyp",
      "ans": "Realschule",
      "opts": [
       "Hauptschule",
       "Realschule",
       "Gymnasium",
       "Gesamtschule"
      ]
     },
     {
      "q": "Sebastian Lamm · Dauer",
      "ans": "6 Jahre",
      "opts": [
       "4 Jahre",
       "5 Jahre",
       "6 Jahre",
       "8 Jahre",
       "9 Jahre"
      ]
     },
     {
      "q": "Sebastian Lamm · Schulabschluss",
      "ans": "Realschulabschluss",
      "opts": [
       "Hauptschulabschluss",
       "Realschulabschluss",
       "Abitur"
      ]
     },
     {
      "q": "Vanessa Freytag · Schultyp",
      "ans": "Hauptschule",
      "opts": [
       "Hauptschule",
       "Realschule",
       "Gymnasium",
       "Gesamtschule"
      ]
     },
     {
      "q": "Vanessa Freytag · Dauer",
      "ans": "5 Jahre",
      "opts": [
       "4 Jahre",
       "5 Jahre",
       "6 Jahre",
       "8 Jahre",
       "9 Jahre"
      ]
     },
     {
      "q": "Vanessa Freytag · Fächer",
      "ans": "",
      "free": 4
     },
     {
      "q": "Vanessa Freytag · Schulabschluss",
      "ans": "Hauptschulabschluss",
      "opts": [
       "Hauptschulabschluss",
       "Realschulabschluss",
       "Abitur"
      ]
     },
     {
      "q": "Vanessa Freytag · gut",
      "ans": "",
      "free": 3
     },
     {
      "q": "Vanessa Freytag · nicht so gut",
      "ans": "",
      "free": 3
     },
     {
      "q": "Defne Yilmaz · Schultyp",
      "ans": "Gymnasium",
      "opts": [
       "Hauptschule",
       "Realschule",
       "Gymnasium",
       "Gesamtschule"
      ]
     },
     {
      "q": "Defne Yilmaz · Dauer",
      "ans": "8 Jahre",
      "opts": [
       "4 Jahre",
       "5 Jahre",
       "6 Jahre",
       "8 Jahre",
       "9 Jahre"
      ]
     },
     {
      "q": "Defne Yilmaz · Fächer",
      "ans": "",
      "free": 4
     },
     {
      "q": "Defne Yilmaz · Schulabschluss",
      "ans": "Abitur",
      "opts": [
       "Hauptschulabschluss",
       "Realschulabschluss",
       "Abitur"
      ]
     },
     {
      "q": "Defne Yilmaz · gut",
      "ans": "",
      "free": 3
     },
     {
      "q": "Defne Yilmaz · nicht so gut",
      "ans": "",
      "free": 3
     },
     {
      "q": "Darian Kulprin · Schultyp",
      "ans": "Gesamtschule",
      "opts": [
       "Hauptschule",
       "Realschule",
       "Gymnasium",
       "Gesamtschule"
      ]
     },
     {
      "q": "Darian Kulprin · Dauer",
      "ans": "6 Jahre",
      "opts": [
       "4 Jahre",
       "5 Jahre",
       "6 Jahre",
       "8 Jahre",
       "9 Jahre"
      ]
     },
     {
      "q": "Darian Kulprin · Schulabschluss",
      "ans": "Realschulabschluss",
      "opts": [
       "Hauptschulabschluss",
       "Realschulabschluss",
       "Abitur"
      ]
     },
     {
      "q": "Darian Kulprin · gut",
      "ans": "",
      "free": 3
     },
     {
      "q": "Darian Kulprin · nicht so gut",
      "ans": "",
      "free": 3
     }
    ],
    "solutionText": "Sebastian Lamm: Realschule; 6 Jahre; Realschulabschluss; gut: Praktika; nicht so gut: fand Mathe schwer\nVanessa Freytag: Hauptschule; 5 Jahre; Fächer: nicht so viele, nur eine Fremdsprache, besonders wichtig: Deutsch und Mathe, Vorbereitung auf die Arbeitswelt; Hauptschulabschluss; gut: Projekte; nicht so gut: nur eine Fremdsprache\nDefne Yilmaz: Gymnasium; 8 Jahre; Fächer: Physik, Chemie, Biologie, Englisch und Spanisch; Abitur; gut: Physik, Chemie, Biologie; nicht so gut: Unterricht am Nachmittag, stressig\nDarian Kulprin: Gesamtschule; 6 Jahre; Realschulabschluss; gut: man muss sich nicht mit 10 Jahren für einen Schultyp entscheiden, man kann alle Abschlüsse machen; nicht so gut: manchmal zu viel lernen"
   },
   {
    "id": "kb_11c",
    "source": "KB",
    "badge": "KB 11c",
    "title": "Über den eigenen Text in der Gruppe berichten und die Tabelle ergänzen.",
    "instruction": "Lesen Sie die Steckbriefe der vier jungen Leute und ergänzen Sie die passenden Angaben in den Lücken.",
    "type": "writing",
    "items": [],
    "solutionText": "Beispiel: Sebastian Lamm war in der Realschule. Er ist insgesamt 10 Jahre in die Schule gegangen."
   },
   {
    "id": "kb_11d",
    "source": "KB",
    "badge": "KB 11d",
    "title": "Welche Unterschiede und Gemeinsamkeiten gibt es zum Schulsystem in Ihrem Land?",
    "instruction": "Vergleichen Sie das deutsche Schulsystem (11a) mit dem Schulsystem in Ihrem Heimatland.",
    "type": "writing",
    "items": [],
    "solutionText": "KB 11d Beispiel:\nBei uns dauert die Grundschule sechs Jahre. Danach gehen alle zusammen auf die Mittelschule und später auf die Oberschule. Gemeinsam mit Deutschland ist, dass man am Ende eine große Abschlussprüfung für die Universität macht."
   },
   {
    "id": "kb_12a_b",
    "source": "KB",
    "badge": "KB 12a + 12b",
    "title": "Ihre Traumschule: Ideen sammeln und präsentieren",
    "instruction": "Notieren und präsentieren Sie Ihre Traumschule zu den Punkten Unterrichtszeiten, Ferien, Fächer, Lehrer, Klassenzimmer, Pausen, Stundenplan und Medien.",
    "type": "k2items",
    "items": [
     {
      "q": "Unterrichtszeiten, Ferien, Pausen …",
      "ans": "",
      "free": 8
     },
     {
      "q": "Fächer, Lehrer/Lehrerinnen, Klassenzimmer …",
      "ans": "",
      "free": 8
     },
     {
      "q": "Präsentation: In unserer Traumschule …",
      "ans": "",
      "free": 8
     }
    ],
    "solutionText": "KB 12a–b Beispielpräsentation:\nIn unserer Traumschule beginnt der Unterricht erst um 9:30 Uhr. Man kann alle Fächer frei wählen und arbeitet viel mit Tablets und Projekten. Zwischen den Stunden gibt es lange Pausen im Schulgarten."
   },
   {
    "id": "ub_11a",
    "source": "ÜB",
    "badge": "ÜB 11a",
    "title": "Schulfächer: Wie heißen die Schulfächer in Ihrer oder einer anderen Sprache?",
    "instruction": "Übertragen Sie die 16 deutschen Schulfächer in Ihre Sprache (und/oder ins Englische) und markieren Sie Ihre Lieblingsfächer.",
    "type": "k2items",
    "items": [
     {
      "q": "Mathe(matik) · Ihre Sprache",
      "ans": "",
      "free": 1
     },
     {
      "q": "Physik · Ihre Sprache",
      "ans": "",
      "free": 1
     },
     {
      "q": "Chemie · Ihre Sprache",
      "ans": "",
      "free": 1
     },
     {
      "q": "Biologie · Ihre Sprache",
      "ans": "",
      "free": 1
     },
     {
      "q": "Geografie · Ihre Sprache",
      "ans": "",
      "free": 1
     },
     {
      "q": "Informatik · Ihre Sprache",
      "ans": "",
      "free": 1
     },
     {
      "q": "Sozialkunde · Ihre Sprache",
      "ans": "",
      "free": 1
     },
     {
      "q": "Kunst(erziehung) · Ihre Sprache",
      "ans": "",
      "free": 1
     },
     {
      "q": "Deutsch · Ihre Sprache",
      "ans": "",
      "free": 1
     },
     {
      "q": "Englisch · Ihre Sprache",
      "ans": "",
      "free": 1
     },
     {
      "q": "Geschichte · Ihre Sprache",
      "ans": "",
      "free": 1
     },
     {
      "q": "Latein · Ihre Sprache",
      "ans": "",
      "free": 1
     },
     {
      "q": "Musik · Ihre Sprache",
      "ans": "",
      "free": 1
     },
     {
      "q": "Wirtschaft · Ihre Sprache",
      "ans": "",
      "free": 1
     },
     {
      "q": "Religion · Ihre Sprache",
      "ans": "",
      "free": 1
     },
     {
      "q": "Sport · Ihre Sprache",
      "ans": "",
      "free": 1
     }
    ],
    "solutionText": "Individuelle Lösung (Schulfächer in Ihrer Sprache)."
   },
   {
    "id": "ub_11b",
    "source": "ÜB",
    "badge": "ÜB 11b",
    "title": "Der letzte Schultag: Was sagen Marcel Schneider und Julia Schmidt? (richtig/falsch)",
    "instruction": "Hören Sie ÜB 1.15 und kreuzen Sie für alle zehn Aussagen an: richtig oder falsch?",
    "type": "k2items",
    "items": [
     {
      "q": "1.",
      "ans": "richtig",
      "opts": [
       "richtig",
       "falsch"
      ]
     },
     {
      "q": "2.",
      "ans": "falsch",
      "opts": [
       "richtig",
       "falsch"
      ]
     },
     {
      "q": "3.",
      "ans": "richtig",
      "opts": [
       "richtig",
       "falsch"
      ]
     },
     {
      "q": "4.",
      "ans": "falsch",
      "opts": [
       "richtig",
       "falsch"
      ]
     },
     {
      "q": "5.",
      "ans": "richtig",
      "opts": [
       "richtig",
       "falsch"
      ]
     },
     {
      "q": "6.",
      "ans": "richtig",
      "opts": [
       "richtig",
       "falsch"
      ]
     },
     {
      "q": "7.",
      "ans": "falsch",
      "opts": [
       "richtig",
       "falsch"
      ]
     },
     {
      "q": "8.",
      "ans": "richtig",
      "opts": [
       "richtig",
       "falsch"
      ]
     },
     {
      "q": "9.",
      "ans": "falsch",
      "opts": [
       "richtig",
       "falsch"
      ]
     },
     {
      "q": "10.",
      "ans": "falsch",
      "opts": [
       "richtig",
       "falsch"
      ]
     }
    ],
    "solutionText": "1 richtig, 2 falsch: Seine Noten waren nicht schlecht / ganz gut. / Marcel hatte gute Noten in der Schule., 3 richtig, 4 falsch: Marcel hat schon eine Stelle., 5 richtig, 6 richtig, 7 falsch: Sie spricht ein bisschen Portugiesisch., 8 richtig, 9 falsch: Sie hatte gute Freundinnen und Freunde. / Sie hat sich an der Schule nicht allein gefühlt., 10 falsch: Sie musste viel (für die Schule) lernen, besonders für Englisch und Mathe.",
    "audioId": "ub_1_15"
   },
   {
    "id": "ub_11c",
    "source": "ÜB",
    "badge": "ÜB 11c",
    "title": "Eine Freundin möchte mehr über Ihre Schulzeit wissen. Antworten Sie mit einer Mail.",
    "instruction": "Lesen Sie Sophies Mail (Fragen: Wie war deine Schulzeit? Welche Fächer haben dir gefallen? Wie waren deine Lehrer?) und schreiben Sie eine persönliche Antwort.",
    "type": "writing",
    "items": [],
    "solutionText": "ÜB 11c Beispielantwort:\nLiebe Sophie,\ndanke für deine Mail. Meine Schulzeit war meistens schön, weil ich viele gute Freunde hatte. Meine Lieblingsfächer waren Geschichte und Biologie. Die meisten Lehrer waren sehr nett, nur unser Mathelehrer war ziemlich streng. Schreib mir bald von deinem Klassentreffen!\nViele Grüße"
   },
   {
    "id": "ub_11d",
    "source": "ÜB",
    "badge": "ÜB 11d",
    "title": "Schüler und ihre Schulzeit: Welches Verb passt nicht?",
    "instruction": "Wählen Sie in jedem Satz (2–7) das eine Verb aus, das hier NICHT passt.",
    "type": "k2items",
    "items": [
     {
      "q": "1. passt nicht",
      "ans": "studiert",
      "opts": [
       "bekommen",
       "gehabt",
       "studiert"
      ]
     },
     {
      "q": "2. passt nicht",
      "ans": "lernen",
      "opts": [
       "anfangen",
       "lernen",
       "beginnen"
      ]
     },
     {
      "q": "3. passt nicht",
      "ans": "studiert",
      "opts": [
       "studiert",
       "gelernt",
       "gelesen"
      ]
     },
     {
      "q": "4. passt nicht",
      "ans": "besucht",
      "opts": [
       "gegangen",
       "besucht",
       "gekommen"
      ]
     },
     {
      "q": "5. passt nicht",
      "ans": "gefunden",
      "opts": [
       "gemacht",
       "geschafft",
       "gefunden"
      ]
     },
     {
      "q": "6. passt nicht",
      "ans": "gemacht",
      "opts": [
       "gejobbt",
       "gearbeitet",
       "gemacht"
      ]
     },
     {
      "q": "7. passt nicht",
      "ans": "lernen",
      "opts": [
       "machen",
       "beginnen",
       "lernen"
      ]
     }
    ],
    "solutionText": "1. studiert, 2. lernen, 3. studiert, 4. besucht, 5. gefunden, 6. gemacht, 7. lernen"
   },
   {
    "id": "ub_12a",
    "source": "ÜB",
    "badge": "ÜB 12a",
    "title": "„Von Schule zu Schule“ (Lena Richter): Ordnen Sie die Abschnitte A–E in die richtige Reihenfolge.",
    "instruction": "Bringen Sie die fünf Textabschnitte (A–E) der Reportage über Lena Richters Schulzeit in die richtige Lesereihenfolge (1–5).",
    "type": "k2items",
    "items": [
     {
      "q": "Abschnitt A",
      "ans": "5",
      "opts": [
       "1",
       "2",
       "3",
       "4",
       "5"
      ]
     },
     {
      "q": "Abschnitt D",
      "ans": "2",
      "opts": [
       "1",
       "2",
       "3",
       "4",
       "5"
      ]
     },
     {
      "q": "Abschnitt B",
      "ans": "1",
      "opts": [
       "1",
       "2",
       "3",
       "4",
       "5"
      ]
     },
     {
      "q": "Abschnitt C",
      "ans": "3",
      "opts": [
       "1",
       "2",
       "3",
       "4",
       "5"
      ]
     },
     {
      "q": "Abschnitt E",
      "ans": "4",
      "opts": [
       "1",
       "2",
       "3",
       "4",
       "5"
      ]
     }
    ],
    "solutionText": "1B, 2D, 3C, 4E, 5A",
    "options": [
     "1",
     "2",
     "3",
     "4",
     "5"
    ]
   },
   {
    "id": "ub_12b",
    "source": "ÜB",
    "badge": "ÜB 12b",
    "title": "Lesen Sie den Text noch einmal und ordnen Sie die Überschriften a–e den Abschnitten A–E zu.",
    "instruction": "Ordnen Sie jeder Überschrift (a–e) den passenden Abschnitt (A–E) aus „Von Schule zu Schule“ zu.",
    "type": "k2items",
    "items": [
     {
      "q": "a Endlich Schule UND Spaß",
      "ans": "E",
      "opts": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ]
     },
     {
      "q": "d Schulabschluss ist Stress",
      "ans": "A",
      "opts": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ]
     },
     {
      "q": "b Neue Schule, neue Sprache",
      "ans": "D",
      "opts": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ]
     },
     {
      "q": "e Lehrer helfen Schülern",
      "ans": "C",
      "opts": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ]
     },
     {
      "q": "c Schulzeit in drei verschiedenen Ländern",
      "ans": "B",
      "opts": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ]
     }
    ],
    "solutionText": "Ea, Db, Bc, Ad, Ce",
    "options": [
     "A",
     "B",
     "C",
     "D",
     "E"
    ]
   }
  ]
 },
 {
  "id": "mod5",
  "short": "5. Netzwerk-WG & Rückblick",
  "title": "Teil E · Hören und sehen, Rückblick (KB S. 24–25 · ÜB S. 99–101)",
  "sub": "Video-Szenen 4 und 5, Rückblick R1–R3, Lernwortschatz",
  "tasks": [
   {
    "id": "kb_13a",
    "source": "KB",
    "badge": "KB 13a",
    "title": "Das Schulprojekt: Ordnen Sie die Sätze den Fotos A–E zu.",
    "instruction": "Betrachten Sie die fünf Standbilder A–E aus Szene 4 und ordnen Sie jedem Satz den passenden Buchstaben zu.",
    "type": "k2items",
    "items": [
     {
      "q": "Luca fragt: Was hast du vor?",
      "ans": "B",
      "opts": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ]
     },
     {
      "q": "Max muss früh am Morgen in die Schule fahren.",
      "ans": "C",
      "opts": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ]
     },
     {
      "q": "Max hat Samen und Pflanzen gekauft.",
      "ans": "A",
      "opts": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ]
     },
     {
      "q": "Luca hilft Max und packt die Sachen ein.",
      "ans": "E",
      "opts": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ]
     },
     {
      "q": "Luca kommt von der Arbeit zurück.",
      "ans": "D",
      "opts": [
       "A",
       "B",
       "C",
       "D",
       "E"
      ]
     }
    ],
    "solutionText": "Luca fragt: Was hast du vor? B · Max muss früh … C · Max hat Samen … gekauft A · Luca hilft Max … E · Luca kommt von der Arbeit zurück D",
    "videoId": "vid_4",
    "options": [
     "A",
     "B",
     "C",
     "D",
     "E"
    ]
   },
   {
    "id": "kb_13b",
    "source": "KB",
    "badge": "KB 13b",
    "title": "Sehen Sie die Szene. Wie kommt Max in die Schule?",
    "instruction": "Kontrollieren Sie Ihre Lösung aus 13a anhand von Szene 4 (Mediathek/Video-Transkript) und beantworten Sie: Wie kommt Max rechtzeitig in die Schule?",
    "type": "k2items",
    "items": [
     {
      "q": "Wie kommt Max in die Schule?",
      "ans": "Er nimmt Lucas Fahrrad.",
      "opts": [
       "Er fährt mit dem Bus.",
       "Er nimmt Lucas Fahrrad.",
       "Luca fährt ihn mit dem Auto.",
       "Er geht zu Fuß."
      ]
     }
    ],
    "solutionText": "Max sitzt müde am Tisch. Luca kommt früh am Morgen von der Arbeit nach Hause. Max hat die Zeit vergessen. Luca hilft ihm. Max fährt mit dem Fahrrad von Luca zur Schule.",
    "videoId": "vid_4"
   },
   {
    "id": "kb_13c",
    "source": "KB",
    "badge": "KB 13c",
    "title": "Zu wem passen die Aussagen 1–10? M (Max) oder L (Luca)?",
    "instruction": "Ordnen Sie alle zehn Aussagen aus Szene 4 dem richtigen Mitbewohner zu: M für Max oder L für Luca.",
    "type": "k2items",
    "items": [
     {
      "q": "1.",
      "ans": "L",
      "opts": [
       "M",
       "L"
      ]
     },
     {
      "q": "2.",
      "ans": "M",
      "opts": [
       "M",
       "L"
      ]
     },
     {
      "q": "3.",
      "ans": "L",
      "opts": [
       "M",
       "L"
      ]
     },
     {
      "q": "4.",
      "ans": "M",
      "opts": [
       "M",
       "L"
      ]
     },
     {
      "q": "5.",
      "ans": "M",
      "opts": [
       "M",
       "L"
      ]
     },
     {
      "q": "6.",
      "ans": "M",
      "opts": [
       "M",
       "L"
      ]
     },
     {
      "q": "7.",
      "ans": "L",
      "opts": [
       "M",
       "L"
      ]
     },
     {
      "q": "8.",
      "ans": "L",
      "opts": [
       "M",
       "L"
      ]
     },
     {
      "q": "9.",
      "ans": "M",
      "opts": [
       "M",
       "L"
      ]
     },
     {
      "q": "10.",
      "ans": "L",
      "opts": [
       "M",
       "L"
      ]
     }
    ],
    "solutionText": "L (Luca): 1, 3, 7, 8, 10\nM (Max): 2, 4, 5, 6, 9",
    "videoId": "vid_4"
   },
   {
    "id": "kb_14a",
    "source": "KB",
    "badge": "KB 14a",
    "title": "In der Schule. Sehen Sie die Szene. Warum wollte Max Lehrer werden? Was wollen die Schüler werden?",
    "instruction": "Lesen/sehen Sie Szene 5 und beantworten Sie die beiden Fragen zum Gespräch im Schulprojekt.",
    "type": "k2items",
    "items": [
     {
      "q": "Warum wollte Max Lehrer werden?",
      "ans": "Er hat ein Freiwilliges Soziales Jahr in einem Hort gemacht und gern mit den Kindern gespielt.",
      "opts": [
       "Er hat ein Freiwilliges Soziales Jahr in einem Hort gemacht und gern mit den Kindern gespielt.",
       "Sein Vater war Lehrer.",
       "Er wollte nie Lehrer werden."
      ]
     },
     {
      "q": "Was wollen die Schüler werden?",
      "ans": "Der Junge will Pilot werden, das Mädchen vielleicht Pilotin.",
      "opts": [
       "Der Junge will Pilot werden, das Mädchen vielleicht Pilotin.",
       "Beide wollen Gärtner werden.",
       "Beide wollen Lehrer werden."
      ]
     }
    ],
    "solutionText": "Max wollte Lehrer werden, weil er ein Freiwilliges Soziales Jahr in einem Hort gemacht und dort gern mit den Kindern gespielt hat. Der Junge will Pilot werden. Das Mädchen will vielleicht Pilotin werden.",
    "videoId": "vid_5"
   },
   {
    "id": "kb_14b",
    "source": "KB",
    "badge": "KB 14b",
    "title": "Ordnen Sie die Gespräche A und B aus Szene 5 in die richtige Reihenfolge (1–5).",
    "instruction": "Nummerieren Sie in Gespräch A und Gespräch B alle fünf Sätze von 1 bis 5.",
    "type": "k2items",
    "items": [
     {
      "q": "A: Ich werde sicher nicht Gärtner …",
      "ans": "4",
      "opts": [
       "1",
       "2",
       "3",
       "4",
       "5"
      ]
     },
     {
      "q": "A: Nimm nicht zu viele Samen …",
      "ans": "1",
      "opts": [
       "1",
       "2",
       "3",
       "4",
       "5"
      ]
     },
     {
      "q": "A: Was willst du denn werden?",
      "ans": "5",
      "opts": [
       "1",
       "2",
       "3",
       "4",
       "5"
      ]
     },
     {
      "q": "A: Und jetzt Erde darüber …",
      "ans": "3",
      "opts": [
       "1",
       "2",
       "3",
       "4",
       "5"
      ]
     },
     {
      "q": "A: Mach ich doch.",
      "ans": "2",
      "opts": [
       "1",
       "2",
       "3",
       "4",
       "5"
      ]
     },
     {
      "q": "B: Ich bin noch gar kein Lehrer …",
      "ans": "3",
      "opts": [
       "1",
       "2",
       "3",
       "4",
       "5"
      ]
     },
     {
      "q": "B: Das machst du gut …",
      "ans": "1",
      "opts": [
       "1",
       "2",
       "3",
       "4",
       "5"
      ]
     },
     {
      "q": "B: Nein. Aber dann habe ich ein FSJ gemacht.",
      "ans": "5",
      "opts": [
       "1",
       "2",
       "3",
       "4",
       "5"
      ]
     },
     {
      "q": "B: Warum bist du nicht unser Biolehrer?",
      "ans": "2",
      "opts": [
       "1",
       "2",
       "3",
       "4",
       "5"
      ]
     },
     {
      "q": "B: Wolltest du schon immer Lehrer werden?",
      "ans": "4",
      "opts": [
       "1",
       "2",
       "3",
       "4",
       "5"
      ]
     }
    ],
    "solutionText": "Gespräch A: 4, 1, 5, 3, 2\nGespräch B: 3, 1, 5, 2, 4",
    "videoId": "vid_5"
   },
   {
    "id": "kb_14c",
    "source": "KB",
    "badge": "KB 14c",
    "title": "Und Sie? Was hat Ihnen in der Schule Spaß gemacht, was nicht? Projekte?",
    "instruction": "Notieren Sie Ihre eigenen Erfahrungen: Was hat Ihnen in der Schule Spaß gemacht, was nicht, und welche Projekte haben Sie gemacht?",
    "type": "writing",
    "items": [],
    "solutionText": "KB 14c Beispiel:\nIn der Schule haben mir die Theater- und Sportprojekte am meisten Spaß gemacht. Nicht so schön fand ich die vielen Tests vor den Ferien. In der 9. Klasse haben wir einen Schulgarten angelegt – das war super.",
    "videoId": "vid_5"
   },
   {
    "id": "ub_r1",
    "source": "ÜB",
    "badge": "ÜB R1",
    "title": "Rückblick R1: Hören Sie das Gespräch von Michael Halber und Nina Wenzel.",
    "instruction": "Hören Sie ÜB 1.16 und ergänzen Sie die Steckbriefe von Michael Halber und Nina Wenzel.",
    "type": "k2items",
    "items": [
     {
      "q": "Michael · Lieblingsfach",
      "ans": "Italienisch"
     },
     {
      "q": "Nina · Lieblingsfach",
      "ans": "Kunst"
     },
     {
      "q": "Michael · nach der Schule",
      "ans": "",
      "free": 6
     },
     {
      "q": "Nina · nach der Schule",
      "ans": "",
      "free": 6
     },
     {
      "q": "Michael · dann",
      "ans": "",
      "free": 6
     },
     {
      "q": "Nina · dann",
      "ans": "",
      "free": 4
     },
     {
      "q": "Michael · jetzt",
      "ans": "",
      "free": 6
     },
     {
      "q": "Nina · jetzt",
      "ans": "",
      "free": 6
     }
    ],
    "solutionText": "Michael Halber: Lieblingsfach: Italienisch · nach der Schule: nach Italien gegangen, Job in einem Hotel · dann: eine Ausbildung zum Hotelmanager · jetzt: arbeitet im Hotel Zentral in Hamburg\nNina Wenzel: Lieblingsfach: Kunst · nach der Schule: im Geschäft von den Eltern angefangen, Ausbildung als Kauffrau · dann: studiert, Lehrerin · jetzt: Lehrerin an der Grundschule in Winterhausen",
    "audioId": "ub_1_16"
   },
   {
    "id": "ub_r2",
    "source": "ÜB",
    "badge": "ÜB R2",
    "title": "Rückblick R2: Berichten Sie über Ihre Schulzeit.",
    "instruction": "Bilden Sie ganze Sätze aus den vier Vorgaben (1–4) über Ihre eigene Schulzeit.",
    "type": "k2items",
    "items": [
     {
      "q": "1. (nicht) gern in die Schule gehen",
      "ans": "",
      "free": 8
     },
     {
      "q": "2. (nicht) sehr früh aufstehen müssen",
      "ans": "",
      "free": 8
     },
     {
      "q": "3. in … (keine) Probleme haben",
      "ans": "",
      "free": 8
     },
     {
      "q": "4. viel/wenig Zeit für … haben",
      "ans": "",
      "free": 8
     }
    ],
    "solutionText": "1. Ich bin (nicht) gern in die Schule gegangen. 2. Ich musste (nicht) sehr früh aufstehen. 3. Ich hatte in Physik/Mathe/… (keine) Probleme. 4. Ich hatte viel/wenig Zeit für mich/Sport/Musik/…",
    "grammarId": "modal_praet"
   },
   {
    "id": "ub_r3",
    "source": "ÜB",
    "badge": "ÜB R3",
    "title": "Rückblick R3: Was ist Ihre Meinung? (4 Aussagen)",
    "instruction": "Lesen Sie die vier Aussagen (1–4) und schreiben Sie zu jeder Aussage Ihre Meinung (zustimmen / ablehnen / begründen).",
    "type": "writing",
    "items": [],
    "solutionText": "Redemittel: Ich finde … gut/schlecht. Das ist meine Meinung. Das stimmt. Genau. Das sehe ich anders. So einfach ist das nicht.",
    "redemittelId": "meinung"
   },
   {
    "id": "ub_lws",
    "source": "ÜB",
    "badge": "ÜB LW",
    "title": "Lernwortschatz: Ergänzen Sie Wörter zu SCHULE, BERUFE und ARBEIT.",
    "instruction": "Ergänzen Sie zu jedem Buchstaben der drei Wörter SCHULE, BERUFE und ARBEIT passende Wörter aus dem Lernwortschatz (ÜB S. 28–29).",
    "type": "k2items",
    "items": [
     {
      "q": "S C H U L E …",
      "ans": "",
      "free": 3
     },
     {
      "q": "B E R U F E …",
      "ans": "",
      "free": 3
     },
     {
      "q": "A R B E I T …",
      "ans": "",
      "free": 3
     }
    ],
    "solutionText": "Beispiele:\nSCHULE: Stundenplan, Chemie, Hauptschule, Unterrichtszeit, Latein, Englischlehrer\nBERUFE: Berufsschule, Erzieher, Realschule, Hotelkaufmann, Fachoberschule, Erfahrung\nARBEIT: Arbeitswelt, Rollstuhl, Berufserfahrung, Erinnerung, Informatik, Theatergruppe"
   }
  ]
 }
];
  const VOCAB_DATA = [
 {
  "id": "schulzeit",
  "thema": "Schule",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Schulzeit (Sg.)",
  "speak": "die Schulzeit",
  "en": "school days / time at school",
  "ar": "وقت المدرسة",
  "ex": "In der Schulzeit konnte ich nachmittags meine Freunde treffen."
 },
 {
  "id": "wahrscheinlich",
  "thema": "die Meinung sagen",
  "aufgabe": "1b",
  "type": "other",
  "de": "wahrscheinlich",
  "speak": "wahrscheinlich",
  "en": "probably",
  "ar": "ربما ، محتمل",
  "ex": "Wahrscheinlich sprechen sie über die Zeit nach der Schule."
 },
 {
  "id": "worueber",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b",
  "type": "other",
  "de": "worüber",
  "speak": "worüber",
  "en": "about what",
  "ar": "عن ماذا ، عن أى شئ",
  "ex": "Worüber sprechen die Leute auf der Party?"
 },
 {
  "id": "altenpfleger",
  "thema": "Berufe",
  "aufgabe": "1c",
  "type": "noun",
  "de": "der Altenpfleger, -",
  "speak": "der Altenpfleger, die Altenpfleger",
  "en": "geriatric nurse / elderly caregiver (male)",
  "ar": "ممرض لكبار السن ، راعى مسنين",
  "ex": "Luis macht eine Ausbildung zum Altenpfleger."
 },
 {
  "id": "altenpflegerin",
  "thema": "Berufe",
  "aufgabe": "1c",
  "type": "noun",
  "de": "die Altenpflegerin, -nen",
  "speak": "die Altenpflegerin, die Altenpflegerinnen",
  "en": "geriatric nurse / elderly caregiver (female)",
  "ar": "ممرضة لكبار السن ، راعية مسنين",
  "ex": "Meine Tante arbeitet als Altenpflegerin."
 },
 {
  "id": "au_pair",
  "thema": "Berufe",
  "aufgabe": "1c",
  "type": "noun",
  "de": "das Au-pair, -s",
  "speak": "das Au-pair, die Au-pairs",
  "en": "au pair",
  "ar": "فتاة تُقِيم عند أُسرة فى بلد أجنبى وتقوم بأعمال المنزل مقابل تعلم لغة هذه البلد والتعرف على ثقافتها",
  "ex": "Nach der Schule war Simone ein Jahr als Au-pair in England."
 },
 {
  "id": "england",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1c",
  "type": "other",
  "de": "England",
  "speak": "England",
  "en": "England",
  "ar": "إنجلترا",
  "ex": "Nach der Schule war Simone ein Jahr als Au-pair in England."
 },
 {
  "id": "grafik",
  "thema": "Universität",
  "aufgabe": "1c",
  "type": "other",
  "de": "Grafik (Sg. ohne Artikel)",
  "speak": "Grafik",
  "en": "graphic design",
  "ar": "الرسم البيانى ، الجرافيك",
  "ex": "Sie hat Grafik an der Universität studiert."
 },
 {
  "id": "grafiker",
  "thema": "Berufe",
  "aufgabe": "1c",
  "type": "noun",
  "de": "der Grafiker, -",
  "speak": "der Grafiker, die Grafiker",
  "en": "graphic designer (male)",
  "ar": "مصمم جرافيك",
  "ex": "Er arbeitet als Grafiker in Augsburg."
 },
 {
  "id": "grafikerin",
  "thema": "Berufe",
  "aufgabe": "1c",
  "type": "noun",
  "de": "die Grafikerin, -nen",
  "speak": "die Grafikerin, die Grafikerinnen",
  "en": "graphic designer (female)",
  "ar": "مصممة جرافيك",
  "ex": "Ayla arbeitet jetzt als Grafikerin bei einer Zeitschrift."
 },
 {
  "id": "hotelkauffrau",
  "thema": "Berufe",
  "aufgabe": "1c",
  "type": "noun",
  "de": "die Hotelkauffrau, -en",
  "speak": "die Hotelkauffrau, die Hotelkauffrauen",
  "en": "hotel management specialist (female)",
  "ar": "موظفة فى الفندق",
  "ex": "Die Ausbildung zur Hotelkauffrau dauert drei Jahre."
 },
 {
  "id": "hotelkaufmann",
  "thema": "Berufe",
  "aufgabe": "1c",
  "type": "noun",
  "de": "der Hotelkaufmann, \"-er",
  "speak": "der Hotelkaufmann, die Hotelkaufmänner",
  "en": "hotel management specialist (male)",
  "ar": "موظف فى الفندق",
  "ex": "Pablo macht jetzt eine Ausbildung zum Hotelkaufmann."
 },
 {
  "id": "informatik",
  "thema": "Schulfächer",
  "aufgabe": "1c",
  "type": "other",
  "de": "Informatik (Sg. ohne Artikel)",
  "speak": "Informatik",
  "en": "computer science / IT",
  "ar": "علم الكمبيوتر ، تقنية المعلومات",
  "ex": "Simone studiert Informatik in Dresden."
 },
 {
  "id": "jobben",
  "thema": "Arbeit und Beruf",
  "aufgabe": "1c",
  "type": "verb",
  "de": "jobben",
  "speak": "jobben",
  "en": "to do odd/part-time jobs",
  "ar": "يعمل بصفة مؤقتة ، يعمل عملا مؤقتا",
  "ex": "Nach der Reise hat Luis zwei Jahre auf Messen gejobbt."
 },
 {
  "id": "krankenschwester",
  "thema": "Berufe",
  "aufgabe": "1c",
  "type": "noun",
  "de": "die Krankenschwester, -n",
  "speak": "die Krankenschwester, die Krankenschwestern",
  "en": "nurse (female)",
  "ar": "الممرضة",
  "ex": "Frida hat eine Ausbildung zur Krankenschwester gemacht."
 },
 {
  "id": "krankenpfleger",
  "thema": "Berufe",
  "aufgabe": "1c",
  "type": "noun",
  "de": "der Krankenpfleger, -",
  "speak": "der Krankenpfleger, die Krankenpfleger",
  "en": "nurse (male)",
  "ex": "Luca arbeitet als Krankenpfleger im Krankenhaus.",
  "ar": "ممرّض",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "medizin",
  "thema": "Universität",
  "aufgabe": "1c",
  "type": "other",
  "de": "Medizin (Sg. ohne Artikel)",
  "speak": "Medizin",
  "en": "medicine (field of study)",
  "ar": "الطب",
  "ex": "Frida studiert jetzt Medizin in Ulm."
 },
 {
  "id": "messe",
  "thema": "Arbeit und Beruf",
  "aufgabe": "1c",
  "type": "noun",
  "de": "die Messe, -n",
  "speak": "die Messe, die Messen",
  "en": "trade fair / expo",
  "ar": "المعرض",
  "ex": "Ich habe zwei Jahre auf Messen gejobbt."
 },
 {
  "id": "steckbrief",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1c",
  "type": "noun",
  "de": "der Steckbrief, -e",
  "speak": "der Steckbrief, die Steckbriefe",
  "en": "profile / fact sheet",
  "ar": "ورقة أو بطاقة بالبيانات الشخصية",
  "ex": "Hören Sie die Gespräche und ergänzen Sie die Steckbriefe."
 },
 {
  "id": "sued",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1c",
  "type": "other",
  "de": "Süd-",
  "speak": "Süd",
  "en": "south / southern (prefix)",
  "ar": "جنوب",
  "ex": "Sie kommt aus Süddeutschland."
 },
 {
  "id": "werbeagentur",
  "thema": "Arbeit und Beruf",
  "aufgabe": "1c",
  "type": "noun",
  "de": "die Werbeagentur, -en",
  "speak": "die Werbeagentur, die Werbeagenturen",
  "en": "advertising agency",
  "ar": "وكالة إعلان ، وكالة إعلانات",
  "ex": "Ayla hat ein Praktikum bei einer Werbeagentur gemacht."
 },
 {
  "id": "abitur",
  "thema": "Schule",
  "aufgabe": "1a ÜB",
  "type": "noun",
  "de": "das Abitur (Sg.)",
  "speak": "das Abitur",
  "en": "Abitur / high school diploma",
  "ar": "إمتحان إتمام الثانوية العامة",
  "ex": "Ich habe 2019 mein Abitur gemacht."
 },
 {
  "id": "auszubildende",
  "thema": "Arbeit und Beruf",
  "aufgabe": "1a ÜB",
  "type": "noun",
  "de": "der/die Auszubildende, -n",
  "speak": "der Auszubildende, die Auszubildende",
  "en": "trainee / apprentice",
  "ar": "شخص تحت التدريب ، المتدرب",
  "ex": "Die Auszubildenden lernen im Betrieb und in der Berufsschule."
 },
 {
  "id": "berufsschule",
  "thema": "Schultypen",
  "aufgabe": "1a ÜB",
  "type": "noun",
  "de": "die Berufsschule, -n",
  "speak": "die Berufsschule, die Berufsschulen",
  "en": "vocational school",
  "ar": "المدرسة المهنية أو الفنية",
  "ex": "Zweimal in der Woche geht man in die Berufsschule."
 },
 {
  "id": "fach",
  "thema": "Schulfächer",
  "aufgabe": "1a ÜB",
  "type": "noun",
  "de": "das Fach, \"-er",
  "speak": "das Fach, die Fächer",
  "en": "school subject",
  "ar": "المادة الدراسية",
  "ex": "In der Hauptschule hatten wir nicht so viele Fächer."
 },
 {
  "id": "klasse",
  "thema": "Schule",
  "aufgabe": "1a ÜB",
  "type": "noun",
  "de": "die Klasse, -n",
  "speak": "die Klasse, die Klassen",
  "en": "class / grade",
  "ar": "الفصل أو الصف الدراسى",
  "ex": "Die Lehrerin steht vor der Klasse."
 },
 {
  "id": "lehre",
  "thema": "Arbeit und Beruf",
  "aufgabe": "1a ÜB",
  "type": "noun",
  "de": "die Lehre, -n",
  "speak": "die Lehre, die Lehren",
  "en": "apprenticeship",
  "ar": "تدريب ، تعليم ، علم",
  "ex": "Darian hat eine Lehre als Bankkaufmann angefangen."
 },
 {
  "id": "schueler",
  "thema": "Schule",
  "aufgabe": "1a ÜB",
  "type": "noun",
  "de": "der Schüler, -",
  "speak": "der Schüler, die Schüler",
  "en": "schoolboy / student",
  "ar": "التلميذ",
  "ex": "Heute dürfen die Schüler am Computer lernen."
 },
 {
  "id": "schuelerin",
  "thema": "Schule",
  "aufgabe": "1a ÜB",
  "type": "noun",
  "de": "die Schülerin, -nen",
  "speak": "die Schülerin, die Schülerinnen",
  "en": "schoolgirl / female student",
  "ar": "التلميذة",
  "ex": "Die Schülerin möchte vielleicht Pilotin werden."
 },
 {
  "id": "vorlesung",
  "thema": "Universität",
  "aufgabe": "1a ÜB",
  "type": "noun",
  "de": "die Vorlesung, -en",
  "speak": "die Vorlesung, die Vorlesungen",
  "en": "university lecture",
  "ar": "المحاضرة",
  "ex": "An der Uni muss man viele Vorlesungen besuchen."
 },
 {
  "id": "zeugnis",
  "thema": "Schule",
  "aufgabe": "1a ÜB",
  "type": "noun",
  "de": "das Zeugnis, -se",
  "speak": "das Zeugnis, die Zeugnisse",
  "en": "report card / certificate",
  "ar": "الشهادة",
  "ex": "Morgen bekommen die Schüler ihr letztes Schulzeugnis."
 },
 {
  "id": "ausschlafen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3a",
  "type": "verb",
  "de": "aus|schlafen, er schläft aus, hat ausgeschlafen",
  "speak": "ausschlafen, er schläft aus, hat ausgeschlafen",
  "en": "to sleep in",
  "ar": "يشبع من النوم ، يأخذ كفايته من النوم",
  "ex": "In den Ferien konnte ich endlich ausschlafen!"
 },
 {
  "id": "cafeteria",
  "thema": "Schule",
  "aufgabe": "3a",
  "type": "noun",
  "de": "die Cafeteria, Cafeterien",
  "speak": "die Cafeteria, die Cafeterien",
  "en": "cafeteria",
  "ar": "الكافيتيريا ، المطعم ، المِقْصف",
  "ex": "Das Essen in der Cafeteria war furchtbar."
 },
 {
  "id": "direktor",
  "thema": "Schule",
  "aufgabe": "3a",
  "type": "noun",
  "de": "der Direktor, Direktoren",
  "speak": "der Direktor, die Direktoren",
  "en": "principal / headmaster (male)",
  "ar": "المدير",
  "ex": "Zum Glück war unser Direktor sehr nett."
 },
 {
  "id": "direktorin",
  "thema": "Schule",
  "aufgabe": "3a",
  "type": "noun",
  "de": "die Direktorin, -nen",
  "speak": "die Direktorin, die Direktorinnen",
  "en": "principal / headmistress (female)",
  "ar": "المديرة",
  "ex": "Die Direktorin begrüßt die neuen Klassen."
 },
 {
  "id": "englischlehrer",
  "thema": "Berufe",
  "aufgabe": "3a",
  "type": "noun",
  "de": "der Englischlehrer, -",
  "speak": "der Englischlehrer, die Englischlehrer",
  "en": "English teacher (male)",
  "ar": "معلم اللغة الإنجليزية",
  "ex": "Mein Englischlehrer hat mit uns Projekte gemacht."
 },
 {
  "id": "englischlehrerin",
  "thema": "Berufe",
  "aufgabe": "3a",
  "type": "noun",
  "de": "die Englischlehrerin, -nen",
  "speak": "die Englischlehrerin, die Englischlehrerinnen",
  "en": "English teacher (female)",
  "ar": "معلمة اللغة الإنجليزية",
  "ex": "Die Englischlehrerin Frau Lindner war sehr streng."
 },
 {
  "id": "erinnerung",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3a",
  "type": "noun",
  "de": "die Erinnerung, -en",
  "speak": "die Erinnerung, die Erinnerungen",
  "en": "memory",
  "ar": "الذكرى ، التذكار",
  "ex": "Ich habe viele lustige Erinnerungen an die Schulzeit."
 },
 {
  "id": "erwachsen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3a",
  "type": "adj",
  "de": "erwachsen",
  "speak": "erwachsen",
  "en": "grown-up / adult",
  "ar": "راشد ، بالغ ، يافع",
  "ex": "Als Kind wollte ich immer schnell erwachsen sein."
 },
 {
  "id": "ferien",
  "thema": "Schule",
  "aufgabe": "3a",
  "type": "noun",
  "de": "die Ferien (Pl.)",
  "speak": "die Ferien",
  "en": "school holidays / vacation",
  "ar": "العطلة ، الإجازة",
  "ex": "Alle paar Wochen waren Ferien."
 },
 {
  "id": "furchtbar",
  "thema": "die Meinung sagen",
  "aufgabe": "3a",
  "type": "adj",
  "de": "furchtbar",
  "speak": "furchtbar",
  "en": "terrible / awful",
  "ar": "فظيع ، مروع ؛ مخيف",
  "ex": "Das Essen in der Schulkantine war furchtbar."
 },
 {
  "id": "hauptsache",
  "thema": "die Meinung sagen",
  "aufgabe": "3a",
  "type": "noun",
  "de": "die Hauptsache, -n",
  "speak": "die Hauptsache",
  "en": "main thing",
  "ar": "الشئ الرئيسى ، الشئ الأهم",
  "ex": "Hauptsache, die Arbeit macht Spaß!"
 },
 {
  "id": "heute",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3a",
  "type": "other",
  "de": "heute",
  "speak": "heute",
  "en": "today / nowadays",
  "ar": "اليوم ، حاليا",
  "ex": "Mit vielen Freunden habe ich heute noch Kontakt."
 },
 {
  "id": "je",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3a",
  "type": "other",
  "de": "je",
  "speak": "je",
  "en": "each / per",
  "ar": "لكل على حدى",
  "ex": "Je zwei Einträge passen zusammen."
 },
 {
  "id": "kontakt",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3a",
  "type": "noun",
  "de": "der Kontakt, -e",
  "speak": "der Kontakt, die Kontakte",
  "en": "contact",
  "ar": "الاتصال ، التواصل",
  "ex": "Meine alten Freunde und ich haben heute noch viel Kontakt."
 },
 {
  "id": "paar",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3a",
  "type": "other",
  "de": "paar",
  "speak": "paar",
  "en": "a few / every few",
  "ar": "بضع ، بعض ، عدة",
  "ex": "Alle paar Wochen hatten wir Ferien."
 },
 {
  "id": "reisebuero",
  "thema": "Arbeit und Beruf",
  "aufgabe": "3a",
  "type": "noun",
  "de": "das Reisebüro, -s",
  "speak": "das Reisebüro, die Reisebüros",
  "en": "travel agency",
  "ar": "مكتب السياحة والسفر",
  "ex": "Emin arbeitet jetzt in einem Reisebüro."
 },
 {
  "id": "riesenspass",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3a",
  "type": "noun",
  "de": "der Riesenspaß (Sg.)",
  "speak": "der Riesenspaß",
  "en": "tons of fun / great fun",
  "ar": "متعة كبيرة",
  "ex": "Ich hatte mit meinen Freunden immer einen Riesenspaß."
 },
 {
  "id": "schulplattform",
  "thema": "Schule",
  "aufgabe": "3a",
  "type": "noun",
  "de": "die Schulplattform, -en",
  "speak": "die Schulplattform, die Schulplattformen",
  "en": "school online platform",
  "ar": "منصة المدرسة",
  "ex": "Lesen Sie die Erinnerungen auf der Schulplattform."
 },
 {
  "id": "sommerferien",
  "thema": "Schule",
  "aufgabe": "3a",
  "type": "noun",
  "de": "die Sommerferien (Pl.)",
  "speak": "die Sommerferien",
  "en": "summer holidays",
  "ar": "الاجازة الصيفية ، العطلة الصيفية",
  "ex": "Wir hatten sechs Wochen Sommerferien!"
 },
 {
  "id": "streng",
  "thema": "Schule",
  "aufgabe": "3a",
  "type": "adj",
  "de": "streng",
  "speak": "streng",
  "en": "strict",
  "ar": "صارم ، قاسى ، متشدد",
  "ex": "Unsere Englischlehrerin war sehr streng."
 },
 {
  "id": "vokabeltest",
  "thema": "Schule",
  "aufgabe": "3a",
  "type": "noun",
  "de": "der Vokabeltest, -s",
  "speak": "der Vokabeltest, die Vokabeltests",
  "en": "vocabulary test",
  "ar": "اختبار المفردات",
  "ex": "Wir mussten dreimal pro Woche einen Vokabeltest schreiben."
 },
 {
  "id": "wenigstens",
  "thema": "die Meinung sagen",
  "aufgabe": "3a",
  "type": "other",
  "de": "wenigstens",
  "speak": "wenigstens",
  "en": "at least",
  "ar": "على الأقل",
  "ex": "An der Uni kann ich wenigstens an zwei Tagen später kommen."
 },
 {
  "id": "witzig",
  "thema": "die Meinung sagen",
  "aufgabe": "3a",
  "type": "adj",
  "de": "witzig",
  "speak": "witzig",
  "en": "funny / witty",
  "ar": "مُضحك ، فكاهى ، خفيف الدم",
  "ex": "Die Partys in der Schulzeit waren immer witzig."
 },
 {
  "id": "wuetend",
  "thema": "die Meinung sagen",
  "aufgabe": "3a",
  "type": "adj",
  "de": "wütend",
  "speak": "wütend",
  "en": "angry / furious",
  "ar": "غاضب ، حانق",
  "ex": "Man durfte keinen Fehler machen, sonst war sie sofort wütend."
 },
 {
  "id": "schuluniform",
  "thema": "Schule",
  "aufgabe": "4a",
  "type": "noun",
  "de": "die Schuluniform, -en",
  "speak": "die Schuluniform, die Schuluniformen",
  "en": "school uniform",
  "ar": "الزى المدرسى",
  "ex": "Musstest du eine Schuluniform tragen?"
 },
 {
  "id": "ehrlich",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4c",
  "type": "adj",
  "de": "ehrlich",
  "speak": "ehrlich",
  "en": "honest / really?",
  "ar": "بصدق ، بإخلاص ، صريح ، صادق",
  "ex": "Ich musste nie Hausaufgaben machen. — Ehrlich?"
 },
 {
  "id": "ueberrascht_sein",
  "thema": "die Meinung sagen",
  "aufgabe": "4c",
  "type": "adj",
  "de": "überrascht sein",
  "speak": "überrascht sein",
  "en": "to be surprised",
  "ar": "متفاجئ ، مندهش",
  "ex": "Mit „Echt?“ zeigt man, dass man überrascht ist."
 },
 {
  "id": "ag",
  "thema": "Schule",
  "aufgabe": "5a",
  "type": "noun",
  "de": "die AG, -s",
  "speak": "die AG, die AGs",
  "en": "school club / extracurricular group",
  "ar": "حصة إضافية لممارسة نشاط اختيارى فى المدرسة",
  "ex": "Ich war nachmittags in der Theater-AG."
 },
 {
  "id": "beitrag",
  "thema": "Schule",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Beitrag, \"-e",
  "speak": "der Beitrag, die Beiträge",
  "en": "post / article / contribution",
  "ar": "مقال ، منشور ؛ مساهمة",
  "ex": "Auf der Schulplattform gibt es viele Beiträge über die Schulzeit."
 },
 {
  "id": "klassenfahrt",
  "thema": "Schule",
  "aufgabe": "5a",
  "type": "noun",
  "de": "die Klassenfahrt, -en",
  "speak": "die Klassenfahrt, die Klassenfahrten",
  "en": "class trip / school excursion",
  "ar": "الرحلة المدرسية",
  "ex": "Die Klassenfahrt nach Berlin hat viel Spaß gemacht."
 },
 {
  "id": "schulkleidung",
  "thema": "Schule",
  "aufgabe": "5a",
  "type": "noun",
  "de": "die Schulkleidung (Sg.)",
  "speak": "die Schulkleidung",
  "en": "school clothing / dress code",
  "ar": "الملابس المدرسية",
  "ex": "Ich konnte meine Schulkleidung selbst wählen."
 },
 {
  "id": "schulweg",
  "thema": "Schule",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Schulweg, -e",
  "speak": "der Schulweg, die Schulwege",
  "en": "way to school",
  "ar": "الطريق إلى المدرسة ، طريق المدرسة",
  "ex": "Auf dem Schulweg sind wir immer mit dem Fahrrad gefahren."
 },
 {
  "id": "theatergruppe",
  "thema": "Schule",
  "aufgabe": "5a",
  "type": "noun",
  "de": "die Theatergruppe, -n",
  "speak": "die Theatergruppe, die Theatergruppen",
  "en": "drama club / theater group",
  "ar": "الفرقة المسرحية",
  "ex": "Ich war in der Theatergruppe, das war super."
 },
 {
  "id": "so",
  "thema": "die Meinung sagen",
  "aufgabe": "5b",
  "type": "other",
  "de": "so",
  "speak": "so",
  "en": "so / like that",
  "ar": "كذا ، كذلك ؛ جدا",
  "ex": "Das war bei mir auch so."
 },
 {
  "id": "ueberraschen",
  "thema": "die Meinung sagen",
  "aufgabe": "5b",
  "type": "verb",
  "de": "überraschen",
  "speak": "überraschen",
  "en": "to surprise",
  "ar": "يفاجئ",
  "ex": "Das überrascht mich, weil ich es ganz anders kenne."
 },
 {
  "id": "betonen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6a",
  "type": "verb",
  "de": "betonen",
  "speak": "betonen",
  "en": "to stress / to emphasize",
  "ar": "يؤكد على ، يركز على ، يبرز",
  "ex": "Welches Wort betont man im Satz?"
 },
 {
  "id": "behinderung",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Behinderung, -en",
  "speak": "die Behinderung, die Behinderungen",
  "en": "disability",
  "ar": "الإعاقة ، الإعاقة الجسدية",
  "ex": "Im FSJ betreut man oft Menschen mit Behinderung."
 },
 {
  "id": "vorlesung_besuchen",
  "thema": "Universität",
  "aufgabe": "7a",
  "type": "verb",
  "de": "besuchen (eine Vorlesung besuchen)",
  "speak": "eine Vorlesung besuchen",
  "en": "to attend (a lecture)",
  "ar": "يحضر ، يزور ، يلتحق ب",
  "ex": "Studenten besuchen Vorlesungen und lernen in der Bibliothek."
 },
 {
  "id": "freiwillig",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7a",
  "type": "adj",
  "de": "freiwillig",
  "speak": "freiwillig",
  "en": "voluntary",
  "ar": "تطوعى ، متطوع ؛ اختيارى",
  "ex": "Sara macht ein Freiwilliges Soziales Jahr (FSJ)."
 },
 {
  "id": "gaertner",
  "thema": "Berufe",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Gärtner, -",
  "speak": "der Gärtner, die Gärtner",
  "en": "gardener (male)",
  "ar": "بستانى ، يعمل كجناينى",
  "ex": "Ich werde sicher nicht Gärtner!"
 },
 {
  "id": "gaertnerin",
  "thema": "Berufe",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Gärtnerin, -nen",
  "speak": "die Gärtnerin, die Gärtnerinnen",
  "en": "gardener (female)",
  "ar": "بستانية ، تعمل كجناينية",
  "ex": "Maike macht eine Ausbildung zur Gärtnerin."
 },
 {
  "id": "handwerk",
  "thema": "Arbeit und Beruf",
  "aufgabe": "7a",
  "type": "noun",
  "de": "das Handwerk, -e",
  "speak": "das Handwerk",
  "en": "craft / trade",
  "ar": "الحرفة اليدوية ، العمل اليدوى",
  "ex": "Bei einer Lehre lernt man ein Handwerk."
 },
 {
  "id": "jura",
  "thema": "Universität",
  "aufgabe": "7a",
  "type": "other",
  "de": "Jura (Sg. ohne Artikel)",
  "speak": "Jura",
  "en": "law (field of study)",
  "ar": "الحقوق ، القانون",
  "ex": "Vida studiert Internationales Recht, also Jura."
 },
 {
  "id": "rollstuhl",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Rollstuhl, \"-e",
  "speak": "der Rollstuhl, die Rollstühle",
  "en": "wheelchair",
  "ar": "كرسى متحرك ، كرسى بعجل",
  "ex": "Tatjana ist 12 Jahre alt und sitzt im Rollstuhl."
 },
 {
  "id": "schulabschluss",
  "thema": "Schule",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Schulabschluss, \"-e",
  "speak": "der Schulabschluss, die Schulabschlüsse",
  "en": "school-leaving qualification",
  "ar": "شهادة إتمام مرحلة مدرسية، المؤهل الدراسى",
  "ex": "Was kann man nach dem Schulabschluss machen?"
 },
 {
  "id": "sozial",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7a",
  "type": "adj",
  "de": "sozial",
  "speak": "sozial",
  "en": "social",
  "ar": "إجتماعى",
  "ex": "Im FSJ ist man sozial aktiv und hilft anderen Menschen."
 },
 {
  "id": "weiter",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7c",
  "type": "other",
  "de": "weiter",
  "speak": "weiter",
  "en": "further / continue / still",
  "ar": "واصل ، مستمر ؛ على هذا المنوال ، هكذا",
  "ex": "Nach der Schule wollte sie nicht weiter bei ihren Eltern wohnen."
 },
 {
  "id": "ablehnen",
  "thema": "die Meinung sagen",
  "aufgabe": "8c",
  "type": "verb",
  "de": "ab|lehnen",
  "speak": "ablehnen",
  "en": "to reject / disagree",
  "ar": "يرفض ، يأبى ، يستنكر",
  "ex": "Mit „Das sehe ich anders“ kann man eine Meinung ablehnen."
 },
 {
  "id": "meinung",
  "thema": "die Meinung sagen",
  "aufgabe": "8c",
  "type": "noun",
  "de": "die Meinung, -en",
  "speak": "die Meinung, die Meinungen",
  "en": "opinion",
  "ar": "الرأى",
  "ex": "Das ist meine Meinung!"
 },
 {
  "id": "schlecht",
  "thema": "die Meinung sagen",
  "aufgabe": "8c",
  "type": "adj",
  "de": "schlecht",
  "speak": "schlecht",
  "en": "bad",
  "ar": "سيِّئ ، ردئ",
  "ex": "Ich finde die Idee gar nicht schlecht."
 },
 {
  "id": "sehen",
  "thema": "die Meinung sagen",
  "aufgabe": "8c",
  "type": "verb",
  "de": "sehen, er sieht, hat gesehen",
  "speak": "sehen, er sieht, hat gesehen",
  "en": "to see / to view (an opinion)",
  "ar": "يرى ، يشاهد",
  "ex": "Das sehe ich anders."
 },
 {
  "id": "zustimmen",
  "thema": "die Meinung sagen",
  "aufgabe": "8c",
  "type": "verb",
  "de": "zu|stimmen",
  "speak": "zustimmen",
  "en": "to agree",
  "ar": "يوافق على ، يرتضى",
  "ex": "Stimmen Sie dem Vorschlag zu oder lehnen Sie ihn ab?"
 },
 {
  "id": "abschluss",
  "thema": "Schule",
  "aufgabe": "9a",
  "type": "noun",
  "de": "der Abschluss, \"-e",
  "speak": "der Abschluss, die Abschlüsse",
  "en": "graduation / qualification / degree",
  "ar": "شهادة دراسية ؛ اِنْتِهاء",
  "ex": "Nach dem Abschluss möchte sie eine Weltreise machen."
 },
 {
  "id": "berufserfahrung",
  "thema": "Arbeit und Beruf",
  "aufgabe": "9a",
  "type": "noun",
  "de": "die Berufserfahrung (Sg.)",
  "speak": "die Berufserfahrung",
  "en": "work experience",
  "ar": "الخبرة الوظيفية",
  "ex": "Bei einer Ausbildung bekommt man schnell Berufserfahrung."
 },
 {
  "id": "erfahrung",
  "thema": "Arbeit und Beruf",
  "aufgabe": "9a",
  "type": "noun",
  "de": "die Erfahrung, -en",
  "speak": "die Erfahrung, die Erfahrungen",
  "en": "experience",
  "ar": "الخِبْرة",
  "ex": "Für Sara ist die soziale Arbeit eine tolle Erfahrung."
 },
 {
  "id": "erholung",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "die Erholung (Sg.)",
  "speak": "die Erholung",
  "en": "rest / relaxation / recovery",
  "ar": "الراحة ، الاستجمام ، الترفيه",
  "ex": "Eine Pause nach der Schule sorgt für Erholung."
 },
 {
  "id": "nuetzlich",
  "thema": "die Meinung sagen",
  "aufgabe": "9a",
  "type": "adj",
  "de": "nützlich",
  "speak": "nützlich",
  "en": "useful",
  "ar": "مفيد ، نافع",
  "ex": "Sprachkenntnisse sind für den Beruf später nützlich."
 },
 {
  "id": "unabhaengig",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9a",
  "type": "adj",
  "de": "unabhängig",
  "speak": "unabhängig",
  "en": "independent",
  "ar": "مستقل ، غير تابع",
  "ex": "Nach dem Studium bin ich von meinen Eltern unabhängig."
 },
 {
  "id": "verlieren",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9a",
  "type": "verb",
  "de": "verlieren, er verliert, hat verloren",
  "speak": "verlieren, er verliert, hat verloren",
  "en": "to lose",
  "ar": "يضيع ، يخسر ، يفقد",
  "ex": "Fabian möchte nach der Schule keine Zeit verlieren."
 },
 {
  "id": "weltreise",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "die Weltreise, -n",
  "speak": "die Weltreise, die Weltreisen",
  "en": "trip around the world",
  "ar": "رحلة أو جولة حول العالم",
  "ex": "Manche machen nach dem Abitur eine Weltreise für ein Jahr."
 },
 {
  "id": "ueben",
  "thema": "Schule",
  "aufgabe": "9b",
  "type": "verb",
  "de": "üben",
  "speak": "üben",
  "en": "to practice",
  "ar": "يتدرب ، يتمرن على",
  "ex": "Wir üben heute die Aussprache."
 },
 {
  "id": "zum_beispiel",
  "thema": "die Meinung sagen",
  "aufgabe": "10a",
  "type": "other",
  "de": "zum Beispiel",
  "speak": "zum Beispiel",
  "en": "for example",
  "ar": "على سبيل المثال",
  "ex": "Man kann dort zum Beispiel Biologie studieren."
 },
 {
  "id": "bundesland",
  "thema": "Schultypen",
  "aufgabe": "11a",
  "type": "noun",
  "de": "das Bundesland, \"-er",
  "speak": "das Bundesland, die Bundesländer",
  "en": "federal state",
  "ar": "الولاية الاتحادية",
  "ex": "Hessen ist ein Bundesland in Deutschland."
 },
 {
  "id": "fachoberschule",
  "thema": "Schultypen",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Fachoberschule, -n",
  "speak": "die Fachoberschule, die Fachoberschulen",
  "en": "technical/vocational upper secondary school",
  "ar": "المدرسة الثانوية التقنية ، المدرسة المهنية العليا",
  "ex": "Mit dem Realschulabschluss kann man die Fachoberschule besuchen."
 },
 {
  "id": "gesamtschule",
  "thema": "Schultypen",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Gesamtschule, -n",
  "speak": "die Gesamtschule, die Gesamtschulen",
  "en": "comprehensive school",
  "ar": "المدرسة الشاملة",
  "ex": "An der Gesamtschule kann man alle Abschlüsse machen."
 },
 {
  "id": "grafik_diagramm",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Grafik, -en",
  "speak": "die Grafik, die Grafiken",
  "en": "chart / diagram / graphic",
  "ar": "الرسم البيانى ، الجرافيك",
  "ex": "Sehen Sie die Grafik zum Schulsystem in Hessen an."
 },
 {
  "id": "grundschule",
  "thema": "Schultypen",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Grundschule, -n",
  "speak": "die Grundschule, die Grundschulen",
  "en": "elementary / primary school",
  "ar": "المدرسة الإبتدائية",
  "ex": "Die Grundschule dauert vier Jahre."
 },
 {
  "id": "gymnasium",
  "thema": "Schultypen",
  "aufgabe": "11a",
  "type": "noun",
  "de": "das Gymnasium, Gymnasien",
  "speak": "das Gymnasium, die Gymnasien",
  "en": "academic secondary school (Abitur track)",
  "ar": "المدرسة الثانوية",
  "ex": "Defne war acht Jahre im Gymnasium."
 },
 {
  "id": "hauptschulabschluss",
  "thema": "Schultypen",
  "aufgabe": "11a",
  "type": "noun",
  "de": "der Hauptschulabschluss, \"-e",
  "speak": "der Hauptschulabschluss",
  "en": "Hauptschule leaving certificate",
  "ar": "شهادة إتمام المدرسة الأساسية",
  "ex": "An der Hauptschule macht man den Hauptschulabschluss."
 },
 {
  "id": "hauptschule",
  "thema": "Schultypen",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Hauptschule, -n",
  "speak": "die Hauptschule, die Hauptschulen",
  "en": "lower secondary school (grades 5–9)",
  "ar": "المدرسة الأساسية",
  "ex": "Vanessa war fünf Jahre in der Hauptschule."
 },
 {
  "id": "realschulabschluss",
  "thema": "Schultypen",
  "aufgabe": "11a",
  "type": "noun",
  "de": "der Realschulabschluss, \"-e",
  "speak": "der Realschulabschluss",
  "en": "Realschule leaving certificate",
  "ar": "شهادة إتمام المدرسة المتوسطة",
  "ex": "Für meine Lehre war der Realschulabschluss perfekt."
 },
 {
  "id": "realschule",
  "thema": "Schultypen",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Realschule, -n",
  "speak": "die Realschule, die Realschulen",
  "en": "intermediate secondary school (grades 5–10)",
  "ar": "المدرسة المتوسطة",
  "ex": "Sebastian war sechs Jahre in der Realschule."
 },
 {
  "id": "schulsystem",
  "thema": "Schultypen",
  "aufgabe": "11a",
  "type": "noun",
  "de": "das Schulsystem, -e",
  "speak": "das Schulsystem, die Schulsysteme",
  "en": "school system",
  "ar": "نظام التعليم المدرسى",
  "ex": "In Deutschland ist das Schulsystem in jedem Bundesland etwas anders."
 },
 {
  "id": "schultyp",
  "thema": "Schultypen",
  "aufgabe": "11a",
  "type": "noun",
  "de": "der Schultyp, -en",
  "speak": "der Schultyp, die Schultypen",
  "en": "school type",
  "ar": "نوع المدرسة",
  "ex": "Welche Schultypen gibt es in Hessen?"
 },
 {
  "id": "chemie",
  "thema": "Schulfächer",
  "aufgabe": "11a ÜB",
  "type": "other",
  "de": "Chemie (Sg. ohne Artikel)",
  "speak": "Chemie",
  "en": "chemistry",
  "ar": "الكيمياء ، مادة الكيمياء",
  "ex": "Physik, Chemie und Biologie waren meine Lieblingsfächer."
 },
 {
  "id": "geografie",
  "thema": "Schulfächer",
  "aufgabe": "11a ÜB",
  "type": "other",
  "de": "Geografie (Sg. ohne Artikel)",
  "speak": "Geografie",
  "en": "geography",
  "ar": "الجغرافيا ، مادة الجغرافيا",
  "ex": "In Geografie lernen wir viel über andere Länder."
 },
 {
  "id": "geschichte",
  "thema": "Schulfächer",
  "aufgabe": "11a ÜB",
  "type": "other",
  "de": "Geschichte (Sg. ohne Artikel)",
  "speak": "Geschichte",
  "en": "history",
  "ar": "التاريخ ، مادة التاريخ",
  "ex": "Mein Lieblingsfach in der Schule war Geschichte."
 },
 {
  "id": "kunst",
  "thema": "Schulfächer",
  "aufgabe": "11a ÜB",
  "type": "other",
  "de": "Kunsterziehung (Sg. ohne Artikel)",
  "speak": "Kunsterziehung",
  "en": "art education (subject)",
  "ar": "التربية الفنية",
  "ex": "Nina war in der Schule super in Kunst."
 },
 {
  "id": "latein",
  "thema": "Schulfächer",
  "aufgabe": "11a ÜB",
  "type": "other",
  "de": "Latein (Sg. ohne Artikel)",
  "speak": "Latein",
  "en": "Latin",
  "ar": "اللغة اللاتينية ، اللاتينى",
  "ex": "In meiner Schule konnte man Latein wählen."
 },
 {
  "id": "mathe",
  "thema": "Schulfächer",
  "aufgabe": "11a ÜB",
  "type": "other",
  "de": "Mathe (Sg. ohne Artikel)",
  "speak": "Mathe",
  "en": "math (subject)",
  "ar": "مادة الرياضيات",
  "ex": "Mathe war für Sebastian ziemlich schwer."
 },
 {
  "id": "physik",
  "thema": "Schulfächer",
  "aufgabe": "11a ÜB",
  "type": "other",
  "de": "Physik (Sg. ohne Artikel)",
  "speak": "Physik",
  "en": "physics",
  "ar": "الفيزياء ، مادة الفيزياء",
  "ex": "Physik und Musik waren meine Lieblingsfächer."
 },
 {
  "id": "schulfach",
  "thema": "Schulfächer",
  "aufgabe": "11a ÜB",
  "type": "noun",
  "de": "das Schulfach, \"-er",
  "speak": "das Schulfach, die Schulfächer",
  "en": "school subject",
  "ar": "المادة الدراسية",
  "ex": "Welches Schulfach hat dir am besten gefallen?"
 },
 {
  "id": "sozialkunde",
  "thema": "Schulfächer",
  "aufgabe": "11a ÜB",
  "type": "other",
  "de": "Sozialkunde (Sg. ohne Artikel)",
  "speak": "Sozialkunde",
  "en": "social studies / civics",
  "ar": "الدراسات الإجتماعية",
  "ex": "In Sozialkunde diskutieren wir über Politik."
 },
 {
  "id": "wirtschaft",
  "thema": "Schulfächer",
  "aufgabe": "11a ÜB",
  "type": "other",
  "de": "Wirtschaft (Sg. ohne Artikel)",
  "speak": "Wirtschaft",
  "en": "economics / business",
  "ar": "الإقتصاد ، مادة الإقتصاد",
  "ex": "Man kann an der Uni Wirtschaft und Geschichte studieren."
 },
 {
  "id": "arbeitswelt",
  "thema": "Arbeit und Beruf",
  "aufgabe": "11b",
  "type": "noun",
  "de": "die Arbeitswelt (Sg.)",
  "speak": "die Arbeitswelt",
  "en": "world of work",
  "ar": "مادة متخصصة فى سوق العمل",
  "ex": "In der Hauptschule war die Vorbereitung auf die Arbeitswelt wichtig."
 },
 {
  "id": "arzthelfer",
  "thema": "Berufe",
  "aufgabe": "11b",
  "type": "noun",
  "de": "der Arzthelfer, -",
  "speak": "der Arzthelfer, die Arzthelfer",
  "en": "medical assistant (male)",
  "ar": "مساعد الطبيب",
  "ex": "Der Arzthelfer arbeitet in einer großen Praxis."
 },
 {
  "id": "arzthelferin",
  "thema": "Berufe",
  "aufgabe": "11b",
  "type": "noun",
  "de": "die Arzthelferin, -nen",
  "speak": "die Arzthelferin, die Arzthelferinnen",
  "en": "medical assistant (female)",
  "ar": "مساعدة الطبيب",
  "ex": "Vanessa kann bald als Arzthelferin bleiben."
 },
 {
  "id": "arztpraxis",
  "thema": "Arbeit und Beruf",
  "aufgabe": "11b",
  "type": "noun",
  "de": "die Arztpraxis, Arztpraxen",
  "speak": "die Arztpraxis, die Arztpraxen",
  "en": "doctor's office / medical practice",
  "ar": "عيادة الطبيب",
  "ex": "Vanessa macht eine Ausbildung in einer Arztpraxis."
 },
 {
  "id": "azubi",
  "thema": "Arbeit und Beruf",
  "aufgabe": "11b",
  "type": "noun",
  "de": "der Azubi, -s",
  "speak": "der Azubi, die Azubis",
  "en": "apprentice / trainee (colloq.)",
  "ar": "شخص تحت التدريب ، المتدرب",
  "ex": "Seit dem Hauptschulabschluss bin ich Azubi in einer Arztpraxis."
 },
 {
  "id": "berufsleben",
  "thema": "Arbeit und Beruf",
  "aufgabe": "11b",
  "type": "noun",
  "de": "das Berufsleben (Sg.)",
  "speak": "das Berufsleben",
  "en": "professional life / working life",
  "ar": "الحياة الوظيفية ، الحياة المهنية",
  "ex": "Defne möchte nach dem Abitur erst mal das Berufsleben kennenlernen."
 },
 {
  "id": "dauer",
  "thema": "Schule",
  "aufgabe": "11b",
  "type": "noun",
  "de": "die Dauer (Sg.)",
  "speak": "die Dauer",
  "en": "duration / length",
  "ar": "المدة ، الفترة ، الاستمرار",
  "ex": "Die Dauer der Realschule beträgt sechs Jahre."
 },
 {
  "id": "erst_mal",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11b",
  "type": "other",
  "de": "erst mal",
  "speak": "erst mal",
  "en": "for now / first of all",
  "ar": "فى بادئ الأمر، أولاً ، بداية",
  "ex": "Nach dem Abitur habe ich erst mal drei Monate frei."
 },
 {
  "id": "fremdsprache",
  "thema": "Schule",
  "aufgabe": "11b",
  "type": "noun",
  "de": "die Fremdsprache, -n",
  "speak": "die Fremdsprache, die Fremdsprachen",
  "en": "foreign language",
  "ar": "اللغة الأجنبية",
  "ex": "Welche Fremdsprache hast du in der Schule gelernt?"
 },
 {
  "id": "lieblings",
  "thema": "Schulfächer",
  "aufgabe": "11b",
  "type": "other",
  "de": "Lieblings-",
  "speak": "mein Lieblingsfach",
  "en": "favorite (prefix)",
  "ar": "مفضل ، محبب",
  "ex": "Mein Lieblingsfach in der Schule war Geschichte."
 },
 {
  "id": "vorbereitung",
  "thema": "Schule",
  "aufgabe": "11b",
  "type": "noun",
  "de": "die Vorbereitung, -en",
  "speak": "die Vorbereitung, die Vorbereitungen",
  "en": "preparation",
  "ar": "الإعداد ، التجهيز",
  "ex": "Projekte sind eine gute Vorbereitung auf die Arbeitswelt."
 },
 {
  "id": "ziemlich",
  "thema": "die Meinung sagen",
  "aufgabe": "11b",
  "type": "other",
  "de": "ziemlich",
  "speak": "ziemlich",
  "en": "quite / fairly / pretty",
  "ar": "نوعا ما ، إلى حد ما",
  "ex": "Mathe war für mich ziemlich schwer."
 },
 {
  "id": "gemeinsamkeit",
  "thema": "die Meinung sagen",
  "aufgabe": "11d",
  "type": "noun",
  "de": "die Gemeinsamkeit, -en",
  "speak": "die Gemeinsamkeit, die Gemeinsamkeiten",
  "en": "commonality / similarity",
  "ar": "الشئ المشترك",
  "ex": "Welche Gemeinsamkeiten gibt es bei den Schulsystemen?"
 },
 {
  "id": "unterschied",
  "thema": "die Meinung sagen",
  "aufgabe": "11d",
  "type": "noun",
  "de": "der Unterschied, -e",
  "speak": "der Unterschied, die Unterschiede",
  "en": "difference",
  "ar": "الفرق ، الإختلاف",
  "ex": "Zwischen Hauptschule und Gymnasium gibt es große Unterschiede."
 },
 {
  "id": "klassenzimmer",
  "thema": "Schule",
  "aufgabe": "12a",
  "type": "noun",
  "de": "das Klassenzimmer, -",
  "speak": "das Klassenzimmer, die Klassenzimmer",
  "en": "classroom",
  "ar": "غرفة الفصل ، غرفة الدراسة",
  "ex": "In unserer Traumschule sind die Klassenzimmer groß und hell."
 },
 {
  "id": "stundenplan",
  "thema": "Schule",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Stundenplan, \"-e",
  "speak": "der Stundenplan, die Stundenpläne",
  "en": "timetable / schedule",
  "ar": "جدول الحصص",
  "ex": "Auf meinem Stundenplan steht montags Biologie."
 },
 {
  "id": "traum",
  "thema": "Schule",
  "aufgabe": "12a",
  "type": "other",
  "de": "Traum-",
  "speak": "die Traumschule",
  "en": "dream (prefix)",
  "ar": "الحُلم",
  "ex": "In unserer Traumschule sind die Klassenzimmer groß und hell."
 },
 {
  "id": "unterrichtszeit",
  "thema": "Schule",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Unterrichtszeit, -en",
  "speak": "die Unterrichtszeit, die Unterrichtszeiten",
  "en": "lesson time / school hours",
  "ar": "وقت التدريس",
  "ex": "In unserer Traumschule beginnen die Unterrichtszeiten später."
 }
];
  const PAGE_MAP = {"kb_1a": 16, "kb_1b": 16, "kb_1c": 16, "kb_1c_2": 17, "kb_1d": 17, "kb_2": 17, "kb_3a": 18, "kb_3b": 18, "kb_3c": 18, "kb_4a": 19, "kb_4b_c": 19, "kb_5a": 19, "kb_5b": 19, "kb_6a": 19, "kb_6b": 19, "kb_7a": 20, "kb_7b": 20, "kb_7c": 20, "kb_7d": 20, "kb_7e": 20, "kb_8a": 21, "kb_8b": 21, "kb_8c": 21, "kb_9a_b": 21, "kb_10a_b": 21, "kb_11a": 22, "kb_11b_c": 22, "kb_11c": 23, "kb_11d": 23, "kb_12a_b": 23, "kb_13a": 24, "kb_13b": 24, "kb_13c": 24, "kb_14a": 24, "kb_14b": 24, "kb_14c": 24, "ub_1a": 90, "ub_1b": 90, "ub_1c": 90, "ub_2": 91, "ub_3a_b": 91, "ub_3c": 91, "ub_3d": 91, "ub_3e": 92, "ub_3f": 92, "ub_4a": 92, "ub_4b": 93, "ub_4c": 93, "ub_5": 93, "ub_6": 93, "ub_7a": 94, "ub_7b": 94, "ub_7c": 94, "ub_7d": 95, "ub_7e": 95, "ub_7f": 95, "ub_8a": 95, "ub_8b": 96, "ub_9": 96, "ub_10": 96, "ub_11a": 97, "ub_11b": 97, "ub_11c": 97, "ub_11d": 98, "ub_12a": 98, "ub_12b": 98, "ub_r1": 99, "ub_r2": 99, "ub_r3": 99, "ub_lws": 101};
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
  "page": 16,
  "word": "sechzehn",
  "side": "even",
  "topic": "Auftakt: Nach der Schulzeit",
  "tasks": [
   "kb_1a",
   "kb_1b",
   "kb_1c"
  ],
  "img": "assets/kap2_v2/pages/kb16.webp"
 },
 {
  "page": 17,
  "word": "siebzehn",
  "side": "odd",
  "topic": "Auftakt",
  "tasks": [
   "kb_1c_2",
   "kb_1d",
   "kb_2"
  ],
  "img": "assets/kap2_v2/pages/kb17.webp"
 },
 {
  "page": 18,
  "word": "achtzehn",
  "side": "even",
  "topic": "Erinnerungen an die Schule",
  "tasks": [
   "kb_3a",
   "kb_3b",
   "kb_3c"
  ],
  "img": "assets/kap2_v2/pages/kb18.webp"
 },
 {
  "page": 19,
  "word": "neunzehn",
  "side": "odd",
  "topic": "über die Schulzeit sprechen",
  "tasks": [
   "kb_4a",
   "kb_4b_c",
   "kb_5a",
   "kb_5b",
   "kb_6a",
   "kb_6b"
  ],
  "img": "assets/kap2_v2/pages/kb19.webp"
 },
 {
  "page": 20,
  "word": "zwanzig",
  "side": "even",
  "topic": "eine Radiosendung verstehen",
  "tasks": [
   "kb_7a",
   "kb_7b",
   "kb_7c",
   "kb_7d",
   "kb_7e"
  ],
  "img": "assets/kap2_v2/pages/kb20.webp"
 },
 {
  "page": 21,
  "word": "einundzwanzig",
  "side": "odd",
  "topic": "Meinung sagen, präsentieren",
  "tasks": [
   "kb_8a",
   "kb_8b",
   "kb_8c",
   "kb_9a_b",
   "kb_10a_b"
  ],
  "img": "assets/kap2_v2/pages/kb21.webp"
 },
 {
  "page": 22,
  "word": "zweiundzwanzig",
  "side": "even",
  "topic": "das Schulsystem",
  "tasks": [
   "kb_11a",
   "kb_11b_c"
  ],
  "img": "assets/kap2_v2/pages/kb22.webp"
 },
 {
  "page": 23,
  "word": "dreiundzwanzig",
  "side": "odd",
  "topic": "Schultypen, Traumschule",
  "tasks": [
   "kb_11c",
   "kb_11d",
   "kb_12a_b"
  ],
  "img": "assets/kap2_v2/pages/kb23.webp"
 },
 {
  "page": 24,
  "word": "vierundzwanzig",
  "side": "even",
  "topic": "Hören und sehen: die Netzwerk-WG",
  "tasks": [
   "kb_13a",
   "kb_13b",
   "kb_13c",
   "kb_14a",
   "kb_14b",
   "kb_14c"
  ],
  "img": "assets/kap2_v2/pages/kb24.webp"
 },
 {
  "page": 25,
  "word": "fünfundzwanzig",
  "side": "odd",
  "topic": "Kurz und klar",
  "tasks": [],
  "img": "assets/kap2_v2/pages/kb25.webp"
 }
];
  const ubPages = [
 {
  "page": 90,
  "word": "neunzig",
  "side": "even",
  "topic": "nach der Schule",
  "tasks": [
   "ub_1a",
   "ub_1b",
   "ub_1c"
  ],
  "img": "assets/kap2_v2/pages/ub90.webp"
 },
 {
  "page": 91,
  "word": "einundneunzig",
  "side": "odd",
  "topic": "Erinnerungen an die Schule",
  "tasks": [
   "ub_2",
   "ub_3a_b",
   "ub_3c",
   "ub_3d"
  ],
  "img": "assets/kap2_v2/pages/ub91.webp"
 },
 {
  "page": 92,
  "word": "zweiundneunzig",
  "side": "even",
  "topic": "Modalverben im Präteritum",
  "tasks": [
   "ub_3e",
   "ub_3f",
   "ub_4a"
  ],
  "img": "assets/kap2_v2/pages/ub92.webp"
 },
 {
  "page": 93,
  "word": "dreiundneunzig",
  "side": "odd",
  "topic": "Modalverben im Präteritum",
  "tasks": [
   "ub_4b",
   "ub_4c",
   "ub_5",
   "ub_6"
  ],
  "img": "assets/kap2_v2/pages/ub93.webp"
 },
 {
  "page": 94,
  "word": "vierundneunzig",
  "side": "even",
  "topic": "Ausbildung, Artikelwörter im Dativ",
  "tasks": [
   "ub_7a",
   "ub_7b",
   "ub_7c"
  ],
  "img": "assets/kap2_v2/pages/ub94.webp"
 },
 {
  "page": 95,
  "word": "fünfundneunzig",
  "side": "odd",
  "topic": "Artikelformen, Meinung sagen",
  "tasks": [
   "ub_7d",
   "ub_7e",
   "ub_7f",
   "ub_8a"
  ],
  "img": "assets/kap2_v2/pages/ub95.webp"
 },
 {
  "page": 96,
  "word": "sechsundneunzig",
  "side": "even",
  "topic": "Meinung sagen, Studium in Deutschland",
  "tasks": [
   "ub_8b",
   "ub_9",
   "ub_10"
  ],
  "img": "assets/kap2_v2/pages/ub96.webp"
 },
 {
  "page": 97,
  "word": "siebenundneunzig",
  "side": "odd",
  "topic": "Schulfächer, der letzte Schultag",
  "tasks": [
   "ub_11a",
   "ub_11b",
   "ub_11c"
  ],
  "img": "assets/kap2_v2/pages/ub97.webp"
 },
 {
  "page": 98,
  "word": "achtundneunzig",
  "side": "even",
  "topic": "Schulzeit, ein Zeitungsartikel",
  "tasks": [
   "ub_11d",
   "ub_12a",
   "ub_12b"
  ],
  "img": "assets/kap2_v2/pages/ub98.webp"
 },
 {
  "page": 99,
  "word": "neunundneunzig",
  "side": "odd",
  "topic": "Rückblick",
  "tasks": [
   "ub_r1",
   "ub_r2",
   "ub_r3"
  ],
  "img": "assets/kap2_v2/pages/ub99.webp"
 },
 {
  "page": 100,
  "word": "einhundert",
  "side": "even",
  "topic": "Lernwortschatz",
  "tasks": [],
  "img": "assets/kap2_v2/pages/ub100.webp"
 },
 {
  "page": 101,
  "word": "einhunderteins",
  "side": "odd",
  "topic": "Lernwortschatz",
  "tasks": [
   "ub_lws"
  ],
  "img": "assets/kap2_v2/pages/ub101.webp"
 }
];
  window.BOOK_CHAPTER_DATA = {
    config: CHAPTER_CONFIG, audioTracks: AUDIO_TRACKS, videoScenes: VIDEO_SCENES,
    grammarCards: GRAMMAR_CARDS, redemittelCards: REDEMITTEL_CARDS, modules: MODULES,
    tasksById, allTasks, vocabData: VOCAB_DATA, onlineExercises: ONLINE_EXERCISES,
    extraMedia: EXTRA_MEDIA, kbPages, ubPages
  };
})();
