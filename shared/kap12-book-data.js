/* Netzwerk neu A2 · Kapitel 12 "Gute Unterhaltung!" — chapter data (v2 engine). Same task ids and storage key as the classic "Kapitel 12.html". */
(() => {
  "use strict";
  const CHAPTER_CONFIG = {
 "nr": 12,
 "title": "Gute Unterhaltung!",
 "storageKey": "netzwerk_interactive_kap12_v1",
 "backupName": "netzwerk_neu_a2_kapitel12_backup.json",
 "mediaSubtitle": "19 Audiotracks mit Transkripten und 2 Filmszenen",
 "kbAudioTitle": "Kursbuch Audio-Tracks (KB 2.47 – 2.55)",
 "kbAudioSub": "Original Klett Audios direkt integriert · Klick auf Transkript-Zeile liest vor",
 "ubAudioTitle": "Übungsbuch Audio-Tracks (ÜB 2.39 – 2.48)",
 "ubAudioSub": "Originalaufnahmen mit Transkripten",
 "videoTitle": "Die Netzwerk-WG · Szenen 32 und 33 (KB S. 70)",
 "kkSub": "KB S. 71 und ÜB S. 151",
 "vocabSub": "Lernwortschatz · ÜB S. 152–153",
 "canDoItems": [
  {
   "id": "c1",
   "txt": "Ich kann über Musik sprechen und eine Musikerin, einen Musiker oder eine Band vorstellen (KB 6; ÜB 6, R1)."
  },
  {
   "id": "c2",
   "txt": "Ich kann genauere Informationen zu Personen und Dingen mit Relativsätzen im Nominativ und Akkusativ geben (KB 7c–d, 8, 9; ÜB 7d, 8, 9, R2)."
  },
  {
   "id": "c3",
   "txt": "Ich kann Informationen und Meinungen über Kunst verstehen (KB 10a–c; ÜB 10a–b, R3)."
  },
  {
   "id": "c4",
   "txt": "Ich kann einen Festivalbesuch planen, Indefinitpronomen verwenden und Konzertkarten online kaufen (KB 3–4; ÜB 3–4)."
  },
  {
   "id": "c5",
   "txt": "Ich kann Rückfragen stellen und kurze Zeitungsmeldungen verstehen (KB 5, 7a–b; ÜB 5, 7a–b)."
  },
  {
   "id": "c6",
   "txt": "Ich kann über Bilder sprechen, eine Bildbeschreibung verstehen und ein Bild selbst beschreiben (KB 10d, 11; ÜB 11)."
  }
 ],
 "coverTopic": "Auftakt: Gute Unterhaltung!",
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
 },
 "nextGoal": "den Abschluss von A2"
};
  const AUDIO_TRACKS = {
 "kb_2_47": {
  "id": "kb_2_47",
  "source": "KB",
  "code": "KB 2.47",
  "title": "Gespräch 1: Schloss Neuschwanstein",
  "dur": "00:21",
  "src": "assets/audio/NWn_A2_KB_Audio_2-047.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Da war ich letztes Jahr. Das war toll, ich habe eine interessante Führung mitgemacht und habe viel vom Schloss gesehen. Aber es war zu voll, sooooo viele Leute, das war ein bisschen stressig.",
    "start": 0.7,
    "end": 16.1
   },
   {
    "sp": "●",
    "txt": "Hast du Fotos gemacht?",
    "start": 16.1,
    "end": 18.5
   }
  ]
 },
 "kb_2_48": {
  "id": "kb_2_48",
  "source": "KB",
  "code": "KB 2.48",
  "title": "Gespräch 2: Gronkh (Let's-Play-Videos)",
  "dur": "00:18",
  "src": "assets/audio/NWn_A2_KB_Audio_2-048.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Manchmal schaue ich mir ja gern die Videos an, aber eigentlich spiele ich lieber selbst.",
    "start": 1.7,
    "end": 8.7
   },
   {
    "sp": "●",
    "txt": "Ja, aber ich finde es immer ziemlich lustig. Manchmal braucht er so lang, wenn er etwas finden möchte.",
    "start": 8.7,
    "end": 16.9
   }
  ]
 },
 "kb_2_49": {
  "id": "kb_2_49",
  "source": "KB",
  "code": "KB 2.49",
  "title": "Gespräch 3: Die unendliche Geschichte",
  "dur": "00:21",
  "src": "assets/audio/NWn_A2_KB_Audio_2-049.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Weißt du, was Anna gerade liest? „Die unendliche Geschichte“. Das habe ich als Kind auch so gern gelesen. Diese Fantasiewelt war so toll.",
    "start": 1.9,
    "end": 12.3
   },
   {
    "sp": "●",
    "txt": "Ich habe auch das Buch gelesen und den Film gesehen – mir hat beides super gefallen.",
    "start": 12.4,
    "end": 18.6
   }
  ]
 },
 "kb_2_50": {
  "id": "kb_2_50",
  "source": "KB",
  "code": "KB 2.50",
  "title": "Gespräch 4: Hamburger Kunsthalle",
  "dur": "00:27",
  "src": "assets/audio/NWn_A2_KB_Audio_2-050.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Wollen wir am Wochenende mal wieder ins Museum gehen? Ich war schon lange nicht mehr in der Kunsthalle.",
    "start": 1.3,
    "end": 8.3
   },
   {
    "sp": "●",
    "txt": "Sehr gern. Es ist gerade eine tolle Ausstellung über Fotokunst. Und die alten Bilder und Gemälde sehe ich auch immer wieder gern. Um 11 Uhr gibt es da immer eine Führung. Wollen wir da nicht mitgehen?",
    "start": 8.6,
    "end": 24.6
   }
  ]
 },
 "kb_2_51": {
  "id": "kb_2_51",
  "source": "KB",
  "code": "KB 2.51",
  "title": "Gespräch 5: Babylon Berlin",
  "dur": "00:27",
  "src": "assets/audio/NWn_A2_KB_Audio_2-051.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Oh, du siehst aber müde aus.",
    "start": 2.7,
    "end": 6.4
   },
   {
    "sp": "●",
    "txt": "Ach, ich habe gestern „Babylon Berlin” angesehen, also einige Folgen. Die Serie ist echt spannend und interessant, wie Berlin so vor 100 Jahren war. Unglaublich! Da bin ich natürlich viel zu spät ins Bett gekommen …",
    "start": 6.6,
    "end": 24.9
   }
  ]
 },
 "kb_2_52": {
  "id": "kb_2_52",
  "source": "KB",
  "code": "KB 2.52",
  "title": "Der Festivalbesuch (Marek & Lina)",
  "dur": "02:40",
  "src": "assets/audio/NWn_A2_KB_Audio_2-052.mp3",
  "transcript": [
   {
    "sp": "Marek",
    "txt": "Bald ist das Semester vorbei und ich habe echt wieder Lust auf ein Festival. Du auch, Lina?",
    "start": 1.9,
    "end": 8.8
   },
   {
    "sp": "Lina",
    "txt": "Total. Ich würde echt gern mal nach Wacken fahren, da ist es bestimmt super!",
    "start": 8.8,
    "end": 15.1
   },
   {
    "sp": "Marek",
    "txt": "Nach Wacken? Ich weiß nicht. Die spielen da eher so Metal, oder?",
    "start": 15.1,
    "end": 20.3
   },
   {
    "sp": "Lina",
    "txt": "Genau! Hardrock und Metal. Ich finde die Musik toll, weil sie so schnell und laut ist. Die Atmosphäre dort ist auch cool, das haben mir Freunde erzählt. Warte, ich schaue das mal kurz nach …",
    "start": 20.3,
    "end": 35.5
   },
   {
    "sp": "Marek",
    "txt": "Na ja, die Stimmung ist auf Festivals doch immer super!",
    "start": 35.5,
    "end": 39.0
   },
   {
    "sp": "Lina",
    "txt": "Also, das ist Anfang August, drei Tage lang.",
    "start": 39.0,
    "end": 43.4
   },
   {
    "sp": "Marek",
    "txt": "Und wie viel kosten die Karten?",
    "start": 43.4,
    "end": 45.2
   },
   {
    "sp": "Lina",
    "txt": "Oh, ein Drei-Tages-Ticket kostet 220 Euro!",
    "start": 45.2,
    "end": 50.2
   },
   {
    "sp": "Marek",
    "txt": "Und dann noch die Fahrt dahin und übernachten und so.",
    "start": 50.2,
    "end": 53.5
   },
   {
    "sp": "Lina",
    "txt": "Hm, ja, das ist vielleicht zu teuer. Was gibt es denn noch für gute Festivals?",
    "start": 53.5,
    "end": 60.7
   },
   {
    "sp": "Marek",
    "txt": "Also, ich höre ja gern Rockmusik. Und vor ein paar Jahren war ich bei Rock im Park.",
    "start": 61.1,
    "end": 66.0
   },
   {
    "sp": "Lina",
    "txt": "Stimmt, das ist ja auch total bekannt.",
    "start": 66.0,
    "end": 68.5
   },
   {
    "sp": "Marek",
    "txt": "Ja, es war super dort. Das ist meistens so im Juni.",
    "start": 68.5,
    "end": 73.3
   },
   {
    "sp": "Lina",
    "txt": "Wo ist das nochmal genau? Bei Frankfurt?",
    "start": 73.9,
    "end": 77.6
   },
   {
    "sp": "Marek",
    "txt": "Nee, in Nürnberg. Da wohnen auch Freunde von mir, da könnten wir übernachten.",
    "start": 77.6,
    "end": 83.0
   },
   {
    "sp": "Lina",
    "txt": "Und wie teuer sind die Tickets?",
    "start": 83.0,
    "end": 84.8
   },
   {
    "sp": "Marek",
    "txt": "Also, so ein normales Ticket kostet 149 Euro.",
    "start": 85.0,
    "end": 89.7
   },
   {
    "sp": "Lina",
    "txt": "Für einen Tag?",
    "start": 89.8,
    "end": 91.5
   },
   {
    "sp": "Marek",
    "txt": "Nee, für drei Tage. Das geht ja noch.",
    "start": 91.7,
    "end": 95.2
   },
   {
    "sp": "Lina",
    "txt": "Ja, es geht, aber vielleicht gibt es noch ein kleineres Festival? Das ist bestimmt billiger.",
    "start": 95.2,
    "end": 102.2
   },
   {
    "sp": "Marek",
    "txt": "Mein Bruder wohnt in Diepholz. Die haben da ein kleines Festival mit gemischter Musik: Indie, Rock, Elektro.",
    "start": 102.2,
    "end": 110.2
   },
   {
    "sp": "Lina",
    "txt": "Das klingt auch gut. Wann ist das denn genau?",
    "start": 110.2,
    "end": 114.1
   },
   {
    "sp": "Marek",
    "txt": "Also, dieses Jahr ist es vom … warte, hier steht’s … vom 1. bis 4. August, also vier Tage. Und es ist voll günstig.",
    "start": 114.7,
    "end": 126.6
   },
   {
    "sp": "Lina",
    "txt": "Echt? Wie viel kostet es denn?",
    "start": 126.7,
    "end": 129.6
   },
   {
    "sp": "Marek",
    "txt": "Für vier Tage nur 90 Euro. Aber warte mal … Mist, es ist schon ausverkauft.",
    "start": 130.5,
    "end": 139.5
   },
   {
    "sp": "Lina",
    "txt": "Schade! Aber dann fahren wir doch nach Nürnberg! Also, wenn wir bei deinen Freunden übernachten können.",
    "start": 139.9,
    "end": 148.0
   },
   {
    "sp": "Marek",
    "txt": "Ja, ich schreibe ihnen gleich mal.",
    "start": 148.2,
    "end": 150.4
   },
   {
    "sp": "Lina",
    "txt": "Und ich frage die Nachbarn, ob sie meine Katze nehmen können. Hoffentlich haben sie Zeit!",
    "start": 151.6,
    "end": 157.2
   }
  ]
 },
 "kb_2_53": {
  "id": "kb_2_53",
  "source": "KB",
  "code": "KB 2.53",
  "title": "Gut gesagt: etwas/was",
  "dur": "00:32",
  "src": "assets/audio/NWn_A2_KB_Audio_2-053.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Hast du was?",
    "start": 4.4,
    "end": 6.4
   },
   {
    "sp": "●",
    "txt": "Ja. Ich habe schon seit 2 Tagen Kopfschmerzen.",
    "start": 6.8,
    "end": 10.8
   },
   {
    "sp": "○",
    "txt": "Du bist so still. Ist was?",
    "start": 13.5,
    "end": 16.7
   },
   {
    "sp": "●",
    "txt": "Mhm … Ich muss dir was sagen.",
    "start": 18.5,
    "end": 20.3
   },
   {
    "sp": "○",
    "txt": "So was! Jetzt habe ich schon wieder den Schlüssel vergessen!",
    "start": 24.1,
    "end": 28.7
   }
  ]
 },
 "kb_2_54": {
  "id": "kb_2_54",
  "source": "KB",
  "code": "KB 2.54",
  "title": "Phonetik: Rückfragen",
  "dur": "00:23",
  "src": "assets/audio/NWn_A2_KB_Audio_2-054.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Wer spielt auf dem Festival?",
    "start": 0.5,
    "end": 2.9
   },
   {
    "sp": "●",
    "txt": "Namika.",
    "start": 2.9,
    "end": 4.1
   },
   {
    "sp": "○",
    "txt": "WER spielt da?",
    "start": 4.1,
    "end": 5.5
   },
   {
    "sp": "●",
    "txt": "Namika, eine deutsche Sängerin. Sie hat „Lieblingsmensch” gesungen.",
    "start": 5.5,
    "end": 10.4
   },
   {
    "sp": "○",
    "txt": "WAS hat sie gesungen?",
    "start": 10.4,
    "end": 11.9
   },
   {
    "sp": "●",
    "txt": "„Lieblingsmensch“. Warum kennst du das Lied denn nicht?",
    "start": 11.9,
    "end": 15.6
   },
   {
    "sp": "○",
    "txt": "WARUM ich das nicht kenne? Vielleicht, weil ich nie Radio höre …",
    "start": 15.6,
    "end": 19.9
   }
  ]
 },
 "kb_2_55": {
  "id": "kb_2_55",
  "source": "KB",
  "code": "KB 2.55",
  "title": "Audioguide: Tiere in der Kunst",
  "dur": "02:05",
  "src": "assets/audio/NWn_A2_KB_Audio_2-055.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Herzlich willkommen zur Ausstellung „Tiere in der Kunst“ hier im Kunstmuseum. Sie sehen in der Ausstellung viele Bilder von Tieren aus verschiedenen Jahrhunderten. Aber beginnen wir mit der Frage: Haben Maler schon immer Tiere gemalt? Oder ist das eine moderne Idee?",
    "start": 0.6,
    "end": 21.2
   },
   {
    "sp": "●",
    "txt": "Nein, die Idee ist nicht neu. Schon immer haben Künstler Tiere gemalt. Früher haben sie die Tiere zuerst genau angesehen und dann in ihren Zimmern oder im Atelier gezeichnet. So hat auch Albrecht Dürer 1502 den berühmten Hasen gemalt: Der Hase war beim Malen nicht dabei.",
    "start": 22.2,
    "end": 44.2
   },
   {
    "sp": "○",
    "txt": "Im 19. Jahrhundert waren Tierbilder sehr beliebt, weil die Menschen die Tiere jetzt in Zoos und Tierparks ansehen konnten. Es hat aber noch keine Fotoapparate gegeben, deshalb haben die Leute damals sehr gerne Bilder gekauft, die wie Fotos ausgesehen haben. Erst in dieser Zeit haben die Maler ihre Tierbilder direkt bei den Tieren gemalt. Sie haben also die Tiere tatsächlich gesehen und dabei gezeichnet.",
    "start": 46.8,
    "end": 76.0
   },
   {
    "sp": "●",
    "txt": "Im 20. Jahrhundert wird die Fotografie Alltag. Es ist nicht mehr so wichtig, dass die Tiere auf den Bildern realistisch aussehen, denn dafür hat man Fotos. Den Malern geht es jetzt mehr um neue Ideen und Kreativität. Die Künstler verwenden zum Beispiel bunte Farben und malen die Tiere abstrakt und nicht mehr realistisch.",
    "start": 78.2,
    "end": 103.6
   },
   {
    "sp": "○",
    "txt": "Ja, und in der heutigen Kunst, im 21. Jahrhundert also, sind die Tiere auch oft wie Menschen dargestellt. Das bedeutet, die Tiere machen Sachen, die eigentlich nur Menschen machen. Sie machen z. B. Autorennen, sehen fern oder fahren in den Urlaub.",
    "start": 104.2,
    "end": 122.8
   }
  ]
 },
 "ub_2_39": {
  "id": "ub_2_39",
  "source": "ÜB",
  "code": "ÜB 2.39",
  "title": "Bauwerke Gespräch 1: Amphitheater Trier (ÜB 2b)",
  "dur": "00:54",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-039.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "… und sag mal, Lars, du arbeitest ja jetzt im Amphitheater in Trier. Wie ist das, in diesem alten Stadion?",
    "start": 2.7,
    "end": 10.9
   },
   {
    "sp": "Lars",
    "txt": "Ich weiß nicht, alle Leute denken, dass das Amphitheater so super und faszinierend ist. Aber ich finde es eigentlich gar nicht interessant – ich mache da einfach meinen Job.",
    "start": 11.2,
    "end": 22.5
   },
   {
    "sp": "○",
    "txt": "Und was genau machst du?",
    "start": 22.5,
    "end": 24.6
   },
   {
    "sp": "Lars",
    "txt": "Na ja, ich arbeite bei der Organisation für die Römerspiele im Sommer. Wir machen die ganze Technik, also Ton und Licht und Elektronik für die Shows.",
    "start": 24.8,
    "end": 34.9
   },
   {
    "sp": "○",
    "txt": "Dann kannst du ja bestimmt auch zusehen?",
    "start": 34.9,
    "end": 37.4
   },
   {
    "sp": "Lars",
    "txt": "Ja, ein bisschen schon. Aber ich finde es komisch, wenn man da so Shows macht wie vor bald 2.000 Jahren – mit der besten Technik und mehreren Profis, zum Beispiel wie ich. Also, das ist schon ein bisschen komisch …",
    "start": 37.4,
    "end": 51.7
   }
  ]
 },
 "ub_2_40": {
  "id": "ub_2_40",
  "source": "ÜB",
  "code": "ÜB 2.40",
  "title": "Bauwerke Gespräch 2: Berliner Fernsehturm (ÜB 2b)",
  "dur": "01:36",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-040.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Wir haben ja so viel gesehen in Berlin!"
   },
   {
    "sp": "●",
    "txt": "Warst du auch auf dem Fernsehturm, Tina?"
   },
   {
    "sp": "Tina",
    "txt": "Na klar, das gehört doch zu Berlin!"
   },
   {
    "sp": "●",
    "txt": "Und wie war’s?"
   },
   {
    "sp": "Tina",
    "txt": "Na ja, zuerst musste ich lange warten, weil ich das Ticket nicht online gekauft habe. Aber es ist toll. Man sieht die ganze Stadt von oben, und Berlin ist doch sehr groß."
   },
   {
    "sp": "●",
    "txt": "Das ist bestimmt toll. Hast du denn auch die Spree gesehen?"
   },
   {
    "sp": "Tina",
    "txt": "Klar, man konnte alles gut erkennen: den Fluss, die Museumsinsel, die Parks. Berlin ist wirklich eine grüne Stadt. Und jedes Viertel in Berlin ist irgendwie anders. Das Stadtbild ist irgendwie bunt. Oben vom Turm aus konnte man das auch gut erkennen. Manche Viertel interessieren mich gar nicht, aber andere sind wieder total spannend."
   },
   {
    "sp": "●",
    "txt": "Und warst du lange auf dem Turm?"
   },
   {
    "sp": "Tina",
    "txt": "Ja, ich war mit zwei Freundinnen dort und wir haben im Restaurant auf dem Turm gegessen. Das Essen war richtig gut – aber es war schon sehr teuer. Deshalb würde ich das nicht nochmal machen. Ich glaube, man sollte sich einfach alles von oben in Ruhe anschauen und dann lieber in ein günstigeres Lokal unten am Alexanderplatz gehen."
   },
   {
    "sp": "●",
    "txt": "Das ist ein guter Tipp. Ich fahre ja auch bald nach Berlin, dann mache ich das so."
   }
  ]
 },
 "ub_2_41": {
  "id": "ub_2_41",
  "source": "ÜB",
  "code": "ÜB 2.41",
  "title": "Bauwerke Gespräch 3: Karl-Marx-Hof Wien (ÜB 2b)",
  "dur": "01:28",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-041.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Sag mal, Karim, du hast doch in Wien studiert. Wie ist es denn da so?"
   },
   {
    "sp": "Karim",
    "txt": "Also, ich mag die Stadt. Die vielen alten Gebäude, die gemütlichen Kaffeehäuser und die Menschen aus der ganzen Welt – das ist eine tolle Mischung. Ich komme ja aus einer Kleinstadt und bei uns ist es auch ganz hübsch, aber man kann das gar nicht mit Wien vergleichen. Hier hat man tolle Möglichkeiten und kann immer was unternehmen."
   },
   {
    "sp": "○",
    "txt": "Ja, mir hat es da auch echt gut gefallen. Ich war da mal ein Wochenende und das war echt super."
   },
   {
    "sp": "Karim",
    "txt": "Das glaube ich. Und Touristen gibt es da immer viele …"
   },
   {
    "sp": "○",
    "txt": "Und wo hast du gewohnt?"
   },
   {
    "sp": "Karim",
    "txt": "Vielleicht hast du schon mal davon gehört: im Karl-Marx-Hof. Das ist das längste Wohngebäude der Welt. Meine Oma wohnt da nämlich und dann konnte ich für ein Semester bei ihr wohnen. Mein Zimmer war etwas klein und ich habe mich mit Freunden dann lieber in der Stadt getroffen, aber irgendwie war es auch total nett mit meiner Oma. Wir haben oft zusammen gegessen und uns lange unterhalten. Das Gebäude hat mir auch gut gefallen, das war schon eine besondere Atmosphäre!"
   },
   {
    "sp": "○",
    "txt": "Da musst du mir mal ein paar Bilder zeigen – das längste Wohngebäude klingt spannend. War das denn zentral oder schon außerhalb?"
   }
  ]
 },
 "ub_2_42": {
  "id": "ub_2_42",
  "source": "ÜB",
  "code": "ÜB 2.42",
  "title": "Der Ticketkauf: Lina und ihre Freundin (ÜB 3b)",
  "dur": "01:44",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-042.mp3",
  "transcript": [
   {
    "sp": "Lina",
    "txt": "Du, ich kaufe jetzt endlich die Tickets für das Konzert von Mark Forster."
   },
   {
    "sp": "Freundin",
    "txt": "Gute Idee, sonst gibt es keine mehr."
   },
   {
    "sp": "Lina",
    "txt": "Warte, ich mache das jetzt gleich auf dem Handy. Also, Mark Forster am ersten September."
   },
   {
    "sp": "Freundin",
    "txt": "Genau, in Dortmund."
   },
   {
    "sp": "Lina",
    "txt": "Schau mal, das ist im Westfalenpark. Wollen wir dann Stehplätze oder Sitzplätze?"
   },
   {
    "sp": "Freundin",
    "txt": "Was kosten die denn?"
   },
   {
    "sp": "Lina",
    "txt": "Stehplätze kosten 59 Euro … und … äh, Sitzplätze gibt es gar nicht."
   },
   {
    "sp": "Freundin",
    "txt": "Also, bei einem Konzert finde ich Stehplätze sowieso besser. Du auch?"
   },
   {
    "sp": "Lina",
    "txt": "Ja, klar! Das sind dann zusammen 118 Euro. Hm, wie zahle ich denn am besten? Überweisung?"
   },
   {
    "sp": "Freundin",
    "txt": "Also wir können auch meine Kreditkarte nehmen."
   },
   {
    "sp": "Lina",
    "txt": "Ne, das passt, ich zahle mit meiner."
   },
   {
    "sp": "Freundin",
    "txt": "Das Geld gebe ich dir dann gleich morgen."
   },
   {
    "sp": "Lina",
    "txt": "Ja, kein Stress. Dann muss ich noch die Versandart wählen. Also per Post kostet extra, dann natürlich das Online-Ticket. Das ist kostenlos."
   },
   {
    "sp": "Freundin",
    "txt": "Das ist auch praktischer. Dann haben wir das gleich auf dem Handy."
   },
   {
    "sp": "Lina",
    "txt": "So, jetzt muss ich nur noch den AGBs zustimmen …"
   },
   {
    "sp": "Freundin",
    "txt": "Was? Das klickst du einfach an und liest es nicht?"
   },
   {
    "sp": "Lina",
    "txt": "Äh, nein? Liest du sowas?"
   },
   {
    "sp": "Freundin",
    "txt": "Na, manchmal schon. Aber bei so großen Webseiten eigentlich nicht."
   },
   {
    "sp": "Lina",
    "txt": "Und … gekauft!"
   },
   {
    "sp": "Freundin",
    "txt": "Super, ich freue mich schon total!"
   },
   {
    "sp": "Lina",
    "txt": "Ich mich auch. Das wird mega!"
   }
  ]
 },
 "ub_2_43": {
  "id": "ub_2_43",
  "source": "ÜB",
  "code": "ÜB 2.43",
  "title": "Aussprache: Rückfragen 1–4 (ÜB 5a)",
  "dur": "00:47",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-043.mp3",
  "transcript": [
   {
    "sp": "1. ○",
    "txt": "Gehen wir zum Festival in Leipzig?"
   },
   {
    "sp": "1. ●",
    "txt": "WO ist das Festival?"
   },
   {
    "sp": "1. ○",
    "txt": "In Leipzig."
   },
   {
    "sp": "2. ●",
    "txt": "Das Festival ist im Juli."
   },
   {
    "sp": "2. ○",
    "txt": "WANN ist das Festival?"
   },
   {
    "sp": "2. ●",
    "txt": "Im Juli."
   },
   {
    "sp": "3. ○",
    "txt": "Auf dem Festival spielt auch Mark Forster."
   },
   {
    "sp": "3. ●",
    "txt": "WER spielt da?"
   },
   {
    "sp": "3. ○",
    "txt": "Mark Forster."
   },
   {
    "sp": "4. ●",
    "txt": "Die Tickets kosten 62 Euro."
   },
   {
    "sp": "4. ○",
    "txt": "WIE VIEL kosten die Tickets?"
   },
   {
    "sp": "4. ●",
    "txt": "62 Euro."
   }
  ]
 },
 "ub_2_44": {
  "id": "ub_2_44",
  "source": "ÜB",
  "code": "ÜB 2.44",
  "title": "Aussprache: Rückfragen selbst stellen (ÜB 5b)",
  "dur": "00:55",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-044.mp3",
  "transcript": [
   {
    "sp": "1. ○",
    "txt": "Gehen wir zum Festival in Leipzig? … In Leipzig."
   },
   {
    "sp": "2. ●",
    "txt": "Das Festival ist im Juli. … Im Juli."
   },
   {
    "sp": "3. ○",
    "txt": "Auf dem Festival spielt auch Mark Forster. … Mark Forster."
   },
   {
    "sp": "4. ●",
    "txt": "Die Tickets kosten 62 Euro. … 62 Euro."
   }
  ]
 },
 "ub_2_45": {
  "id": "ub_2_45",
  "source": "ÜB",
  "code": "ÜB 2.45",
  "title": "Informationen über Mark Forster (ÜB 6c)",
  "dur": "00:33",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-045.mp3",
  "transcript": [
   {
    "sp": "Sprecher",
    "txt": "Ich finde die Musik von Mark Forster toll, denn er macht schöne Popmusik. Der Musiker kommt aus Süddeutschland. Er macht seit über 10 Jahren Musik und kann auch gut Klavier spielen. Die Musik ist meistens schnell und mit vielen Instrumenten. Die Texte von seinen Liedern sind auf Deutsch. Es geht oft um Liebe, Gefühle oder einfach das Leben der Menschen. Am besten gefällt mir „Sowieso“, weil der Text echt witzig ist."
   }
  ]
 },
 "ub_2_46": {
  "id": "ub_2_46",
  "source": "ÜB",
  "code": "ÜB 2.46",
  "title": "Satzzeichen hören und ergänzen (ÜB 9b)",
  "dur": "01:03",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-046.mp3",
  "transcript": [
   {
    "sp": "Sprecher",
    "txt": "Gestern war ich auf einem Konzert. Der Sänger, der sehr beliebt ist, war aber nicht da. Alle haben lange gewartet, aber dann haben die Leute gerufen: „Wo ist er?“, „Wann kommt er?“ und „Anfangen!“ Nach einer Stunde war er endlich da. Er hatte einen Unfall, aber zum Glück ist ihm nichts passiert. Das Konzert war noch super und er hat lange gespielt."
   }
  ]
 },
 "ub_2_47": {
  "id": "ub_2_47",
  "source": "ÜB",
  "code": "ÜB 2.47",
  "title": "Im Museum: Anna und Robert (ÜB 10a–b)",
  "dur": "01:47",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-047.mp3",
  "transcript": [
   {
    "sp": "Anna",
    "txt": "Robert, schau mal, wie findest du das denn? Ist das nicht schön?"
   },
   {
    "sp": "Robert",
    "txt": "Na ja, ganz lustig, aber leider weiß ich nicht, was es sein soll …"
   },
   {
    "sp": "Anna",
    "txt": "Ach, Robert, das ist doch klar. Das ist eine Frau, die ein Kind auf dem Arm hat."
   },
   {
    "sp": "Robert",
    "txt": "Ja, klar, wie konnte ich das nur nicht sehen … Na, die Farben sind ganz schön. Mir gefällt das da drüben aber noch besser."
   },
   {
    "sp": "Anna",
    "txt": "Ja??? Was gefällt dir denn daran?"
   },
   {
    "sp": "Robert",
    "txt": "Stell dich hier mal rein und schau das Video auf dem großen Bildschirm an: Du denkst, dass die Leute im Film auf dich zukommen."
   },
   {
    "sp": "Anna",
    "txt": "Stimmt. Das ist gut gemacht. Aber das ist doch keine Kunst!"
   },
   {
    "sp": "Robert",
    "txt": "Ach, und das bunte Bild da? Das könnte ich selbst auch malen."
   },
   {
    "sp": "Anna",
    "txt": "Tja, ganz so kreativ bist du wohl doch nicht. Wenn du Lust hast, dann mal mir so eins. Das finde ich nämlich schön."
   },
   {
    "sp": "Robert",
    "txt": "Ja, ja. Also, da mag ich lieber alte Künstler, die ganz realistisch malen."
   },
   {
    "sp": "Anna",
    "txt": "Klar, die gefallen mir ja auch. Aber ich finde moderne Malerei trotzdem ziemlich spannend. Nur Videos und Maschinen und so, die finde ich meistens nicht so gut, das ist ja eigentlich keine Kunst mehr."
   },
   {
    "sp": "Robert",
    "txt": "Wieso? Die Sachen sind echt originell! Hier zum Beispiel, schau mal, …"
   }
  ]
 },
 "ub_2_48": {
  "id": "ub_2_48",
  "source": "ÜB",
  "code": "ÜB 2.48",
  "title": "Bildbeschreibung zum Zeichnen (ÜB 11b)",
  "dur": "01:46",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-048.mp3",
  "transcript": [
   {
    "sp": "Sprecher",
    "txt": "Zeichnen Sie ein Bild von einer Landschaft."
   },
   {
    "sp": "Sprecher",
    "txt": "Oben am Himmel sind drei Wolken und zwei Vögel."
   },
   {
    "sp": "Sprecher",
    "txt": "Links oben ist die Sonne, sie scheint hell."
   },
   {
    "sp": "Sprecher",
    "txt": "Im Hintergrund sind hohe Berge."
   },
   {
    "sp": "Sprecher",
    "txt": "Im Vordergrund links ist ein Bauernhof."
   },
   {
    "sp": "Sprecher",
    "txt": "In der Mitte sind Kühe auf einer Wiese."
   },
   {
    "sp": "Sprecher",
    "txt": "Vorne rechts ist ein Apfelbaum."
   },
   {
    "sp": "Sprecher",
    "txt": "Unten im Bild sieht man Blumen."
   }
  ]
 }
};
  const VIDEO_SCENES = [
 {
  "id": "vid_32",
  "nr": 32,
  "title": "Anna malt.",
  "ref": "KB 12b–c",
  "lines": [
   {
    "sp": "Mitbewohnerin",
    "txt": "Hallo Anna, was malst du denn da? Das sieht schön aus."
   },
   {
    "sp": "Anna",
    "txt": "Danke! Das ist am Meer. So sieht es an meinem Lieblingsstrand aus."
   },
   {
    "sp": "Mitbewohnerin",
    "txt": "Ah, okay. Vielleicht malst du da hinten noch ein Boot hin."
   },
   {
    "sp": "Anna",
    "txt": "Ähm, warum? Mir gefällt es eigentlich gut so."
   },
   {
    "sp": "Mitbewohnerin",
    "txt": "Es war ja nur so eine Idee."
   },
   {
    "sp": "Max",
    "txt": "Ui, du malst! Das finde ich toll. Was malst du denn?"
   },
   {
    "sp": "Anna",
    "txt": "Das Meer und einen Strand. Da bin ich im Urlaub am liebsten."
   },
   {
    "sp": "Max",
    "txt": "Schön! Aber fehlen da nicht noch ein paar Menschen am Strand?"
   },
   {
    "sp": "Anna",
    "txt": "Nein, da fehlen keine Menschen … Ich bin dort am liebsten alleine."
   },
   {
    "sp": "Max",
    "txt": "Klar, verstehe. Na, dann noch viel Spaß!"
   },
   {
    "sp": "Luca",
    "txt": "Du malst mal wieder was. Das ist toll!"
   },
   {
    "sp": "Anna",
    "txt": "Ja, finde ich auch."
   },
   {
    "sp": "Luca",
    "txt": "Ist das der Strand von deinem Urlaub? Da, wo du so gerne bist?"
   },
   {
    "sp": "Anna",
    "txt": "Genau."
   },
   {
    "sp": "Luca",
    "txt": "Und, wo ist das schöne Haus? Da, wo du immer übernachtest? Hast du das nicht gemalt?"
   },
   {
    "sp": "Anna",
    "txt": "Nein, ich habe das nicht gemalt. Ich habe einfach den Strand gemalt. Weil er mir so gut gefällt. So, und jetzt male ich mein Bild weiter – in meinem Zimmer."
   }
  ],
  "src": "assets/videos/NWn_A2_Film_032_UT.mp4",
  "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1026toc20028-2&type=video&assetPage=70"
 },
 {
  "id": "vid_33",
  "nr": 33,
  "title": "Lieblingsbilder",
  "ref": "KB 13a–b",
  "lines": [
   {
    "sp": "Max",
    "txt": "Morgen! Für mich? Wow! Vielen Dank!"
   },
   {
    "sp": "Luca",
    "txt": "Na, gut geschlafen? Oh, wie schön! Danke!"
   },
   {
    "sp": "Mitbewohnerin",
    "txt": "Morgen!"
   },
   {
    "sp": "Max",
    "txt": "Morgen!"
   },
   {
    "sp": "Mitbewohnerin",
    "txt": "Oh, ein Boot! Danke, Anna!"
   },
   {
    "sp": "Anna",
    "txt": "Sehr gerne! Jetzt seid ihr hoffentlich alle glücklich."
   },
   {
    "sp": "Mitbewohnerin",
    "txt": "Zeig doch mal dein Bild."
   }
  ],
  "src": "assets/videos/NWn_A2_Film_033_UT.mp4",
  "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1028toc20030-2&type=video&assetPage=70"
 }
];
  const ONLINE_EXERCISES = [
 {
  "id": "ou_1",
  "nr": 1,
  "kbRef": "KB 4d",
  "kbPage": 65,
  "taskId": "kb_4d",
  "title": "Indefinitpronomen",
  "instruction": "Welches Wort passt? Ergänzen Sie.",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k12/",
  "answers": [
   "jemand",
   "niemanden",
   "etwas",
   "man",
   "alles",
   "nichts"
  ],
  "wordBank": [
   "alles",
   "etwas",
   "jemand",
   "man",
   "nichts",
   "niemanden"
  ],
  "paragraphs": [
   "Kann mir bitte {{0}} helfen?",
   "Da ist keiner. Ich habe {{1}} gesehen.",
   "Willst du {{2}} essen?",
   "Kann {{3}} hier Getränke kaufen?",
   "Hast du {{4}} gepackt?",
   "Hast du ganz sicher {{5}} vergessen?"
  ]
 },
 {
  "id": "ou_2",
  "nr": 2,
  "kbRef": "KB 6b",
  "kbPage": 65,
  "taskId": "kb_6b",
  "title": "Eine Band vorstellen",
  "instruction": "Welches Wort passt? Ergänzen Sie.",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k12/",
  "answers": [
   "Band",
   "rockig",
   "Lied",
   "geht"
  ],
  "wordBank": [
   "Band",
   "Lied",
   "geht",
   "rockig"
  ],
  "paragraphs": [
   "Die {{0}} hat vier Mitglieder.",
   "Die Musik ist schnell und {{1}}.",
   "Ein bekanntes {{2}} heißt …",
   "Im Lied {{3}} es um …"
  ]
 },
 {
  "id": "ou_3",
  "nr": 3,
  "kbRef": "KB 8b",
  "kbPage": 67,
  "taskId": "kb_8b",
  "title": "Relativsätze",
  "instruction": "Welches Wort passt? Ergänzen Sie.",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k12/",
  "answers": [
   "die",
   "den",
   "das"
  ],
  "wordBank": [
   "das",
   "den",
   "die"
  ],
  "paragraphs": [
   "Ein Mann sammelt alte Teller, {{0}} er auf Flohmärkten kauft.",
   "Ein Schauspieler wartet auf seinen Einsatz, {{1}} er nicht verpassen darf.",
   "Ich habe teure Karten für ein Konzert gekauft, {{2}} ich unbedingt besuchen möchte."
  ]
 },
 {
  "id": "ou_4",
  "nr": 4,
  "kbRef": "KB 11a",
  "kbPage": 69,
  "taskId": "kb_11a",
  "title": "Ein Bild beschreiben",
  "instruction": "Welches Wort passt? Ergänzen Sie.",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k12/",
  "answers": [
   "Mitte",
   "unten",
   "Blumen",
   "Vordergrund"
  ],
  "wordBank": [
   "Blumen",
   "Mitte",
   "Vordergrund",
   "unten"
  ],
  "paragraphs": [
   "Die Tiere sind in der {{0}}.",
   "Die Füße sind {{1}} in der Mitte.",
   "Unter dem Bild sind Blätter und {{2}}.",
   "Im {{3}} ist eine gelbe Blume."
  ]
 }
];
  const EXTRA_MEDIA = {
 "clipsOverview": [
  {
   "label": "Grammatik-Clip 04",
   "title": "Relativsätze",
   "page": 67,
   "src": "KB",
   "kbRef": "KB 8b",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1030toc20032&type=video&assetPage=67",
   "duration": "–",
   "inPdf": true
  },
  {
   "label": "Video 32",
   "title": "Anna malt.",
   "kbRef": "KB 12b–c",
   "src": "KB",
   "page": 70,
   "vidId": "vid_32",
   "duration": "02:09",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1026toc20028-2&type=video&assetPage=70"
  },
  {
   "label": "Video 33",
   "title": "Lieblingsbilder",
   "kbRef": "KB 13a–b",
   "src": "KB",
   "page": 70,
   "vidId": "vid_33",
   "duration": "01:07",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1028toc20030-2&type=video&assetPage=70"
  }
 ],
 "wortschatzModules": [
  {
   "id": "ws12_62",
   "title": "Wortschatz üben · KB 1b",
   "src": "KB",
   "page": 62,
   "detail": "Klett Flipquiz auf Allango",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1929toc20044&type=html&assetPage=62"
  },
  {
   "id": "ws12_69",
   "title": "Wortschatz üben · KB 11b",
   "src": "KB",
   "page": 69,
   "detail": "Klett Flipquiz auf Allango",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1930toc20045&type=html&assetPage=69"
  },
  {
   "id": "ws12_144",
   "title": "Wortschatz üben · ÜB 3a",
   "src": "UB",
   "page": 144,
   "detail": "Klett Flipquiz auf Allango",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1937toc20052&type=html&assetPage=144"
  }
 ],
 "klettDecks": []
};
  const GRAMMAR_CARDS = {
 "g_indefinit": {
  "id": "g_indefinit",
  "title": "1. Indefinitpronomen",
  "subtitle": "KB S. 65 und 71 · ÜB S. 145",
  "headers": [
   "Bezug",
   "Pronomen",
   "Beispiel"
  ],
  "rows": [
   [
    "Personen (immer Singular)",
    "man, jemand, niemand",
    "Kann man Getränke kaufen? · Hast du jemand(en) gefunden? · Ich habe niemand(en) gesehen."
   ],
   [
    "Sachen (immer Singular)",
    "alles, etwas/was, nichts",
    "Hast du alles gepackt? · Willst du etwas essen? · Auf den Karten steht nichts."
   ],
   [
    "alles vs. alle (ÜB 4c)",
    "alles (Singular) vs. alle (Plural)",
    "Alles ist super. (Singular) · Alle (Leute) sind nett. (Plural)"
   ]
  ],
  "notes": [
   "„jemand“ und „niemand“ sind im Akkusativ mit und ohne Endung richtig: Ich habe jemand(en)/niemand(en) gesehen.",
   "Im gesprochenen Deutsch steht oft „was“ statt „etwas“: Hast du was? · Ist was? · So was!"
  ],
  "anhang": [
   {
    "page": 168,
    "img": "assets/kap12_v2/anhang/Anhang_S168.webp"
   }
  ]
 },
 "g_relativ_nom": {
  "id": "g_relativ_nom",
  "title": "2. Relativsätze im Nominativ",
  "subtitle": "KB S. 66 und 71",
  "headers": [
   "Genus / Numerus",
   "Relativpronomen (Nom.)",
   "Beispielsatz (Verb am Ende!)"
  ],
  "rows": [
   [
    "maskulin (der)",
    "der",
    "Peter Veit ist ein Radiosprecher, der eingeschlafen ist."
   ],
   [
    "neutral (das)",
    "das",
    "Das ist das Bild, das billig war."
   ],
   [
    "feminin (die)",
    "die",
    "Das ist die Sängerin, die nicht singen konnte."
   ],
   [
    "Plural (die)",
    "die",
    "Das sind die Bands, die sehr bekannt sind."
   ]
  ],
  "notes": [
   "Die Relativpronomen im Nominativ haben dieselben Formen wie die bestimmten Artikel: der, das, die, die.",
   "Relativsätze sind Nebensätze: Vor dem Relativpronomen steht ein Komma, das konjugierte Verb steht ganz am Satzende."
  ],
  "anhang": [
   {
    "page": 161,
    "img": "assets/kap12_v2/anhang/Anhang_S161.webp"
   },
   {
    "page": 168,
    "img": "assets/kap12_v2/anhang/Anhang_S168.webp"
   }
  ]
 },
 "g_relativ_akk": {
  "id": "g_relativ_akk",
  "title": "3. Relativsätze im Akkusativ & eingeschobene Relativsätze",
  "subtitle": "KB S. 67 und 71",
  "headers": [
   "Genus / Numerus",
   "Relativpronomen (Akk.)",
   "Beispielsatz"
  ],
  "rows": [
   [
    "maskulin (den)",
    "den",
    "Peter Veit ist ein Radiosprecher, den viele Leute kennen."
   ],
   [
    "neutral (das)",
    "das",
    "Das ist das Bild, das ich gekauft habe."
   ],
   [
    "feminin (die)",
    "die",
    "Die Band, die ich schon lange kenne, spielt auf der Seebühne."
   ],
   [
    "Plural (die)",
    "die",
    "Das sind die Freunde, die wir treffen wollen."
   ]
  ],
  "notes": [
   "Der Kasus vom Relativpronomen hängt vom Verb im Relativsatz ab: kaufen + Akk. → Das ist der Stuhl, den ich gekauft habe.",
   "Der Relativsatz steht direkt hinter oder nah beim Bezugswort und kann auch mitten im Satz stehen (eingeschobener Relativsatz mit zwei Kommas): Das Bild, das „Sommer“ heißt, kaufe ich."
  ],
  "anhang": [
   {
    "page": 161,
    "img": "assets/kap12_v2/anhang/Anhang_S161.webp"
   },
   {
    "page": 168,
    "img": "assets/kap12_v2/anhang/Anhang_S168.webp"
   }
  ]
 },
 "g_satzzeichen": {
  "id": "g_satzzeichen",
  "title": "4. Aussprache (Rückfragen) & Satzzeichen",
  "subtitle": "KB S. 65 · ÜB S. 145 und 149",
  "headers": [
   "Thema",
   "Regel / Zeichen",
   "Beispiel"
  ],
  "rows": [
   [
    "Rückfragen (Intonation)",
    "W-Fragewort stark betonen; Stimme steigt oder fällt je nach Nachfragen",
    "WER spielt da? · WAS hat sie gesungen? · WIE VIEL kosten die Tickets?"
   ],
   [
    "Satzzeichen: Punkt & Komma",
    ". (Punkt) · , (Komma)",
    "Gestern war ich auf einem Konzert. · Der Sänger, der sehr beliebt ist, war nicht da."
   ],
   [
    "Frage-, Ausrufe- & Doppelpunkt",
    "? · ! · :",
    "Die Leute rufen: „Wo ist er?“ · „Anfangen!“"
   ],
   [
    "Anführungszeichen",
    "„…“ (unten am Anfang, oben am Ende)",
    "Julia meint: „Nächstes Mal sind wir wieder dabei!“"
   ]
  ],
  "notes": [
   "Bei Rückfragen betont man genau das Fragewort (WER, WAS, WO, WANN, WARUM, WIE VIEL), nach dem man fragt."
  ]
 }
};
  const REDEMITTEL_CARDS = {
 "r_musik": {
  "id": "r_musik",
  "title": "1. Einen Musiker / eine Musikerin / eine Band vorstellen (KB S. 65 und 71)",
  "groups": [
   {
    "h": "Band / Musiker/in",
    "list": [
     "Sie heißen … / Er/Sie heißt …",
     "… gibt es seit … / … macht seit … Musik.",
     "Die Band hat … Mitglieder.",
     "Sie kommen / Er/Sie kommt aus …",
     "Am liebsten höre ich ihn/sie, wenn …"
    ]
   },
   {
    "h": "Musikstil",
    "list": [
     "Die Musik ist rockig / schnell / langsam / melodisch / …",
     "Sie spielen Rock / Hardrock / Pop / Rap / Elektro / …",
     "Ich finde die Musik toll, denn …"
    ]
   },
   {
    "h": "Lieder",
    "list": [
     "Ein bekanntes Lied heißt …",
     "In den Liedern geht es oft um …",
     "Er/Sie hatte / Sie hatten viele/wenige Hits.",
     "Am besten gefällt mir das Lied …, weil …"
    ]
   }
  ]
 },
 "r_bilder": {
  "id": "r_bilder",
  "title": "2. Über ein Bild sprechen & ein Bild beschreiben (KB S. 68, 69 und 71)",
  "groups": [
   {
    "h": "Über ein Bild sprechen",
    "list": [
     "… ist schön bunt / lustig / …",
     "… hat hübsche Farben / ist zu dunkel/hell.",
     "… finde ich kreativ / uninteressant / komisch / langweilig / …",
     "… sieht realistisch / abstrakt / originell / … aus.",
     "… ist eine witzige / verrückte / … Idee."
    ]
   },
   {
    "h": "Ein Bild beschreiben (Positionen)",
    "list": [
     "Auf dem Bild mit dem Titel … von … sieht man …",
     "Unten / Oben / Vorne / Hinten ist/sind …",
     "Im Vordergrund / Im Hintergrund / In der Mitte / In der Ecke ist/sind …",
     "Links / Rechts (von) … steht/liegt/…"
    ]
   },
   {
    "h": "Farben differenzieren (hell- / dunkel-)",
    "list": [
     "hellblau · blau · dunkelblau",
     "hellrot · rot · dunkelrot",
     "hellgrün · grün · dunkelgrün"
    ]
   }
  ]
 },
 "r_alltag": {
  "id": "r_alltag",
  "title": "3. Gut gesagt: etwas/was & Abkürzungen beim Ticketkauf",
  "groups": [
   {
    "h": "Gut gesagt: etwas/was (KB 4d, S. 65)",
    "list": [
     "Hast du was? (= Geht es dir nicht gut?)",
     "Ist was? (= Hast du ein Problem? / Ärgert dich etwas?)",
     "So was! (= Das ist ja eine Überraschung.)"
    ]
   },
   {
    "h": "Wichtige Abkürzungen beim Online-Ticketkauf (ÜB 3a, S. 144)",
    "list": [
     "inkl. = inklusive",
     "Mwst. = Mehrwertsteuer",
     "zzgl. = zuzüglich",
     "AGB = Allgemeine Geschäftsbedingungen"
    ]
   }
  ]
 }
};
  const MODULES = [
 {
  "id": "mod1",
  "short": "1. Gute Unterhaltung! & Bauwerke",
  "title": "Modul 1 · Einstieg: Gute Unterhaltung! & Bauwerke (KB S. 62–63 · ÜB S. 142–143)",
  "sub": "Kultur-Highlights, Schloss Neuschwanstein, Bücher/Serien, Wortschatztraining & historische Bauwerke",
  "tasks": [
   {
    "id": "kb_1a",
    "source": "KB",
    "badge": "KB 1a",
    "title": "Fotos A–E und Überschriften 1–5 zuordnen",
    "instruction": "Sehen Sie die Fotos A–E an und ordnen Sie jedem Foto die passende Überschrift (1–5) zu.",
    "images": [
     {
      "src": "assets/kap12/kb_1a_A.webp",
      "caption": "Foto A",
      "size": "sm"
     },
     {
      "src": "assets/kap12/kb_1a_B.webp",
      "caption": "Foto B",
      "size": "sm"
     },
     {
      "src": "assets/kap12/kb_1a_C.webp",
      "caption": "Foto C",
      "size": "sm"
     },
     {
      "src": "assets/kap12/kb_1a_D.webp",
      "caption": "Foto D",
      "size": "sm"
     },
     {
      "src": "assets/kap12/kb_1a_E.webp",
      "caption": "Foto E",
      "size": "sm"
     }
    ],
    "type": "book-two-col",
    "options": [
     "1",
     "2",
     "3",
     "4",
     "5"
    ],
    "items": [
     {
      "q": "Foto A (Märchenschloss in den Bergen)",
      "ans": "4"
     },
     {
      "q": "Foto B (Buchcover von Michael Ende)",
      "ans": "5"
     },
     {
      "q": "Foto C (Serienplakat 1929)",
      "ans": "1"
     },
     {
      "q": "Foto D (Porträt mit Brille & Bart)",
      "ans": "3"
     },
     {
      "q": "Foto E (Großes Backsteinmuseum)",
      "ans": "2"
     }
    ],
    "rightCol": [
     {
      "k": "1",
      "txt": "Babylon Berlin"
     },
     {
      "k": "2",
      "txt": "Hamburger Kunsthalle"
     },
     {
      "k": "3",
      "txt": "Erfolgreich mit Spielen – Gronkh"
     },
     {
      "k": "4",
      "txt": "Ein Schloss wie sein König"
     },
     {
      "k": "5",
      "txt": "Die unendliche Geschichte"
     }
    ],
    "solutionText": "Offizielle Lösung (KB 1a): A 4 · B 5 · C 1 · D 3 · E 2"
   },
   {
    "id": "kb_1b",
    "source": "KB",
    "badge": "KB 1b–c",
    "title": "Fünf Kultur-Texte lesen & Quizfragen formulieren",
    "instruction": "Lesen Sie die fünf Texte und formulieren Sie zu jedem Text eine Frage (wie im Beispiel) sowie die passende Antwort.",
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:12px;\">\n        <div class=\"bk-dlg-col\">\n          <div style=\"margin-bottom:8px;\"><strong>1 · Babylon Berlin:</strong> Die Serie zeigt Berlin im Jahr 1929 – eine wilde Zeit, denn alles ändert sich: Politik, Gesellschaft, Kultur. Gewalt und Kriminalität nehmen zu. Das ist die Kulisse für die teuerste deutsche Serie mit tollen Schauspielern, schönen Bildern und der passenden Musik.</div>\n          <div style=\"margin-bottom:8px;\"><strong>2 · Hamburger Kunsthalle:</strong> Die Hamburger Kunsthalle ist das größte Kunstmuseum in Norddeutschland und zeigt Bilder aus über acht Jahrhunderten. Bei einem Besuch kann man mehr als 700 Werke sehen, unter anderem das vielleicht berühmteste Bild von Caspar David Friedrich (1774–1840): „Der Wanderer über dem Nebelmeer“. Jedes Jahr kommen knapp 400.000 Besucherinnen und Besucher.</div>\n          <div><strong>3 · Erfolgreich mit Spielen – Gronkh:</strong> Erik Range, bekannt als Gronkh, ist berühmt für seine Let's-Play-Videos, insbesondere zum Spiel „Minecraft“. Damit war er sogar fast zwei Jahre lang der meistabonnierte Youtube-Kanal Deutschlands. Gronkh hat mehrere Webvideopreise gewonnen. Heute arbeitet er auch als Synchronsprecher.</div>\n        </div>\n        <div class=\"bk-dlg-col\">\n          <div style=\"margin-bottom:8px;\"><strong>4 · Ein Schloss wie sein König:</strong> Über den bayerischen König Ludwig II. gibt es viele Geschichten. Man sagt, dass er in seinen Träumen und nicht in der Realität gelebt hat. Dazu passt auch das Schloss Neuschwanstein – für viele das bekannteste Gebäude in Deutschland. König Ludwig II. hat in seinem Schloss – gebaut ab 1869 in der Nähe von Füssen in Bayern – nur 172 Tage gelebt. Heute besuchen jährlich über 1,5 Millionen Touristen das Märchenschloss.</div>\n          <div><strong>5 · Die unendliche Geschichte:</strong> Der Roman „Die unendliche Geschichte“ von Michael Ende (1929–1995) war am längsten Nummer 1 in der Bestseller-Liste und ist heute in 40 Sprachen übersetzt. Es gibt eine berühmte Verfilmung von Wolfgang Petersen. Auch andere Bücher von Michael Ende gehören zu den beliebtesten deutschen Kinderbüchern.</div>\n        </div>\n      </div>",
    "type": "writing",
    "promptText": "Beispiel: In wie vielen Sprachen gibt es den Roman „Die unendliche Geschichte“? (in 40 Sprachen)\n1. Babylon Berlin: …\n2. Hamburger Kunsthalle: …\n3. Gronkh: …\n4. Schloss Neuschwanstein: …\n5. Die unendliche Geschichte: …",
    "solutionText": "Offizielle Lösungsvorschläge (KB 1b–c):\n1. In welchem Jahr spielt die Serie „Babylon Berlin“? (1929)\n2. Wie viele Werke kann man in der Hamburger Kunsthalle sehen? (mehr als 700)\n3. Wie heißt Gronkh wirklich? (Erik Range)\n4. Wie viele Tage hat König Ludwig II. in seinem Schloss gewohnt? (nur 172 Tage)\n5. Wer hat den Roman „Die unendliche Geschichte“ geschrieben? (Michael Ende)"
   },
   {
    "id": "kb_1c",
    "source": "KB",
    "badge": "KB 1c",
    "type": "writing",
    "title": "Geben Sie Ihre Fragen einer anderen Gruppe",
    "instruction": "Geben Sie Ihre Fragen einer anderen Gruppe. Kontrollieren Sie die Antworten.",
    "promptText": "Geben Sie Ihre Fragen einer anderen Gruppe. Kontrollieren Sie die Antworten.",
    "solutionText": "Individuelle Lösung."
   },
   {
    "id": "kb_1d",
    "source": "KB",
    "badge": "KB 1d · 🎧 2.47–51",
    "title": "Fünf Gespräche über die Themen aus 1a hören",
    "instruction": "Hören Sie die Gespräche 1–5 (2.47–2.51). Worüber sprechen die Leute und was sagen sie dazu?",
    "audioId": "kb_2_47",
    "audioId2": "kb_2_48",
    "stimulusHtml": "",
    "type": "writing",
    "promptText": "1. Schloss Neuschwanstein: interessante Führung, zu voll\n2. Gronkh: …\n3. Die unendliche Geschichte: …\n4. Hamburger Kunsthalle: …\n5. Babylon Berlin: …",
    "solutionText": "Offizielle Lösung (KB 1d):\n1. Schloss Neuschwanstein: interessante Führung, zu voll, ein bisschen stressig\n2. Gronkh: Mann schaut die Videos gern an, spielt aber lieber selbst; Frau findet es lustig, manchmal braucht er lang, wenn er etwas sucht\n3. Die unendliche Geschichte: Anna liest gerade das Buch; Frau 1 hat es als Kind auch gelesen, tolle Fantasiewelt; Frau 2 haben Buch und Film super gefallen\n4. Hamburger Kunsthalle: Mann schlägt Museumsbesuch vor; Frau: tolle Ausstellung über Fotokunst, alte Bilder und Gemälde sieht sie gern, Führung um 11 Uhr\n5. Babylon Berlin: Frau: Mann sieht müde aus; Mann: hat gestern einige Folgen angesehen, Serie ist echt spannend und interessant (Berlin vor 100 Jahren), ist spät ins Bett gekommen",
    "audioIds": [
     "kb_2_47",
     "kb_2_48",
     "kb_2_49",
     "kb_2_50",
     "kb_2_51"
    ]
   },
   {
    "id": "kb_2",
    "source": "KB",
    "badge": "KB 2",
    "title": "Was gefällt Ihnen besonders gut?",
    "instruction": "Erzählen Sie kurz etwas über eine Serie, ein Buch, ein Spiel oder ein Gebäude (Wann? Wo? Was? Wie? Warum?).",
    "type": "writing",
    "promptText": "Beispiel: Ich war letztes Jahr in Wien und da habe ich das Schloss Schönbrunn besucht. Es ist …\nMein Tipp:",
    "solutionText": "Musterantwort (KB 2):\n„Letztes Jahr habe ich in Wien das Schloss Schönbrunn besucht. Es ist wunderschön und sehr groß. Besonders der Garten hat mir gut gefallen, weil man dort wunderbar spazieren gehen kann.“"
   },
   {
    "id": "ub_1a",
    "source": "ÜB",
    "badge": "ÜB 1a",
    "title": "Welches Wort passt nicht? (Streichen Sie)",
    "instruction": "Wählen Sie in jeder Zeile 1–5 das Wort aus, das nicht zu den anderen passt.",
    "images": [
     {
      "src": "assets/kap12/ub_1a_klappe.webp",
      "caption": "Film & Unterhaltung",
      "size": "sm"
     }
    ],
    "type": "choice",
    "items": [
     {
      "q": "1. die Serie – die Folge – die Schauspielerin – das Konzert",
      "opts": [
       "die Serie",
       "die Folge",
       "die Schauspielerin",
       "das Konzert"
      ],
      "ans": "das Konzert"
     },
     {
      "q": "2. das Schloss – der Sänger – das Gebäude – die Kirche",
      "opts": [
       "das Schloss",
       "der Sänger",
       "das Gebäude",
       "die Kirche"
      ],
      "ans": "der Sänger"
     },
     {
      "q": "3. der Roman – der Kanal – das Video – das Spiel",
      "opts": [
       "der Roman",
       "der Kanal",
       "das Video",
       "das Spiel"
      ],
      "ans": "der Roman"
     },
     {
      "q": "4. der Autor – das Bild – der Bestseller – der Roman",
      "opts": [
       "der Autor",
       "das Bild",
       "der Bestseller",
       "der Roman"
      ],
      "ans": "das Bild"
     },
     {
      "q": "5. die Malerin – das Museum – die Oper – das Bild",
      "opts": [
       "die Malerin",
       "das Museum",
       "die Oper",
       "das Bild"
      ],
      "ans": "die Oper"
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 1a): 1. das Konzert (Musik vs. Film/Serie) · 2. der Sänger (Person vs. Bauwerke) · 3. der Roman (Buch vs. Video/YouTube/Gaming) · 4. das Bild (Malerei vs. Literatur) · 5. die Oper (Musiktheater vs. Kunst/Malerei)"
   },
   {
    "id": "ub_1b",
    "source": "ÜB",
    "badge": "ÜB 1b",
    "title": "Kreuzworträtsel & Lösungswort",
    "instruction": "Ergänzen Sie die sieben passenden Wörter aus KB 1a–c und finden Sie das Lösungswort (7 Buchstaben).",
    "type": "book-ub9a",
    "singleCol": true,
    "solPlaceholder": "7 Buchstaben ...",
    "solutionWordAns": "Schloss",
    "rows": [
     {
      "num": "1.",
      "clue": "Erik Range arbeitet heute als Synchron…",
      "len": 8,
      "keyLabels": [
       {
        "pos": 1,
        "label": "1"
       }
      ],
      "wordAns": "Sprecher"
     },
     {
      "num": "2.",
      "clue": "Der Roman „Die unendliche …“ von Michael Ende ist ein bekanntes Kinderbuch.",
      "len": 10,
      "keyLabels": [
       {
        "pos": 4,
        "label": "2"
       }
      ],
      "wordAns": "Geschichte"
     },
     {
      "num": "3.",
      "clue": "In die Kunsthalle Hamburg kommen jedes Jahr circa 400.000 …",
      "len": 8,
      "keyLabels": [
       {
        "pos": 6,
        "label": "3"
       }
      ],
      "wordAns": "Besucher"
     },
     {
      "num": "4.",
      "clue": "In der Serie „Babylon Berlin“ spielen viele bekannte …",
      "len": 12,
      "keyLabels": [
       {
        "pos": 10,
        "label": "4"
       }
      ],
      "wordAns": "Schauspieler"
     },
     {
      "num": "5.",
      "clue": "Michael Ende ist der … von vielen Kinderbüchern.",
      "len": 5,
      "keyLabels": [
       {
        "pos": 4,
        "label": "5"
       }
      ],
      "wordAns": "Autor"
     },
     {
      "num": "6.",
      "clue": "Ein berühmtes … in Hamburg heißt Kunsthalle.",
      "len": 6,
      "keyLabels": [
       {
        "pos": 3,
        "label": "6"
       }
      ],
      "wordAns": "Museum"
     },
     {
      "num": "7.",
      "clue": "Erik Range zeigt auf seinem Kanal …, wie er Spiele spielt.",
      "len": 6,
      "keyLabels": [
       {
        "pos": 6,
        "label": "7"
       }
      ],
      "wordAns": "Videos"
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 1b): 1. Sprecher · 2. Geschichte · 3. Besucher · 4. Schauspieler · 5. Autor · 6. Museum · 7. Videos → Lösung: Neuschwanstein ist ein berühmtes Schloss."
   },
   {
    "id": "ub_1c",
    "source": "ÜB",
    "badge": "ÜB 1c",
    "title": "Partnerinterview: Fünf Fragen auswählen & beantworten",
    "instruction": "Wählen Sie fünf der zehn Interviewfragen aus und notieren Sie Ihre Antworten.",
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:10px;\">\n        <div class=\"bk-dlg-col\">\n          1. Welche Serie hast du mehrmals gesehen? Wie oft?<br>\n          2. Welche Serie war am spannendsten?<br>\n          3. Bei welcher Serie hast du am meisten gelacht?<br>\n          4. Welche Serie hat dir nicht gefallen?<br>\n          5. Welches berühmte Gebäude gefällt dir am besten?\n        </div>\n        <div class=\"bk-dlg-col\">\n          6. In welchem berühmten Gebäude würdest du am liebsten leben?<br>\n          7. Welches Buch hat dir am besten gefallen?<br>\n          8. Was war dein Lieblingsbuch als Kind?<br>\n          9. Welche Computerspiele spielst du gern?<br>\n          10. Hast du einen Lieblingsmaler / eine Lieblingsmalerin? Wenn ja, welche/n?\n        </div>\n      </div>",
    "type": "writing",
    "promptText": "Meine 5 Antworten:\n• Frage …: …\n• Frage …: …\n• Frage …: …\n• Frage …: …\n• Frage …: …",
    "solutionText": "Freie Antworten (z. B.: „Am besten gefällt mir der Berliner Fernsehturm.“ / „Mein Lieblingsbuch als Kind war ‚Die unendliche Geschichte‘.“)"
   },
   {
    "id": "ub_2a",
    "source": "ÜB",
    "badge": "ÜB 2a",
    "title": "Informationen über drei Bauwerke: richtig oder falsch?",
    "instruction": "Lesen Sie die Texte zum Amphitheater Trier, Berliner Fernsehturm und Karl-Marx-Hof und entscheiden Sie: richtig oder falsch?",
    "images": [
     {
      "src": "assets/kap12/ub_2a_trier.webp",
      "caption": "Amphitheater Trier",
      "size": "sm"
     },
     {
      "src": "assets/kap12/ub_2a_berlin.webp",
      "caption": "Berliner Fernsehturm",
      "size": "sm"
     },
     {
      "src": "assets/kap12/ub_2a_wien.webp",
      "caption": "Karl-Marx-Hof (Wien)",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:12px;line-height:1.5;\">\n        <strong>Amphitheater Trier:</strong> Die größte historische Arena in Deutschland, über 1.800 Jahre alt; gebaut in der Römerzeit (ca. 150–200 n. Chr.), damals Platz für 18.000 Zuschauer; heute jeden Sommer Römerspiele, auch Konzerte von bekannten Sängern und Bands, wie zum Beispiel Tim Bendzko.<br><br>\n        <strong>Berliner Fernsehturm:</strong> Das höchste Gebäude in Deutschland, 368 m hoch, im Zentrum Berlins; gebaut von 1965 bis 1969, Terrasse und Restaurant in 200 m Höhe, über eine Million Besucher pro Jahr; man kann auf dem Fernsehturm auch heiraten.<br><br>\n        <strong>Karl-Marx-Hof:</strong> Das längste Wohngebäude der Welt: der Karl-Marx-Hof in Wien; das Gebäude ist 1.100 m lang, gebaut für Arbeiter und Arbeiterinnen; seit 1930 knapp 1.400 Wohnungen und auch Geschäfte, Kindergärten und Kaffeehäuser.\n      </div>",
    "type": "tf",
    "items": [
     {
      "q": "1. Das Amphitheater in Trier ist fast zweitausend Jahre alt.",
      "ans": "richtig"
     },
     {
      "q": "2. In der Arena finden heute keine Veranstaltungen mehr statt.",
      "ans": "falsch"
     },
     {
      "q": "3. Auf dem Fernsehturm kann man essen und trinken.",
      "ans": "richtig"
     },
     {
      "q": "4. Mehr als eine Million Menschen sind jedes Jahr auf dem Fernsehturm.",
      "ans": "richtig"
     },
     {
      "q": "5. Im Karl-Marx-Hof gibt es nur Wohnungen.",
      "ans": "falsch"
     },
     {
      "q": "6. Der Karl-Marx-Hof ist über einen Kilometer lang.",
      "ans": "richtig"
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 2a): 1 richtig · 2 falsch · 3 richtig · 4 richtig · 5 falsch · 6 richtig"
   },
   {
    "id": "ub_2b",
    "source": "ÜB",
    "badge": "ÜB 2b · 🎧 2.39–41",
    "title": "Gespräche über die Bauwerke hören (a oder b)",
    "instruction": "Hören Sie die Gespräche 1–3 (2.39 = Lars, 2.40 = Tina, 2.41 = Karim) und wählen Sie jeweils die richtige Aussage (a oder b).",
    "audioId": "ub_2_39",
    "audioId2": "ub_2_40",
    "stimulusHtml": "",
    "type": "choice",
    "items": [
     {
      "q": "1. Lars findet, …",
      "opts": [
       "a dass das Amphitheater toll ist.",
       "b dass das Amphitheater langweilig ist."
      ],
      "ans": "a dass das Amphitheater toll ist."
     },
     {
      "q": "2. Bei den Römerspielen …",
      "opts": [
       "a gibt es Shows ohne moderne Technik.",
       "b verwendet man die Technik von heute."
      ],
      "ans": "b verwendet man die Technik von heute."
     },
     {
      "q": "3. Die Viertel in Berlin sind …",
      "opts": [
       "a grün und einen Besuch wert.",
       "b alle unterschiedlich."
      ],
      "ans": "b alle unterschiedlich."
     },
     {
      "q": "4. Tina …",
      "opts": [
       "a findet das Restaurant im Fernsehturm sehr lecker.",
       "b möchte beim nächsten Berlin-Besuch wieder dort essen."
      ],
      "ans": "a findet das Restaurant im Fernsehturm sehr lecker."
     },
     {
      "q": "5. Karim ist gern in Wien, weil …",
      "opts": [
       "a die Stadt ihn an seine Heimatstadt erinnert.",
       "b das Angebot in der Stadt so groß ist."
      ],
      "ans": "b das Angebot in der Stadt so groß ist."
     },
     {
      "q": "6. Karim hat …",
      "opts": [
       "a oft seine Freunde zu sich eingeladen.",
       "b die Zeit mit seiner Großmutter genossen."
      ],
      "ans": "b die Zeit mit seiner Großmutter genossen."
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 2b): 1a · 2b · 3b · 4a · 5b · 6b",
    "audioIds": [
     "ub_2_39",
     "ub_2_40",
     "ub_2_41"
    ]
   }
  ]
 },
 {
  "id": "mod2",
  "short": "2. Festival, Tickets & Indefinitpronomen",
  "title": "Modul 2 · Der Festivalbesuch, Ticketkauf & Indefinitpronomen (KB S. 64–65 · ÜB S. 144–146)",
  "sub": "Festivals vergleichen, Online-Tickets kaufen, Indefinitpronomen anwenden, Rückfragen & Musiker vorstellen",
  "tasks": [
   {
    "id": "kb_3a",
    "source": "KB",
    "badge": "KB 3a",
    "title": "Infos zu den drei Musikfestivals ansehen",
    "instruction": "Sehen Sie die Infos zu Wacken, Rock im Park und Apple Tree an. Kennen Sie diese oder andere Musikfestivals?",
    "images": [
     {
      "src": "assets/kap12/kb_3a_wacken.webp",
      "caption": "Wacken (1.–3. August · Wacken)",
      "size": "sm"
     },
     {
      "src": "assets/kap12/kb_3a_rock.webp",
      "caption": "Rock im Park (Rockmusik · Nürnberg)",
      "size": "sm"
     },
     {
      "src": "assets/kap12/kb_3a_apple.webp",
      "caption": "Apple Tree (Indie, Rock, Elektro · Diepholz)",
      "size": "sm"
     }
    ],
    "type": "writing",
    "promptText": "Festivals, die ich kenne oder besuchen möchte: …",
    "solutionText": "Bekannte Festivals im deutschsprachigen Raum: Wacken Open Air, Rock im Park (Nürnberg), Rock am Ring, Appletree Garden (Diepholz), Lollapalooza Berlin, Donauinselfest (Wien), Gurtenfestival (Bern)."
   },
   {
    "id": "kb_3b",
    "source": "KB",
    "badge": "KB 3b · 🎧 2.52",
    "title": "Welches Festival möchten Marek und Lina besuchen?",
    "instruction": "Hören Sie das Gespräch zwischen Marek und Lina (Track 2.52). Für welches Festival entscheiden sie sich?",
    "audioId": "kb_2_52",
    "sideImg": {
     "src": "assets/kap12/kb_3b_sofa.webp",
     "caption": "Marek und Lina planen den Festivalbesuch"
    },
    "type": "choice",
    "items": [
     {
      "q": "Welches Festival möchten Marek und Lina besuchen?",
      "opts": [
       "Wacken",
       "Rock im Park",
       "Apple Tree"
      ],
      "ans": "Rock im Park"
     }
    ],
    "solutionText": "Offizielle Lösung (KB 3b): Rock im Park (in Nürnberg — Wacken ist zu teuer, Apple Tree ist schon ausverkauft)."
   },
   {
    "id": "kb_3c",
    "source": "KB",
    "badge": "KB 3c · 🎧 2.52",
    "title": "Informationen zu den Festivals ergänzen",
    "instruction": "Hören Sie Track 2.52 noch einmal und ergänzen Sie die fehlenden Angaben (Musik, Zeit, Preis).",
    "audioId": "kb_2_52",
    "type": "book-pair-2col",
    "items": [
     {
      "pre": "Wacken · Musik:",
      "ans": "Metal und Hardrock",
      "alt": [
       "Hardrock und Metal",
       "Metal, Hardrock",
       "Hardrock, Metal"
      ]
     },
     {
      "pre": "Wacken · Preis (3 Tage):",
      "ans": "220 €",
      "alt": [
       "220 Euro",
       "220"
      ]
     },
     {
      "pre": "Rock im Park · Zeit:",
      "ans": "meistens im Juni",
      "alt": [
       "im Juni",
       "Juni"
      ]
     },
     {
      "pre": "Rock im Park · Preis (3 Tage):",
      "ans": "149 €",
      "alt": [
       "149 Euro",
       "149"
      ]
     },
     {
      "pre": "Apple Tree · Zeit:",
      "ans": "1.–4. August",
      "alt": [
       "1. bis 4. August",
       "1.-4. August"
      ]
     },
     {
      "pre": "Apple Tree · Preis (4 Tage):",
      "ans": "90 €",
      "alt": [
       "90 Euro",
       "90"
      ]
     }
    ],
    "solutionText": "Offizielle Lösung (KB 3c):\n• Wacken: Metal und Hardrock · 220 € (3 Tage)\n• Rock im Park: meistens im Juni · 149 € (3 Tage)\n• Apple Tree: 1.–4. August · 90 € (4 Tage)"
   },
   {
    "id": "kb_4a",
    "source": "KB",
    "badge": "KB 4a",
    "title": "Vorbereitung auf ein Festival (5 Bereiche)",
    "instruction": "Was muss man vor der Reise zu einem Festival organisieren? Notieren Sie Ideen zu allen fünf Bereichen.",
    "type": "writing",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\"><strong>Bereiche:</strong> Unterkunft | vor der Abfahrt | Fahrt | Verpflegung | Gepäck<br><em>Beispiel:</em> „Man muss eine Unterkunft reservieren.“ — „Genau, einen Campingplatz oder eine andere Unterkunft, zum Beispiel bei Freunden.“</div>",
    "promptText": "Unterkunft: …\nvor der Abfahrt: …\nFahrt: …\nVerpflegung: …\nGepäck: …",
    "solutionText": "Offizielle Lösungsvorschläge (KB 4a):\n• Unterkunft: bei Freunden / auf dem Campingplatz / im Hotel / in der Jugendherberge übernachten, Zelt mitnehmen/aufbauen\n• vor der Abfahrt: Tickets kaufen/ausdrucken, für Haustiere sorgen, Handy aufladen, Freunde/Familie informieren\n• Fahrt: mit Auto/Bus/Zug fahren, Mitfahrgelegenheit suchen, Fahrkarten kaufen, tanken\n• Verpflegung: Getränke und Essen einpacken/mitnehmen oder auf dem Festival kaufen\n• Gepäck: Rucksack, Koffer, Tasche, bequeme Kleidung, Sonnenschutz, Sonnenbrille"
   },
   {
    "id": "kb_4b",
    "source": "KB",
    "badge": "KB 4b",
    "title": "Nachrichten A–E von Lina und Marek den Themen zuordnen",
    "instruction": "Lesen Sie die Nachrichten A–E und ordnen Sie sie jeweils dem passenden Thema aus 4a zu.",
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:12px;\">\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Marek</div>\n          <p style=\"margin:6px 0;\"><strong>A:</strong> Hast du schon alles gepackt? Mein Rucksack ist fertig.</p>\n          <p style=\"margin:6px 0;\"><strong>B:</strong> Hast du jemanden für die Katzen gefunden? Mir fällt niemand ein …</p>\n          <p style=\"margin:6px 0;\"><strong>C:</strong> Haben wir für den Zug eigentlich eine Reservierung? Auf den Fahrkarten steht nichts.</p>\n        </div>\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Lina</div>\n          <p style=\"margin:6px 0;\"><strong>D:</strong> Nehmen wir noch etwas zum Essen mit? Unterwegs ist es teuer – und nicht so lecker …</p>\n          <p style=\"margin:6px 0;\"><strong>E:</strong> Für die Übernachtung müssen wir nichts mitbringen, oder? Sollen wir deinen Freunden etwas schenken?</p>\n        </div>\n      </div>",
    "type": "matching",
    "options": [
     "Gepäck",
     "vor der Abfahrt",
     "Fahrt",
     "Verpflegung",
     "Unterkunft"
    ],
    "items": [
     {
      "q": "Nachricht A (Rucksack gepackt)",
      "ans": "Gepäck"
     },
     {
      "q": "Nachricht B (jemanden für die Katzen finden)",
      "ans": "vor der Abfahrt"
     },
     {
      "q": "Nachricht C (Zug & Reservierung)",
      "ans": "Fahrt"
     },
     {
      "q": "Nachricht D (Essen mitnehmen)",
      "ans": "Verpflegung"
     },
     {
      "q": "Nachricht E (Übernachtung bei Freunden)",
      "ans": "Unterkunft"
     }
    ],
    "solutionText": "Offizielle Lösung (KB 4b): A Gepäck · B vor der Abfahrt · C Fahrt · D Verpflegung · E Unterkunft"
   },
   {
    "id": "kb_4c",
    "source": "KB",
    "badge": "KB 4c",
    "title": "Grammatik entdecken: Indefinitpronomen",
    "grammarId": "g_indefinit",
    "instruction": "Lesen Sie die markierten Pronomen in 4b (jemand, niemand, alles, etwas, nichts) und wählen Sie jeweils die richtige Regel.",
    "type": "choice",
    "items": [
     {
      "q": "1. man, jemand und niemand stehen für …",
      "opts": [
       "Sachen",
       "Personen"
      ],
      "ans": "Personen"
     },
     {
      "q": "2. Man verwendet sie immer im …",
      "opts": [
       "Singular",
       "Plural"
      ],
      "ans": "Singular"
     },
     {
      "q": "3. alles, etwas/was und nichts stehen für …",
      "opts": [
       "Sachen",
       "Personen"
      ],
      "ans": "Sachen"
     }
    ],
    "solutionText": "Offizielle Lösung (KB 4c): 1 Personen · 2 Singular · 3 Sachen"
   },
   {
    "id": "kb_4d",
    "source": "KB",
    "badge": "KB 4d · 🎧 2.53",
    "title": "Indefinitpronomen einsetzen & „Gut gesagt: etwas/was“",
    "audioId": "kb_2_53",
    "grammarId": "g_indefinit",
    "redemittelId": "r_alltag",
    "instruction": "Ergänzen Sie die passenden Indefinitpronomen aus dem Wortkasten in 1–6. Hören Sie auch 2.53 „Gut gesagt: etwas/was“.",
    "wordBank": [
     "alles",
     "etwas",
     "jemand",
     "man",
     "nichts",
     "niemand"
    ],
    "type": "cloze",
    "items": [
     {
      "pre": "1. Kann mir bitte",
      "post": "helfen?",
      "ans": "jemand"
     },
     {
      "pre": "2. Da ist keiner. Ich habe",
      "post": "gesehen. Und du?",
      "ans": "niemand",
      "alt": [
       "niemanden"
      ]
     },
     {
      "pre": "3. Willst du",
      "post": "essen?",
      "ans": "etwas",
      "alt": [
       "was"
      ]
     },
     {
      "pre": "4. Kann",
      "post": "hier Getränke kaufen?",
      "ans": "man"
     },
     {
      "pre": "5. Können wir jetzt fahren? Hast du",
      "post": "gepackt?",
      "ans": "alles"
     },
     {
      "pre": "6. Hast du ganz sicher",
      "post": "vergessen?",
      "ans": "nichts"
     }
    ],
    "solutionText": "Offizielle Lösung (KB 4d): 1 jemand · 2 niemand · 3 etwas · 4 man · 5 alles · 6 nichts"
   },
   {
    "id": "kb_5a",
    "source": "KB",
    "badge": "KB 5a–b · 🎧 2.54",
    "title": "Aussprache: Rückfragen hören & ein Gespräch schreiben",
    "audioId": "kb_2_54",
    "grammarId": "g_satzzeichen",
    "instruction": "Hören Sie und lesen Sie mit. Achten Sie auf die Betonung der Rückfragen.",
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:10px;\">\n        <div class=\"bk-dlg-col\">\n          ○ Wer spielt auf dem Festival?<br>\n          ● Namika.<br>\n          ○ <u>Wer</u> spielt da?<br>\n          ● Namika, eine deutsche Sängerin. Sie hat „Lieblingsmensch“ gesungen.\n        </div>\n        <div class=\"bk-dlg-col\">\n          ○ <u>Was</u> hat sie gesungen?<br>\n          ● „Lieblingsmensch“. Warum kennst du das Lied denn nicht?<br>\n          ○ <u>Warum</u> ich das nicht kenne? Vielleicht, weil ich nie Radio höre …\n        </div>\n      </div>",
    "type": "writing",
    "promptText": "A: Wann gehen wir ins Kino?\nB: Am Samstag.\nA: Wann gehen wir? …",
    "solutionText": "Tipp (KB 5a–b): Bei Rückfragen wird das Fragewort (WER / WAS / WANN / WO / WARUM) besonders stark betont."
   },
   {
    "id": "kb_5b",
    "source": "KB",
    "badge": "KB 5b",
    "type": "writing",
    "title": "Schreiben Sie zu zweit einen ähnlichen Dialog und spielen Sie vor",
    "instruction": "Schreiben Sie zu zweit einen ähnlichen Dialog und spielen Sie vor.",
    "promptText": "Schreiben Sie zu zweit einen ähnlichen Dialog und spielen Sie vor.",
    "solutionText": "Individuelle Lösung."
   },
   {
    "id": "kb_6a",
    "source": "KB",
    "badge": "KB 6a",
    "title": "Und Ihre Musik? Vier Fragen beantworten",
    "instruction": "Beantworten Sie die vier Fragen zu Ihren Musikvorlieben.",
    "type": "writing",
    "promptText": "1. Was für Musik hörst du gern?\n2. Wann hörst du gern Musik?\n3. Welche Konzerte hast du schon besucht?\n4. Welchen Star möchtest du gern live sehen?",
    "solutionText": "Offizielle Lösungsvorschläge (KB 6a):\n• Ich höre gern Pop.\n• Ich höre jeden Abend Musik.\n• Ich war erst auf einem Konzert: auf dem letzten Konzert von Ed Sheeran.\n• Ich möchte gern Adele live sehen."
   },
   {
    "id": "kb_6b",
    "source": "KB",
    "badge": "KB 6b–c",
    "title": "Eine Band / eine(n) Musiker(in) & Ihr Lieblingslied vorstellen",
    "redemittelId": "r_musik",
    "instruction": "Recherchieren Sie Informationen zu einer Band oder einem Musiker aus Ihrem Land. Präsentieren Sie die Band oder die Person.",
    "type": "writing",
    "promptText": "Band / Musiker/in (Name, seit wann, Herkunft, Mitglieder): …\nMusikstil: …\nLieder & Lieblingslied (Worum geht es?): …",
    "solutionText": "Mustertext (KB 6b–c):\n„Die Band heißt ‚AnnenMayKantereit‘ und kommt aus Köln. Es gibt sie seit 2011 und sie hat vier Mitglieder. Die Musik ist rockig und melodisch. Ein bekanntes Lied heißt ‚Pocahontas‘. In vielen Liedern geht es um Liebe, Alltag und Gefühle. Am besten gefällt mir das Lied …, weil …“"
   },
   {
    "id": "kb_6c",
    "source": "KB",
    "badge": "KB 6c",
    "type": "writing",
    "title": "Worum geht es in Ihrem Lieblingslied? Erzählen Sie auf Deutsch",
    "instruction": "Worum geht es in Ihrem Lieblingslied? Erzählen Sie auf Deutsch.",
    "promptText": "Worum geht es in Ihrem Lieblingslied? Erzählen Sie auf Deutsch.",
    "solutionText": "Individuelle Lösung."
   },
   {
    "id": "ub_3a",
    "source": "ÜB",
    "badge": "ÜB 3a",
    "title": "Ticket online kaufen: Schritte 1–5 zuordnen",
    "redemittelId": "r_alltag",
    "instruction": "Was passt zu welchem Schritt beim Online-Kauf? Ordnen Sie die Begriffe aus dem Wortkasten zu.",
    "wordBank": [
     "Kontaktdaten",
     "Warenkorb",
     "Versandart",
     "Zahlungsart"
    ],
    "exampleLine": "1. Stehplatz / Sitzplatz Balkon / Reihe → Ticketwahl",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\"><strong>Wichtige Abkürzungen:</strong> inkl. = inklusive · Mwst. = Mehrwertsteuer · zzgl. = zuzüglich · AGB = Allgemeine Geschäftsbedingungen</div>",
    "type": "cloze",
    "items": [
     {
      "pre": "2. E-Mail-Adresse, Rechnungsinformationen, Name, Adresse, Telefon:",
      "ans": "Kontaktdaten"
     },
     {
      "pre": "3. 2 × Milky Chance, Zwischensumme 76,90 €, inkl. 19 % Mwst. zzgl. Versandkosten:",
      "ans": "Warenkorb"
     },
     {
      "pre": "4. Online-Ticket (kostenlos) oder Versand per Post (+ 4,90 € Gebühr):",
      "ans": "Versandart"
     },
     {
      "pre": "5. Kreditkarte, Sofort-Überweisung, Kauf per Rechnung, AGB zustimmen:",
      "ans": "Zahlungsart"
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 3a): 1. Ticketwahl · 2. Kontaktdaten · 3. Warenkorb · 4. Versandart · 5. Zahlungsart"
   },
   {
    "id": "ub_3b",
    "source": "ÜB",
    "badge": "ÜB 3b · 🎧 2.42",
    "title": "Der Ticketkauf: Fragen zum Gespräch beantworten",
    "audioId": "ub_2_42",
    "instruction": "Hören Sie das Gespräch von Lina und ihrer Freundin (Track 2.42) und ergänzen Sie die Antworten.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Wann ist das Konzert?",
      "ans": "am 1. September",
      "alt": [
       "am ersten September",
       "1. September"
      ]
     },
     {
      "pre": "2. Wie teuer sind die Tickets?",
      "ans": "Stehplatz 59 Euro",
      "alt": [
       "59 Euro",
       "zusammen 118 Euro",
       "118 Euro",
       "59 €"
      ]
     },
     {
      "pre": "3. Wie zahlt Lina?",
      "ans": "Kreditkarte",
      "alt": [
       "mit Kreditkarte",
       "mit ihrer Kreditkarte"
      ]
     },
     {
      "pre": "4. Wie möchte sie die Tickets bekommen?",
      "ans": "Online-Tickets",
      "alt": [
       "Online-Ticket",
       "als Online-Ticket"
      ]
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 3b): 1. am 1. September · 2. Stehplatz 59 Euro (zusammen 118 €) · 3. Kreditkarte · 4. Online-Tickets"
   },
   {
    "id": "ub_3c",
    "source": "ÜB",
    "badge": "ÜB 3c",
    "title": "Ticket-Bestellformular für „Milky Chance“ ausfüllen",
    "instruction": "Sie möchten zwei Karten für Milky Chance kaufen. Tragen Sie Ihre Daten für die Schritte 1–5 (wie in ÜB 3a) ein.",
    "type": "writing",
    "promptText": "1. Ticketwahl: 2 × Stehplatz (je 38,45 € = 76,90 €)\n2. Kontaktdaten (Name, E-Mail, Adresse, Vorwahl/Rufnummer): …\n3. Warenkorb kontrolliert: …\n4. Versandart (Online-Ticket / Post): …\n5. Zahlungsart & AGB: …",
    "solutionText": "Muster: 1. 2 × Stehplatz · 2. Max Mustermann, Privatkunde, … · 3. Zwischensumme 76,90 € · 4. Online-Ticket (kostenlos) · 5. Kreditkarte / Sofort-Überweisung + AGB zugestimmt."
   },
   {
    "id": "ub_4a",
    "source": "ÜB",
    "badge": "ÜB 4a",
    "title": "man, jemand oder niemand ergänzen",
    "grammarId": "g_indefinit",
    "instruction": "Ergänzen Sie man, jemand(en) oder niemand in den sieben Sätzen.",
    "sideImg": {
     "src": "assets/kap12/ub_4a_konzert.webp",
     "caption": "Volles Konzert vor der Bühne"
    },
    "wordBank": [
     "man",
     "jemand",
     "jemanden",
     "niemand"
    ],
    "exampleLine": "1. Man sieht ja gar nichts!",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Hast du schon",
      "post": "gesehen?",
      "ans": "jemand(en)",
      "alt": [
       "jemand",
       "jemanden"
      ]
     },
     {
      "pre": "3. Nein, es ist noch",
      "post": "auf der Bühne.",
      "ans": "niemand"
     },
     {
      "pre": "4. Hier hat",
      "post": "mehr Platz, es ist so voll!",
      "ans": "niemand"
     },
     {
      "pre": "5. Kann mir bitte",
      "post": "helfen?",
      "ans": "jemand"
     },
     {
      "pre": "6.",
      "post": "hilft mir, es ist schrecklich.",
      "ans": "Niemand"
     },
     {
      "pre": "7. Es ist so laut,",
      "post": "kann gar nichts verstehen.",
      "ans": "man"
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 4a): 1. Man · 2. jemand(en) · 3. niemand · 4. niemand · 5. jemand · 6. Niemand · 7. man"
   },
   {
    "id": "ub_4b",
    "source": "ÜB",
    "badge": "ÜB 4b",
    "title": "Indefinitpronomen in Ihrer Sprache vergleichen",
    "instruction": "Wie heißen die drei Sätze in Ihrer Sprache? Notieren Sie die Übersetzungen und vergleichen Sie.",
    "type": "writing",
    "promptText": "1. Man versteht ja nichts, es ist so laut. → …\n2. Kann mir bitte jemand helfen? → …\n3. Niemand hilft mir. → …",
    "solutionText": "Übersetzen Sie die drei Sätze in Ihre Erstsprache/Ausgangssprache und achten Sie darauf, wie unpersönliches „man“, „jemand“ und „niemand“ dort ausgedrückt werden."
   },
   {
    "id": "ub_4c",
    "source": "ÜB",
    "badge": "ÜB 4c",
    "title": "alles, etwas oder nichts wählen",
    "grammarId": "g_indefinit",
    "instruction": "Was passt in den vier Situationen? Wählen Sie alles, etwas oder nichts.",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\"><strong>Hinweis:</strong> <em>Alles</em> ist super. → <strong>Singular</strong> · <em>Alle</em> (Leute) sind nett. → <strong>Plural</strong></div>",
    "type": "choice",
    "items": [
     {
      "q": "1. Tolle Musik. Ich weiß aber nicht, ob die Texte gut sind. Ich habe … verstanden.",
      "opts": [
       "alles",
       "etwas",
       "nichts"
      ],
      "ans": "nichts"
     },
     {
      "q": "2. Hallo Schwesterchen! Bin schon unterwegs zum Konzert, hab‘ aber … Wichtiges vergessen: Kannst du mein Ticket mitbringen? 🙂 Danke!!!",
      "opts": [
       "alles",
       "etwas",
       "nichts"
      ],
      "ans": "etwas"
     },
     {
      "q": "3. Schönes Festival, tolle Bands! … ist super. Leider bald vorbei.",
      "opts": [
       "Alles",
       "Etwas",
       "Nichts"
      ],
      "ans": "Alles"
     },
     {
      "q": "4. Das Konzert ist prima, aber … passt nicht: das Wetter! Nur Regen.",
      "opts": [
       "alles",
       "etwas",
       "nichts"
      ],
      "ans": "etwas"
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 4c): 1. nichts · 2. etwas · 3. Alles · 4. etwas"
   },
   {
    "id": "ub_5a",
    "source": "ÜB",
    "badge": "ÜB 5a · 🎧 2.43",
    "title": "Aussprache: Was ist in den Rückfragen betont?",
    "audioId": "ub_2_43",
    "grammarId": "g_satzzeichen",
    "instruction": "Hören Sie die vier Mini-Gespräche (Track 2.43) und notieren Sie jeweils das betonte Fragewort in der Rückfrage.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Gehen wir zum Festival in Leipzig? —",
      "post": "ist das Festival? — In Leipzig.",
      "ans": "Wo"
     },
     {
      "pre": "2. Das Festival ist im Juli. —",
      "post": "ist das Festival? — Im Juli.",
      "ans": "Wann"
     },
     {
      "pre": "3. Auf dem Festival spielt auch Mark Forster. —",
      "post": "spielt da? — Mark Forster.",
      "ans": "Wer"
     },
     {
      "pre": "4. Die Tickets kosten 62 Euro. —",
      "post": "kosten die Tickets? — 62 Euro.",
      "ans": "Wie viel"
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 5a): 1. Wo · 2. Wann · 3. Wer · 4. Wie viel"
   },
   {
    "id": "ub_5b",
    "source": "ÜB",
    "badge": "ÜB 5b–c · 🎧 2.44",
    "title": "Rückfragen selbst sprechen & Partnerübung",
    "audioId": "ub_2_44",
    "images": [
     {
      "src": "assets/kap12/ub_5b_rueckfrage.webp",
      "caption": "„Ich komme aus Rom.“ — „Woher kommst du?“",
      "size": "sm"
     }
    ],
    "instruction": "Hören Sie die Gespräche aus 5a und stellen Sie die Rückfragen. Vergleichen Sie Ihre Aussprache.",
    "type": "writing",
    "promptText": "1. Ich komme aus Rom. — Woher kommst du?\n2. …",
    "solutionText": "Beispiel (ÜB 5b–c): „Ich wohne in München.“ — „WO wohnst du?“ · „Mein Bruder heißt Lukas.“ — „WIE heißt dein Bruder?“"
   },
   {
    "id": "ub_5c",
    "source": "ÜB",
    "badge": "ÜB 5c",
    "type": "writing",
    "title": "Erzählen Sie fünf Dinge",
    "instruction": "Erzählen Sie fünf Dinge. Ihr Partner versteht Sie schlecht und fragt nach.",
    "promptText": "Erzählen Sie fünf Dinge. Ihr Partner versteht Sie schlecht und fragt nach.",
    "solutionText": "Individuelle Lösung."
   },
   {
    "id": "ub_6a",
    "source": "ÜB",
    "badge": "ÜB 6a",
    "title": "Silbenrätsel: Musiker und Musik (Artikel & Plural)",
    "instruction": "Bilden Sie aus den Silben sechs Nomen rund um Musik und schreiben Sie sie mit Artikel und Pluralform (wie im Beispiel).",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\"><strong>Silben:</strong> <s>AL</s> | BÜH | <s>BUM</s> | FES | GER | KER | KON | MU | NE | SÄN | SI | TI | VAL | ZERT</div>",
    "exampleLine": "1. das Album, Alben",
    "type": "cloze",
    "items": [
     {
      "pre": "2. (KON + ZERT):",
      "ans": "das Konzert, Konzerte",
      "alt": [
       "das Konzert, die Konzerte"
      ]
     },
     {
      "pre": "3. (BÜH + NE):",
      "ans": "die Bühne, Bühnen",
      "alt": [
       "die Bühne, die Bühnen"
      ]
     },
     {
      "pre": "4. (FES + TI + VAL):",
      "ans": "das Festival, Festivals",
      "alt": [
       "das Festival, die Festivals"
      ]
     },
     {
      "pre": "5. (MU + SI + KER):",
      "ans": "der Musiker, Musiker",
      "alt": [
       "der Musiker, die Musiker"
      ]
     },
     {
      "pre": "6. (SÄN + GER):",
      "ans": "der Sänger, Sänger",
      "alt": [
       "der Sänger, die Sänger"
      ]
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 6a): das Album, Alben · das Konzert, Konzerte · die Bühne, Bühnen · das Festival, Festivals · der Musiker, Musiker · der Sänger, Sänger"
   },
   {
    "id": "ub_6b",
    "source": "ÜB",
    "badge": "ÜB 6b",
    "title": "Sätze über Mark Forster kategorisieren (M, S oder L)",
    "instruction": "Welche Sätze sind über den Musiker (M), welche über den Musikstil (S) und welche über seine Lieder (L)?",
    "sideImg": {
     "src": "assets/kap12/ub_6b_saenger.webp",
     "caption": "Sänger live auf der Bühne"
    },
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "M",
     "S",
     "L"
    ],
    "rows": [
     {
      "label": "1. Der Musiker kommt aus Süddeutschland.",
      "ans": "M"
     },
     {
      "label": "2. Die Texte von seinen Liedern sind auf Deutsch.",
      "ans": "L"
     },
     {
      "label": "3. Er macht seit über 10 Jahren Musik und kann auch gut Klavier spielen.",
      "ans": "M"
     },
     {
      "label": "4. Es geht oft um Liebe, Gefühle oder einfach das Leben der Menschen.",
      "ans": "L"
     },
     {
      "label": "5. Am besten gefällt mir „Sowieso“, weil der Text echt witzig ist.",
      "ans": "L"
     },
     {
      "label": "6. Die Musik ist meistens schnell und mit vielen Instrumenten.",
      "ans": "S"
     },
     {
      "label": "7. Ich finde die Musik von Mark Forster toll, denn er macht schöne Popmusik.",
      "ans": "S"
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 6b): 1 M · 2 L · 3 M · 4 L · 5 L · 6 S · 7 S"
   },
   {
    "id": "ub_6c",
    "source": "ÜB",
    "badge": "ÜB 6c · 🎧 2.45",
    "title": "Reihenfolge der Sätze über Mark Forster hören",
    "audioId": "ub_2_45",
    "instruction": "Hören Sie die Informationen über Mark Forster (Track 2.45) und notieren Sie die Reihenfolge der Sätze 1–7 aus ÜB 6b.",
    "exampleLine": "1. Satz im Hörtext: 7",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Satz:",
      "ans": "7"
     },
     {
      "pre": "2. Satz:",
      "ans": "1"
     },
     {
      "pre": "3. Satz:",
      "ans": "3"
     },
     {
      "pre": "4. Satz:",
      "ans": "6"
     },
     {
      "pre": "5. Satz:",
      "ans": "2"
     },
     {
      "pre": "6. Satz:",
      "ans": "4"
     },
     {
      "pre": "7. Satz:",
      "ans": "5"
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 6c): 7, 1, 3, 6, 2, 4, 5"
   }
  ]
 },
 {
  "id": "mod3",
  "short": "3. Kurz gemeldet & Relativsätze",
  "title": "Modul 3 · Kurz gemeldet: Zeitungsmeldungen & Relativsätze (KB S. 66–67 · ÜB S. 146–149)",
  "sub": "Zeitungsmeldungen verstehen, Relativsätze im Nominativ & Akkusativ (inkl. eingeschobener Sätze) & Satzzeichen",
  "tasks": [
   {
    "id": "kb_7a",
    "source": "KB",
    "badge": "KB 7a–b",
    "title": "Drei Zeitungsmeldungen (A, B, C) lesen & zusammenfassen",
    "instruction": "Lesen Sie die drei Zeitungsmeldungen A, B und C, markieren Sie die wichtigsten Informationen und fassen Sie eine Meldung kurz zusammen.",
    "images": [
     {
      "src": "assets/kap12/kb_7a_A.webp",
      "caption": "A · Radiosprecher",
      "size": "sm"
     },
     {
      "src": "assets/kap12/kb_7a_B.webp",
      "caption": "B · Flohmarkt",
      "size": "sm"
     },
     {
      "src": "assets/kap12/kb_7a_C.webp",
      "caption": "C · Konzert",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.5;\">\n        <strong>A · Radiosprecher verschläft Nachrichten:</strong> Die ganze Nacht hat der bekannte Radiosprecher Peter Veit am Bett von seiner zweijährigen, kranken Tochter verbracht. Sehr müde ist er am nächsten Morgen zur Arbeit gekommen und hat dann im Studio auf seinen Einsatz gewartet. Und die Hörer haben wie immer auf die Nachrichten gewartet. Aber plötzlich war im Radio zwei Minuten lang Stille. Der Nachrichtensprecher ist eingeschlafen und hat die Nachrichten verpasst!<br><br>\n        <strong>B · Schnäppchen auf dem Flohmarkt:</strong> Der Sammler Karl T. aus Rügen hat vor einigen Wochen auf einem Flohmarkt in Wien mehrere Bilder gekauft. Besonders gut hat ihm ein kleines Bild von einem See gefallen. Für nur 8 Euro hat er es bekommen. Er hat das Bild einer befreundeten Kunstexpertin gezeigt. Die Expertin hat bestätigt, dass das Bild sehr alt und wertvoll ist. Es hat einen Wert von über 8.000 Euro.<br><br>\n        <strong>C · Sängerin ohne Stimme:</strong> Bei einem Konzert in Graz mussten die Fans von der Band „Gedankensprung“ flexibel sein. Das Konzert hat ganz normal angefangen, aber plötzlich hatte die Sängerin keine Stimme mehr. Zum Glück waren die Fans gut gelaunt und haben die Lieder sofort selbst laut gesungen. Das Konzert hat dann nur 50 Minuten gedauert, aber die Stimmung war super. Die Band hat sich bei den Fans mit einem Getränk für jeden bedankt.\n      </div>",
    "type": "writing",
    "promptText": "Kurzzusammenfassung (A, B oder C): …",
    "solutionText": "Offizielle Lösung (KB 7b):\n• A: Ein bekannter Radiosprecher war nachts bei seiner kranken Tochter. Als er die Nachrichten lesen sollte, ist er eingeschlafen und die Hörer hörten zwei Minuten lang nichts.\n• B: Ein Mann hat auf einem Flohmarkt für 8 Euro ein schönes Bild gekauft. Er hat es einer Expertin gezeigt und erfahren, dass das Bild einen Wert von 8.000 Euro hat.\n• C: Eine Band hat in Graz ein Konzert gegeben, aber plötzlich hatte die Sängerin keine Stimme mehr. Die Fans haben die Lieder selbst gesungen. Die Band hat sich mit einem Getränk für jeden bedankt."
   },
   {
    "id": "kb_7b",
    "source": "KB",
    "badge": "KB 7b",
    "type": "writing",
    "title": "Was ist passiert? Informieren Sie Ihre Gruppe über Ihren Text",
    "instruction": "Was ist passiert? Informieren Sie Ihre Gruppe über Ihren Text.",
    "promptText": "Was ist passiert? Informieren Sie Ihre Gruppe über Ihren Text.",
    "solutionText": "Individuelle Lösung."
   },
   {
    "id": "kb_7c",
    "source": "KB",
    "badge": "KB 7c",
    "title": "Relativsätze im Nominativ zuordnen (1–4 → A–D)",
    "grammarId": "g_relativ_nom",
    "instruction": "Was passt zusammen? Ordnen Sie den Satzanfängen 1–4 die passenden Relativsätze A–D zu.",
    "type": "book-two-col",
    "options": [
     "A",
     "B",
     "C",
     "D"
    ],
    "items": [
     {
      "q": "1. Peter Veit ist ein Radiosprecher,",
      "ans": "B"
     },
     {
      "q": "2. Karl T. hat ein Bild gekauft,",
      "ans": "D"
     },
     {
      "q": "3. Auf der Bühne war eine Sängerin,",
      "ans": "A"
     },
     {
      "q": "4. Es waren die Fans,",
      "ans": "C"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "die keine Stimme mehr hatte."
     },
     {
      "k": "B",
      "txt": "der vor den Nachrichten eingeschlafen ist."
     },
     {
      "k": "C",
      "txt": "die fast alle Lieder gesungen haben."
     },
     {
      "k": "D",
      "txt": "das ihm gut gefallen hat."
     }
    ],
    "solutionText": "Offizielle Lösung (KB 7c): 1 B · 2 D · 3 A · 4 C"
   },
   {
    "id": "kb_7d",
    "source": "KB",
    "badge": "KB 7d",
    "title": "Relativsätze im Nominativ bilden",
    "grammarId": "g_relativ_nom",
    "instruction": "Verbinden Sie jeweils die beiden Sätze zu einem Satz mit Relativsatz im Nominativ (wie im Beispiel).",
    "exampleLine": "1. Peter Veit hat eine Tochter. Die Tochter konnte nicht schlafen. → Peter Veit hat eine Tochter, die nicht schlafen konnte.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Karl T. ist ein Sammler. Der Sammler hat das Bild „See am Abend“ gekauft. →",
      "ans": "Karl T. ist ein Sammler, der das Bild „See am Abend“ gekauft hat.",
      "alt": [
       "Karl T. ist ein Sammler, der das Bild See am Abend gekauft hat."
      ]
     },
     {
      "pre": "3. Jetzt hat er ein wertvolles Bild. Das Bild war nicht teuer. →",
      "ans": "Jetzt hat er ein wertvolles Bild, das nicht teuer war."
     },
     {
      "pre": "4. Gestern war ich bei einem Konzert. Das Konzert hat mir super gefallen. →",
      "ans": "Gestern war ich bei einem Konzert, das mir super gefallen hat."
     },
     {
      "pre": "5. Die Band freut sich über die Zuschauer. Die Zuschauer klatschen nach jedem Lied. →",
      "ans": "Die Band freut sich über die Zuschauer, die nach jedem Lied klatschen."
     }
    ],
    "solutionText": "Offizielle Lösung (KB 7d):\n2. Karl T. ist ein Sammler, der das Bild „See am Abend“ gekauft hat.\n3. Jetzt hat er ein wertvolles Bild, das nicht teuer war.\n4. Gestern war ich bei einem Konzert, das mir super gefallen hat.\n5. Die Band freut sich über die Zuschauer, die nach jedem Lied klatschen."
   },
   {
    "id": "kb_8a",
    "source": "KB",
    "badge": "KB 8a",
    "title": "Im zweiten Satz das Verb und den Akkusativ erkennen",
    "grammarId": "g_relativ_akk",
    "instruction": "Lesen Sie die Sätze 1–5 und notieren Sie jeweils aus dem zweiten Satz das Verb (inkl. Infinitiv) und das Akkusativobjekt.",
    "exampleLine": "1. Ein Mann sammelt alte Teller. Er kauft die Teller auf Flohmärkten. → Verb: kauft | Akkusativ: die Teller",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Ein Schauspieler wartet auf seinen Einsatz. Er darf den Einsatz nicht verpassen. → Verb(en):",
      "post": "| Akkusativ: den Einsatz",
      "ans": "darf … verpassen",
      "alt": [
       "darf, verpassen",
       "darf verpassen",
       "darf / verpassen"
      ]
     },
     {
      "pre": "3. Ich habe teure Karten für ein Konzert gekauft. Ich möchte das Konzert unbedingt besuchen. → Akkusativ:",
      "ans": "das Konzert",
      "alt": [
       "möchte … besuchen / das Konzert"
      ]
     },
     {
      "pre": "4. Die Band spielt auf der Seebühne. Ich kenne die Band schon sehr lange. → Verb + Akkusativ:",
      "ans": "kenne die Band",
      "alt": [
       "kenne, die Band",
       "die Band"
      ]
     },
     {
      "pre": "5. In der Zeitung stehen oft Meldungen über bekannte Personen. Ich lese die Zeitung jeden Morgen. → Verb + Akkusativ:",
      "ans": "lese die Zeitung",
      "alt": [
       "lese, die Zeitung",
       "die Zeitung"
      ]
     }
    ],
    "solutionText": "Offizielle Lösung (KB 8a): 2. darf … verpassen, den Einsatz · 3. möchte … besuchen, das Konzert · 4. kenne, die Band · 5. lese, die Zeitung"
   },
   {
    "id": "kb_8b",
    "source": "KB",
    "badge": "KB 8b",
    "title": "Relativsätze im Akkusativ aus 8a bilden",
    "grammarId": "g_relativ_akk",
    "instruction": "Ergänzen Sie die Relativpronomen und Verben für die Sätze 1–5 aus KB 8a.",
    "type": "book-flow",
    "flowParts": [
     "1. Ein Mann sammelt alte Teller, ",
     {
      "num": "(1a)",
      "blank": 0
     },
     " er auf Flohmärkten ",
     {
      "num": "(1b)",
      "blank": 1
     },
     ".\n",
     "2. Ein Schauspieler wartet auf seinen Einsatz, ",
     {
      "num": "(2a)",
      "blank": 2
     },
     " er nicht ",
     {
      "num": "(2b)",
      "blank": 3
     },
     ".\n",
     "3. Ich habe teure Karten für ein Konzert gekauft, ",
     {
      "num": "(3a)",
      "blank": 4
     },
     " ich unbedingt ",
     {
      "num": "(3b)",
      "blank": 5
     },
     ".\n",
     "4. Die Band, ",
     {
      "num": "(4a)",
      "blank": 6
     },
     " ich schon sehr lange ",
     {
      "num": "(4b)",
      "blank": 7
     },
     ", spielt auf der Seebühne.\n",
     "5. In der Zeitung, ",
     {
      "num": "(5a)",
      "blank": 8
     },
     " ich jeden Morgen ",
     {
      "num": "(5b)",
      "blank": 9
     },
     ", stehen oft Meldungen über bekannte Personen."
    ],
    "items": [
     {
      "ans": "die"
     },
     {
      "ans": "kauft"
     },
     {
      "ans": "den"
     },
     {
      "ans": "verpassen darf"
     },
     {
      "ans": "das"
     },
     {
      "ans": "besuchen möchte"
     },
     {
      "ans": "die"
     },
     {
      "ans": "kenne"
     },
     {
      "ans": "die"
     },
     {
      "ans": "lese"
     }
    ],
    "solutionText": "Offizielle Lösung (KB 8b): 1. die / kauft · 2. den / verpassen darf · 3. das / besuchen möchte · 4. die / kenne · 5. die / lese"
   },
   {
    "id": "kb_8c",
    "source": "KB",
    "badge": "KB 8c",
    "title": "Relativsätze über Freunde und Bekannte schreiben",
    "grammarId": "g_relativ_akk",
    "instruction": "Bilden Sie aus den Vorgaben 1–6 ganze Sätze mit Relativsatz im Akkusativ (Namen nach Beispiel oder eigene Namen möglich).",
    "exampleLine": "1. Mira ist eine Kollegin, die ich schon lang kenne.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. …: Kollegin – ich kenne sie schon lang → Mira ist eine Kollegin,",
      "ans": "die ich schon lang kenne.",
      "alt": [
       "die ich schon lange kenne."
      ]
     },
     {
      "pre": "2. … und …: Freunde – ich treffe sie oft → Norberto und Miguel sind Freunde,",
      "ans": "die ich oft treffe."
     },
     {
      "pre": "3. …: Freund – ich habe ihn lang nicht gesehen → Gustav ist ein Freund,",
      "ans": "den ich lang nicht gesehen habe.",
      "alt": [
       "den ich lange nicht gesehen habe."
      ]
     },
     {
      "pre": "4. …: Kind – ich finde es sehr nett → Lara ist das Kind,",
      "ans": "das ich sehr nett finde."
     },
     {
      "pre": "5. …: Musikerin – ich höre sie gern → Namika ist die Musikerin,",
      "ans": "die ich gern höre."
     },
     {
      "pre": "6. …: Schauspieler – ich mag ihn gern → Elyas M‘Barek ist der Schauspieler,",
      "ans": "den ich gern mag."
     }
    ],
    "solutionText": "Offizielle Lösung (KB 8c):\n1. Mira ist eine Kollegin, die ich schon lang kenne.\n2. Norberto und Miguel sind Freunde, die ich oft treffe.\n3. Gustav ist ein Freund, den ich lang nicht gesehen habe.\n4. Lara ist das Kind, das ich sehr nett finde.\n5. Namika ist die Musikerin, die ich gern höre.\n6. Elyas M‘Barek ist der Schauspieler, den ich gern mag."
   },
   {
    "id": "kb_8d",
    "source": "KB",
    "badge": "KB 8d",
    "title": "Personen-Rätsel mit Relativsätzen schreiben",
    "grammarId": "g_relativ_akk",
    "instruction": "Schreiben Sie Relativsätze zu drei Personen (aus Ihrem Kurs oder Freundeskreis), ohne die Namen zu nennen.",
    "type": "writing",
    "promptText": "Beispiel: Wer ist der Mann, den ich oft auf dem Weg zum Kurs treffe? — Er ist auch der Mann, der gerne Lieder singt.\n1. …\n2. …\n3. …",
    "solutionText": "Muster: „Wer ist die Frau, die immer in der ersten Reihe sitzt und die ich oft in der Pause treffe?“"
   },
   {
    "id": "kb_9a",
    "source": "KB",
    "badge": "KB 9a–b",
    "title": "Das Prominenten-Quiz (5 Quiz-Fragen)",
    "grammarId": "g_relativ_akk",
    "instruction": "Notieren Sie fünf Quiz-Fragen mit Relativsätzen im Nominativ oder Akkusativ über bekannte Stars, Sportler oder Kunstwerke.",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\"><strong>Ideenkasten:</strong> das Lied … singt | … gewonnen hat | die Hauptrolle in … spielt | im Museum … hängt | alle im Film … gesehen haben | in … lebt | alle sehr gut finden</div>",
    "type": "writing",
    "promptText": "1. Wie heißt die Sängerin / der Sänger, die/der/den …?\n2. Wer ist die Schauspielerin / der Schauspieler, …?\n3. Wie heißt die Sportlerin / der Sportler, …?\n4. Wie heißt das Bild, das …?\n5. …",
    "solutionText": "Offizielle Lösungsvorschläge (KB 9a):\n• Wie heißt der Sänger, der das Lied „Achterbahn“ singt? (Clueso)\n• Wie heißt die deutsche Triathletin/Sportlerin, die den Ironman Hawaii gewonnen hat? (Anne Haug)\n• Wie heißt das Bild von Picasso über den Krieg, das in Madrid im Museum hängt? („Guernica“)\n• Wer ist der spanische Schauspieler, den alle im James-Bond-Film „Skyfall“ gesehen haben? (Javier Bardem)\n• Wie heißt der österreichische Schauspieler und Oscar-Preisträger, der in den USA lebt und den alle so gut finden? (Christoph Waltz)"
   },
   {
    "id": "kb_9b",
    "source": "KB",
    "badge": "KB 9b",
    "type": "writing",
    "title": "Stellen Sie Ihre Fragen im Kurs",
    "instruction": "Stellen Sie Ihre Fragen im Kurs. Wer gewinnt?",
    "promptText": "Stellen Sie Ihre Fragen im Kurs. Wer gewinnt?",
    "solutionText": "Individuelle Lösung."
   },
   {
    "id": "ub_7a",
    "source": "ÜB",
    "badge": "ÜB 7a",
    "title": "Wortschlange & Verben aus den Zeitungsmeldungen",
    "instruction": "Finden Sie acht Verben in der Wortschlange und ergänzen Sie sie in den Texten 1–3 in der richtigen Form.",
    "stimulusHtml": "<div class=\"note-box\" style=\"font-family:Consolas,monospace;letter-spacing:0.6px;word-break:break-all;margin-bottom:10px;\">AL<strong>VERBRINGEN</strong>GUSINGENTAPIWARTENOZKZEIGENDUAMUXANFANGENLOPSDREINSCHLAFENALKSBEDANKENARATIKAUFENOLBUVRUM</div>",
    "wordBank": [
     "gezeigt",
     "gekauft",
     "angefangen",
     "singen",
     "bedankt",
     "gewartet",
     "eingeschlafen"
    ],
    "type": "book-flow",
    "flowParts": [
     "1. Letzten Samstag war ich auf einem Flohmarkt und habe den ganzen Tag dort <em>verbracht</em>. Die Verkäufer haben mir viele Sachen ",
     {
      "num": "(1a)",
      "blank": 0
     },
     ". Besonders schön fand ich ein kleines Bild. Das habe ich sofort ",
     {
      "num": "(1b)",
      "blank": 1
     },
     ".\n\n",
     "2. Gestern war ich auf einem komischen Konzert. Es hat ganz normal ",
     {
      "num": "(2a)",
      "blank": 2
     },
     " und war super. Aber dann konnte die Sängerin plötzlich nicht mehr ",
     {
      "num": "(2b)",
      "blank": 3
     },
     ", ihre Stimme war einfach weg. Die Band hat weitergespielt und das Publikum hat gesungen. Am Ende hat sich die Sängerin bei uns allen ",
     {
      "num": "(2c)",
      "blank": 4
     },
     ".\n\n",
     "3. Gestern Abend war ich im Auto unterwegs und habe wie immer Radio gehört. Es war kurz vor acht und ich habe auf die Nachrichten ",
     {
      "num": "(3a)",
      "blank": 5
     },
     ". Als es dann acht Uhr war, ist nichts passiert. Es war einfach nur still. Ich glaube, der Radiosprecher ist ",
     {
      "num": "(3b)",
      "blank": 6
     },
     "."
    ],
    "items": [
     {
      "ans": "gezeigt"
     },
     {
      "ans": "gekauft"
     },
     {
      "ans": "angefangen"
     },
     {
      "ans": "singen"
     },
     {
      "ans": "bedankt"
     },
     {
      "ans": "gewartet"
     },
     {
      "ans": "eingeschlafen"
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 7a):\n1. verbracht, gezeigt, gekauft · 2. angefangen, singen, bedankt · 3. gewartet, eingeschlafen\n(8 Verben in der Schlange: verbringen, singen, warten, zeigen, anfangen, einschlafen, bedanken, kaufen)"
   },
   {
    "id": "ub_7b",
    "source": "ÜB",
    "badge": "ÜB 7b",
    "title": "Chat-Dialog: Passendes Relativpronomen ergänzen",
    "grammarId": "g_relativ_nom",
    "instruction": "Ergänzen Sie in den WhatsApp-Nachrichten die passenden Relativpronomen (der, das oder die).",
    "sideImg": {
     "src": "assets/kap12/ub_7b_freundinnen.webp",
     "caption": "Nachricht von Sandra und Eva"
    },
    "wordBank": [
     "der",
     "das",
     "die"
    ],
    "type": "book-flow",
    "flowParts": [
     "— Guten Morgen, bist du schon wach?\n",
     "— Ja, … so halb … Gestern habe ich eine neue Serie angeschaut, ",
     {
      "num": "(1)",
      "blank": 0
     },
     " seit einem Monat läuft. Kennst du „Run away“?\n",
     "— Ist das die Serie, ",
     {
      "num": "(2)",
      "blank": 1
     },
     " schon einen Preis bekommen hat?\n",
     "— Genau, sie ist total lustig! Danach habe ich noch mit Luan gechattet.\n",
     "— Luan? Ist das dein Freund, ",
     {
      "num": "(3)",
      "blank": 2
     },
     " in England lebt?\n",
     "— Ja, in London.\n",
     "— Ich habe gestern Sandra und Eva getroffen, ",
     {
      "num": "(4)",
      "blank": 3
     },
     " gerade zu Besuch sind.\n",
     "— Sandra und Eva? Warum hast du mir nichts gesagt???\n",
     "— Weil du die Freundin bist, ",
     {
      "num": "(5)",
      "blank": 4
     },
     " sich gleich freut! Schau mal aus dem Fenster, wir haben Frühstück mitgebracht … 🙂"
    ],
    "items": [
     {
      "ans": "die"
     },
     {
      "ans": "die"
     },
     {
      "ans": "der"
     },
     {
      "ans": "die"
     },
     {
      "ans": "die"
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 7b): 1. die · 2. die · 3. der · 4. die · 5. die"
   },
   {
    "id": "ub_7c",
    "source": "ÜB",
    "badge": "ÜB 7c",
    "title": "Fünf Sätze mit Relativsätzen im Nominativ schreiben",
    "grammarId": "g_relativ_nom",
    "instruction": "Bilden Sie Sätze aus den Vorgaben 1–4 mit der, das oder die (Satz 5 in der Lösung als freie Idee).",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\"><strong>Satz 5 (frei):</strong> „Ich bin die Person, die …“ (z. B. <em>die immer gerne hilft / die am liebsten lange schläft</em>)</div>",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Kennst du Erik, (studieren / seit zwei Jahren / in Berlin / ?)",
      "ans": "Kennst du Erik, der seit zwei Jahren in Berlin studiert?",
      "alt": [
       "der seit zwei Jahren in Berlin studiert?"
      ]
     },
     {
      "pre": "2. Lisa ist das Mädchen, (gehen / oft / ins Kino / .)",
      "ans": "Lisa ist das Mädchen, das oft ins Kino geht.",
      "alt": [
       "das oft ins Kino geht."
      ]
     },
     {
      "pre": "3. Frau Diazzi ist meine Nachbarin, (arbeiten / an einer Sprachenschule / .)",
      "ans": "Frau Diazzi ist meine Nachbarin, die an einer Sprachenschule arbeitet.",
      "alt": [
       "die an einer Sprachenschule arbeitet."
      ]
     },
     {
      "pre": "4. Ich sehe jeden Morgen einen Mann, (hören / Musik / beim Joggen / laut / .)",
      "ans": "Ich sehe jeden Morgen einen Mann, der beim Joggen laut Musik hört.",
      "alt": [
       "der beim Joggen laut Musik hört."
      ]
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 7c):\n1. Kennst du Erik, der seit zwei Jahren in Berlin studiert?\n2. Lisa ist das Mädchen, das oft ins Kino geht.\n3. Frau Diazzi ist meine Nachbarin, die an einer Sprachenschule arbeitet.\n4. Ich sehe jeden Morgen einen Mann, der beim Joggen laut Musik hört.\n5. (frei): Ich bin die Person, die …"
   },
   {
    "id": "ub_7d",
    "source": "ÜB",
    "badge": "ÜB 7d",
    "title": "Patricks Fotos 1–5: Relativsätze ergänzen",
    "grammarId": "g_relativ_nom",
    "instruction": "Sehen Sie die Zeichnungen 1–5 an und ergänzen Sie die passenden Relativsätze.",
    "images": [
     {
      "src": "assets/kap12/ub_7d_1.webp",
      "caption": "1 · Lena",
      "size": "sm"
     },
     {
      "src": "assets/kap12/ub_7d_2.webp",
      "caption": "2 · Tobias",
      "size": "sm"
     },
     {
      "src": "assets/kap12/ub_7d_3.webp",
      "caption": "3 · Markus",
      "size": "sm"
     },
     {
      "src": "assets/kap12/ub_7d_4.webp",
      "caption": "4 · Nachbarn",
      "size": "sm"
     },
     {
      "src": "assets/kap12/ub_7d_5.webp",
      "caption": "5 · Kinder",
      "size": "sm"
     }
    ],
    "exampleLine": "1. Das hier ist Lena, die ein Eis isst.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Und hier siehst du Tobias,",
      "ans": "der Fahrrad fährt.",
      "alt": [
       "der Rad fährt.",
       "der Fahrrad fährt"
      ]
     },
     {
      "pre": "3. Kennst du den Mann,",
      "post": "? Das ist Markus.",
      "ans": "der kocht",
      "alt": [
       "der gerade kocht"
      ]
     },
     {
      "pre": "4. Das hier sind meine Nachbarn,",
      "ans": "die grillen.",
      "alt": [
       "die im Garten grillen.",
       "die im Garten grillen",
       "die grillen"
      ]
     },
     {
      "pre": "5. Bei uns sind oft Kinder,",
      "ans": "die Fußball spielen.",
      "alt": [
       "die Fussball spielen.",
       "die Fußball spielen"
      ]
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 7d):\n2. Und hier siehst du Tobias, der Fahrrad fährt.\n3. Kennst du den Mann, der kocht? Das ist Markus.\n4. Das hier sind meine Nachbarn, die (im Garten) grillen.\n5. Bei uns sind oft Kinder, die Fußball spielen."
   },
   {
    "id": "ub_8a",
    "source": "ÜB",
    "badge": "ÜB 8a",
    "title": "Relativsätze im Akkusativ zuordnen (1–5 → A–E)",
    "grammarId": "g_relativ_akk",
    "instruction": "Was passt zusammen? Ordnen Sie den Satzanfängen 2–5 die passenden Relativsätze zu (1 = C als Beispiel).",
    "exampleLine": "1. Gestern war ich mit Lena auf dem Flohmarkt, C (den sie schon lange toll findet.)",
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
      "q": "1. Gestern war ich mit Lena auf dem Flohmarkt,",
      "ans": "C"
     },
     {
      "q": "2. Da habe ich ein Bild gefunden,",
      "ans": "A"
     },
     {
      "q": "3. Und das hier ist der Stuhl,",
      "ans": "D"
     },
     {
      "q": "4. Wo sind die Gläser,",
      "ans": "E"
     },
     {
      "q": "5. Ich treffe gleich den Mann,",
      "ans": "B"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "das ich unbedingt haben wollte."
     },
     {
      "k": "B",
      "txt": "den ich gestern kennengelernt habe."
     },
     {
      "k": "C",
      "txt": "den sie schon lange toll findet."
     },
     {
      "k": "D",
      "txt": "den ich auf dem Flohmarkt gekauft habe."
     },
     {
      "k": "E",
      "txt": "die Lena gestern gekauft hat?"
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 8a): 1 C · 2 A · 3 D · 4 E · 5 B"
   },
   {
    "id": "ub_8b",
    "source": "ÜB",
    "badge": "ÜB 8b",
    "title": "Nominativ oder Akkusativ? Relativpronomen ankreuzen",
    "grammarId": "g_relativ_akk",
    "instruction": "Wählen Sie in den Sätzen 1–6 das richtige Relativpronomen.",
    "type": "choice",
    "items": [
     {
      "q": "1. Meine Lieblingsband kommt endlich wieder nach Leipzig. Ich habe schon lange auf das Konzert gewartet, … letztes Jahr leider ausgefallen ist.",
      "opts": [
       "den",
       "das"
      ],
      "ans": "das"
     },
     {
      "q": "2. Zum Konzert gehe ich mit einem Freund, … ich schon sehr lange kenne.",
      "opts": [
       "der",
       "den"
      ],
      "ans": "den"
     },
     {
      "q": "3. Er ist ein Mensch, … immer lustig ist.",
      "opts": [
       "der",
       "den"
      ],
      "ans": "der"
     },
     {
      "q": "4. Wir waren schon zusammen in der Schule und hatten viele Lehrer, … uns oft gesagt haben, dass wir leise sein sollen.",
      "opts": [
       "die",
       "der"
      ],
      "ans": "die"
     },
     {
      "q": "5. Wir haben auch noch Kontakt zu anderen Leuten, … in unserer Klasse waren.",
      "opts": [
       "das",
       "die"
      ],
      "ans": "die"
     },
     {
      "q": "6. Vielleicht kommt Laura, … ich immer noch oft treffe, auch mit zum Konzert.",
      "opts": [
       "den",
       "die"
      ],
      "ans": "die"
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 8b): 1. das · 2. den · 3. der · 4. die · 5. die · 6. die"
   },
   {
    "id": "ub_8c",
    "source": "ÜB",
    "badge": "ÜB 8c",
    "title": "Relativsätze in Ihrer Sprache vergleichen",
    "instruction": "Wie funktionieren Relativsätze in Ihrer Sprache? Was ist gleich, was ist anders als im Deutschen?",
    "type": "writing",
    "promptText": "Unterschiede / Gemeinsamkeiten (Wortstellung, Pronomen, Komma): …",
    "solutionText": "Vergleichspunkt: Im Deutschen steht vor dem Relativsatz immer ein Komma, das Relativpronomen zeigt Genus und Kasus (Nom./Akk.), und das konjugierte Verb steht am Satzende."
   },
   {
    "id": "ub_8d",
    "source": "ÜB",
    "badge": "ÜB 8d",
    "title": "Cartoon-Bildbeschreibung: Relativpronomen ergänzen",
    "grammarId": "g_relativ_akk",
    "instruction": "Ergänzen Sie die Relativpronomen 1–6 (der, das, die oder den) im Text zum Cartoon.",
    "sideImg": {
     "src": "assets/kap12/ub_8d_cartoon.webp",
     "caption": "„Die meisten meiner Kunden sind Aktionäre, Vertriebsleiter und Manager.“"
    },
    "wordBank": [
     "der",
     "das",
     "die",
     "den"
    ],
    "type": "book-flow",
    "flowParts": [
     "Auf dem Bild sieht man einen Mann, ",
     {
      "num": "(1)",
      "blank": 0
     },
     " ein Bild malt. Eine Frau steht vor einem Bild, ",
     {
      "num": "(2)",
      "blank": 1
     },
     " sie vielleicht kaufen möchte. Hinter dem Mann sind Bilder an der Wand, ",
     {
      "num": "(3)",
      "blank": 2
     },
     " alle gleich aussehen: Auf allen Bildern sind Linien, ",
     {
      "num": "(4)",
      "blank": 3
     },
     " von links unten nach rechts oben gehen. Der Mann, ",
     {
      "num": "(5)",
      "blank": 4
     },
     " die Frau wahrscheinlich etwas gefragt hat, erklärt etwas.\n\nDer Mann sagt, dass er die Bilder vor allem an Manager verkauft, ",
     {
      "num": "(6)",
      "blank": 5
     },
     " sehr gerne solche Linien sehen."
    ],
    "items": [
     {
      "ans": "der"
     },
     {
      "ans": "das"
     },
     {
      "ans": "die"
     },
     {
      "ans": "die"
     },
     {
      "ans": "den"
     },
     {
      "ans": "die"
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 8d): 1. der · 2. das · 3. die · 4. die · 5. den · 6. die"
   },
   {
    "id": "ub_8e",
    "source": "ÜB",
    "badge": "ÜB 8e",
    "title": "Hauptsatz mit eingeschobenem Relativsatz bilden",
    "grammarId": "g_relativ_akk",
    "instruction": "Verbinden Sie die zwei Hauptsätze zu einem Hauptsatz mit eingeschobenem Relativsatz (wie im Beispiel).",
    "exampleLine": "1. Ich mag meine Nachbarn sehr gerne. Ich kenne sie gut. → Ich mag meine Nachbarn, die ich gut kenne, sehr gerne.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Der Schauspieler wohnt im dritten Stock. Ich habe ihn gestern im Theater gesehen. →",
      "ans": "Der Schauspieler, den ich gestern im Theater gesehen habe, wohnt im dritten Stock."
     },
     {
      "pre": "3. Die Kinder sehe ich jeden Morgen. Sie laufen immer zum Bus. →",
      "ans": "Die Kinder, die immer zum Bus laufen, sehe ich jeden Morgen."
     },
     {
      "pre": "4. Der Student heißt Luis. Er kommt aus Argentinien. →",
      "ans": "Der Student, der aus Argentinien kommt, heißt Luis."
     },
     {
      "pre": "5. Mona wohnt im zweiten Stock. Sie hat mir ein tolles Buch zum Geburtstag geschenkt. →",
      "ans": "Mona, die mir ein tolles Buch zum Geburtstag geschenkt hat, wohnt im zweiten Stock."
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 8e):\n2. Der Schauspieler, den ich gestern im Theater gesehen habe, wohnt im dritten Stock.\n3. Die Kinder, die immer zum Bus laufen, sehe ich jeden Morgen.\n4. Der Student, der aus Argentinien kommt, heißt Luis.\n5. Mona, die mir ein tolles Buch zum Geburtstag geschenkt hat, wohnt im zweiten Stock."
   },
   {
    "id": "ub_9a",
    "source": "ÜB",
    "badge": "ÜB 9a",
    "title": "Partnerinterview: Informationen mit Relativsätzen erfragen",
    "grammarId": "g_relativ_akk",
    "instruction": "Bilden Sie mithilfe der Karten von Partner A und Partner B Antwortsätze mit Relativsatz (wie im Beispiel).",
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:10px;\">\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Partner A (Infos)</div>\n          • <strong>Herr Basurto:</strong> Schauspieler – Ich habe ihn letzte Woche im Theater gesehen.<br>\n          • <strong>Frau Dibra:</strong> Sängerin – Sie singt jeden Tag unten am Fluss.<br>\n          • <strong>Frau Ramin:</strong> Architektin – Sie baut Hochhäuser mit grünen Terrassen.<br>\n          • <strong>Herr Jama:</strong> Comiczeichner – Ich finde ihn wirklich super.<br>\n          • <strong>Frau Pauli:</strong> Bloggerin – Sie schreibt über Kunstausstellungen.\n        </div>\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Partner B (Infos)</div>\n          • <strong>Herr Kunz:</strong> Autor – Er hat die besten Ideen unter der Dusche.<br>\n          • <strong>Frau Liau:</strong> Malerin – Sie malt Bilder von Tieren.<br>\n          • <strong>Herr Groß:</strong> Tänzer – Ich treffe ihn jeden Morgen beim Joggen.<br>\n          • <strong>Frau Kim:</strong> Musikerin – Ich mag sie sehr gern.\n        </div>\n      </div>",
    "type": "writing",
    "promptText": "Beispiel: Wer ist Herr Basurto? — Herr Basurto ist der Schauspieler, den ich letzte Woche im Theater gesehen habe.\n• Herr Kunz: …\n• Frau Dibra: …\n• Frau Liau: …\n• Frau Ramin: …\n• Herr Groß: …\n• Herr Jama: …\n• Frau Kim: …\n• Frau Pauli: …",
    "solutionText": "Lösungsmuster (ÜB 9a):\n• Herr Kunz ist der Autor, der die besten Ideen unter der Dusche hat.\n• Frau Dibra ist die Sängerin, die jeden Tag unten am Fluss singt.\n• Frau Liau ist die Malerin, die Bilder von Tieren malt.\n• Frau Ramin ist die Architektin, die Hochhäuser mit grünen Terrassen baut.\n• Herr Groß ist der Tänzer, den ich jeden Morgen beim Joggen treffe.\n• Herr Jama ist der Comiczeichner, den ich wirklich super finde.\n• Frau Kim ist die Musikerin, die ich sehr gern mag.\n• Frau Pauli ist die Bloggerin, die über Kunstausstellungen schreibt."
   },
   {
    "id": "ub_9b",
    "source": "ÜB",
    "badge": "ÜB 9b · 🎧 2.46",
    "title": "Hören und Satzzeichen ergänzen (. , ? ! : „ “)",
    "audioId": "ub_2_46",
    "grammarId": "g_satzzeichen",
    "instruction": "Hören Sie Track 2.46 und ergänzen Sie im Text alle fehlenden Satzzeichen (. , ? ! : „ “).",
    "type": "writing",
    "promptText": "Gestern war ich auf einem Konzert Der Sänger der sehr beliebt ist war aber nicht da Alle haben lange gewartet aber dann haben die Leute gerufen Wo ist er Wann kommt er und Anfangen Nach einer Stunde war er endlich da Er hatte einen Unfall aber zum Glück ist ihm nichts passiert Das Konzert war noch super und er hat lange gespielt",
    "solutionText": "Offizielle Lösung (ÜB 9b):\nGestern war ich auf einem Konzert. Der Sänger, der sehr beliebt ist, war aber nicht da. Alle haben lange gewartet, aber dann haben die Leute gerufen: „Wo ist er?“, „Wann kommt er?“ und „Anfangen!“ Nach einer Stunde war er endlich da. Er hatte einen Unfall, aber zum Glück ist ihm nichts passiert. Das Konzert war noch super und er hat lange gespielt."
   },
   {
    "id": "ub_9c",
    "source": "ÜB",
    "badge": "ÜB 9c",
    "title": "Partnerdiktat mit Satzzeichen (Text A & Text B)",
    "grammarId": "g_satzzeichen",
    "instruction": "Lesen Sie Text A oder Text B aufmerksam (achten Sie auf Kommas bei Relativsätzen und Anführungszeichen) und schreiben Sie einen Diktattext ab oder kontrollieren Sie ihn.",
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:10px;\">\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Text A</div>\n          Julia war letzte Woche auf einem Konzert von Mark Forster, den sie schon lange gut findet. Ihre beste Freundin, die sie seit dem Kindergarten kennt, war auch dabei. Mark Forster hat fast drei Stunden eine tolle Show gezeigt und die beiden Freundinnen waren begeistert. Julia meint: „Nächstes Mal sind wir natürlich wieder dabei!“\n        </div>\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Text B</div>\n          Ramos geht gern ins Kino, am liebsten ins „Alfa“. Warum mag er besonders dieses Kino? Ganz einfach: Hier laufen auch Filme, die nicht so bekannt sind, das Kino ist bequem und Ramos wohnt nicht weit weg vom Kino. Oft geht er mit seinen Freunden ins Kino und danach sprechen sie meistens noch über den Film.\n        </div>\n      </div>",
    "type": "writing",
    "promptText": "Diktat-Übung (schreiben Sie Text A oder B aus dem Gedächtnis mit allen Satzzeichen):",
    "solutionText": "Kontrollieren Sie besonders: Kommas vor und nach eingeschobenen Relativsätzen („…, den sie schon lange gut findet.“ / „…, die sie seit dem Kindergarten kennt, …“) sowie Doppelpunkt und Anführungszeichen („…“)."
   }
  ]
 },
 {
  "id": "mod4",
  "short": "4. Malerei & Die Netzwerk-WG",
  "title": "Modul 4 · Malerei gestern und heute & Die Netzwerk-WG (KB S. 68–70 · ÜB S. 150)",
  "sub": "Audioguide über Tiermalerei, Bilder & Farben beschreiben, Netzwerk-WG Szenen 32–33 & Museumsbesuch",
  "tasks": [
   {
    "id": "kb_10a",
    "source": "KB",
    "badge": "KB 10a",
    "title": "Über eine Ausstellung oder ein Museum berichten",
    "instruction": "Welche interessante Ausstellung oder welches Museum haben Sie schon besucht? Erzählen Sie kurz.",
    "type": "writing",
    "promptText": "Ich war einmal in der Ausstellung / im Museum … Dort hat mir besonders gefallen, dass …",
    "solutionText": "Offizielle Lösungsvorschläge (KB 10a):\n„Ich war in der Ausstellung von dem Graffiti-Künstler Banksy in Madrid. Das war wirklich toll. Seine Graffitis sind faszinierend und oft sehr kritisch.“"
   },
   {
    "id": "kb_10b",
    "source": "KB",
    "badge": "KB 10b · 🎧 2.55",
    "title": "Audioguide „Tiere in der Kunst“: Worum geht es?",
    "audioId": "kb_2_55",
    "instruction": "Hören Sie den Audioguide zur Ausstellung (Track 2.55) und kreuzen Sie das Hauptthema an.",
    "type": "choice",
    "items": [
     {
      "q": "Worum geht es in dem Audioguide?",
      "opts": [
       "1. Berühmte Künstler, die Tiere gemalt haben",
       "2. Tiere in der Kunst – gestern und heute",
       "3. Die Bedeutung von Tierbildern in der Kunstgeschichte"
      ],
      "ans": "2. Tiere in der Kunst – gestern und heute"
     }
    ],
    "solutionText": "Offizielle Lösung (KB 10b): 2 (Tiere in der Kunst – gestern und heute)"
   },
   {
    "id": "kb_10c",
    "source": "KB",
    "badge": "KB 10c · 🎧 2.55",
    "title": "Audioguide-Details zuordnen (1–5 → A–E)",
    "audioId": "kb_2_55",
    "instruction": "Hören Sie Track 2.55 noch einmal und ordnen Sie den Satzanfängen 1–5 die passenden Enden A–E zu.",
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
      "q": "1. Maler hatten …",
      "ans": "B"
     },
     {
      "q": "2. Vor dem 19. Jahrhundert haben die Maler …",
      "ans": "E"
     },
     {
      "q": "3. Im 19. Jahrhundert …",
      "ans": "D"
     },
     {
      "q": "4. Im 20. Jahrhundert beginnt …",
      "ans": "A"
     },
     {
      "q": "5. Im 21. Jahrhundert gibt es viele Bilder …",
      "ans": "C"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "die moderne Tiermalerei. Die Bilder sind kreativ und oft bunt."
     },
     {
      "k": "B",
      "txt": "schon immer Interesse an Tieren."
     },
     {
      "k": "C",
      "txt": "von Tieren, die ähnliche Dinge tun wie Menschen."
     },
     {
      "k": "D",
      "txt": "wollten viele Menschen Tierbilder kaufen, weil sie keine Fotos machen konnten."
     },
     {
      "k": "E",
      "txt": "Tiere nicht direkt abgemalt. Sie haben sie genau angesehen und anschließend gemalt."
     }
    ],
    "solutionText": "Offizielle Lösung (KB 10c): 1 B · 2 E · 3 D · 4 A · 5 C"
   },
   {
    "id": "kb_10d",
    "source": "KB",
    "badge": "KB 10d",
    "title": "Drei Tierbilder ansehen & bewerten",
    "redemittelId": "r_bilder",
    "instruction": "Sehen Sie die drei Kunstwerke an. Welches Bild gefällt Ihnen am besten? Welches gefällt Ihnen nicht? Warum?",
    "images": [
     {
      "src": "assets/kap12/kb_10d_hase.webp",
      "caption": "Feldhase, Albrecht Dürer, 1502",
      "size": "sm"
     },
     {
      "src": "assets/kap12/kb_10d_wildschweine.webp",
      "caption": "Wildschweine, Franz Marc, 1913",
      "size": "sm"
     },
     {
      "src": "assets/kap12/kb_10d_kuh.webp",
      "caption": "Tauchende Kuh, M. Loomit Köhler, 2011",
      "size": "sm"
     }
    ],
    "type": "writing",
    "promptText": "Ich finde das Bild von … gut, weil es …\nNicht so gut gefällt mir …, weil …",
    "solutionText": "Beispiel (KB 10d): „Ich finde das Bild von M. Loomit Köhler gut, weil es eine witzige Idee ist und sehr originell aussieht. Das Bild von Franz Marc hat schöne, intensive Farben. Der Feldhase von Dürer sieht sehr realistisch aus.“",
    "videoId": "vid_32"
   },
   {
    "id": "kb_11a",
    "source": "KB",
    "badge": "KB 11a",
    "title": "Bildbeschreibung lesen: „Wildschweine“ von Franz Marc",
    "redemittelId": "r_bilder",
    "instruction": "Lesen Sie die beiden Abschnitte zu Franz Marcs Bild „Wildschweine“ und überprüfen Sie die Details auf dem Gemälde in KB 10d.",
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:10px;\">\n        <div class=\"bk-dlg-col\">\n          <strong>1:</strong> Auf dem Bild mit dem Titel „Wildschweine“ von Franz Marc sieht man zwei Wildschweine. Die Tiere sind in der Mitte und liegen – vielleicht schlafen sie. Die Köpfe sind rechts, einer ist oben rechts in der Ecke, die Füße sind unten in der Mitte.\n        </div>\n        <div class=\"bk-dlg-col\">\n          <strong>2:</strong> Unten auf dem Bild sind Blätter und Blumen. Die Tiere haben interessante Farben. Ein Schwein ist blau, das andere ist rot mit blauen Ohren. Das blaue Schwein liegt in der Mitte, das andere dahinter. Im Vordergrund ist eine gelbe Blume. Die Farben auf dem Bild sind dunkel und intensiv.\n        </div>\n      </div>",
    "type": "writing",
    "promptText": "Welche Wörter beschreiben Positionen und Farben im Text? Notieren Sie mindestens fünf Ausdrücke:",
    "solutionText": "Wichtige Ausdrücke: in der Mitte, oben rechts in der Ecke, unten in der Mitte, dahinter, im Vordergrund; dunkel und intensiv, blau, rot, gelb."
   },
   {
    "id": "kb_11b",
    "source": "KB",
    "badge": "KB 11b–c",
    "title": "Ein Bild genau beschreiben (Kirchner oder Wacker)",
    "redemittelId": "r_bilder",
    "instruction": "Wählen Sie eines der beiden Gemälde („Bahnhof Davos“ oder „Winterlandschaft“) und schreiben Sie eine vollständige Bildbeschreibung mithilfe des Lage-Schemas.",
    "images": [
     {
      "src": "assets/kap12/kb_11b_schema.webp",
      "caption": "Orientierung im Bild (oben, hinten, in der Mitte, vorne)",
      "size": "sm"
     },
     {
      "src": "assets/kap12/kb_11b_davos.webp",
      "caption": "Bahnhof Davos, Ernst Ludwig Kirchner, 1925",
      "size": "md"
     },
     {
      "src": "assets/kap12/kb_11b_winter.webp",
      "caption": "Winterlandschaft – Ausblick aus dem Atelier, Rudolf Wacker, 1934",
      "size": "md"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\"><strong>Checkliste:</strong> 1. Von wem ist das Bild? Was zeigt es? · 2. Was ist wo? · 3. Welche Farben sind im Bild (hell-/dunkel-)? · 4. Was gefällt Ihnen / fällt Ihnen auf?</div>",
    "type": "writing",
    "promptText": "Das Bild heißt „…“ und ist von … In der Mitte sieht man …",
    "solutionText": "Beispiel (Bahnhof Davos): „Das Bild heißt ‚Bahnhof Davos‘ und ist von Ernst Ludwig Kirchner (1925). Im Hintergrund sieht man hohe, blaue Berge und rosa Wolken. In der Mitte stehen gelbe und blaue Häuser, rechts verläuft eine rote Straße. Vorne links stehen Menschen und ein Fahrradfahrer. Die Farben sind sehr bunt und intensiv.“",
    "videoId": "vid_33"
   },
   {
    "id": "kb_11c",
    "source": "KB",
    "badge": "KB 11c",
    "type": "writing",
    "title": "Vergleichen Sie Ihre Beschreibungen und schreiben Sie gemeinsam eine Bildbeschreibung",
    "instruction": "Vergleichen Sie Ihre Beschreibungen und schreiben Sie gemeinsam eine Bildbeschreibung.",
    "promptText": "Vergleichen Sie Ihre Beschreibungen und schreiben Sie gemeinsam eine Bildbeschreibung.",
    "solutionText": "Individuelle Lösung."
   },
   {
    "id": "kb_12a",
    "source": "KB",
    "badge": "KB 12a",
    "title": "Netzwerk-WG: Fotos A–D ansehen & vermuten",
    "videoId": "vid_32",
    "instruction": "Sehen Sie die Fotos A–D zu Szene 32 („Anna malt“) an. Was macht Anna, was machen die anderen, und warum geht Anna weg?",
    "images": [
     {
      "src": "assets/kap12/kb_12a_A.webp",
      "caption": "A · Mitbewohnerin",
      "size": "sm"
     },
     {
      "src": "assets/kap12/kb_12a_B.webp",
      "caption": "B · Max",
      "size": "sm"
     },
     {
      "src": "assets/kap12/kb_12a_C.webp",
      "caption": "C · Luca",
      "size": "sm"
     },
     {
      "src": "assets/kap12/kb_12a_D.webp",
      "caption": "D · Anna geht weg",
      "size": "sm"
     }
    ],
    "type": "writing",
    "promptText": "Meine Vermutung: Anna malt … Die Mitbewohner sagen … Deshalb geht Anna in ihr Zimmer.",
    "solutionText": "Tipp (KB 12a): Anna malt am Tisch ein Strandbild. Alle drei WG-Bewohner geben ihr ungefragt Verbesserungsvorschläge."
   },
   {
    "id": "kb_12b",
    "source": "KB",
    "badge": "KB 12b",
    "title": "Netzwerk-WG Szene 32: Was malt Anna? Warum ärgert sie sich?",
    "videoId": "vid_32",
    "instruction": "Lesen Sie Szene 32 (Button 🎬 Video-Szene) und beantworten Sie beide Fragen.",
    "type": "writing",
    "promptText": "Was malt Anna? …\nWarum ärgert sie sich? …",
    "solutionText": "Offizielle Lösung (KB 12b): Anna malt ihren Lieblingsstrand. Sie ärgert sich, weil alle ihr sagen, was auf dem Bild fehlt."
   },
   {
    "id": "kb_12c",
    "source": "KB",
    "badge": "KB 12c",
    "title": "Netzwerk-WG Szene 32: Dialoge ergänzen",
    "videoId": "vid_32",
    "instruction": "Ergänzen Sie die Lücken in den drei Dialogen aus Szene 32.",
    "type": "book-flow",
    "flowParts": [
     "1. ○ Vielleicht malst du da hinten noch ",
     {
      "num": "(1a)",
      "blank": 0
     },
     " hin.\n    ● Ähm, warum? Mir ",
     {
      "num": "(1b)",
      "blank": 1
     },
     " es eigentlich gut so.\n\n",
     "2. ○ Fehlen da nicht noch ein paar ",
     {
      "num": "(2a)",
      "blank": 2
     },
     " am Strand?\n    ● Nein, da fehlen keine Menschen … Ich bin dort am liebsten ",
     {
      "num": "(2b)",
      "blank": 3
     },
     ".\n\n",
     "3. ○ Und, wo ist das ",
     {
      "num": "(3a)",
      "blank": 4
     },
     "? Da, wo du immer ",
     {
      "num": "(3b)",
      "blank": 5
     },
     "? Hast du das nicht gemalt?\n    ● Nein, ich habe das nicht gemalt. Ich habe einfach ",
     {
      "num": "(3c)",
      "blank": 6
     },
     " gemalt. Weil er mir so gut gefällt."
    ],
    "items": [
     {
      "ans": "ein Boot"
     },
     {
      "ans": "gefällt"
     },
     {
      "ans": "Menschen"
     },
     {
      "ans": "alleine"
     },
     {
      "ans": "schöne Haus"
     },
     {
      "ans": "übernachtest"
     },
     {
      "ans": "den Strand"
     }
    ],
    "solutionText": "Offizielle Lösung (KB 12c): 1. ein Boot, gefällt · 2. Menschen, alleine · 3. schöne Haus, übernachtest, den Strand"
   },
   {
    "id": "kb_13a",
    "source": "KB",
    "badge": "KB 13a",
    "title": "Netzwerk-WG Szene 33: Wer bekommt welches Bild?",
    "videoId": "vid_33",
    "instruction": "Lesen Sie Szene 33 „Lieblingsbilder“ (Button 🎬 Video-Szene) und ordnen Sie den Gemälden 1–3 die richtige Person zu.",
    "images": [
     {
      "src": "assets/kap12/kb_13a_1.webp",
      "caption": "Bild 1 (Strand mit Haus)",
      "size": "sm"
     },
     {
      "src": "assets/kap12/kb_13a_2.webp",
      "caption": "Bild 2 (Strand mit vielen Menschen)",
      "size": "sm"
     },
     {
      "src": "assets/kap12/kb_13a_3.webp",
      "caption": "Bild 3 (Strand mit Segelboot)",
      "size": "sm"
     }
    ],
    "wordBank": [
     "Luca",
     "Max",
     "die neue Mitbewohnerin"
    ],
    "type": "cloze",
    "items": [
     {
      "pre": "1. Strand mit kleinem Haus:",
      "ans": "Luca"
     },
     {
      "pre": "2. Strand mit vielen Menschen:",
      "ans": "Max"
     },
     {
      "pre": "3. Strand mit Boot:",
      "ans": "die neue Mitbewohnerin",
      "alt": [
       "Mitbewohnerin"
      ]
     }
    ],
    "solutionText": "Offizielle Lösung (KB 13a): 1 Luca · 2 Max · 3 die neue Mitbewohnerin"
   },
   {
    "id": "kb_13b",
    "source": "KB",
    "badge": "KB 13b–c",
    "title": "Lieblingsbilder beschreiben & eigenes Lieblingsbild vorstellen",
    "videoId": "vid_33",
    "redemittelId": "r_bilder",
    "instruction": "Beschreiben Sie die Bilder aus 13a möglichst genau. Nutzen Sie die Redemittel aus 10d und 11b.",
    "type": "writing",
    "promptText": "Beispiel: Ich habe das Bild „Nighthawks“ von Edward Hopper mitgebracht. Es zeigt …\nMeine Bildbeschreibung:",
    "solutionText": "Muster (Bild 3): „Auf Bild 3 sieht man einen Sandstrand im Vordergrund und das Meer in der Mitte. Links auf dem Wasser fährt ein rotes Segelboot mit weißen Segeln. Im Hintergrund sieht man Hügel und einen blauen Himmel.“"
   },
   {
    "id": "kb_13c",
    "source": "KB",
    "badge": "KB 13c",
    "type": "writing",
    "title": "Zeigen Sie ein Foto von Ihrem Lieblingsbild",
    "instruction": "Zeigen Sie ein Foto von Ihrem Lieblingsbild. Warum gefällt es Ihnen?",
    "promptText": "Zeigen Sie ein Foto von Ihrem Lieblingsbild. Warum gefällt es Ihnen?",
    "solutionText": "Individuelle Lösung.",
    "videoId": "vid_33"
   },
   {
    "id": "ub_10a",
    "source": "ÜB",
    "badge": "ÜB 10a · 🎧 2.47",
    "title": "Anzeigen A–D: Wo sind Anna und Robert?",
    "audioId": "ub_2_47",
    "instruction": "Sehen Sie die vier Museumsanzeigen an, hören Sie das Gespräch (Track 2.47) und wählen Sie die richtige Ausstellung.",
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:10px;\">\n        <div class=\"bk-dlg-col\">\n          <strong>A · Kunsthalle:</strong> <em>Die Frau in der Kunst – von der Antike bis heute</em> (Täglich Führungen um 16 Uhr)<br><br>\n          <strong>B · OFFENER MUSEUMSTAG:</strong> <em>Kunst selbst machen!</em> Zusammen mit einem Künstler malen oder zeichnen Sie selbst ein Kunstwerk!\n        </div>\n        <div class=\"bk-dlg-col\">\n          <strong>C · Ausstellung Moderne Kunst des 21. Jahrhunderts:</strong> Videoinstallationen und Bilder (Öffnungszeiten 10–22 Uhr)<br><br>\n          <strong>D · Städtische Kunstgalerie:</strong> Kunst des 19. und 20. Jahrhunderts (Sonderausstellung: Die deutsche Romantik)\n        </div>\n      </div>",
    "type": "choice",
    "items": [
     {
      "q": "Wo sind Anna und Robert?",
      "opts": [
       "A · Kunsthalle",
       "B · Offener Museumstag",
       "C · Ausstellung Moderne Kunst des 21. Jahrhunderts",
       "D · Städtische Kunstgalerie"
      ],
      "ans": "C · Ausstellung Moderne Kunst des 21. Jahrhunderts"
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 10a): C (Ausstellung Moderne Kunst des 21. Jahrhunderts)"
   },
   {
    "id": "ub_10b",
    "source": "ÜB",
    "badge": "ÜB 10b · 🎧 2.47",
    "title": "Wem gefällt was? (A = Anna, R = Robert, B = beide)",
    "audioId": "ub_2_47",
    "instruction": "Hören Sie Track 2.47 noch einmal und ordnen Sie jedem Kunstwerk A (Anna), R (Robert) oder B (beide) zu.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "A",
     "R",
     "B"
    ],
    "rows": [
     {
      "label": "1. Bild mit Frau und Kind",
      "ans": "A"
     },
     {
      "label": "2. Video",
      "ans": "B"
     },
     {
      "label": "3. buntes Bild",
      "ans": "A"
     },
     {
      "label": "4. alte Künstler",
      "ans": "B"
     },
     {
      "label": "5. Maschinen",
      "ans": "R"
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 10b): 1 A · 2 B · 3 A · 4 B · 5 R"
   },
   {
    "id": "ub_10c",
    "source": "ÜB",
    "badge": "ÜB 10c",
    "title": "Kurze Mail: Eine Ausstellung empfehlen",
    "instruction": "Welches Museum oder welche Ausstellung finden Sie interessant? Schreiben Sie eine kurze E-Mail an einen Freund / eine Freundin.",
    "type": "writing",
    "promptText": "Liebe/r …,\nich war gestern in einer tollen Ausstellung … Du musst sie dir unbedingt ansehen, weil …\nViele Grüße\n…",
    "solutionText": "Muster-Mail: „Hallo Lukas, ich war am Wochenende in der Kunsthalle. Dort gibt es gerade eine tolle Ausstellung über moderne Tiermalerei. Besonders die bunten Bilder gefallen mir sehr gut. Komm doch nächste Woche mit! Liebe Grüße, Mia“"
   },
   {
    "id": "ub_11a",
    "source": "ÜB",
    "badge": "ÜB 11a",
    "title": "Farbenrätsel: Buchstaben sortieren",
    "instruction": "Wie heißen die zehn Farben richtig? Entschlüsseln Sie die Wörter 1–10 (passend zu den Farbflecken).",
    "sideImg": {
     "src": "assets/kap12/ub_11a_farben.webp",
     "caption": "Die 10 Farben im Überblick"
    },
    "type": "book-pair-2col",
    "items": [
     {
      "pre": "1. BELG:",
      "ans": "gelb"
     },
     {
      "pre": "2. SARO:",
      "ans": "rosa"
     },
     {
      "pre": "3. RÜNG:",
      "ans": "grün"
     },
     {
      "pre": "4. RUGA:",
      "ans": "grau"
     },
     {
      "pre": "5. LHELRÜNG:",
      "ans": "hellgrün"
     },
     {
      "pre": "6. NUUBELLDAK:",
      "ans": "dunkelblau"
     },
     {
      "pre": "7. WRASCHZ:",
      "ans": "schwarz"
     },
     {
      "pre": "8. RANEGO:",
      "ans": "orange"
     },
     {
      "pre": "9. ULBA:",
      "ans": "blau"
     },
     {
      "pre": "10. IßWE:",
      "ans": "weiß",
      "alt": [
       "weiss"
      ]
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB 11a): 1. gelb · 2. rosa · 3. grün · 4. grau · 5. hellgrün · 6. dunkelblau · 7. schwarz · 8. orange · 9. blau · 10. weiß"
   },
   {
    "id": "ub_11b",
    "source": "ÜB",
    "badge": "ÜB 11b · 🎧 2.48",
    "title": "Bildbeschreibung hören & Landschaft skizzieren",
    "audioId": "ub_2_48",
    "redemittelId": "r_bilder",
    "instruction": "Hören Sie die Bildbeschreibung (Track 2.48), zeichnen Sie die Landschaft auf ein Blatt Papier und notieren Sie hier alle acht Elemente nach ihrer Position.",
    "type": "writing",
    "promptText": "Oben am Himmel: …\nLinks oben: …\nIm Hintergrund: …\nIm Vordergrund links: …\nIn der Mitte: …\nVorne rechts: …\nUnten im Bild: …",
    "solutionText": "Elemente aus Track 2.48:\n• Oben am Himmel: drei Wolken und zwei Vögel\n• Links oben: die Sonne\n• Im Hintergrund: hohe Berge\n• Im Vordergrund links: ein Bauernhof\n• In der Mitte: Kühe auf einer Wiese\n• Vorne rechts: ein Apfelbaum\n• Unten im Bild: Blumen"
   },
   {
    "id": "ub_11c",
    "source": "ÜB",
    "badge": "ÜB 11c",
    "title": "Fotos A und B vergleichen: Fünf Unterschiede",
    "redemittelId": "r_bilder",
    "instruction": "Vergleichen Sie die beiden Fotos A und B und notieren Sie fünf Unterschiede (wie im Beispiel).",
    "images": [
     {
      "src": "assets/kap12/ub_11c_A.webp",
      "caption": "Foto A",
      "size": "md"
     },
     {
      "src": "assets/kap12/ub_11c_B.webp",
      "caption": "Foto B",
      "size": "md"
     }
    ],
    "type": "writing",
    "promptText": "Beispiel: Auf Bild A stehen rechts oben Blumen, auf Bild B sind die Blumen in der Mitte.\n1. Zeitschrift: …\n2. Äpfel: …\n3. Flasche: …\n4. Messer: …\n5. Brille: …",
    "solutionText": "Offizielle Lösung (ÜB 11c):\n• Die Zeitschrift liegt auf Foto A oben links, auf Foto B unten links.\n• Auf Bild A liegen die Äpfel unten links, auf Bild B sind sie auf dem Teller in der Mitte.\n• Die Flasche steht auf Bild A links unten, auf Bild B rechts in der Mitte.\n• Das Messer liegt auf Foto A links unten, auf Foto B liegt es in der Mitte auf dem Teller.\n• Die Brille liegt auf Bild A in der Mitte hinten, auf Bild B in der Ecke rechts unten."
   }
  ]
 },
 {
  "id": "mod5",
  "short": "5. Rückblick R1–R3 & Lernwortschatz",
  "title": "Modul 5 · Das kann ich nach Kapitel 12: Rückblick R1–R3 & Lernwortschatz (ÜB S. 151–153)",
  "sub": "Selbstkontrolle: Musikvorlieben, Relativsätze, Museums-Nachrichten & Bildbeschreibung zum Lernwortschatz",
  "tasks": [
   {
    "id": "ub_r1",
    "source": "ÜB",
    "badge": "ÜB R1",
    "title": "Rückblick R1: Über Musik sprechen",
    "redemittelId": "r_musik",
    "instruction": "Welche Musik hören Sie gern? Wann hören Sie sie und was gefällt Ihnen besonders? Schreiben Sie einen kurzen Absatz.",
    "type": "writing",
    "promptText": "Ich höre am liebsten … Wenn ich …, höre ich gern … Besonders gefällt mir, dass …",
    "solutionText": "Muster (ÜB R1): „Ich höre sehr gern Pop und Indie-Rock, vor allem morgens auf dem Weg zur Arbeit oder beim Sport. Mir gefällt besonders, wenn die Lieder melodisch sind und interessante Texte haben.“"
   },
   {
    "id": "ub_r2",
    "source": "ÜB",
    "badge": "ÜB R2",
    "title": "Rückblick R2: Relativsätze ergänzen",
    "grammarId": "g_relativ_akk",
    "instruction": "Was ist typisch für die Person? Ergänzen Sie die Relativsätze in 2–4 (Satz 1 als Beispiel).",
    "exampleLine": "1. Morgen treffe ich Mirjam, (gern Sport machen) die gern Sport macht.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Neben uns wohnt ein Kind, (viele Freunde haben)",
      "post": ".",
      "ans": "das viele Freunde hat"
     },
     {
      "pre": "3. Ist das nicht der Junge, (du oft sehen)",
      "post": "?",
      "ans": "den du oft siehst"
     },
     {
      "pre": "4. Attila und Thilo sind Schüler, (kein Eis mögen)",
      "post": ".",
      "ans": "die kein Eis mögen"
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB R2): 2. das viele Freunde hat · 3. den du oft siehst · 4. die kein Eis mögen"
   },
   {
    "id": "ub_r3",
    "source": "ÜB",
    "badge": "ÜB R3",
    "title": "Rückblick R3: Nachrichten A und B über Ausstellungen verstehen",
    "instruction": "Lesen Sie die Nachrichten A und B und beantworten Sie jeweils die drei Fragen.",
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:10px;\">\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Nachricht A</div>\n          Hi Anja, ich komme gerade aus der Ausstellung im Kunstbau: „Meister der Natur“. Die ist super, die musst du dir unbedingt ansehen. Es gibt ganz tolle Bilder, Fotos und Videos, die die Natur zeigen. Manche sind einfach wunderschön, andere überraschend oder kritisch und manche auch lustig!\n        </div>\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Nachricht B</div>\n          Hi Martin, das ist ja lustig! Ich bin auch im Museum: im Automuseum, mal was anderes. Die alten Autos finde ich wirklich toll! Die vielen Informationen über Technik habe ich nicht gelesen, aber die Zeichnungen und Pläne für neue Automodelle finde ich interessant.\n        </div>\n      </div>",
    "type": "cloze",
    "items": [
     {
      "pre": "A · 1. Welches Museum?",
      "ans": "Kunstbau",
      "alt": [
       "im Kunstbau"
      ]
     },
     {
      "pre": "A · 2. Was ist dort?",
      "ans": "Ausstellung „Meister der Natur“",
      "alt": [
       "Bilder, Fotos und Videos",
       "Meister der Natur",
       "Ausstellung Meister der Natur"
      ]
     },
     {
      "pre": "A · 3. Wie war es?",
      "ans": "super",
      "alt": [
       "super, ganz tolle Bilder, Fotos und Videos",
       "wunderschön"
      ]
     },
     {
      "pre": "B · 1. Welches Museum?",
      "ans": "Automuseum",
      "alt": [
       "im Automuseum"
      ]
     },
     {
      "pre": "B · 2. Was ist dort?",
      "ans": "alte Autos, Informationen über Technik, Zeichnungen und Pläne",
      "alt": [
       "alte Autos",
       "alte Autos, Zeichnungen und Pläne"
      ]
     },
     {
      "pre": "B · 3. Wie war es?",
      "ans": "gut, nicht alles interessant",
      "alt": [
       "wirklich toll",
       "interessant",
       "gut"
      ]
     }
    ],
    "solutionText": "Offizielle Lösung (ÜB R3):\n• A: 1. Kunstbau · 2. Ausstellung „Meister der Natur“ (Bilder, Fotos und Videos) · 3. super, ganz tolle Bilder, Fotos und Videos\n• B: 1. Automuseum · 2. alte Autos, Informationen über Technik, Zeichnungen und Pläne · 3. gut, nicht alles interessant"
   },
   {
    "id": "ub_lws",
    "source": "ÜB",
    "badge": "ÜB LWS",
    "title": "Lernwortschatz (ÜB S. 153): Bild beschreiben",
    "redemittelId": "r_bilder",
    "instruction": "Beschreiben Sie das Gemälde mit den Segelbooten. Was ist wo? Welche Farben hat es? Wie ist die Stimmung?",
    "images": [
     {
      "src": "assets/kap12/ub_lws_bild.webp",
      "caption": "Gemälde aus dem Lernwortschatz (ÜB S. 153)",
      "size": "md"
     }
    ],
    "type": "writing",
    "promptText": "Auf dem Bild sieht man … Im Vordergrund … Im Hintergrund … Die Stimmung ist …",
    "solutionText": "Offizielles Lösungsmuster (ÜB Lernwortschatz):\n„Auf dem Bild sieht man einen See und drei Boote. Das Boot im Vordergrund links ist rot, das Boot rechts ist blau und das Boot im Hintergrund ist gelb. Der See ist ruhig und hat viele Farben: blau, rosa, gelb. Der Himmel ist blau und rot. Man sieht auch ein paar Wolken.“"
   }
  ]
 }
];
  const VOCAB_DATA = [
 {
  "id": "unterhaltung",
  "thema": "Gute Unterhaltung!",
  "aufgabe": "Titel",
  "type": "noun",
  "de": "die Unterhaltung (Sg.) (Wir wünschen Ihnen gute Unterhaltung!)",
  "speak": "die Unterhaltung, Wir wünschen Ihnen gute Unterhaltung!",
  "en": "entertainment",
  "ex": "Wir wünschen Ihnen gute Unterhaltung!",
  "ar": "التسلية، الترفيه"
 },
 {
  "id": "gesellschaft",
  "thema": "Gute Unterhaltung!",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Gesellschaft, -en",
  "speak": "die Gesellschaft, die Gesellschaften",
  "en": "society",
  "ex": "In den 1920er-Jahren ändert sich in Berlin alles: Politik, Gesellschaft, Kultur.",
  "ar": "المجتمع"
 },
 {
  "id": "werk",
  "thema": "Gute Unterhaltung!",
  "aufgabe": "1a",
  "type": "noun",
  "de": "das Werk, -e",
  "speak": "das Werk, die Werke",
  "en": "work (of art)",
  "ex": "In der Hamburger Kunsthalle kann man mehr als 700 Werke sehen.",
  "ar": "عمل أدبي، تحفة فنية، عمل إبداعي"
 },
 {
  "id": "schloss",
  "thema": "Gute Unterhaltung!",
  "aufgabe": "1a",
  "type": "noun",
  "de": "das Schloss, \"-er",
  "speak": "das Schloss, die Schlösser",
  "en": "castle / palace",
  "ex": "Schloss Neuschwanstein ist für viele das bekannteste Gebäude in Deutschland.",
  "ar": "القصر"
 },
 {
  "id": "koenig",
  "thema": "Gute Unterhaltung!",
  "aufgabe": "1a",
  "type": "noun",
  "de": "der König, -e",
  "speak": "der König, die Könige",
  "en": "king",
  "ex": "Über den bayerischen König Ludwig II. gibt es viele Geschichten.",
  "ar": "الملك"
 },
 {
  "id": "koenigin",
  "thema": "Gute Unterhaltung!",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Königin, -nen",
  "speak": "die Königin, die Königinnen",
  "en": "queen",
  "ex": "Die Königin lebte lange in diesem Schloss.",
  "ar": "الملكة"
 },
 {
  "id": "fuehrung",
  "thema": "Gute Unterhaltung!",
  "aufgabe": "1d",
  "type": "noun",
  "de": "die Führung, -en (Wir haben im Museum eine Führung mitgemacht.)",
  "speak": "die Führung, die Führungen",
  "en": "guided tour",
  "ex": "Wir haben im Museum eine interessante Führung mitgemacht.",
  "ar": "شرح وإرشاد أثناء جولة سياحية أو زيارة مكان"
 },
 {
  "id": "roman",
  "thema": "Gute Unterhaltung!",
  "aufgabe": "1a",
  "type": "noun",
  "de": "der Roman, -e",
  "speak": "der Roman, die Romane",
  "en": "novel",
  "ex": "Der Roman „Die unendliche Geschichte“ von Michael Ende ist weltberühmt.",
  "ar": "الرواية"
 },
 {
  "id": "bestseller",
  "thema": "Gute Unterhaltung!",
  "aufgabe": "1a",
  "type": "noun",
  "de": "der Bestseller, -",
  "speak": "der Bestseller, die Bestseller",
  "en": "bestseller",
  "ex": "Das Buch war am längsten Nummer 1 in der Bestseller-Liste.",
  "ar": "كتاب من بين الأكثر مبيعًا",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "jaehrlich",
  "thema": "Gute Unterhaltung!",
  "aufgabe": "1a",
  "type": "adj",
  "de": "jährlich",
  "speak": "jährlich",
  "en": "annual / yearly",
  "ex": "Heute besuchen jährlich über 1,5 Millionen Touristen das Märchenschloss.",
  "ar": "سنوي، كل سنة"
 },
 {
  "id": "verfilmung",
  "thema": "Gute Unterhaltung!",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Verfilmung, -en",
  "speak": "die Verfilmung, die Verfilmungen",
  "en": "film adaptation",
  "ex": "Es gibt eine berühmte Verfilmung von Wolfgang Petersen.",
  "ar": "تحويل عمل فني أو أدبي إلى فيلم"
 },
 {
  "id": "meist_minus",
  "thema": "Gute Unterhaltung!",
  "aufgabe": "1a",
  "type": "other",
  "de": "meist- (der meistabonnierte Video-Kanal)",
  "speak": "meistabonnierte",
  "en": "most- (e.g. most-subscribed)",
  "ex": "Gronkh hatte fast zwei Jahre lang den meistabonnierten Youtube-Kanal Deutschlands.",
  "ar": "معظم، الأكثر"
 },
 {
  "id": "festival",
  "thema": "Festivalbesuch",
  "aufgabe": "3a",
  "type": "noun",
  "de": "das Festival, -s",
  "speak": "das Festival, die Festivals",
  "en": "festival",
  "ex": "Bald ist das Semester vorbei und ich habe Lust auf ein Festival.",
  "ar": "مهرجان",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "live",
  "thema": "Festivalbesuch",
  "aufgabe": "6a",
  "type": "adj",
  "de": "live",
  "speak": "live",
  "en": "live (in concert)",
  "ex": "Welchen Star möchtest du gern einmal live sehen?",
  "ar": "بث حي، مباشر"
 },
 {
  "id": "hit",
  "thema": "Festivalbesuch",
  "aufgabe": "6b",
  "type": "noun",
  "de": "der Hit, -s",
  "speak": "der Hit, die Hits",
  "en": "hit (song)",
  "ex": "Die Band hatte in den letzten Jahren viele Hits.",
  "ar": "أغنية شعبية ناجحة"
 },
 {
  "id": "musikstil",
  "thema": "Festivalbesuch",
  "aufgabe": "6b",
  "type": "noun",
  "de": "der Musikstil, -e",
  "speak": "der Musikstil, die Musikstile",
  "en": "music style / genre",
  "ex": "Welcher Musikstil gefällt dir am besten?",
  "ar": "نمط موسيقي، أسلوب موسيقي"
 },
 {
  "id": "pop",
  "thema": "Festivalbesuch",
  "aufgabe": "6b",
  "type": "noun",
  "de": "Pop",
  "speak": "Pop",
  "en": "pop music",
  "ex": "Ich höre gern Pop und Rock.",
  "ar": "الموسيقى البوب"
 },
 {
  "id": "rap",
  "thema": "Festivalbesuch",
  "aufgabe": "6b",
  "type": "noun",
  "de": "Rap",
  "speak": "Rap",
  "en": "rap music",
  "ex": "Sie spielen eine Mischung aus Rap und Elektro.",
  "ar": "موسيقى الراب"
 },
 {
  "id": "rock",
  "thema": "Festivalbesuch",
  "aufgabe": "3a",
  "type": "noun",
  "de": "Rock",
  "speak": "Rock",
  "en": "rock music",
  "ex": "Bei Rock im Park hört man vor allem Rock.",
  "ar": "موسيقى الروك"
 },
 {
  "id": "rockig",
  "thema": "Festivalbesuch",
  "aufgabe": "6b",
  "type": "adj",
  "de": "rockig",
  "speak": "rockig",
  "en": "rocky / rock-style",
  "ex": "Die Musik der Band ist schnell und rockig.",
  "ar": "خاص بموسيقى الروك"
 },
 {
  "id": "elektro",
  "thema": "Festivalbesuch",
  "aufgabe": "3a",
  "type": "noun",
  "de": "Elektro",
  "speak": "Elektro",
  "en": "electronic music",
  "ex": "Auf dem Festival spielen Bands aus den Bereichen Indie, Rock und Elektro.",
  "ar": "نمط موسيقي يعتمد على آلات موسيقية كهربية"
 },
 {
  "id": "melodisch",
  "thema": "Festivalbesuch",
  "aufgabe": "6b",
  "type": "adj",
  "de": "melodisch",
  "speak": "melodisch",
  "en": "melodic",
  "ex": "Ich mag Lieder, die langsam und melodisch sind.",
  "ar": "متناغم، متناسق في النغم"
 },
 {
  "id": "stimmung",
  "thema": "Festivalbesuch",
  "aufgabe": "3b",
  "type": "noun",
  "de": "die Stimmung, -en",
  "speak": "die Stimmung, die Stimmungen",
  "en": "atmosphere / mood",
  "ex": "Die Stimmung ist auf Festivals doch immer super!",
  "ar": "الحالة النفسية أو المزاجية"
 },
 {
  "id": "campingplatz",
  "thema": "Festivalbesuch",
  "aufgabe": "4a",
  "type": "noun",
  "de": "der Campingplatz, \"-e",
  "speak": "der Campingplatz, die Campingplätze",
  "en": "campsite / campground",
  "ex": "Man muss einen Campingplatz oder eine andere Unterkunft reservieren.",
  "ar": "مكان المخيم"
 },
 {
  "id": "uebernachtung",
  "thema": "Festivalbesuch",
  "aufgabe": "4b",
  "type": "noun",
  "de": "die Übernachtung, -en",
  "speak": "die Übernachtung, die Übernachtungen",
  "en": "overnight stay / accommodation",
  "ex": "Für die Übernachtung bei Freunden wollen wir etwas mitbringen.",
  "ar": "المبيت"
 },
 {
  "id": "verpflegung",
  "thema": "Festivalbesuch",
  "aufgabe": "4a",
  "type": "noun",
  "de": "die Verpflegung, -en",
  "speak": "die Verpflegung, die Verpflegungen",
  "en": "food and drinks / catering",
  "ex": "Was organisieren wir für die Verpflegung auf dem Festival?",
  "ar": "الطعام، الإمداد بالطعام"
 },
 {
  "id": "rucksack",
  "thema": "Festivalbesuch",
  "aufgabe": "4b",
  "type": "noun",
  "de": "der Rucksack, \"-e",
  "speak": "der Rucksack, die Rucksäcke",
  "en": "backpack / rucksack",
  "ex": "Hast du schon alles gepackt? Mein Rucksack ist fertig.",
  "ar": "حقيبة الظهر"
 },
 {
  "id": "kauf",
  "thema": "ein Ticket online kaufen",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "der Kauf, \"-e",
  "speak": "der Kauf, die Käufe",
  "en": "purchase",
  "ex": "Was passt zu welchem Schritt beim Online-Kauf?",
  "ar": "الشراء"
 },
 {
  "id": "stehplatz",
  "thema": "ein Ticket online kaufen",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "der Stehplatz, \"-e",
  "speak": "der Stehplatz, die Stehplätze",
  "en": "standing place / standing ticket",
  "ex": "Bei einem Konzert finde ich Stehplätze besser.",
  "ar": "مكان للوقوف"
 },
 {
  "id": "sitzplatz",
  "thema": "ein Ticket online kaufen",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "der Sitzplatz, \"-e",
  "speak": "der Sitzplatz, die Sitzplätze",
  "en": "seat / seated ticket",
  "ex": "Möchtest du einen Sitzplatz auf dem Balkon oder in Reihe 1–10?",
  "ar": "مقعد"
 },
 {
  "id": "reihe",
  "thema": "ein Ticket online kaufen",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "die Reihe, -n",
  "speak": "die Reihe, die Reihen",
  "en": "row",
  "ex": "Wir haben gute Sitzplätze in Reihe 5.",
  "ar": "الصف، الدور"
 },
 {
  "id": "warenkorb",
  "thema": "ein Ticket online kaufen",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "der Warenkorb, \"-e",
  "speak": "der Warenkorb, die Warenkörbe",
  "en": "shopping cart / basket",
  "ex": "Im Warenkorb sieht man die Zwischensumme für zwei Tickets.",
  "ar": "سلة المشتريات"
 },
 {
  "id": "netto",
  "thema": "ein Ticket online kaufen",
  "aufgabe": "3a ÜB",
  "type": "adj",
  "de": "netto",
  "speak": "netto",
  "en": "net (before tax)",
  "ex": "Der Preis beträgt netto 64,62 €.",
  "ar": "صافي"
 },
 {
  "id": "mehrwertsteuer",
  "thema": "ein Ticket online kaufen",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "die Mehrwertsteuer (Sg.) (Mwst.)",
  "speak": "die Mehrwertsteuer",
  "en": "value-added tax (VAT)",
  "ex": "Der Endpreis ist inklusive 19 % Mehrwertsteuer.",
  "ar": "ضريبة المبيعات، ضريبة القيمة المضافة"
 },
 {
  "id": "zuzueglich",
  "thema": "ein Ticket online kaufen",
  "aufgabe": "3a ÜB",
  "type": "other",
  "de": "zuzüglich (zzgl.)",
  "speak": "zuzüglich",
  "en": "plus / excluding (extra charges)",
  "ex": "76,90 € zuzüglich Versandkosten.",
  "ar": "مضافًا إليه"
 },
 {
  "id": "inklusive",
  "thema": "ein Ticket online kaufen",
  "aufgabe": "3a ÜB",
  "type": "other",
  "de": "inklusive (inkl.)",
  "speak": "inklusive",
  "en": "including / inclusive of",
  "ex": "Alle Preise sind inklusive 19 % Mwst.",
  "ar": "شامل، مشتمل على"
 },
 {
  "id": "vorwahl",
  "thema": "ein Ticket online kaufen",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "die Vorwahl, -en",
  "speak": "die Vorwahl, die Vorwahlen",
  "en": "area code / dialing code",
  "ex": "Bitte geben Sie Vorwahl und Rufnummer ein.",
  "ar": "كود أو مفتاح المدينة أو المنطقة"
 },
 {
  "id": "mobilnummer",
  "thema": "ein Ticket online kaufen",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "Mobil- (die Mobilnummer)",
  "speak": "die Mobilnummer",
  "en": "mobile (phone number)",
  "ex": "Wählen Sie Mobiltelefon und tragen Sie Ihre Mobilnummer ein.",
  "ar": "متنقل، متحرك"
 },
 {
  "id": "versand",
  "thema": "ein Ticket online kaufen",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "der Versand (Sg.)",
  "speak": "der Versand",
  "en": "shipping / dispatch",
  "ex": "Der Versand per Post kostet 4,90 Euro Gebühr.",
  "ar": "إرسال، شحن"
 },
 {
  "id": "versandkosten",
  "thema": "ein Ticket online kaufen",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "die Versandkosten (Pl.)",
  "speak": "die Versandkosten",
  "en": "shipping costs",
  "ex": "Für Online-Tickets fallen keine Versandkosten an.",
  "ar": "تكاليف الشحن، مصاريف الإرسال"
 },
 {
  "id": "gebuehr",
  "thema": "ein Ticket online kaufen",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "die Gebühr, -en",
  "speak": "die Gebühr, die Gebühren",
  "en": "fee / charge",
  "ex": "Der Versand per Post kostet 4,90 Euro Gebühr.",
  "ar": "الرسوم"
 },
 {
  "id": "zahlungsart",
  "thema": "ein Ticket online kaufen",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "die Zahlungsart, -en",
  "speak": "die Zahlungsart, die Zahlungsarten",
  "en": "payment method",
  "ex": "Wählen Sie eine Zahlungsart: Kreditkarte, Überweisung oder Rechnung.",
  "ar": "طريقة الدفع"
 },
 {
  "id": "ueberweisung",
  "thema": "ein Ticket online kaufen",
  "aufgabe": "3a ÜB",
  "type": "noun",
  "de": "die Überweisung, -en",
  "speak": "die Überweisung, die Überweisungen",
  "en": "bank transfer",
  "ex": "Sie können per Sofort-Überweisung bezahlen.",
  "ar": "تحويل"
 },
 {
  "id": "meldung",
  "thema": "Meldungen",
  "aufgabe": "8a",
  "type": "noun",
  "de": "die Meldung, -en",
  "speak": "die Meldung, die Meldungen",
  "en": "news report / item",
  "ex": "In der Zeitung stehen oft Meldungen über bekannte Personen.",
  "ar": "إخبار، إخطار، خبر"
 },
 {
  "id": "prominente",
  "thema": "Meldungen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "der/die Prominente, -n",
  "speak": "der Prominente, die Prominente",
  "en": "celebrity",
  "ex": "Im Prominenten-Quiz raten wir bekannte Stars.",
  "ar": "شخصية مشهورة"
 },
 {
  "id": "nachrichtensprecher",
  "thema": "Meldungen",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Nachrichtensprecher, -",
  "speak": "der Nachrichtensprecher, die Nachrichtensprecher",
  "en": "newsreader / news anchor (male)",
  "ex": "Der Nachrichtensprecher ist im Studio eingeschlafen.",
  "ar": "مذيع أخبار"
 },
 {
  "id": "nachrichtensprecherin",
  "thema": "Meldungen",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Nachrichtensprecherin, -nen",
  "speak": "die Nachrichtensprecherin, die Nachrichtensprecherinnen",
  "en": "newsreader / news anchor (female)",
  "ex": "Die Nachrichtensprecherin liest um acht Uhr die Meldungen.",
  "ar": "مذيعة الأخبار"
 },
 {
  "id": "hoerer",
  "thema": "Meldungen",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Hörer, -",
  "speak": "der Hörer, die Hörer",
  "en": "listener (male)",
  "ex": "Die Hörer haben wie immer auf die Nachrichten gewartet.",
  "ar": "المستمع، السامع"
 },
 {
  "id": "hoererin",
  "thema": "Meldungen",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Hörerin, -nen",
  "speak": "die Hörerin, die Hörerinnen",
  "en": "listener (female)",
  "ex": "Viele Hörerinnen waren über die Stille im Radio überrascht.",
  "ar": "المستمعة، السامعة"
 },
 {
  "id": "sendung",
  "thema": "Meldungen",
  "aufgabe": "k&k",
  "type": "noun",
  "de": "die Sendung, -en",
  "speak": "die Sendung, die Sendungen",
  "en": "broadcast / program",
  "ex": "Peter Veit ist in der Sendung eingeschlafen.",
  "ar": "البث، البرنامج"
 },
 {
  "id": "einsatz",
  "thema": "Meldungen",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Einsatz, \"-e",
  "speak": "der Einsatz, die Einsätze",
  "en": "cue / appearance / mission",
  "ex": "Ein Schauspieler darf seinen Einsatz nicht verpassen.",
  "ar": "عمل، مهمة"
 },
 {
  "id": "stimme",
  "thema": "Meldungen",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Stimme, -n",
  "speak": "die Stimme, die Stimmen",
  "en": "voice",
  "ex": "Plötzlich hatte die Sängerin keine Stimme mehr.",
  "ar": "الصوت"
 },
 {
  "id": "stille",
  "thema": "Meldungen",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Stille (Sg.)",
  "speak": "die Stille",
  "en": "silence / stillness",
  "ex": "Plötzlich war im Radio zwei Minuten lang Stille.",
  "ar": "صمت، سكون، هدوء"
 },
 {
  "id": "verschlafen",
  "thema": "Meldungen",
  "aufgabe": "7a",
  "type": "verb",
  "de": "verschlafen, er verschläft, hat verschlafen",
  "speak": "verschlafen, er verschläft, hat verschlafen",
  "en": "to oversleep / miss by sleeping",
  "ex": "Der Radiosprecher verschläft die Nachrichten.",
  "ar": "راحت عليه نومه"
 },
 {
  "id": "sammler",
  "thema": "Meldungen",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Sammler, -",
  "speak": "der Sammler, die Sammler",
  "en": "collector (male)",
  "ex": "Der Sammler Karl T. hat auf dem Flohmarkt ein altes Bild gefunden.",
  "ar": "رجل هوايته جمع واقتناء أشياء"
 },
 {
  "id": "sammlerin",
  "thema": "Meldungen",
  "aufgabe": "7a",
  "type": "noun",
  "de": "die Sammlerin, -nen",
  "speak": "die Sammlerin, die Sammlerinnen",
  "en": "collector (female)",
  "ex": "Die Sammlerin sucht alte Teller auf Flohmärkten.",
  "ar": "سيدة هوايتها جمع واقتناء أشياء"
 },
 {
  "id": "schnaeppchen",
  "thema": "Meldungen",
  "aufgabe": "7a",
  "type": "noun",
  "de": "das Schnäppchen, - (Nur 5 Euro? Das ist ein Schnäppchen!)",
  "speak": "das Schnäppchen, die Schnäppchen",
  "en": "bargain",
  "ex": "Für nur 8 Euro hat er ein wertvolles Bild gekauft – ein echtes Schnäppchen!",
  "ar": "عرض بسعر مغرٍ، بضاعة بسعر لقطة"
 },
 {
  "id": "wert",
  "thema": "Meldungen",
  "aufgabe": "7a",
  "type": "noun",
  "de": "der Wert, -e",
  "speak": "der Wert, die Werte",
  "en": "value / worth",
  "ex": "Das Bild hat einen Wert von über 8.000 Euro.",
  "ar": "القيمة"
 },
 {
  "id": "wertvoll",
  "thema": "Meldungen",
  "aufgabe": "7a",
  "type": "adj",
  "de": "wertvoll (Das Bild ist sehr wertvoll.)",
  "speak": "wertvoll",
  "en": "valuable",
  "ex": "Die Expertin bestätigt, dass das Bild sehr alt und wertvoll ist.",
  "ar": "ثمين، ذو قيمة عالية"
 },
 {
  "id": "befreundet",
  "thema": "Meldungen",
  "aufgabe": "7a",
  "type": "adj",
  "de": "befreundet (Er ist mit einer Kunstexpertin befreundet.)",
  "speak": "befreundet",
  "en": "on friendly terms / friends with",
  "ex": "Er hat das Bild einer befreundeten Kunstexpertin gezeigt.",
  "ar": "على صداقة مع"
 },
 {
  "id": "bestaetigen",
  "thema": "Meldungen",
  "aufgabe": "7a",
  "type": "verb",
  "de": "bestätigen",
  "speak": "bestätigen",
  "en": "to confirm",
  "ex": "Die Expertin hat bestätigt, dass das Gemälde echt ist.",
  "ar": "يؤكد"
 },
 {
  "id": "quiz",
  "thema": "Meldungen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "das Quiz, -ze",
  "speak": "das Quiz, die Quizze",
  "en": "quiz",
  "ex": "Notieren Sie fünf Quiz-Fragen für das Prominenten-Quiz.",
  "ar": "مسابقة، لغز، فزورة"
 },
 {
  "id": "malerei",
  "thema": "Malerei",
  "aufgabe": "10",
  "type": "noun",
  "de": "die Malerei (Sg.)",
  "speak": "die Malerei",
  "en": "painting (art form)",
  "ex": "Malerei gestern und heute — von Dürer bis Streetart.",
  "ar": "فن الرسم"
 },
 {
  "id": "titel",
  "thema": "Malerei",
  "aufgabe": "11a",
  "type": "noun",
  "de": "der Titel, - (Auf dem Bild mit dem Titel „Abend“ sieht man …)",
  "speak": "der Titel, die Titel",
  "en": "title",
  "ex": "Auf dem Bild mit dem Titel „Wildschweine“ sieht man zwei Tiere.",
  "ar": "العنوان، اللقب"
 },
 {
  "id": "bedeutung",
  "thema": "Malerei",
  "aufgabe": "10b",
  "type": "noun",
  "de": "die Bedeutung, -en",
  "speak": "die Bedeutung, die Bedeutungen",
  "en": "meaning / significance",
  "ex": "Welche Bedeutung haben Tierbilder in der Kunstgeschichte?",
  "ar": "المعنى"
 },
 {
  "id": "ausblick",
  "thema": "Malerei",
  "aufgabe": "11b",
  "type": "noun",
  "de": "der Ausblick, -e (Von hier hat man einen tollen Ausblick auf das Meer.)",
  "speak": "der Ausblick, die Ausblicke",
  "en": "view / outlook",
  "ex": "Das Bild heißt „Winterlandschaft – Ausblick aus dem Atelier“.",
  "ar": "منظر"
 },
 {
  "id": "blatt",
  "thema": "Malerei",
  "aufgabe": "11a",
  "type": "noun",
  "de": "das Blatt, \"-er",
  "speak": "das Blatt, die Blätter",
  "en": "leaf (also sheet of paper)",
  "ex": "Unten auf dem Bild sind Blätter und Blumen.",
  "ar": "الورقة"
 },
 {
  "id": "huebsch",
  "thema": "Malerei",
  "aufgabe": "10d",
  "type": "adj",
  "de": "hübsch",
  "speak": "hübsch",
  "en": "pretty / lovely",
  "ex": "Das Bild hat hübsche Farben.",
  "ar": "جميل"
 },
 {
  "id": "verrueckt",
  "thema": "Malerei",
  "aufgabe": "10d",
  "type": "adj",
  "de": "verrückt (Ich finde die Farben auf dem Bild ein bisschen verrückt.)",
  "speak": "verrückt",
  "en": "crazy / wild",
  "ex": "Eine tauchende Kuh als Graffiti ist eine verrückte Idee!",
  "ar": "مجنون، مخبول"
 },
 {
  "id": "uninteressant",
  "thema": "Malerei",
  "aufgabe": "10d",
  "type": "adj",
  "de": "uninteressant",
  "speak": "uninteressant",
  "en": "uninteresting",
  "ex": "Dieses Bild finde ich ein bisschen uninteressant.",
  "ar": "غير مهم، ممل"
 },
 {
  "id": "abstrakt",
  "thema": "Malerei",
  "aufgabe": "10c",
  "type": "adj",
  "de": "abstrakt",
  "speak": "abstrakt",
  "en": "abstract",
  "ex": "Im 20. Jahrhundert malen die Künstler die Tiere oft abstrakt.",
  "ar": "تجريدي، معنوي"
 },
 {
  "id": "vordergrund",
  "thema": "Malerei",
  "aufgabe": "11a",
  "type": "noun",
  "de": "der Vordergrund, \"-e (im Vordergrund)",
  "speak": "der Vordergrund, die Vordergründe",
  "en": "foreground",
  "ex": "Im Vordergrund ist eine gelbe Blume.",
  "ar": "موقع الصدارة، مقدمة"
 },
 {
  "id": "davor",
  "thema": "Malerei",
  "aufgabe": "11b",
  "type": "other",
  "de": "davor",
  "speak": "davor",
  "en": "in front of it",
  "ex": "Hinten stehen Häuser und davor sieht man Kakteen am Fenster.",
  "ar": "أمامه أو أمامها",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "hintergrund",
  "thema": "Malerei",
  "aufgabe": "11b",
  "type": "noun",
  "de": "der Hintergrund, \"-e (im Hintergrund)",
  "speak": "der Hintergrund, die Hintergründe",
  "en": "background",
  "ex": "Im Hintergrund sind hohe Berge zu sehen.",
  "ar": "الخلفية، الخلف"
 },
 {
  "id": "dahinter",
  "thema": "Malerei",
  "aufgabe": "11a",
  "type": "other",
  "de": "dahinter",
  "speak": "dahinter",
  "en": "behind it",
  "ex": "Das blaue Schwein liegt in der Mitte, das andere dahinter.",
  "ar": "وراء ذلك، خلف ذلك"
 },
 {
  "id": "stelle",
  "thema": "Malerei",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Stelle, -n (Das Bild zeigt die Stelle, wo heute der Supermarkt ist.)",
  "speak": "die Stelle, die Stellen",
  "en": "spot / place / part",
  "ex": "Deuten Sie auf die passende Stelle im Bild.",
  "ar": "الموضع، المحل، المكان"
 },
 {
  "id": "hell_minus",
  "thema": "Malerei",
  "aufgabe": "11b",
  "type": "adj",
  "de": "hell- (Die Blätter sind hellgrün.)",
  "speak": "hellgrün",
  "en": "light- (color prefix)",
  "ex": "Die Wiese ist hellgrün und der Himmel hellblau.",
  "ar": "فاتح"
 },
 {
  "id": "dunkel_minus",
  "thema": "Malerei",
  "aufgabe": "11b",
  "type": "adj",
  "de": "dunkel- (Der Himmel ist dunkelblau.)",
  "speak": "dunkelblau",
  "en": "dark- (color prefix)",
  "ex": "Auf dem Bild sind dunkelblaue und dunkelrote Töne.",
  "ar": "غامق، داكن"
 },
 {
  "id": "abmalen",
  "thema": "Malerei",
  "aufgabe": "10c",
  "type": "verb",
  "de": "ab|malen",
  "speak": "abmalen",
  "en": "to copy by painting / paint from life",
  "ex": "Vor dem 19. Jahrhundert haben Maler Tiere nicht direkt abgemalt.",
  "ar": "يرسم صورة طبق الأصل من شيء أو شخص ما"
 },
 {
  "id": "kriminalitaet",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Kriminalität (Sg.)",
  "speak": "die Kriminalität",
  "en": "crime / criminality",
  "ex": "Politik, Gesellschaft, Kultur, Gewalt und Kriminalität nehmen zu.",
  "ar": "الجريمة"
 },
 {
  "id": "gewalt",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Gewalt (Sg.)",
  "speak": "die Gewalt",
  "en": "violence",
  "ex": "In den Zwanzigerjahren nahmen Gewalt und Kriminalität zu.",
  "ar": "العنف"
 },
 {
  "id": "wild",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1a",
  "type": "adj",
  "de": "wild (Das war eine wilde Zeit.)",
  "speak": "wild",
  "en": "wild",
  "ex": "Die Serie zeigt Berlin im Jahr 1929 – eine wilde Zeit.",
  "ar": "وحشي، همجي، قاسي"
 },
 {
  "id": "gelaunt",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7a",
  "type": "adj",
  "de": "gut/schlecht gelaunt sein",
  "speak": "gut gelaunt sein",
  "en": "to be in a good/bad mood",
  "ex": "Zum Glück waren die Fans gut gelaunt und haben mitgesungen.",
  "ar": "مزاجي اليوم جيد / سيئ"
 },
 {
  "id": "jaehrig",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7a",
  "type": "adj",
  "de": "-jährig (Er hat eine zweijährige Tochter.)",
  "speak": "zweijährig",
  "en": "-year-old",
  "ex": "Peter Veit hat die ganze Nacht am Bett seiner zweijährigen Tochter verbracht.",
  "ar": "جزء من كلمة يضاف إليه رقم ويدل على عدد الأعوام"
 },
 {
  "id": "knapp",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1a",
  "type": "adj",
  "de": "knapp",
  "speak": "knapp",
  "en": "just under / almost / scarce",
  "ex": "Jedes Jahr kommen knapp 400.000 Besucherinnen und Besucher.",
  "ar": "تقريبًا، حوالي"
 },
 {
  "id": "unendlich",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1a",
  "type": "adj",
  "de": "unendlich",
  "speak": "unendlich",
  "en": "endless / neverending",
  "ex": "Der Roman heißt „Die unendliche Geschichte“.",
  "ar": "بلا نهاية، أبدي، لا نهائي"
 },
 {
  "id": "abschliessend",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "10c",
  "type": "other",
  "de": "anschließend / abschließend",
  "speak": "anschließend",
  "en": "subsequently / finally",
  "ex": "Sie haben die Tiere genau angesehen und anschließend gemalt.",
  "ar": "عقب ذلك، بعد ذلك مباشرة"
 },
 {
  "id": "insbesondere",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1a",
  "type": "other",
  "de": "insbesondere",
  "speak": "insbesondere",
  "en": "especially / in particular",
  "ex": "Gronkh ist berühmt für seine Let's-Play-Videos, insbesondere zu Minecraft.",
  "ar": "خاصة، خصوصًا، على وجه الخصوص"
 },
 {
  "id": "auffallen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11b",
  "type": "verb",
  "de": "auf|fallen, er fällt auf, ist aufgefallen (Was fällt dir an dem Bild auf?)",
  "speak": "auffallen, er fällt auf, ist aufgefallen",
  "en": "to stand out / catch the eye",
  "ex": "Was fällt Ihnen auf diesem Gemälde besonders auf?",
  "ar": "يلفت النظر، يلفت الانتباه"
 },
 {
  "id": "erhalten",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3a ÜB",
  "type": "verb",
  "de": "erhalten, er erhält, hat erhalten",
  "speak": "erhalten, er erhält, hat erhalten",
  "en": "to receive / obtain",
  "ex": "Bitte wählen Sie aus, wie Sie Ihr Ticket erhalten möchten.",
  "ar": "يحصل على، يستلم، يتلقى"
 },
 {
  "id": "hauptrolle",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "die Hauptrolle, -n (Sie spielt die Hauptrolle in meinem Lieblingsfilm.)",
  "speak": "die Hauptrolle, die Hauptrollen",
  "en": "lead role / starring role",
  "ex": "Wer ist der Schauspieler, der die Hauptrolle in dem Film spielt?",
  "ar": "الدور الرئيسي، دور البطولة"
 },
 {
  "id": "wanderer",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1a",
  "type": "noun",
  "de": "der Wanderer, -",
  "speak": "der Wanderer, die Wanderer",
  "en": "wanderer / hiker (male)",
  "ex": "Das berühmte Gemälde heißt „Der Wanderer über dem Nebelmeer“.",
  "ar": "ممارس لرياضة التجول، متجول"
 },
 {
  "id": "wanderin",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Wanderin, -nen",
  "speak": "die Wanderin, die Wanderinnen",
  "en": "wanderer / hiker (female)",
  "ex": "Die Wanderin genießt den Ausblick in den Bergen.",
  "ar": "سيدة تمارس رياضة التجول، متجولة"
 },
 {
  "id": "realitaet",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Realität (Sg.)",
  "speak": "die Realität",
  "en": "reality",
  "ex": "Man sagt, König Ludwig II. habe in seinen Träumen und nicht in der Realität gelebt.",
  "ar": "الواقع، الحقيقة"
 },
 {
  "id": "rueckfrage",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "5a",
  "type": "noun",
  "de": "die Rückfrage, -n",
  "speak": "die Rückfrage, die Rückfragen",
  "en": "follow-up question / clarification question",
  "ex": "Bei Rückfragen betont man das Fragewort besonders stark.",
  "ar": "الاستفسار، الاستعلام"
 },
 {
  "id": "unter_anderem",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1a",
  "type": "other",
  "de": "unter anderem (u. a.)",
  "speak": "unter anderem",
  "en": "among other things",
  "ex": "In der Kunsthalle sieht man unter anderem Werke von Caspar David Friedrich.",
  "ar": "من بين أمور أخرى، من ضمنها، من بينها"
 },
 {
  "id": "wie_immer",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7a",
  "type": "other",
  "de": "wie immer",
  "speak": "wie immer",
  "en": "as always",
  "ex": "Die Hörer haben wie immer auf die Nachrichten gewartet.",
  "ar": "كالعادة",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "kw12_0",
  "aufgabe": "1b",
  "de": "die Bestseller-Liste, -n",
  "ar": "قائمة الأكثر مبيعًا",
  "en": "bestseller list",
  "ex": "Hier stehen die Bücher, die am meisten verkauft werden.",
  "speak": "die Bestseller-Liste",
  "type": "noun",
  "thema": "Gute Unterhaltung!"
 },
 {
  "id": "kw12_1",
  "aufgabe": "1b",
  "de": "das Kinderbuch, -̈er",
  "ar": "كتاب أطفال",
  "en": "children’s book",
  "ex": "Ein Buch für junge Leser.",
  "speak": "das Kinderbuch",
  "type": "noun",
  "thema": "Gute Unterhaltung!"
 },
 {
  "id": "kw12_2",
  "aufgabe": "1b",
  "de": "die Kulisse, -n",
  "ar": "كواليس",
  "en": "backdrop",
  "ex": "Der Hintergrund auf einer Bühne.",
  "speak": "die Kulisse",
  "type": "noun",
  "thema": "Gute Unterhaltung!"
 },
 {
  "id": "kw12_3",
  "aufgabe": "1b",
  "de": "das Märchenschloss, -̈er",
  "ar": "قصر القصص الخيالية",
  "en": "fairytale castle",
  "ex": "Ein Schloss wie in einer Geschichte für Kinder.",
  "speak": "das Märchenschloss",
  "type": "noun",
  "thema": "Gute Unterhaltung!"
 },
 {
  "id": "kw12_4",
  "aufgabe": "1b",
  "de": "meistabonniert",
  "ar": "الأكثر اشتراكًا",
  "en": "most subscribed",
  "ex": "Dieser Kanal hat die meisten Abonnenten.",
  "speak": "meistabonniert",
  "type": "adj",
  "thema": "Gute Unterhaltung!"
 },
 {
  "id": "kw12_5",
  "aufgabe": "1b",
  "de": "der Synchronsprecher, -",
  "ar": "المتحدث الذي نسمع صوته عند دبلجة مادة إعلامية",
  "en": "voice actor",
  "ex": "Er spricht im Film die Stimme einer anderen Person.",
  "speak": "der Synchronsprecher",
  "type": "noun",
  "thema": "Gute Unterhaltung!"
 },
 {
  "id": "kw12_6",
  "aufgabe": "1b",
  "de": "die Synchronsprecherin, -nen",
  "ar": "المتحدثة التي نسمع صوتها عند دبلجة مادة إعلامية",
  "en": "voice actress",
  "ex": "Sie spricht im Film die Stimme einer anderen Person.",
  "speak": "die Synchronsprecherin",
  "type": "noun",
  "thema": "Gute Unterhaltung!"
 },
 {
  "id": "kw12_7",
  "aufgabe": "3a",
  "de": "der Festivalbesuch, -e",
  "ar": "زيارة مهرجان",
  "en": "festival visit",
  "ex": "Wir planen, zu einem Festival zu gehen.",
  "speak": "der Festivalbesuch",
  "type": "noun",
  "thema": "Festivalbesuch"
 },
 {
  "id": "kw12_8",
  "aufgabe": "3a",
  "de": "Indie (Sg.)",
  "ar": "موسيقى إيندي روك",
  "en": "indie",
  "ex": "Ein Musikstil beim Apple Tree neben Rock und Elektro.",
  "speak": "Indie",
  "type": "adj",
  "thema": "Festivalbesuch"
 },
 {
  "id": "kw12_9",
  "aufgabe": "3a",
  "de": "das Musikfestival, -s",
  "ar": "مهرجان موسيقى",
  "en": "music festival",
  "ex": "Ein Fest mit mehreren Konzerten.",
  "speak": "das Musikfestival",
  "type": "noun",
  "thema": "Festivalbesuch"
 },
 {
  "id": "kw12_10",
  "aufgabe": "3a",
  "de": "die Rockmusik (Sg.)",
  "ar": "موسيقى الروك",
  "en": "rock music",
  "ex": "Diese Musik hört man bei Rock im Park.",
  "speak": "die Rockmusik",
  "type": "noun",
  "thema": "Festivalbesuch"
 },
 {
  "id": "kw12_11",
  "aufgabe": "3a ÜB",
  "de": "die Abkürzung, -en",
  "ar": "الاختصار",
  "en": "abbreviation",
  "ex": "MwSt. ist die kurze Form für Mehrwertsteuer.",
  "speak": "die Abkürzung",
  "type": "noun",
  "thema": "ein Ticket online kaufen"
 },
 {
  "id": "kw12_12",
  "aufgabe": "3a ÜB",
  "de": "die AGB (Pl.)",
  "ar": "الشروط العامة للتعامل",
  "en": "terms and conditions",
  "ex": "Kurz für Allgemeine Geschäftsbedingungen.",
  "speak": "die AGB",
  "type": "noun",
  "thema": "ein Ticket online kaufen"
 },
 {
  "id": "kw12_13",
  "aufgabe": "3a ÜB",
  "de": "die Datenschutzbestimmung, -en",
  "ar": "اللائحة التنظيمية لحماية البيانات",
  "en": "privacy provision",
  "ex": "Eine Regel zum Schutz persönlicher Daten.",
  "speak": "die Datenschutzbestimmung",
  "type": "noun",
  "thema": "ein Ticket online kaufen"
 },
 {
  "id": "kw12_14",
  "aufgabe": "3a ÜB",
  "de": "der Firmenkunde, -n",
  "ar": "عميل تابع لشركة",
  "en": "business customer",
  "ex": "Er kauft für eine Firma ein.",
  "speak": "der Firmenkunde",
  "type": "noun",
  "thema": "ein Ticket online kaufen"
 },
 {
  "id": "kw12_15",
  "aufgabe": "3a ÜB",
  "de": "die Geschäftsbedingungen (Pl.)",
  "ar": "الشروط التجارية",
  "en": "terms of business",
  "ex": "Die Regeln für einen Kauf.",
  "speak": "die Geschäftsbedingungen",
  "type": "noun",
  "thema": "ein Ticket online kaufen"
 },
 {
  "id": "kw12_16",
  "aufgabe": "3a ÜB",
  "de": "die Kontaktdaten (Pl.)",
  "ar": "بيانات التواصل",
  "en": "contact details",
  "ex": "Name, Telefonnummer und E-Mail-Adresse.",
  "speak": "die Kontaktdaten",
  "type": "noun",
  "thema": "ein Ticket online kaufen"
 },
 {
  "id": "kw12_17",
  "aufgabe": "3a ÜB",
  "de": "das Mobiltelefon, -e",
  "ar": "هاتف نقال، موبايل",
  "en": "mobile phone",
  "ex": "Ein anderes Wort für Handy.",
  "speak": "das Mobiltelefon",
  "type": "noun",
  "thema": "ein Ticket online kaufen"
 },
 {
  "id": "kw12_18",
  "aufgabe": "3a ÜB",
  "de": "der Privatkunde, -n",
  "ar": "عميل خاص لا يتبع لشركة",
  "en": "private customer",
  "ex": "Er kauft für sich selbst und für keine Firma.",
  "speak": "der Privatkunde",
  "type": "noun",
  "thema": "ein Ticket online kaufen"
 },
 {
  "id": "kw12_19",
  "aufgabe": "3a ÜB",
  "de": "die Rechnungsinformation, -en",
  "ar": "البيانات الشخصية في الفاتورة",
  "en": "billing information",
  "ex": "Name und Adresse für die Rechnung.",
  "speak": "die Rechnungsinformation",
  "type": "noun",
  "thema": "ein Ticket online kaufen"
 },
 {
  "id": "kw12_20",
  "aufgabe": "3a ÜB",
  "de": "die Rufnummer, -n",
  "ar": "رقم التليفون",
  "en": "phone number",
  "ex": "Diese Nummer wähle ich nach der Vorwahl.",
  "speak": "die Rufnummer",
  "type": "noun",
  "thema": "ein Ticket online kaufen"
 },
 {
  "id": "kw12_21",
  "aufgabe": "3a ÜB",
  "de": "der Schritt, -e",
  "ar": "الخطوة",
  "en": "step",
  "ex": "Beim Online-Kauf ist das Bezahlen der letzte …",
  "speak": "der Schritt",
  "type": "noun",
  "thema": "ein Ticket online kaufen"
 },
 {
  "id": "kw12_22",
  "aufgabe": "3a ÜB",
  "de": "die Sofort-Überweisung, -en",
  "ar": "تحويل فوري",
  "en": "instant transfer",
  "ex": "Ich überweise das Geld direkt beim Kauf.",
  "speak": "die Sofort-Überweisung",
  "type": "noun",
  "thema": "ein Ticket online kaufen"
 },
 {
  "id": "kw12_23",
  "aufgabe": "3a ÜB",
  "de": "die Steuer, -n",
  "ar": "الضريبة",
  "en": "tax",
  "ex": "Geld, das man an den Staat zahlt.",
  "speak": "die Steuer",
  "type": "noun",
  "thema": "ein Ticket online kaufen"
 },
 {
  "id": "kw12_24",
  "aufgabe": "3a ÜB",
  "de": "die Ticketwahl (Sg.)",
  "ar": "اختيار التذكرة",
  "en": "ticket selection",
  "ex": "Hier entscheide ich, welche Karte ich möchte.",
  "speak": "die Ticketwahl",
  "type": "noun",
  "thema": "ein Ticket online kaufen"
 },
 {
  "id": "kw12_25",
  "aufgabe": "3a ÜB",
  "de": "die Versandart, -en",
  "ar": "طريقة الشحن",
  "en": "shipping method",
  "ex": "Per Post oder online? Das wähle ich hier.",
  "speak": "die Versandart",
  "type": "noun",
  "thema": "ein Ticket online kaufen"
 },
 {
  "id": "kw12_26",
  "aufgabe": "3a ÜB",
  "de": "die Zwischensumme, -n",
  "ar": "المجموع الفرعي",
  "en": "subtotal",
  "ex": "Der Betrag vor den Versandkosten.",
  "speak": "die Zwischensumme",
  "type": "noun",
  "thema": "ein Ticket online kaufen"
 },
 {
  "id": "kw12_27",
  "aufgabe": "4c",
  "de": "stehen für, steht für, hat für etwas gestanden",
  "ar": "يتناسب مع",
  "en": "stand for",
  "ex": "Die Farbe Rot bedeutet Liebe. Sie kann für Liebe …",
  "speak": "stehen für",
  "type": "verb",
  "thema": "Der Festivalbesuch"
 },
 {
  "id": "kw12_28",
  "aufgabe": "6b",
  "de": "der Hardrock (Sg.)",
  "ar": "موسيقى هارد روك",
  "en": "hard rock",
  "ex": "Sehr laute Rockmusik mit E-Gitarren.",
  "speak": "der Hardrock",
  "type": "noun",
  "thema": "Festivalbesuch"
 },
 {
  "id": "kw12_29",
  "aufgabe": "7a",
  "de": "der Kunstexperte, -n",
  "ar": "خبير في مجال الفن",
  "en": "art expert",
  "ex": "Er kennt sich mit Kunst sehr gut aus.",
  "speak": "der Kunstexperte",
  "type": "noun",
  "thema": "Meldungen"
 },
 {
  "id": "kw12_30",
  "aufgabe": "7a",
  "de": "die Kunstexpertin, -nen",
  "ar": "خبيرة في مجال الفن",
  "en": "art expert",
  "ex": "Sie prüft den Wert des Bildes vom Flohmarkt.",
  "speak": "die Kunstexpertin",
  "type": "noun",
  "thema": "Meldungen"
 },
 {
  "id": "kw12_31",
  "aufgabe": "7a",
  "de": "der Radiosprecher, -",
  "ar": "مذيع راديو",
  "en": "radio presenter",
  "ex": "Er spricht im Radio.",
  "speak": "der Radiosprecher",
  "type": "noun",
  "thema": "Meldungen"
 },
 {
  "id": "kw12_32",
  "aufgabe": "7a",
  "de": "die Radiosprecherin, -nen",
  "ar": "مذيعة راديو",
  "en": "radio presenter",
  "ex": "Sie spricht im Radio.",
  "speak": "die Radiosprecherin",
  "type": "noun",
  "thema": "Meldungen"
 },
 {
  "id": "kw12_33",
  "aufgabe": "7d",
  "de": "das Relativpronomen, -",
  "ar": "ضمير الصلة في جملة الوصل",
  "en": "relative pronoun",
  "ex": "Wie heißt das Wort „der“ in „ein Mann, der singt“?",
  "speak": "das Relativpronomen",
  "type": "noun",
  "thema": "Kurz gemeldet"
 },
 {
  "id": "kw12_34",
  "aufgabe": "7d",
  "de": "der Relativsatz, -̈e",
  "ar": "الجملة الموصولة",
  "en": "relative clause",
  "ex": "Ein Nebensatz, der eine Person oder Sache genauer beschreibt.",
  "speak": "der Relativsatz",
  "type": "noun",
  "thema": "Kurz gemeldet"
 },
 {
  "id": "kw12_35",
  "aufgabe": "8b",
  "de": "das Bezugswort, -̈er",
  "ar": "الكلمة المشار إليها",
  "en": "antecedent",
  "ex": "Das Wort, das der Relativsatz genauer erklärt.",
  "speak": "das Bezugswort",
  "type": "noun",
  "thema": "Kurz gemeldet"
 },
 {
  "id": "kw12_36",
  "aufgabe": "10b",
  "de": "der Audioguide, -s",
  "ar": "إرشاد صوتي",
  "en": "audio guide",
  "ex": "Mit diesem Gerät höre ich im Museum Erklärungen.",
  "speak": "der Audioguide",
  "type": "noun",
  "thema": "Malerei"
 },
 {
  "id": "kw12_37",
  "aufgabe": "10b",
  "de": "die Kunstgeschichte (Sg.)",
  "ar": "تاريخ الفن",
  "en": "art history",
  "ex": "Wie sich die Kunst im Lauf der Zeit verändert hat.",
  "speak": "die Kunstgeschichte",
  "type": "noun",
  "thema": "Malerei"
 },
 {
  "id": "kw12_38",
  "aufgabe": "10b",
  "de": "das Tierbild, -er",
  "ar": "صورة حيوان",
  "en": "animal picture",
  "ex": "Ein Bild mit einem Tier.",
  "speak": "das Tierbild",
  "type": "noun",
  "thema": "Malerei"
 },
 {
  "id": "kw12_39",
  "aufgabe": "10c",
  "de": "die Tiermalerei, -en",
  "ar": "فن رسم الحيوان",
  "en": "animal painting",
  "ex": "Kunst, die Tiere zeigt.",
  "speak": "die Tiermalerei",
  "type": "noun",
  "thema": "Malerei"
 },
 {
  "id": "kw12_40",
  "aufgabe": "10c",
  "de": "das Wildschwein, -e",
  "ar": "خنزير بري",
  "en": "wild boar",
  "ex": "Ein Schwein, das im Wald lebt.",
  "speak": "das Wildschwein",
  "type": "noun",
  "thema": "Malerei"
 },
 {
  "id": "kw12_41",
  "aufgabe": "11a",
  "de": "die Bildbeschreibung, -en",
  "ar": "وصف الصورة",
  "en": "picture description",
  "ex": "Ein Text darüber, was auf einem Bild zu sehen ist.",
  "speak": "die Bildbeschreibung",
  "type": "noun",
  "thema": "Malerei"
 },
 {
  "id": "kw12_42",
  "aufgabe": "11a",
  "de": "deuten auf",
  "ar": "يفسر",
  "en": "point to",
  "ex": "Mit dem Finger auf etwas zeigen.",
  "speak": "deuten auf",
  "type": "verb",
  "thema": "Malerei"
 }
];
  const PAGE_MAP = {"kb_1a": 62, "kb_1b": 62, "kb_1c": 62, "kb_1d": 63, "kb_2": 63, "kb_3a": 64, "kb_3b": 64, "kb_3c": 64, "kb_4a": 64, "kb_4b": 64, "kb_4c": 65, "kb_4d": 65, "kb_5a": 65, "kb_5b": 65, "kb_6a": 65, "kb_6b": 65, "kb_6c": 65, "kb_7a": 66, "kb_7b": 66, "kb_7c": 66, "kb_7d": 66, "kb_8a": 67, "kb_8b": 67, "kb_8c": 67, "kb_8d": 67, "kb_9a": 67, "kb_9b": 67, "kb_10a": 68, "kb_10b": 68, "kb_10c": 68, "kb_10d": 68, "kb_11a": 69, "kb_11b": 69, "kb_11c": 69, "kb_12a": 70, "kb_12b": 70, "kb_12c": 70, "kb_13a": 70, "kb_13b": 70, "kb_13c": 70, "ub_1a": 142, "ub_1b": 142, "ub_1c": 142, "ub_2a": 143, "ub_2b": 143, "ub_3a": 144, "ub_3b": 144, "ub_3c": 144, "ub_4a": 145, "ub_4b": 145, "ub_4c": 145, "ub_5a": 145, "ub_5b": 145, "ub_5c": 145, "ub_6a": 146, "ub_6b": 146, "ub_6c": 146, "ub_7a": 146, "ub_7b": 147, "ub_7c": 147, "ub_7d": 147, "ub_8a": 148, "ub_8b": 148, "ub_8c": 148, "ub_8d": 148, "ub_8e": 148, "ub_9a": 149, "ub_9b": 149, "ub_9c": 149, "ub_10a": 150, "ub_10b": 150, "ub_10c": 150, "ub_11a": 150, "ub_11b": 150, "ub_11c": 150, "ub_r1": 151, "ub_r2": 151, "ub_r3": 151, "ub_lws": 153};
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
  "topic": "Gute Unterhaltung!",
  "tasks": [
   "kb_1a",
   "kb_1b",
   "kb_1c"
  ],
  "img": "assets/kap12_v2/bg/kb62.webp"
 },
 {
  "page": 63,
  "word": "dreiundsechzig",
  "side": "odd",
  "topic": "Gute Unterhaltung!",
  "tasks": [
   "kb_1d",
   "kb_2"
  ],
  "img": "assets/kap12_v2/bg/kb63.webp"
 },
 {
  "page": 64,
  "word": "vierundsechzig",
  "side": "even",
  "topic": "Der Festivalbesuch",
  "tasks": [
   "kb_3a",
   "kb_3b",
   "kb_3c",
   "kb_4a",
   "kb_4b"
  ],
  "img": "assets/kap12_v2/bg/kb64.webp"
 },
 {
  "page": 65,
  "word": "fünfundsechzig",
  "side": "odd",
  "topic": "Der Festivalbesuch",
  "tasks": [
   "kb_4c",
   "kb_4d",
   "kb_5a",
   "kb_5b",
   "kb_6a",
   "kb_6b",
   "kb_6c"
  ],
  "img": "assets/kap12_v2/bg/kb65.webp"
 },
 {
  "page": 66,
  "word": "sechsundsechzig",
  "side": "even",
  "topic": "Kurz gemeldet",
  "tasks": [
   "kb_7a",
   "kb_7b",
   "kb_7c",
   "kb_7d"
  ],
  "img": "assets/kap12_v2/bg/kb66.webp"
 },
 {
  "page": 67,
  "word": "siebenundsechzig",
  "side": "odd",
  "topic": "Kurz gemeldet",
  "tasks": [
   "kb_8a",
   "kb_8b",
   "kb_8c",
   "kb_8d",
   "kb_9a",
   "kb_9b"
  ],
  "img": "assets/kap12_v2/bg/kb67.webp"
 },
 {
  "page": 68,
  "word": "achtundsechzig",
  "side": "even",
  "topic": "Malerei gestern und heute",
  "tasks": [
   "kb_10a",
   "kb_10b",
   "kb_10c",
   "kb_10d"
  ],
  "img": "assets/kap12_v2/bg/kb68.webp"
 },
 {
  "page": 69,
  "word": "neunundsechzig",
  "side": "odd",
  "topic": "Malerei gestern und heute",
  "tasks": [
   "kb_11a",
   "kb_11b",
   "kb_11c"
  ],
  "img": "assets/kap12_v2/bg/kb69.webp"
 },
 {
  "page": 70,
  "word": "siebzig",
  "side": "even",
  "topic": "Die Netzwerk-WG und Kurz und klar",
  "tasks": [
   "kb_12a",
   "kb_12b",
   "kb_12c",
   "kb_13a",
   "kb_13b",
   "kb_13c"
  ],
  "img": "assets/kap12_v2/bg/kb70.webp"
 },
 {
  "page": 71,
  "word": "einundsiebzig",
  "side": "odd",
  "topic": "Die Netzwerk-WG und Kurz und klar",
  "tasks": [],
  "img": "assets/kap12_v2/bg/kb71.webp"
 }
];
  const ubPages = [
 {
  "page": 142,
  "word": "einhundertzweiundvierzig",
  "side": "even",
  "topic": "Gute Unterhaltung!",
  "tasks": [
   "ub_1a",
   "ub_1b",
   "ub_1c"
  ],
  "img": "assets/kap12_v2/bg/ub142.webp"
 },
 {
  "page": 143,
  "word": "einhundertdreiundvierzig",
  "side": "odd",
  "topic": "Gute Unterhaltung!",
  "tasks": [
   "ub_2a",
   "ub_2b"
  ],
  "img": "assets/kap12_v2/bg/ub143.webp"
 },
 {
  "page": 144,
  "word": "einhundertvierundvierzig",
  "side": "even",
  "topic": "Der Festivalbesuch",
  "tasks": [
   "ub_3a",
   "ub_3b",
   "ub_3c"
  ],
  "img": "assets/kap12_v2/bg/ub144.webp"
 },
 {
  "page": 145,
  "word": "einhundertfünfundvierzig",
  "side": "odd",
  "topic": "Der Festivalbesuch",
  "tasks": [
   "ub_4a",
   "ub_4b",
   "ub_4c",
   "ub_5a",
   "ub_5b",
   "ub_5c"
  ],
  "img": "assets/kap12_v2/bg/ub145.webp"
 },
 {
  "page": 146,
  "word": "einhundertsechsundvierzig",
  "side": "even",
  "topic": "Musik und Nachrichten",
  "tasks": [
   "ub_6a",
   "ub_6b",
   "ub_6c",
   "ub_7a"
  ],
  "img": "assets/kap12_v2/bg/ub146.webp"
 },
 {
  "page": 147,
  "word": "einhundertsiebenundvierzig",
  "side": "odd",
  "topic": "Musik und Nachrichten",
  "tasks": [
   "ub_7b",
   "ub_7c",
   "ub_7d"
  ],
  "img": "assets/kap12_v2/bg/ub147.webp"
 },
 {
  "page": 148,
  "word": "einhundertachtundvierzig",
  "side": "even",
  "topic": "Relativsätze und Satzzeichen",
  "tasks": [
   "ub_8a",
   "ub_8b",
   "ub_8c",
   "ub_8d",
   "ub_8e"
  ],
  "img": "assets/kap12_v2/bg/ub148.webp"
 },
 {
  "page": 149,
  "word": "einhundertneunundvierzig",
  "side": "odd",
  "topic": "Relativsätze und Satzzeichen",
  "tasks": [
   "ub_9a",
   "ub_9b",
   "ub_9c"
  ],
  "img": "assets/kap12_v2/bg/ub149.webp"
 },
 {
  "page": 150,
  "word": "einhundertfünfzig",
  "side": "even",
  "topic": "Malerei und Rückblick",
  "tasks": [
   "ub_10a",
   "ub_10b",
   "ub_10c",
   "ub_11a",
   "ub_11b",
   "ub_11c"
  ],
  "img": "assets/kap12_v2/bg/ub150.webp"
 },
 {
  "page": 151,
  "word": "einhunderteinundfünfzig",
  "side": "odd",
  "topic": "Malerei und Rückblick",
  "tasks": [
   "ub_r1",
   "ub_r2",
   "ub_r3"
  ],
  "img": "assets/kap12_v2/bg/ub151.webp"
 },
 {
  "page": 152,
  "word": "einhundertzweiundfünfzig",
  "side": "even",
  "topic": "Lernwortschatz",
  "tasks": [],
  "img": "assets/kap12_v2/bg/ub152.webp"
 },
 {
  "page": 153,
  "word": "einhundertdreiundfünfzig",
  "side": "odd",
  "topic": "Lernwortschatz",
  "tasks": [
   "ub_lws"
  ],
  "img": "assets/kap12_v2/bg/ub153.webp"
 }
];
  window.BOOK_CHAPTER_DATA = {
    config: CHAPTER_CONFIG, audioTracks: AUDIO_TRACKS, videoScenes: VIDEO_SCENES,
    grammarCards: GRAMMAR_CARDS, redemittelCards: REDEMITTEL_CARDS, modules: MODULES,
    tasksById, allTasks, vocabData: VOCAB_DATA, onlineExercises: ONLINE_EXERCISES,
    extraMedia: EXTRA_MEDIA, kbPages, ubPages
  };
})();
