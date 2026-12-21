/* Netzwerk neu A2 · Kapitel 5 "Leben in der Stadt" — chapter data (v2 engine). Same task ids and storage key as the classic "Kapitel 5.html". */
(() => {
  "use strict";
  const CHAPTER_CONFIG = {
 "nr": 5,
 "title": "Leben in der Stadt",
 "storageKey": "netzwerk_interactive_kap5_v1",
 "backupName": "netzwerk_neu_a2_kapitel5_backup.json",
 "mediaSubtitle": "12 Kursbuch-Tracks (MP3 + Transkripte), 5 Übungsbuch-Tracks (MP3 + Transkripte) & 2 Netzwerk-WG-Szenen",
 "kbAudioTitle": "Kursbuch Audio-Tracks (KB 1.40 – 1.51)",
 "kbAudioSub": "Original Klett Audios direkt integriert · Klick auf Transkript-Zeile liest vor",
 "ubAudioTitle": "Übungsbuch Audio-Tracks (ÜB 1.41 – 1.45)",
 "ubAudioSub": "Original Klett Audios direkt integriert · Klick auf Transkript-Zeile liest vor",
 "videoTitle": "Die Netzwerk-WG (Szenen 12–13 · KB S. 60)",
 "kkSub": "Alle Strukturen und Wendungen aus Kursbuch S. 61 & Übungsbuch R1–R3 auf einen Blick",
 "vocabSub": "Offizieller Lernwortschatz (ÜB S. 140–141) & Kapitelwortschatz nach Themen",
 "canDoItems": [
  {
   "id": "c1",
   "txt": "Ich kann verstehen, was Personen über ihre Arbeit in der Stadt sagen (Krankenhaus, Bürgeramt, Müllabfuhr)."
  },
  {
   "id": "c2",
   "txt": "Ich kann ein Vorstellungsgespräch und einfache Stellenanzeigen verstehen."
  },
  {
   "id": "c3",
   "txt": "Ich kann nach Dingen fragen und Dinge mit Adjektiven nach dem bestimmten Artikel (Nom./Akk./Dat.) beschreiben."
  },
  {
   "id": "c4",
   "txt": "Ich kann Gespräche in der Bank, bei der Behörde und bei der Polizei verstehen und „mit“ (+ Dativ) / „ohne“ (+ Akkusativ) anwenden."
  },
  {
   "id": "c5",
   "txt": "Ich kann höflich um etwas bitten (Konjunktiv II: „könnte“) und freundlich darauf reagieren."
  },
  {
   "id": "c6",
   "txt": "Ich kann einer einfachen Stadt-Tour folgen, wichtige Informationen über eine Stadt verstehen und meine Stadt beschreiben."
  }
 ],
 "coverTopic": "Auftakt: Leben in der Stadt",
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
 },
 "searchExample": "KB 4c, ÜB 5b, könnte"
};
  const AUDIO_TRACKS = {
 "kb_1_40": {
  "id": "kb_1_40",
  "code": "KB 1.40",
  "title": "Person 1: Arbeit im Krankenhaus (KB 1c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-040.mp3",
  "transcript": [
   {
    "sp": "Person 1",
    "txt": "Ich arbeite hier schon seit vier Jahren und ich mag meine Arbeit. Aber der Job ist nicht einfach. Meine Arbeitszeiten sind immer unterschiedlich: Mal arbeite ich von sechs bis zwei Uhr, mal habe ich Nachtdienst von Viertel vor neun bis Viertel nach sechs – oder ich arbeite am Nachmittag von eins bis Viertel nach neun abends. Das ist schon anstrengend, aber auch toll. Wenn ich Spätdienst hab’, kann ich am Vormittag viel erledigen und die Geschäfte sind leer, weil alle anderen arbeiten. Das Schönste an meinem Beruf als Krankenpfleger ist, dass ich Leuten helfen kann. In einer Stadt wie Wien mit so vielen Menschen ist mein Beruf wichtig: Es werden immer Leute krank und natürlich gibt es auch jeden Tag Unfälle."
   }
  ]
 },
 "kb_1_41": {
  "id": "kb_1_41",
  "code": "KB 1.41",
  "title": "Person 2: Arbeit im Bürgeramt (KB 1c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-041.mp3",
  "transcript": [
   {
    "sp": "Person 2",
    "txt": "Also, viele Menschen denken, dass mein Beruf langweilig ist. Das stimmt aber gar nicht. Mir gefällt mein Beruf hier im Bürgeramt: Ich habe viel Kontakt mit Menschen und erlebe jeden Tag Überraschungen. Die Leute kommen zu mir, weil sie Dokumente brauchen, und ich berate sie und gebe ihnen die Dokumente, wenn alles in Ordnung ist. Da passiert jeden Tag etwas Neues. Letzte Woche zum Beispiel habe ich einer Frau geholfen, alle Formulare für ihren Pass zusammenzustellen. Sie war so froh, dass ich ihr geholfen habe."
   }
  ]
 },
 "kb_1_42": {
  "id": "kb_1_42",
  "code": "KB 1.42",
  "title": "Person 3: Arbeit als Müllmann (KB 1c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-042.mp3",
  "transcript": [
   {
    "sp": "Person 3",
    "txt": "Ich bin Müllmann, das ist ein Traumberuf von vielen Kindern. Erwachsene wählen diesen Beruf eher selten. Aber: Besonders in einer großen Stadt ist unsere Arbeit sehr wichtig. Ohne uns gäbe es riesengroße Probleme. Zum Glück haben die Leute inzwischen viel mehr Respekt vor unserer Arbeit. Ich glaube, das ist so, weil die Menschen viel mehr an die Natur denken. Außerdem gibt es seit einiger Zeit eine Kampagne für unsere Arbeit. Die ist informativ und gleichzeitig sehr lustig. Die Leute grüßen mich und meine Kollegen jetzt oft freundlich. Wir merken, dass sie froh sind, dass wir uns um den Müll kümmern und alles sauber machen. Mein Beruf ist nicht leicht, aber ich mag ihn. Ich bin viel unterwegs und draußen und kenne mich in der Stadt gut aus. Nur im Winter oder wenn es regnet, träume ich manchmal von einem Bürojob."
   }
  ]
 },
 "kb_1_43": {
  "id": "kb_1_43",
  "code": "KB 1.43",
  "title": "Vorstellungsgespräch: Valentina Sanzin & Kassian Badura (KB 3b–c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-043.mp3",
  "transcript": [
   {
    "sp": "Valentina",
    "txt": "Guten Tag, mein Name ist Valentina Sanzin. Ich habe einen Termin mit Herrn Badura."
   },
   {
    "sp": "Badura",
    "txt": "Ach, hallo Frau Sanzin, ich bin Kassian Badura. Schön, dass Sie da sind. Setzen wir uns doch am besten hier hin."
   },
   {
    "sp": "Valentina",
    "txt": "Danke."
   },
   {
    "sp": "Badura",
    "txt": "Also, dann erzählen Sie doch mal: Haben Sie schon Erfahrung im Gastronomiebereich?"
   },
   {
    "sp": "Valentina",
    "txt": "Ja, also, ich habe in Argentinien schon in zwei Restaurants gearbeitet. Im ersten habe ich drei Jahre gearbeitet, zwei bis drei Mal in der Woche abends. Im zweiten Restaurant habe ich ein Jahr lang gearbeitet, dann bin ich nach Wien gekommen. Die Arbeit im Restaurant macht mir viel Spaß und ich möchte auch hier gerne in einem Restaurant arbeiten."
   },
   {
    "sp": "Badura",
    "txt": "Na, das hört sich doch gut an. Dann erzähle ich Ihnen ein bisschen über unser Restaurant. Also, unser Restaurant ist klein, aber fein. Die Leute kommen zu uns, weil sie gut essen möchten. Wir haben zwei Köche, die abwechselnd arbeiten, und immer zwei Helfer in der Küche. An der Bar ist auch immer eine Person und im Service arbeiten zwei bis drei Personen."
   },
   {
    "sp": "Valentina",
    "txt": "Hmm."
   },
   {
    "sp": "Badura",
    "txt": "Wie oft können Sie denn bei uns arbeiten?"
   },
   {
    "sp": "Valentina",
    "txt": "Ich bin flexibel, ich arbeite gern drei bis vier Mal in der Woche abends. Die Wochentage sind mir egal. Ich kann so arbeiten, wie es nötig ist. Das ist kein Problem für mich."
   },
   {
    "sp": "Badura",
    "txt": "Das ist gut. Können Sie also auch spontan arbeiten? Bei schönem Wetter sitzen die Leute auch draußen und wir brauchen mehr Personal."
   },
   {
    "sp": "Valentina",
    "txt": "Ja, natürlich. Das kann ich machen."
   },
   {
    "sp": "Badura",
    "txt": "Sehr gut. Können Sie denn nächsten Donnerstag um 17:00 Uhr kommen und zur Probe arbeiten? So ungefähr bis 22:00 Uhr?"
   },
   {
    "sp": "Valentina",
    "txt": "Ja, sehr gerne. Wie ist das mit der Kleidung? Was soll ich anziehen?"
   },
   {
    "sp": "Badura",
    "txt": "Also, die Kellnerinnen und Kellner tragen hier alle immer ein Hemd oder eine Bluse in Weiß und eine Hose oder einen Rock in Schwarz. Das ist wichtig. Am besten haben Sie auch immer noch ein T-Shirt oder eine Bluse in Weiß hier – wenn mal ein kleiner Unfall passiert …"
   },
   {
    "sp": "Valentina",
    "txt": "Okay, ja, das bringe ich gleich am Donnerstag mit. Und darf ich fragen, wie es mit der Bezahlung ist?"
   },
   {
    "sp": "Badura",
    "txt": "Ja, natürlich. Also, wir zahlen pro Stunde 12,50 Euro und da kommt dann noch das Trinkgeld dazu."
   },
   {
    "sp": "Valentina",
    "txt": "Alles klar, das ist in Ordnung."
   }
  ]
 },
 "kb_1_44": {
  "id": "kb_1_44",
  "code": "KB 1.44",
  "title": "Gut gesagt: Wenn man sich kennenlernt (KB 3c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-044.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Guten Tag, mein Name ist Sanzin."
   },
   {
    "sp": "●",
    "txt": "Freut mich!"
   },
   {
    "sp": "○",
    "txt": "Und das hier ist Frau Weber."
   },
   {
    "sp": "△",
    "txt": "Schön, Sie kennenzulernen."
   }
  ]
 },
 "kb_1_45": {
  "id": "kb_1_45",
  "code": "KB 1.45",
  "title": "Gespräch A: Auf der Behörde (KB 5b–c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-045.mp3",
  "transcript": [
   {
    "sp": "Aufruf",
    "txt": "Nr. 43 zum Schalter 4, bitte, Nr. 43 Schalter 4."
   },
   {
    "sp": "Beamter",
    "txt": "Morgen!"
   },
   {
    "sp": "Frau Nowak",
    "txt": "Guten Morgen. Ich brauche einen neuen Pass."
   },
   {
    "sp": "Beamter",
    "txt": "Haben Sie Ihren alten Pass, ein Foto und das Formular?"
   },
   {
    "sp": "Frau Nowak",
    "txt": "Ja. Hier bitte."
   },
   {
    "sp": "Beamter",
    "txt": "Gut. Jetzt muss ich noch die Angaben im Formular prüfen. Die Adresse ist immer noch Seidengasse 4a, Frau Nowak?"
   },
   {
    "sp": "Frau Nowak",
    "txt": "Ja."
   },
   {
    "sp": "Beamter",
    "txt": "Wie alt ist das Foto?"
   },
   {
    "sp": "Frau Nowak",
    "txt": "Das ist ganz neu. Ich war letzte Woche beim Fotografen. Auf der Rückseite ist auch das Datum. Wann bekomme ich den neuen Pass? Ich brauche ihn bald."
   },
   {
    "sp": "Beamter",
    "txt": "Das dauert maximal eine Woche, meistens sind es sogar nur 5 Tage. Sie können auch einen Express-Pass in zwei Tagen bekommen, aber das ist teurer. Das kostet 100 Euro, der normale Preis ist 75 Euro 90."
   },
   {
    "sp": "Frau Nowak",
    "txt": "Eine Woche ist kein Problem."
   },
   {
    "sp": "Beamter",
    "txt": "Überweisen Sie den Betrag am besten noch heute."
   },
   {
    "sp": "Frau Nowak",
    "txt": "Ja, das mache ich."
   },
   {
    "sp": "Beamter",
    "txt": "Gut, dann brauche ich hier Ihre Unterschrift. Und dann noch Ihre Fingerabdrücke."
   }
  ]
 },
 "kb_1_46": {
  "id": "kb_1_46",
  "code": "KB 1.46",
  "title": "Gespräch B: In der Bank (KB 5b–c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-046.mp3",
  "transcript": [
   {
    "sp": "Bankangestellte",
    "txt": "Guten Tag. Was kann ich für Sie tun?"
   },
   {
    "sp": "Herr Varga",
    "txt": "Meine Bankkarte ist weg."
   },
   {
    "sp": "Bankangestellte",
    "txt": "Haben Sie die Karte verloren?"
   },
   {
    "sp": "Herr Varga",
    "txt": "Nein, ich wollte Geld abheben und der Automat hat meine Karte nicht zurückgegeben. Ich habe die PIN vergessen und dreimal falsch eingetippt."
   },
   {
    "sp": "Bankangestellte",
    "txt": "Wo und wann ist das passiert?"
   },
   {
    "sp": "Herr Varga",
    "txt": "Gerade jetzt, direkt hier am Eingang."
   },
   {
    "sp": "Bankangestellte",
    "txt": "Wissen Sie Ihre IBAN?"
   },
   {
    "sp": "Herr Varga",
    "txt": "Puh, die IBAN weiß ich nicht auswendig, aber meine Kontonummer ist 812 409 211."
   },
   {
    "sp": "Bankangestellte",
    "txt": "Moment, das haben wir gleich. Volksbank Wien, acht eins zwei – vier null neun – zwei eins eins, richtig?"
   },
   {
    "sp": "Herr Varga",
    "txt": "Ja."
   },
   {
    "sp": "Bankangestellte",
    "txt": "Herr Christian Varga?"
   },
   {
    "sp": "Herr Varga",
    "txt": "Ja, genau."
   },
   {
    "sp": "Bankangestellte",
    "txt": "Ich kann die Karte leider nicht aus dem Automaten holen, Herr Varga. Aber Sie können sie morgen ab 9:00 Uhr bei uns abholen."
   },
   {
    "sp": "Herr Varga",
    "txt": "Geht das nicht früher?"
   },
   {
    "sp": "Bankangestellte",
    "txt": "Nein, leider. Und bringen Sie bitte einen Ausweis mit: Ihren Pass oder den Personalausweis. Aber noch eine Frage: Brauchen Sie auch eine neue PIN?"
   },
   {
    "sp": "Herr Varga",
    "txt": "Nein, jetzt weiß ich die Nummer wieder. Aber leider zu spät."
   }
  ]
 },
 "kb_1_47": {
  "id": "kb_1_47",
  "code": "KB 1.47",
  "title": "Gespräch C: Bei der Polizei (KB 5b–c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-047.mp3",
  "transcript": [
   {
    "sp": "Polizist",
    "txt": "Ja, bitte?"
   },
   {
    "sp": "Herr Ziegler",
    "txt": "Ich möchte einen Diebstahl melden. Man hat mir die Geldbörse gestohlen."
   },
   {
    "sp": "Polizist",
    "txt": "Meine Kollegin ist gleich für Sie da."
   },
   {
    "sp": "Herr Ziegler",
    "txt": "Danke."
   },
   {
    "sp": "Polizistin",
    "txt": "Guten Tag! Was ist das Problem?"
   },
   {
    "sp": "Herr Ziegler",
    "txt": "Man hat mir die Geldbörse gestohlen."
   },
   {
    "sp": "Polizistin",
    "txt": "Wann und wo ist das passiert?"
   },
   {
    "sp": "Herr Ziegler",
    "txt": "In der U-Bahn-Station am Karlsplatz, vor ca. 15 Minuten."
   },
   {
    "sp": "Polizistin",
    "txt": "Da müssen wir ein Protokoll machen. Ihr Name?"
   },
   {
    "sp": "Herr Ziegler",
    "txt": "Lars Ziegler."
   },
   {
    "sp": "Polizistin",
    "txt": "Ziegler mit i e?"
   },
   {
    "sp": "Herr Ziegler",
    "txt": "Ja."
   },
   {
    "sp": "Polizistin",
    "txt": "Haben Sie einen Ausweis dabei?"
   },
   {
    "sp": "Herr Ziegler",
    "txt": "Nein, der ist auch in der Geldbörse."
   },
   {
    "sp": "Polizistin",
    "txt": "Was war denn alles drin?"
   },
   {
    "sp": "Herr Ziegler",
    "txt": "Mein Personalausweis, die Bankkarte, die Kreditkarte, der Führerschein und ungefähr 150 Euro."
   },
   {
    "sp": "Polizistin",
    "txt": "Wie ist das passiert?"
   },
   {
    "sp": "Herr Ziegler",
    "txt": "Ich bin aus der U-Bahn ausgestiegen, aus der U1. Und da waren viele Leute. Jemand hat an meiner Jacke gezogen und ist gleich weggelaufen."
   }
  ]
 },
 "kb_1_48": {
  "id": "kb_1_48",
  "code": "KB 1.48",
  "title": "Phonetik: Freundlich oder unfreundlich? (KB 7a)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-048.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Könnte ich mal telefonieren, bitte?"
   },
   {
    "sp": "2.",
    "txt": "Könntest du mir bitte helfen?"
   },
   {
    "sp": "3.",
    "txt": "Gib mir bitte kurz dein Buch."
   },
   {
    "sp": "4.",
    "txt": "Könnten Sie das bitte fertig machen?"
   },
   {
    "sp": "5.",
    "txt": "Kannst du bitte die Musik ausmachen?"
   },
   {
    "sp": "6.",
    "txt": "Könntet ihr bitte zu mir kommen?"
   }
  ]
 },
 "kb_1_49": {
  "id": "kb_1_49",
  "code": "KB 1.49",
  "title": "Phonetik: Alle Bitten freundlich nachsprechen (KB 7b)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-049.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Könnte ich mal telefonieren, bitte?"
   },
   {
    "sp": "2.",
    "txt": "Könntest du mir bitte helfen?"
   },
   {
    "sp": "3.",
    "txt": "Gib mir bitte kurz dein Buch."
   },
   {
    "sp": "4.",
    "txt": "Könnten Sie das bitte fertig machen?"
   },
   {
    "sp": "5.",
    "txt": "Kannst du bitte die Musik ausmachen?"
   },
   {
    "sp": "6.",
    "txt": "Könntet ihr bitte zu mir kommen?"
   }
  ]
 },
 "kb_1_50": {
  "id": "kb_1_50",
  "code": "KB 1.50",
  "title": "Stadt-Tour: Rund um den Ring in Wien (KB 8a)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-050.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Fff, meine Füße tun weh, wir sind schon so viel gelaufen. Was machen wir jetzt?"
   },
   {
    "sp": "●",
    "txt": "Wir wollten doch auch zur Universität. Nehmen wir einfach die U-Bahn."
   },
   {
    "sp": "○",
    "txt": "Ach, fahren wir doch lieber mit der Straßenbahn, da sieht man auch was."
   },
   {
    "sp": "●",
    "txt": "Ja, okay. Da vorne bei der Oper ist eine Haltestelle."
   },
   {
    "sp": "○",
    "txt": "Können wir bis zur Uni fahren?"
   },
   {
    "sp": "●",
    "txt": "Nicht ganz, wir fahren den Ring entlang und beim Parlament müssen wir aussteigen."
   },
   {
    "sp": "○",
    "txt": "Ring?"
   },
   {
    "sp": "●",
    "txt": "Die Ringstraße. Hören wir einfach rein in die App."
   },
   {
    "sp": "App",
    "txt": "Die Ringstraße ist die schönste Straße von Wien. An der Ringstraße stehen viele wichtige Gebäude. Fast alle sind in den Jahren zwischen 1850 und 1880 entstanden. Die Staatsoper wurde 1869 eröffnet. Die Architekten waren …"
   },
   {
    "sp": "●",
    "txt": "Siehst du den kleinen Park? Ich glaube, das ist der Burggarten."
   },
   {
    "sp": "Ansage",
    "txt": "Burgring."
   },
   {
    "sp": "App",
    "txt": "An der Ringstraße stehen auch die beiden großen Museen, das Kunsthistorische und das Naturhistorische. Hinter dem Maria-Theresien-Platz ist das neue Museumsquartier."
   },
   {
    "sp": "●",
    "txt": "Da können wir morgen hingehen, ins Museumsquartier. Und der große Platz da, guck mal, das muss der Heldenplatz sein. Davon habe ich schon gelesen. Möchtest du die Informationen hören?"
   },
   {
    "sp": "○",
    "txt": "Nein, ich schaue einfach."
   },
   {
    "sp": "Ansage",
    "txt": "Ring, Volkstheater."
   },
   {
    "sp": "●",
    "txt": "Da rechts ist der Volksgarten."
   },
   {
    "sp": "○",
    "txt": "Ahh, da ist der. Da gehen wir heute Nacht hin, in die Clubdisco."
   },
   {
    "sp": "●",
    "txt": "Genau."
   },
   {
    "sp": "Ansage",
    "txt": "Parlament, Rathaus."
   },
   {
    "sp": "●",
    "txt": "Oh, wir müssen aussteigen. Dann gehen wir durch den Rathauspark zur Universität. Das ist nicht weit."
   }
  ]
 },
 "kb_1_51": {
  "id": "kb_1_51",
  "code": "KB 1.51",
  "title": "Radiosendung: Mara & Filip über das Leben in Wien (KB 9a)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-051.mp3",
  "transcript": [
   {
    "sp": "Moderatorin",
    "txt": "Man hört und liest immer wieder, dass man in Wien sehr, sehr gut leben kann. Mara, finden Sie das auch?"
   },
   {
    "sp": "Mara",
    "txt": "Das kann ich nicht sagen. Ich wohne schon sehr lange in Wien und habe nie in einer anderen Großstadt gelebt. Das Leben hier in Wien ist wirklich gut. Das Wasser ist gut, ich muss nie Wasser in Flaschen kaufen. Die Stadt ist sauber. Die U-Bahn, die Straßenbahnen und die Busse funktionieren gut."
   },
   {
    "sp": "Moderatorin",
    "txt": "Gibt es auch negative Dinge? Was finden Sie nicht so gut?"
   },
   {
    "sp": "Mara",
    "txt": "Hm, in der Innenstadt sind zu viele Touristen, fast 8 Millionen pro Jahr, hab’ ich gehört. Viele Leute vermieten deshalb ihre Wohnungen an Besucher und die Mieten werden immer teurer. Und im Winter ist das Wetter nicht so angenehm: Es gibt viel Wind und oft Nebel. Aber ich bin sehr gern Wienerin!"
   },
   {
    "sp": "Moderatorin",
    "txt": "Vielen Dank. Und Sie, Filip, stimmen Sie zu, dass man in Wien sehr gut leben kann?"
   },
   {
    "sp": "Filip",
    "txt": "Ja, ich lebe jetzt schon 10 Jahre hier und möchte nicht mehr weggehen."
   },
   {
    "sp": "Moderatorin",
    "txt": "Warum sind Sie nach Wien gekommen?"
   },
   {
    "sp": "Filip",
    "txt": "Ich habe eine Stelle bei der UNO bekommen. Ich finde, Wien ist jetzt internationaler als vor 10 Jahren. Das gefällt mir. Und es gibt gute Schulen für meine Kinder."
   },
   {
    "sp": "Moderatorin",
    "txt": "Was gefällt Ihnen nicht so gut?"
   },
   {
    "sp": "Filip",
    "txt": "Ich denke, viele Leute in Wien sind nicht zufrieden. Sie sehen die Dinge immer nur negativ. Das verstehe ich nicht."
   },
   {
    "sp": "Moderatorin",
    "txt": "Vielen Dank."
   }
  ]
 },
 "ub_1_41": {
  "id": "ub_1_41",
  "code": "ÜB 1.41",
  "title": "Auf dem Amt: Neuer Personalausweis (ÜB 5b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-041.mp3",
  "transcript": [
   {
    "sp": "Aufruf",
    "txt": "Nr. 278 zum Schalter 11, bitte. Nr. 278 Schalter 11."
   },
   {
    "sp": "Beamtin",
    "txt": "Guten Tag. Bitte?"
   },
   {
    "sp": "Herr Schulz",
    "txt": "Guten Tag, Schulz. Ich brauche einen neuen Personalausweis."
   },
   {
    "sp": "Beamtin",
    "txt": "Haben Sie den alten Ausweis oder Ihren Pass dabei?"
   },
   {
    "sp": "Herr Schulz",
    "txt": "Ja, hier ist mein Pass."
   },
   {
    "sp": "Beamtin",
    "txt": "Und dann brauchen wir noch ein Foto."
   },
   {
    "sp": "Herr Schulz",
    "txt": "Das Foto hier ist ganz neu. Ich war letzte Woche beim Fotografen. Auf der Rückseite sehen Sie das Datum."
   },
   {
    "sp": "Beamtin",
    "txt": "Gut. Jetzt muss ich noch Ihre Angaben prüfen. Wie ist Ihre Adresse?"
   },
   {
    "sp": "Herr Schulz",
    "txt": "Ich wohne hier in Nürnberg in der Karolinenstraße 12."
   },
   {
    "sp": "Beamtin",
    "txt": "Ah ja, hier … Stimmen die alten Daten noch?"
   },
   {
    "sp": "Herr Schulz",
    "txt": "Ja, es ist alles gleich geblieben. Wie viel kostet der Personalausweis denn?"
   },
   {
    "sp": "Beamtin",
    "txt": "28 Euro 80. Bitte bezahlen Sie den Betrag gleich an der Kasse im Erdgeschoss. Gut, dann brauche ich hier noch Ihre Unterschrift. Und dann noch Ihre Fingerabdrücke."
   }
  ]
 },
 "ub_1_42": {
  "id": "ub_1_42",
  "code": "ÜB 1.42",
  "title": "Phonetik: Was ist freundlich gesprochen? (ÜB 7b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-042.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Können Sie mich morgen anrufen?"
   },
   {
    "sp": "2.",
    "txt": "Bringen Sie mir bitte einen Tee."
   },
   {
    "sp": "3.",
    "txt": "Könnten Sie bitte draußen telefonieren?"
   },
   {
    "sp": "4.",
    "txt": "Könnten Sie die Musik leiser machen?"
   }
  ]
 },
 "ub_1_43": {
  "id": "ub_1_43",
  "code": "ÜB 1.43",
  "title": "Phonetik: Freundliche Sätze nachsprechen (ÜB 7c)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-043.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Können Sie mich morgen anrufen?"
   },
   {
    "sp": "2.",
    "txt": "Bringen Sie mir bitte einen Tee."
   },
   {
    "sp": "3.",
    "txt": "Könnten Sie bitte draußen telefonieren?"
   },
   {
    "sp": "4.",
    "txt": "Könnten Sie die Musik leiser machen?"
   }
  ]
 },
 "ub_1_44": {
  "id": "ub_1_44",
  "code": "ÜB 1.44",
  "title": "Eva und Hanan in Wien (ÜB 8b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-044.mp3",
  "transcript": [
   {
    "sp": "Freund",
    "txt": "Hey Eva, wo warst du letzten Freitag? Wir haben dich beim Volleyball vermisst."
   },
   {
    "sp": "Eva",
    "txt": "Ich war mit Hanan in Wien. Wir haben dort vier Tage lang Urlaub gemacht."
   },
   {
    "sp": "Freund",
    "txt": "Und?"
   },
   {
    "sp": "Eva",
    "txt": "Schön war’s, cool. Wir sind viel durch die Stadt gegangen. Das war anstrengend."
   },
   {
    "sp": "Freund",
    "txt": "Viel gegangen? Wahrscheinlich seid ihr jede Nacht ausgegangen. Stimmt’s?"
   },
   {
    "sp": "Eva",
    "txt": "Ja, auch. Aber wir haben auch viel angesehen. Eine Ausstellung von Egon Schiele im Museum Leopold, die war total schön. Und im Burgtheater waren wir auch."
   },
   {
    "sp": "Freund",
    "txt": "Und keine Musik, keine Konzerte?"
   },
   {
    "sp": "Eva",
    "txt": "Oh doch, im Flex war ein Konzert von Clara Luzia und in der Clubdisco im Volksgarten, da war super Musik zum Tanzen. Die Musik eben, die Hanan und ich gern hören."
   },
   {
    "sp": "Freund",
    "txt": "Clara Luzia? Von der habe ich noch nie gehört. Ist sie gut?"
   },
   {
    "sp": "Eva",
    "txt": "Oh ja, die ist echt gut mit ihrer Band, cooler Sound."
   },
   {
    "sp": "Freund",
    "txt": "Und sonst? Wie findest du Wien?"
   },
   {
    "sp": "Eva",
    "txt": "Mir gefallen die vielen alten Gebäude am Ring und in der Innenstadt. Und es funktioniert einfach alles gut: die U-Bahn, die Straßenbahnen. Du warst doch letztes Jahr auch dort, oder?"
   },
   {
    "sp": "Freund",
    "txt": "Ja, ich war echt positiv überrascht. Ich habe gedacht, Wien ist eine langweilige Stadt. Aber das stimmt echt nicht. Es war total viel los. Ich fahr’ bestimmt noch mal hin."
   }
  ]
 },
 "ub_1_45": {
  "id": "ub_1_45",
  "code": "ÜB 1.45",
  "title": "Rückblick R1: Vorstellungsgespräch Herr Martens & Frau Demir (ÜB R1)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-045.mp3",
  "transcript": [
   {
    "sp": "Frau Demir",
    "txt": "Hallo, Herr Martens. Schön, dass Sie hier sind. Mein Name ist Demir. Setzen Sie sich doch bitte."
   },
   {
    "sp": "Herr Martens",
    "txt": "Danke sehr."
   },
   {
    "sp": "Frau Demir",
    "txt": "Sie interessieren sich also für die Stelle als Koch bei uns?"
   },
   {
    "sp": "Herr Martens",
    "txt": "Ja, ich kenne Ihr Restaurant schon lange und finde es sehr gut. Außerdem kenne ich zwei Kellner gut, wir sind Freunde. Ich arbeite jetzt seit zwei Jahren in einem guten Restaurant. Ich bin gerne dort, aber mein Weg zur Arbeit ist sehr weit. Ich hoffe, dass ich bald hier arbeiten kann, das war schon lange mein Wunsch."
   },
   {
    "sp": "Frau Demir",
    "txt": "Wohnen Sie denn in der Nähe?"
   },
   {
    "sp": "Herr Martens",
    "txt": "Ja, ich wohne nicht weit von hier. Wenn Sie möchten, kann ich gerne einen Tag zur Probe arbeiten."
   },
   {
    "sp": "Frau Demir",
    "txt": "Ja, sehr gerne. Dann wissen wir, wie gut Sie kochen. Wann haben Sie denn Zeit?"
   },
   {
    "sp": "Herr Martens",
    "txt": "Ich könnte immer am Montag oder Dienstag. Das sind meine freien Tage."
   },
   {
    "sp": "Frau Demir",
    "txt": "Prima, dann kommen Sie doch gleich nächsten Montag um halb fünf."
   },
   {
    "sp": "Herr Martens",
    "txt": "Sehr gerne. Können Sie mir noch Genaueres über …?"
   }
  ]
 }
};
  const VIDEO_SCENES = [
 {
  "id": "vid_12",
  "nr": 12,
  "title": "Ein Job für Max",
  "ref": "KB 3c, 10a–b",
  "lines": [
   {
    "sp": "Max",
    "txt": "Ich gehe kurz Milch holen. Ciao!"
   },
   {
    "sp": "Verkäufer (Anton)",
    "txt": "Bitte schön?"
   },
   {
    "sp": "Max",
    "txt": "Äh, hallo, ich hab’ den Zettel gelesen. Sie suchen eine Aushilfe."
   },
   {
    "sp": "Anton",
    "txt": "Ja, wir brauchen dringend Hilfe. Ich bin der Anton. Wir können uns gerne duzen, wenn du möchtest."
   },
   {
    "sp": "Max",
    "txt": "Ja, cool, gerne. Ich heiße Max. Was sucht ihr denn genau?"
   },
   {
    "sp": "Anton",
    "txt": "Wir suchen eine Aushilfe für zwei bis drei Tage die Woche."
   },
   {
    "sp": "Max",
    "txt": "Okay. Und von wann bis wann müsste ich arbeiten?"
   },
   {
    "sp": "Anton",
    "txt": "Das kannst du dir aussuchen: Entweder morgens von 7 Uhr bis 10 Uhr oder mittags von 11 bis 14 Uhr."
   },
   {
    "sp": "Max",
    "txt": "Okay. Und was bezahlt ihr?"
   },
   {
    "sp": "Anton",
    "txt": "Wir zahlen 11 Euro in der Stunde. Und … äh, hast du denn schon mal in einem Lebensmittel-Geschäft gearbeitet?"
   },
   {
    "sp": "Max",
    "txt": "Nein, aber ich hab’ mal in einer Kantine gejobbt."
   },
   {
    "sp": "Anton",
    "txt": "Ja, das ist doch prima. Komm doch einfach zum Probearbeiten."
   },
   {
    "sp": "Max",
    "txt": "Ja, sehr gerne."
   },
   {
    "sp": "Anton",
    "txt": "Warte mal. Übermorgen, um 7 Uhr?"
   },
   {
    "sp": "Max",
    "txt": "Ja, klingt gut."
   },
   {
    "sp": "Anton",
    "txt": "Passt! Übermorgen, 7 Uhr."
   },
   {
    "sp": "Max",
    "txt": "Okay, bis Freitag!"
   },
   {
    "sp": "Anton",
    "txt": "Servus, Max!"
   },
   {
    "sp": "Max",
    "txt": "Danke, tschüs."
   }
  ],
  "src": "assets/videos/NWn_A2_Film_012_UT.mp4",
  "duration": "01:35",
  "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=60&id=978-3-12-607162-8%2F1050toc20217&type=video"
 },
 {
  "id": "vid_13",
  "nr": 13,
  "title": "Das Probearbeiten",
  "ref": "KB 6d, 11a–c",
  "lines": [
   {
    "sp": "Anton",
    "txt": "Guten Morgen, Max!"
   },
   {
    "sp": "Max",
    "txt": "Morgen! Was kann ich tun?"
   },
   {
    "sp": "Anton",
    "txt": "Komm mal mit … Kannst du bitte das Nudel-Regal aufräumen?"
   },
   {
    "sp": "Max",
    "txt": "Ja, okay."
   },
   {
    "sp": "Anton",
    "txt": "Prima! Du, und kannst du bitte die Äpfel in die Kühlung bringen? Die Kühlung ist hinten um die Ecke."
   },
   {
    "sp": "Max",
    "txt": "Okay!"
   },
   {
    "sp": "Anton",
    "txt": "Max!"
   },
   {
    "sp": "Max",
    "txt": "Ja?"
   },
   {
    "sp": "Anton",
    "txt": "Gib mir mal bitte den Kasten mit dem Mineralwasser, bitte."
   },
   {
    "sp": "Max",
    "txt": "Okay."
   },
   {
    "sp": "Anton",
    "txt": "Danke schön!"
   },
   {
    "sp": "Max",
    "txt": "Zwei Brezen und ein Brot. Das macht dann 2 Euro 80."
   },
   {
    "sp": "Kundin",
    "txt": "Moment, zwei … fünfzig, siebzig, achtzig. Passt ganz genau."
   },
   {
    "sp": "Max",
    "txt": "Super, danke!"
   },
   {
    "sp": "Kundin",
    "txt": "Gut. Vielen Dank."
   },
   {
    "sp": "Max",
    "txt": "Auf Wiedersehen!"
   },
   {
    "sp": "Kundin",
    "txt": "Wiedersehen. Tschüs!"
   },
   {
    "sp": "Max",
    "txt": "Wow, hier ist richtig was los!"
   },
   {
    "sp": "Anton",
    "txt": "Ja, morgens ist immer viel los und mittags kommen auch viele Leute. Da muss es dann schnell gehen. Aber jetzt ist es ruhiger. Genieß deinen Kaffee."
   },
   {
    "sp": "Max",
    "txt": "Mach ich."
   },
   {
    "sp": "Max",
    "txt": "Das macht echt Spaß hier. Bist du zufrieden mit mir?"
   },
   {
    "sp": "Anton",
    "txt": "Und wie! Ich hoffe, du nimmst den Job."
   },
   {
    "sp": "Max",
    "txt": "Ja, klar, sehr gerne!"
   },
   {
    "sp": "Max",
    "txt": "Hallo, was kann ich für Sie tun?"
   }
  ],
  "src": "assets/videos/NWn_A2_Film_013_UT.mp4",
  "duration": "02:29",
  "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=60&id=978-3-12-607162-8%2F1051toc20218&type=video"
 }
];
  const ONLINE_EXERCISES = [
 {
  "id": "ou_1",
  "nr": 1,
  "kbRef": "KB 4c",
  "kbPage": 55,
  "taskId": "kb_4c",
  "title": "Valentinas erste Tage in Wien",
  "instruction": "Ergänzen Sie die Endungen.",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k05/",
  "wordBank": [
   "e",
   "en"
  ],
  "paragraphs": [
   "Valentina wohnt seit zwei Tagen in Wien.",
   "Sie ist in das klein{{0}}, aber sehr hell{{1}} Zimmer eingezogen. Gestern hat sie den alt{{2}} Stephansdom besichtigt und das erst{{3}} Vorstellungsgespräch im Restaurant bekommen. Die nett{{4}} Kollegen und die lecker{{5}} Speisekarte gefallen ihr gut.",
   "In den nächsten Tagen möchte sie die ganz{{6}} Stadt ansehen und die groß{{7}} Uni besuchen.",
   "Morgen Abend geht sie in die berühmt{{8}} Oper mit ihrer sympathisch{{9}} Mitbewohnerin. Wien gefällt Valentina sehr!"
  ],
  "answers": [
   "e",
   "e",
   "en",
   "e",
   "en",
   "e",
   "e",
   "e",
   "e",
   "en"
  ]
 },
 {
  "id": "ou_2",
  "nr": 2,
  "kbRef": "KB 5a",
  "kbPage": 56,
  "taskId": "kb_5a",
  "title": "Bei der Behörde",
  "instruction": "Was passt zusammen?",
  "type": "select",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k05/",
  "items": [
   {
    "q": "1. ein paar Dinge …",
    "opts": [
     "ausfüllen",
     "beantragen",
     "erledigen",
     "eröffnen",
     "genehmigen",
     "verlängern",
     "überweisen"
    ],
    "ans": "erledigen"
   },
   {
    "q": "2. ein leeres Formular …",
    "opts": [
     "ausfüllen",
     "beantragen",
     "erledigen",
     "eröffnen",
     "genehmigen",
     "verlängern",
     "überweisen"
    ],
    "ans": "ausfüllen"
   },
   {
    "q": "3. den alten Pass …",
    "opts": [
     "ausfüllen",
     "beantragen",
     "erledigen",
     "eröffnen",
     "genehmigen",
     "verlängern",
     "überweisen"
    ],
    "ans": "verlängern"
   },
   {
    "q": "4. einen Betrag …",
    "opts": [
     "ausfüllen",
     "beantragen",
     "erledigen",
     "eröffnen",
     "genehmigen",
     "verlängern",
     "überweisen"
    ],
    "ans": "überweisen"
   },
   {
    "q": "5. einen Antrag schnell …",
    "opts": [
     "ausfüllen",
     "beantragen",
     "erledigen",
     "eröffnen",
     "genehmigen",
     "verlängern",
     "überweisen"
    ],
    "ans": "genehmigen"
   },
   {
    "q": "6. ein Konto …",
    "opts": [
     "ausfüllen",
     "beantragen",
     "erledigen",
     "eröffnen",
     "genehmigen",
     "verlängern",
     "überweisen"
    ],
    "ans": "eröffnen"
   },
   {
    "q": "7. ein neues Visum …",
    "opts": [
     "ausfüllen",
     "beantragen",
     "erledigen",
     "eröffnen",
     "genehmigen",
     "verlängern",
     "überweisen"
    ],
    "ans": "beantragen"
   }
  ]
 },
 {
  "id": "ou_3",
  "nr": 3,
  "kbRef": "KB 7a",
  "kbPage": 57,
  "taskId": "kb_7a",
  "title": "Bitten höflich formulieren",
  "instruction": "Formulieren Sie höfliche Bitten mit „könnte“ wie im Beispiel: Macht bitte die Musik leiser! → Könntet ihr bitte die Musik leiser machen?",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k05/",
  "wordBank": [],
  "paragraphs": [
   "1. Ruf mich bitte morgen an. → {{0}}",
   "2. Machen Sie bitte das Fenster zu. → {{1}}",
   "3. Helft mir bitte kurz. → {{2}}",
   "4. Gib mir bitte meinen Schlüssel. → {{3}}",
   "5. Tun Sie mir bitte einen Gefallen. → {{4}}"
  ],
  "answers": [
   [
    "Könntest du mich bitte morgen anrufen?",
    "Koenntest du mich bitte morgen anrufen?"
   ],
   [
    "Könnten Sie bitte das Fenster zumachen?",
    "Koennten Sie bitte das Fenster zumachen?"
   ],
   [
    "Könntet ihr mir bitte kurz helfen?",
    "Koenntet ihr mir bitte kurz helfen?"
   ],
   [
    "Könntest du mir bitte meinen Schlüssel geben?",
    "Koenntest du mir bitte meinen Schluessel geben?"
   ],
   [
    "Könnten Sie mir bitte einen Gefallen tun?",
    "Koennten Sie mir bitte einen Gefallen tun?"
   ]
  ]
 },
 {
  "id": "ou_4",
  "nr": 4,
  "kbRef": "KB 6c",
  "kbPage": 57,
  "taskId": "kb_6c",
  "title": "Höflich oder unhöflich?",
  "instruction": "Wählen Sie.",
  "type": "classify",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k05/",
  "options": [
   "höflich",
   "unhöflich"
  ],
  "optionLabels": {
   "höflich": "höflich",
   "unhöflich": "unhöflich"
  },
  "items": [
   {
    "txt": "1. Reparieren Sie das Handy.",
    "ans": "unhöflich"
   },
   {
    "txt": "2. Bringen Sie mir noch einen Kaffee.",
    "ans": "unhöflich"
   },
   {
    "txt": "3. Könnte ich bitte bezahlen?",
    "ans": "höflich"
   },
   {
    "txt": "4. Könntest du mir ein bisschen Geld leihen?",
    "ans": "höflich"
   },
   {
    "txt": "5. Könnten Sie bitte ein bisschen Platz machen?",
    "ans": "höflich"
   },
   {
    "txt": "6. Wartet draußen!",
    "ans": "unhöflich"
   },
   {
    "txt": "7. Geben Sie mir bitte sofort einen Stift!",
    "ans": "unhöflich"
   },
   {
    "txt": "8. Könntest du die Musik leiser machen?",
    "ans": "höflich"
   }
  ]
 }
];
  const EXTRA_MEDIA = {
 "clipsOverview": [
  {
   "src": "KB",
   "inPdf": false,
   "vidId": "vid_12",
   "label": "Video 12",
   "title": "Ein Job für Max",
   "kbRef": "KB 3c, 10a–b",
   "page": 60,
   "duration": "01:35",
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=60&id=978-3-12-607162-8%2F1050toc20217&type=video"
  },
  {
   "src": "KB",
   "inPdf": false,
   "vidId": "vid_13",
   "label": "Video 13",
   "title": "Das Probearbeiten",
   "kbRef": "KB 6d, 11a–c",
   "page": 60,
   "duration": "02:29",
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=60&id=978-3-12-607162-8%2F1051toc20218&type=video"
  },
  {
   "src": "KB",
   "inPdf": false,
   "label": "V12–13 (Gesamtfilm)",
   "title": "Szenen 12 und 13 komplett",
   "kbRef": "KB 10a, 11a",
   "page": 60,
   "duration": "03:58",
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=60&id=978-3-12-607162-8%2F1052toc20219&type=video"
  },
  {
   "src": "KB",
   "inPdf": false,
   "label": "Phonetik-Clip 02",
   "title": "Aussprache: f",
   "kbRef": "KB 7a",
   "page": 57,
   "duration": "01:54",
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=57&id=978-3-12-607162-8%2F1060toc20227&type=video"
  }
 ],
 "wortschatzModules": [
  {
   "id": "ws_1949toc20180",
   "title": "Wortschatz üben · KB Kap. 5, Auftakt",
   "detail": "Klett Flipquiz auf Allango",
   "src": "KB",
   "page": 52,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=52&id=978-3-12-607162-8%2F1949toc20180&type=html"
  },
  {
   "id": "ws_1957toc20188",
   "title": "Wortschatz üben · ÜB Kap. 5",
   "detail": "Klett Flipquiz auf Allango",
   "src": "UB",
   "page": 131,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=131&id=978-3-12-607162-8%2F1957toc20188&type=html"
  }
 ],
 "klettDecks": []
};
  const GRAMMAR_CARDS = {
 "g_adj_best": {
  "id": "g_adj_best",
  "title": "1. Adjektive nach dem bestimmten Artikel",
  "subtitle": "KB S. 55 & S. 61 · ÜB S. 133 — Endungen -e oder -en",
  "headers": [
   "Kasus",
   "der (maskulin)",
   "das (neutral)",
   "die (feminin)",
   "die (Plural)"
  ],
  "rows": [
   [
    "Nominativ",
    "der schwarze Rock",
    "das weiße T-Shirt",
    "die weiße Bluse",
    "die bequemen Schuhe"
   ],
   [
    "Akkusativ",
    "den schwarzen Rock",
    "das weiße T-Shirt",
    "die weiße Bluse",
    "die bequemen Schuhe"
   ],
   [
    "Dativ",
    "dem schwarzen Rock",
    "dem weißen T-Shirt",
    "der weißen Bluse",
    "den bequemen Schuhen"
   ]
  ],
  "notes": [
   "Nach dem bestimmten Artikel gibt es nur zwei Endungen: -e und -en.",
   "Die Endung -e steht nur im Nominativ Singular (der, das, die) und im Akkusativ Singular bei das und die.",
   "Im gesamten Dativ (Singular & Plural), im gesamten Plural (Nom./Akk./Dat.) und bei maskulin Akkusativ (den) steht immer -en!"
  ],
  "anhang": [
   {
    "page": 165,
    "img": "assets/kap5_v2/anhang/Anhang_S165.webp"
   }
  ]
 },
 "g_mit_ohne": {
  "id": "g_mit_ohne",
  "title": "2. Präpositionen: ohne + Akkusativ / mit + Dativ",
  "subtitle": "KB S. 56 & S. 61 · ÜB S. 136",
  "headers": [
   "Präposition",
   "Kasus",
   "Beispielsatz"
  ],
  "rows": [
   [
    "ohne",
    "immer Akkusativ",
    "Ohne Ihren Pass können Sie nicht reisen."
   ],
   [
    "ohne",
    "maskulin: einen / meinen / keinen",
    "Ohne meinen Führerschein darf ich nicht Auto fahren."
   ],
   [
    "mit",
    "immer Dativ",
    "Mit einem Pass dürfen Sie über die Grenze fahren."
   ],
   [
    "mit",
    "mask./neutr.: dem/einem · fem.: der/einer · Pl.: den + -n",
    "Mit einer Fahrkarte kann man U-Bahn fahren."
   ]
  ],
  "notes": [
   "Nach „ohne“ ändert sich nur der maskuline Artikel (der → den, ein → einen, mein → meinen).",
   "Nach „mit“ steht immer Dativ: mask./neutr. -em (einem/seinem), fem. -er (einer/ihrer), Plural -en + Nomen-n (den Freunden)."
  ],
  "anhang": [
   {
    "page": 166,
    "img": "assets/kap5_v2/anhang/Anhang_S166.webp"
   }
  ]
 },
 "g_koennte": {
  "id": "g_koennte",
  "title": "3. Konjunktiv II: könnte (höfliche Bitten)",
  "subtitle": "KB S. 57 & S. 61 · ÜB S. 136–137",
  "headers": [
   "Pronomen",
   "Präteritum (konnte)",
   "Konjunktiv II (könnte)",
   "Höfliche Bitte (Verb am Ende!)"
  ],
  "rows": [
   [
    "ich",
    "konnte",
    "könnte",
    "Könnte ich mal schnell telefonieren?"
   ],
   [
    "du",
    "konntest",
    "könntest",
    "Könntest du mir bitte die Nummer geben?"
   ],
   [
    "er / es / sie",
    "konnte",
    "könnte",
    "Könnte er uns kurz helfen?"
   ],
   [
    "wir",
    "konnten",
    "könnten",
    "Könnten wir uns später treffen?"
   ],
   [
    "ihr",
    "konntet",
    "könntet",
    "Könntet ihr mich bitte abholen?"
   ],
   [
    "sie / Sie",
    "konnten",
    "könnten",
    "Könnten Sie mir bitte kurz helfen?"
   ]
  ],
  "notes": [
   "Satzklammer: Die konjugierte Form von „könnte“ steht am Satzanfang (Frage), der Infinitiv steht ganz am Satzende.",
   "Mit „bitte“ und einem freundlichen Ton klingen Bitten noch höflicher."
  ],
  "anhang": [
   {
    "page": 162,
    "img": "assets/kap5_v2/anhang/Anhang_S162.webp"
   }
  ]
 }
};
  const REDEMITTEL_CARDS = {
 "r_kennenlernen": {
  "id": "r_kennenlernen",
  "title": "1. Gut gesagt: Wenn man sich kennenlernt (KB 3c, S. 54)",
  "groups": [
   {
    "h": "Begrüßung & Vorstellung",
    "list": [
     "Guten Tag, mein Name ist Sanzin.",
     "Freut mich!",
     "Und das hier ist Frau Weber.",
     "Schön, Sie / dich kennenzulernen."
    ]
   }
  ]
 },
 "r_bitten": {
  "id": "r_bitten",
  "title": "2. Höflich um etwas bitten & reagieren (KB S. 57 & S. 61 · ÜB 6d)",
  "groups": [
   {
    "h": "Stufen der Höflichkeit (du / ihr / Sie)",
    "list": [
     "Direkt (Imperativ): Gib mir bitte die Nummer. / Holt mich bitte ab. / Sperren Sie bitte meine Karte.",
     "Höflich (können): Kannst du mir bitte die Nummer geben? / Könnt ihr mich bitte abholen? / Können Sie bitte meine Karte sperren?",
     "Sehr höflich (Konjunktiv II): Könntest du mir bitte die Nummer geben? / Könntet ihr mich bitte abholen? / Könnten Sie bitte meine Karte sperren?"
    ]
   },
   {
    "h": "Zustimmen & Ablehnen (KB 6d / ÜB 6d)",
    "list": [
     "Ja, gern. / Hier, bitte! / Da ist …",
     "Tut mir leid, ich … (z. B. mein Akku ist leer).",
     "Schade, aber das geht nicht, weil …"
    ]
   }
  ]
 },
 "r_stadt": {
  "id": "r_stadt",
  "title": "3. Eine Stadt beschreiben (KB S. 59 & S. 61)",
  "groups": [
   {
    "h": "Größe & Lage",
    "list": [
     "Wie groß ist die Stadt? — Die Stadt ist groß / nicht so groß / klein.",
     "… Menschen leben in …",
     "Wo liegt die Stadt? — … liegt im Norden / Süden / Osten / Westen von …"
    ]
   },
   {
    "h": "Was ist wichtig? Was gefällt (nicht)?",
    "list": [
     "Mir ist wichtig, dass …",
     "Ich finde gut / wichtig, dass …",
     "Mir gefällt besonders / nicht so gut, dass …",
     "Zum Beispiel gefällt mir (nicht), dass …",
     "Ich finde schön / weniger schön, dass …",
     "… finde ich (nicht so) gut, weil …"
    ]
   }
  ]
 }
};
  const MODULES = [
 {
  "id": "mod1",
  "short": "1. Leben in der Stadt",
  "title": "Modul 1 · Los geht’s! Leben in der Stadt (KB S. 52–53 · ÜB S. 130)",
  "sub": "Wichtige Einrichtungen & Berufe in der Stadt, Hörverstehen (Krankenpfleger, Bürgeramt, Müllmann) & Bildbeschreibung",
  "tasks": [
   {
    "id": "kb_1a",
    "source": "KB",
    "badge": "KB 1a",
    "title": "Was ist wichtig in einer Stadt? Fotos A–F zuordnen",
    "images": [
     {
      "src": "assets/kap5/kb_1a_A.webp",
      "caption": "Foto A",
      "size": "sm"
     },
     {
      "src": "assets/kap5/kb_1a_B.webp",
      "caption": "Foto B",
      "size": "sm"
     },
     {
      "src": "assets/kap5/kb_1a_C.webp",
      "caption": "Foto C",
      "size": "sm"
     },
     {
      "src": "assets/kap5/kb_1a_D.webp",
      "caption": "Foto D",
      "size": "sm"
     },
     {
      "src": "assets/kap5/kb_1a_E.webp",
      "caption": "Foto E",
      "size": "sm"
     },
     {
      "src": "assets/kap5/kb_1a_F.webp",
      "caption": "Foto F",
      "size": "sm"
     }
    ],
    "instruction": "Sehen Sie die Fotos A–F an und ordnen Sie jedem Foto den passenden Begriff aus dem Wortkasten zu.",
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
      "txt": "Straßenbahn mit Fahrgästen"
     },
     {
      "k": "B",
      "txt": "Kellner im Café/Restaurant"
     },
     {
      "k": "C",
      "txt": "Stempel „GENEHMIGT“ auf Dokument"
     },
     {
      "k": "D",
      "txt": "Polizeiauto mit Polizeihund"
     },
     {
      "k": "E",
      "txt": "Mülleimer „Misttelefon“ im Park"
     },
     {
      "k": "F",
      "txt": "Rettungswagen (Wiener Rotes Kreuz)"
     }
    ],
    "items": [
     {
      "q": "die öffentlichen Verkehrsmittel",
      "ans": "A"
     },
     {
      "q": "das Restaurant",
      "ans": "B"
     },
     {
      "q": "die Behörde / das Amt",
      "ans": "C"
     },
     {
      "q": "die Polizei",
      "ans": "D"
     },
     {
      "q": "die Müllabfuhr und die Straßenreinigung",
      "ans": "E"
     },
     {
      "q": "das Krankenhaus",
      "ans": "F"
     }
    ],
    "solutionText": "KB 1a: A die öffentlichen Verkehrsmittel · B das Restaurant · C die Behörde / das Amt · D die Polizei · E die Müllabfuhr und die Straßenreinigung · F das Krankenhaus."
   },
   {
    "id": "kb_1b",
    "source": "KB",
    "badge": "KB 1b",
    "title": "Personen, Aufgaben und Aktivitäten den Fotos zuordnen",
    "instruction": "Wählen Sie ein oder mehrere Fotos aus 1a und formulieren Sie Sätze über Personen, Aufgaben und Aktivitäten.",
    "stimulusHtml": "<div class=\"note-box\">\n        <strong>Verben:</strong> sich kümmern | beschützen | servieren | leeren | Angaben prüfen | einsammeln | bestellen | transportieren | die Spezialität probieren | helfen | sauber machen | krank sein | ausfüllen | aufräumen | bedienen | pflegen | genehmigen<br>\n        <strong>Nomen:</strong> der Gast | die Straßenbahn | die Operation | der Antrag | die Sicherheit | das Dokument | der Patient / die Patientin | die Ordnung | das Formular | der Fahrer / die Fahrerin | der Müll | der Pass | die Mülltonne | der Beamte / die Beamtin\n      </div>",
    "type": "writing",
    "promptText": "Die Müllabfuhr macht sauber und leert die Mülltonnen.\nIm Krankenhaus kümmern sich die Ärztinnen und Pfleger um die Patienten.\nBei der Behörde prüfen die Beamten ...",
    "solutionText": "KB 1b Beispiele:\n• Foto A: Der Fahrer fährt die Straßenbahn und transportiert die Fahrgäste.\n• Foto B: Der Kellner bedient die Gäste und serviert das Essen.\n• Foto C: Der Beamte prüft die Angaben auf dem Formular und genehmigt den Antrag.\n• Foto D: Die Polizei sorgt für Sicherheit und Ordnung und beschützt die Menschen.\n• Foto E: Die Müllabfuhr leert die Mülltonnen und sammelt den Müll ein.\n• Foto F: Im Krankenhaus pflegt man kranke Patientinnen und Patienten."
   },
   {
    "id": "kb_1c",
    "source": "KB",
    "badge": "KB 1c · 🎧 1.40–1.42",
    "title": "Drei Berufe in der Stadt hören (Krankenpfleger, Bürgeramt, Müllmann)",
    "stimulusHtml": "",
    "instruction": "Hören Sie die drei Personen (1.40–1.42). Wo arbeiten sie und was sagen sie über ihre Arbeit?",
    "type": "choice",
    "items": [
     {
      "q": "Person 1 (Track 1.40) — Wo arbeitet er und was gefällt ihm?",
      "opts": [
       "Als Krankenpfleger im Krankenhaus; Arbeitszeiten sind anstrengend, aber er hilft gern Menschen.",
       "Als Fahrer bei den öffentlichen Verkehrsmitteln; er arbeitet nur nachts.",
       "Als Beamter im Bürgeramt; er berät Menschen bei Anträgen."
      ],
      "ans": "Als Krankenpfleger im Krankenhaus; Arbeitszeiten sind anstrengend, aber er hilft gern Menschen."
     },
     {
      "q": "Person 2 (Track 1.41) — Wo arbeitet sie und wie findet sie ihren Job?",
      "opts": [
       "Im Bürgeramt (Behörde); der Beruf ist gar nicht langweilig, hat viel Kontakt und berät bei Dokumenten/Pass.",
       "Im Restaurant; sie bedient Gäste aus aller Welt.",
       "Bei der Polizei; sie macht Protokolle."
      ],
      "ans": "Im Bürgeramt (Behörde); der Beruf ist gar nicht langweilig, hat viel Kontakt und berät bei Dokumenten/Pass."
     },
     {
      "q": "Person 3 (Track 1.42) — Was macht er und was freut ihn?",
      "opts": [
       "Er ist Müllmann (Müllabfuhr); die Arbeit ist wichtig für die Stadt und dank einer Kampagne grüßen die Leute freundlich.",
       "Er arbeitet in einer Bank und zählt Geld.",
       "Er ist Koch und träumt von einem Bürojob im Sommer."
      ],
      "ans": "Er ist Müllmann (Müllabfuhr); die Arbeit ist wichtig für die Stadt und dank einer Kampagne grüßen die Leute freundlich."
     }
    ],
    "solutionText": "KB 1c:\n• Person 1: Krankenpfleger im Krankenhaus — unterschiedliche Arbeitszeiten/Nachtdienst, aber bei Spätdienst vormittags Zeit, liebt es Leuten zu helfen.\n• Person 2: Mitarbeiterin im Bürgeramt — nicht langweilig, viel Kontakt, berät und stellt Dokumente (z. B. Pass) zusammen.\n• Person 3: Müllmann — sehr wichtig in der Großstadt, Leute haben heute mehr Respekt und grüßen freundlich; nur bei Regen/Winter träumt er vom Bürojob.",
    "audioIds": [
     "kb_1_40",
     "kb_1_41",
     "kb_1_42"
    ]
   },
   {
    "id": "kb_1d",
    "source": "KB",
    "badge": "KB 1d",
    "title": "Was ist für Sie noch wichtig in einer Stadt?",
    "instruction": "Sammeln Sie weitere wichtige Orte in einer Stadt (Universität, Feuerwehr, Parks, Schulen …) und begründen Sie kurz.",
    "type": "writing",
    "promptText": "Ich finde eine Universität sehr wichtig. Da können die Leute studieren und ...\nEine Stadt braucht auch eine Feuerwehr / Parks, denn ...",
    "solutionText": "KB 1d Beispiele: Ich finde Parks sehr wichtig, denn dort kann man sich entspannen und Sport machen. Eine Stadt braucht auch eine Feuerwehr, Schulen, Bibliotheken und Kinos."
   },
   {
    "id": "ub_1a",
    "source": "ÜB",
    "badge": "ÜB 1a",
    "title": "Wimmelbilder A–D: Wörter zuordnen",
    "images": [
     {
      "src": "assets/kap5/ub_1a_A.webp",
      "caption": "Bild A · Rathaus & Fußgängerzone",
      "size": "md"
     },
     {
      "src": "assets/kap5/ub_1a_B.webp",
      "caption": "Bild B · Restaurant & Schule",
      "size": "md"
     },
     {
      "src": "assets/kap5/ub_1a_C.webp",
      "caption": "Bild C · Bus, Müllabfuhr & Straße",
      "size": "md"
     },
     {
      "src": "assets/kap5/ub_1a_D.webp",
      "caption": "Bild D · Krankenhaus, S-Bahn & Markt",
      "size": "md"
     }
    ],
    "instruction": "Sehen Sie die vier Bilder A–D an und ordnen Sie jedem Wort das passende Hauptbild zu (bei manchen Wörtern passen mehrere Bilder; hier nach dem zentralen Motiv).",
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
      "txt": "Rathaus, Polizei & Fußgängerzone (Radfahrer)"
     },
     {
      "k": "B",
      "txt": "Restaurant „Zur Post“ & Gäste"
     },
     {
      "k": "C",
      "txt": "Bus 254, Müllabfuhr & Straßenreinigung"
     },
     {
      "k": "D",
      "txt": "Krankenhaus, S4-Bahn & Patient"
     }
    ],
    "items": [
     {
      "q": "1. die Behörde (Rathaus) & die Polizei",
      "ans": "A",
      "alt": [
       "A / D"
      ]
     },
     {
      "q": "2. das Restaurant & der Gast",
      "ans": "B"
     },
     {
      "q": "3. die Müllabfuhr, der Müll & die Straßenreinigung",
      "ans": "C"
     },
     {
      "q": "4. das Krankenhaus & der Patient / die Patientin",
      "ans": "D"
     },
     {
      "q": "5. die Straßenbahn (S4) & die Fahrerin",
      "ans": "D",
      "alt": [
       "C",
       "A"
      ]
     },
     {
      "q": "6. die öffentlichen Verkehrsmittel (Bus & Haltestelle)",
      "ans": "C",
      "alt": [
       "D"
      ]
     }
    ],
    "solutionText": "ÜB 1a (Lösungsschlüssel): A: die Polizei, die Behörde, der Fahrer/die Fahrerin · B: das Restaurant, der Gast · C: die Müllabfuhr, der Fahrer/die Fahrerin, die öffentlichen Verkehrsmittel, der Müll, die Straßenreinigung · D: der Fahrer/die Fahrerin, das Krankenhaus, die öffentlichen Verkehrsmittel, der Patient/die Patientin, die Straßenbahn."
   },
   {
    "id": "ub_1b",
    "source": "ÜB",
    "badge": "ÜB 1b",
    "title": "Weitere Wörter mit Artikel zu den Bildern A–D sammeln",
    "instruction": "Welche weiteren Gegenstände und Personen sehen Sie auf den Bildern A–D? Notieren Sie zu jedem Bild mindestens 3 Wörter mit Artikel.",
    "type": "writing",
    "promptText": "A: das Rathaus, das Fahrrad, ...\nB: das Essen, der Tisch, ...\nC: der Bus, die Haltestelle, ...\nD: der Krankenwagen, das Obst, ...",
    "solutionText": "ÜB 1b Lösungsmuster:\n• A: das Fahrrad, das Rathaus, der Mann, die Frau, der Musiker, das Schild, die Straße\n• B: das Essen, die Kellnerin, der Tisch, der Stuhl, die Kinder, die Schüler, die Schule, die Tafel, die Lehrerin\n• C: der Bus, die Haltestelle, die Mülltonne, die Menschen, der Baum, der Hund, das Auto, das Fahrrad, das Moped\n• D: der Krankenwagen, das Fenster, der Verkäufer, das Obst, das Gemüse, die Frau, die Tasche"
   },
   {
    "id": "ub_1c",
    "source": "ÜB",
    "badge": "ÜB 1c",
    "title": "Bildbeschreibung A–D mit Verben ergänzen",
    "instruction": "Ergänzen Sie die Beschreibung zu den Bildern A–D mit den Verben aus dem Wortkasten (Lücke 1 „prüfen“ als Beispiel).",
    "type": "book-flow",
    "exampleLine": "(1) prüfen",
    "wordBank": [
     "kümmert sich",
     "serviert",
     "sammeln … ein",
     "bedienen",
     "verkauft",
     "genehmigen",
     "erklären",
     "bestellen",
     "hilft",
     "macht … sauber"
    ],
    "flowParts": [
     "Auf Bild A sieht man das Rathaus. Hier (1) prüfen die Beamten Formulare und sie (2) ",
     {
      "blank": 0,
      "num": "(2)"
     },
     " Anträge. Ein Polizist (3) ",
     {
      "blank": 1,
      "num": "(3)"
     },
     " um Ordnung. Er läuft zu einem Radfahrer und will ihm (4) ",
     {
      "blank": 2,
      "num": "(4)"
     },
     ", dass er hier nicht fahren darf.\n",
     "Auf Bild B ist ein Restaurant. Die Kellner (5) ",
     {
      "blank": 3,
      "num": "(5)"
     },
     " die Gäste: Eine Kellnerin (6) ",
     {
      "blank": 4,
      "num": "(6)"
     },
     " Getränke und am Tisch rechts (7) ",
     {
      "blank": 5,
      "num": "(7)"
     },
     " Gäste das Essen.\n",
     "Auf Bild C sieht man die Müllabfuhr. Die Männer (8) ",
     {
      "blank": 6,
      "num": "(8a)"
     },
     " die Mülltonnen ",
     {
      "blank": 7,
      "num": "(8b)"
     },
     " und die Straßenreinigung (9) ",
     {
      "blank": 8,
      "num": "(9a)"
     },
     " die Straße ",
     {
      "blank": 9,
      "num": "(9b)"
     },
     ".\n",
     "Auf Bild D sieht man ein Krankenhaus. Ein Pfleger (10) ",
     {
      "blank": 10,
      "num": "(10)"
     },
     " einer Patientin. Neben dem Krankenhaus (11) ",
     {
      "blank": 11,
      "num": "(11)"
     },
     " ein Mann Obst und Gemüse."
    ],
    "items": [
     {
      "ans": "genehmigen"
     },
     {
      "ans": "kümmert sich"
     },
     {
      "ans": "erklären"
     },
     {
      "ans": "bedienen"
     },
     {
      "ans": "serviert"
     },
     {
      "ans": "bestellen"
     },
     {
      "ans": "sammeln"
     },
     {
      "ans": "ein"
     },
     {
      "ans": "macht"
     },
     {
      "ans": "sauber"
     },
     {
      "ans": "hilft"
     },
     {
      "ans": "verkauft"
     }
    ],
    "solutionText": "ÜB 1c: 1. prüfen · 2. genehmigen · 3. kümmert sich · 4. erklären · 5. bedienen · 6. serviert · 7. bestellen · 8. sammeln … ein · 9. macht … sauber · 10. hilft · 11. verkauft."
   }
  ]
 },
 {
  "id": "mod2",
  "short": "2. Neu in Wien & Jobsuche",
  "title": "Modul 2 · Neu in Wien, Vorstellungsgespräch & Dinge beschreiben (KB S. 54–55 · ÜB S. 131–134)",
  "sub": "Valentinas Blog, Stellenanzeigen, Vorstellungsgespräch & Adjektive nach dem bestimmten Artikel (Nom./Akk./Dat.)",
  "tasks": [
   {
    "id": "kb_2a",
    "source": "KB",
    "badge": "KB 2a",
    "title": "Valentinas Blog „Hallo Wien!“ lesen",
    "sideImg": {
     "src": "assets/kap5/kb_2a_wien.webp",
     "caption": "Valentina in Wien (KB 2a)"
    },
    "instruction": "Lesen Sie Valentinas Blogbeitrag. Seit wann ist sie in Wien und was will sie dort machen?",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\">\n        <strong>Hallo Wien!</strong><br>\n        Seit vorgestern bin ich in Wien und alles ist ganz super! Meine Vermieterin ist sehr nett. Sie hat mir schon ganz viel über Wien erzählt. Mein Zimmer ist klein, aber sehr hell und schön. Gestern habe ich mir gleich den Stephansdom angesehen und einen Spaziergang im Zentrum gemacht. Da habe ich auch in ein paar Restaurants und Cafés nach einem Job als Aushilfe gefragt. Ich möchte ja noch vor dem ersten Tag an der Uni mit der Arbeit anfangen. Und stellt euch vor: Ich habe einen Termin für ein Vorstellungsgespräch in einem Restaurant. Das Restaurant ist ganz modern und die Speisekarte hat mir auch gut gefallen. Die Leute waren freundlich und ich hoffe sehr, dass ich dort arbeiten kann. Drückt mir die Daumen, morgen Vormittag um halb zehn! Und danach muss ich dringend ein paar Dinge erledigen, zum Beispiel in der Bank ein Konto für meinen Lohn eröffnen. Ich will ja nicht gleich alles ausgeben. 😉\n      </div>",
    "type": "choice",
    "items": [
     {
      "q": "Seit wann ist Valentina in Wien und was will sie dort machen?",
      "opts": [
       "Sie ist seit vorgestern in Wien; sie will dort studieren und vor Unibeginn als Aushilfe (im Restaurant) arbeiten.",
       "Sie ist seit zwei Monaten in Wien und arbeitet schon in einer Bank.",
       "Sie macht nur einen kurzen Urlaub für zwei Tage in Wien."
      ],
      "ans": "Sie ist seit vorgestern in Wien; sie will dort studieren und vor Unibeginn als Aushilfe (im Restaurant) arbeiten."
     }
    ],
    "solutionText": "KB 2a: Sie ist seit vorgestern in Wien. Sie möchte dort an der Uni studieren, vorher als Aushilfe in einem Restaurant arbeiten (Vorstellungsgespräch morgen um 9:30 Uhr) und ein Bankkonto eröffnen."
   },
   {
    "id": "kb_2b",
    "source": "KB",
    "badge": "KB 2b",
    "title": "Was wissen Sie über Valentina? Sätze ergänzen",
    "instruction": "Ergänzen Sie die Sätze 2–7 mit den Informationen aus Valentinas Blog (Satz 1 als Beispiel).",
    "exampleLine": "1. Valentina gefällt es in Wien sehr gut.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. In Wien ist sie seit ",
      "post": ".",
      "ans": "vorgestern"
     },
     {
      "pre": "3. Das Zimmer von Valentina ist ",
      "post": ".",
      "ans": "klein, aber sehr hell und schön",
      "alt": [
       "klein, aber hell und schön",
       "klein, hell und schön"
      ]
     },
     {
      "pre": "4. Gestern hat sie ",
      "post": ".",
      "ans": "sich den Stephansdom angesehen und einen Spaziergang im Zentrum gemacht",
      "alt": [
       "den Stephansdom angesehen und einen Spaziergang gemacht",
       "sich den Stephansdom angesehen"
      ]
     },
     {
      "pre": "5. Sie will in Wien studieren und sucht ",
      "post": ".",
      "ans": "einen Job als Aushilfe",
      "alt": [
       "einen Job",
       "einen Job in einem Restaurant"
      ]
     },
     {
      "pre": "6. Morgen hat sie um halb zehn einen Termin in ",
      "post": ".",
      "ans": "einem Restaurant",
      "alt": [
       "dem Restaurant"
      ]
     },
     {
      "pre": "7. Danach geht sie ",
      "post": ".",
      "ans": "zur Bank und eröffnet ein Konto",
      "alt": [
       "in die Bank und eröffnet ein Konto",
       "zur Bank"
      ]
     }
    ],
    "solutionText": "KB 2b: 2. vorgestern · 3. klein, aber sehr hell und schön · 4. sich den Stephansdom angesehen und einen Spaziergang im Zentrum gemacht (und nach einem Job gefragt) · 5. einen Job als Aushilfe · 6. einem Restaurant · 7. zur Bank und eröffnet ein Konto."
   },
   {
    "id": "kb_3a",
    "source": "KB",
    "badge": "KB 3a",
    "title": "Vorstellungsgespräch vorbereiten: Erwartete Fragen sammeln",
    "instruction": "Sie haben ein Vorstellungsgespräch als Kellner/Kellnerin in einem Restaurant. Welche Fragen erwarten Sie? Welche Fragen haben Sie selbst?",
    "stimulusHtml": "<div class=\"note-box\"><strong>Lerntipp — Sich eine Situation vorstellen:</strong> Überlegen Sie vor dem Hören: Um welches Thema geht es? Welche Fragen/Informationen erwarten Sie?</div>",
    "type": "writing",
    "promptText": "Fragen des Arbeitgebers: Haben Sie Erfahrung ...? An welchen Tagen ...?\nMeine Fragen: Wie ist die Bezahlung? Was soll ich anziehen?",
    "solutionText": "KB 3a Beispiele: Haben Sie Erfahrung im Gastronomiebereich? Wie sind die Arbeitszeiten? Wann können Sie anfangen? Können Sie auch spontan arbeiten? Was muss ich bei der Kleidung/Arbeit beachten? Wie ist die Bezahlung?"
   },
   {
    "id": "kb_3b",
    "source": "KB",
    "badge": "KB 3b · 🎧 1.43",
    "title": "Das Vorstellungsgespräch hören: Welche Fragen hören Sie?",
    "audioId": "kb_1_43",
    "instruction": "Hören Sie Track 1.43 und kreuzen Sie alle Fragen an, die im Vorstellungsgespräch gestellt werden.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "im Gespräch gehört",
     "nicht gehört"
    ],
    "rows": [
     {
      "label": "Haben Sie schon Erfahrung im Gastronomiebereich?",
      "ans": "im Gespräch gehört"
     },
     {
      "label": "Wie oft können Sie denn bei uns arbeiten?",
      "ans": "im Gespräch gehört"
     },
     {
      "label": "Können Sie also auch spontan arbeiten?",
      "ans": "im Gespräch gehört"
     },
     {
      "label": "Können Sie am Donnerstag um 17 Uhr zur Probe arbeiten?",
      "ans": "im Gespräch gehört"
     },
     {
      "label": "Wie ist das mit der Kleidung? / Was soll ich anziehen?",
      "ans": "im Gespräch gehört"
     },
     {
      "label": "Darf ich fragen, wie es mit der Bezahlung ist?",
      "ans": "im Gespräch gehört"
     },
     {
      "label": "Welche Sprachen sprechen Sie?",
      "ans": "nicht gehört"
     }
    ],
    "solutionText": "KB 3b: Alle ersten 6 Fragen kommen im Gespräch (Track 1.43) vor; nach Fremdsprachen wird in diesem Gespräch nicht gefragt."
   },
   {
    "id": "kb_3c",
    "source": "KB",
    "badge": "KB 3c · 🎧 1.43–1.44",
    "title": "Richtig oder falsch? & Gut gesagt: Wenn man sich kennenlernt",
    "audioId": "kb_1_43",
    "audioId2": "kb_1_44",
    "redemittelId": "r_kennenlernen",
    "instruction": "Hören Sie Track 1.43 noch einmal und entscheiden Sie: richtig oder falsch? Hören Sie danach Track 1.44 („Gut gesagt“).",
    "type": "tf",
    "items": [
     {
      "q": "1. Valentina hat noch nie in einem Restaurant gearbeitet.",
      "ans": "falsch"
     },
     {
      "q": "2. An der Bar arbeiten zwei Personen.",
      "ans": "falsch"
     },
     {
      "q": "3. Valentina kann auch spontan arbeiten.",
      "ans": "richtig"
     },
     {
      "q": "4. Valentina arbeitet nächsten Donnerstag im Restaurant.",
      "ans": "richtig"
     },
     {
      "q": "5. Valentina darf bunte Kleidung tragen.",
      "ans": "falsch"
     },
     {
      "q": "6. Valentina findet die Bezahlung okay.",
      "ans": "richtig"
     }
    ],
    "solutionText": "KB 3c: 1 falsch (sie hat in Argentinien in 2 Restaurants gearbeitet) · 2 falsch (an der Bar ist immer 1 Person) · 3 richtig · 4 richtig (nächsten Donnerstag 17–22 Uhr Probetag) · 5 falsch (Hemd/Bluse in Weiß, Hose/Rock in Schwarz) · 6 richtig (12,50 € + Trinkgeld).",
    "videoId": "vid_12"
   },
   {
    "id": "kb_4a",
    "source": "KB",
    "badge": "KB 4a",
    "title": "Valentinas Liste: Was hat sie schon erledigt?",
    "sideImg": {
     "src": "assets/kap5/kb_4a_valentina.webp",
     "caption": "Valentina prüft ihre Notizen (KB 4a)"
    },
    "stimulusHtml": "<div class=\"note-box\"><strong>Valentinas Gedanken:</strong><br>\n        • „Ich muss noch das weiße T-Shirt waschen.“<br>\n        • „Die aktuelle Speisekarte ist in meiner Tasche.“<br>\n        • „Die weiße Bluse habe ich, aber ich muss noch den schwarzen Rock kaufen. Dann ziehe ich die weiße Bluse mit dem schwarzen Rock an.“<br>\n        • „Die bequemen Schuhe stehen im Schrank, die sind okay.“\n      </div>",
    "instruction": "Lesen Sie Valentinas Gedanken und entscheiden Sie, was auf ihrer Liste „Für Donnerstag“ schon erledigt ist.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "erledigt",
     "noch zu tun"
    ],
    "rows": [
     {
      "label": "Bluse (weiß)",
      "ans": "erledigt"
     },
     {
      "label": "Rock (schwarz)",
      "ans": "noch zu tun"
     },
     {
      "label": "Schuhe (bequem)",
      "ans": "erledigt"
     },
     {
      "label": "T-Shirt (weiß)",
      "ans": "noch zu tun"
     },
     {
      "label": "Speisekarte (aktuell)",
      "ans": "erledigt"
     }
    ],
    "solutionText": "KB 4a: Erledigt: Bluse (weiß), Schuhe (bequem), Speisekarte (aktuell). · Noch zu tun: Rock (schwarz kaufen), T-Shirt (weiß waschen)."
   },
   {
    "id": "kb_4b",
    "source": "KB",
    "badge": "KB 4b",
    "title": "Grammatik: Adjektive nach dem bestimmten Artikel",
    "grammarId": "g_adj_best",
    "instruction": "Markieren Sie die Adjektive in Valentinas Gedanken (4a) und ergänzen Sie die fehlenden Endungen (-e oder -en) in der Tabelle.",
    "type": "cloze",
    "wordBank": [
     "e",
     "en"
    ],
    "items": [
     {
      "pre": "Nominativ · die Bluse → die weiß",
      "post": " Bluse",
      "ans": "e"
     },
     {
      "pre": "Nominativ · die Schuhe (Pl.) → die bequem",
      "post": " Schuhe",
      "ans": "en"
     },
     {
      "pre": "Akkusativ · der Rock → den schwarz",
      "post": " Rock",
      "ans": "en"
     },
     {
      "pre": "Akkusativ · das T-Shirt → das weiß",
      "post": " T-Shirt",
      "ans": "e"
     },
     {
      "pre": "Akkusativ · die Bluse → die weiß",
      "post": " Bluse",
      "ans": "e"
     },
     {
      "pre": "Dativ · der Rock → mit dem schwarz",
      "post": " Rock",
      "ans": "en"
     }
    ],
    "solutionText": "KB 4b: Nom. die weiße Bluse · die bequemen Schuhe | Akk. den schwarzen Rock · das weiße T-Shirt · die weiße Bluse | Dat. dem schwarzen Rock. (Merke: Im Dativ und Plural immer -en, bei den mask. Akk. auch -en!)"
   },
   {
    "id": "kb_4c",
    "source": "KB",
    "badge": "KB 4c",
    "title": "Nachricht von Valentina (Probetag) ergänzen",
    "grammarId": "g_adj_best",
    "sideImg": {
     "src": "assets/kap5/kb_4c_essen.webp",
     "caption": "Delikatesse im Restaurant (KB 4c)"
    },
    "instruction": "Ergänzen Sie die Adjektivendungen (-e oder -en) in Valentinas Nachricht.",
    "type": "book-flow",
    "wordBank": [
     "e",
     "en"
    ],
    "flowParts": [
     "Gestern war mein Probetag. Alles war gut: (1) Die neu",
     {
      "blank": 0,
      "num": "(1)"
     },
     " Kollegen haben mir sehr geholfen und mir alles erklärt. Die Gäste waren auch alle freundlich. Kein Wunder, (2) bei der toll",
     {
      "blank": 1,
      "num": "(2)"
     },
     " Speisekarte. (3) Das lecker",
     {
      "blank": 2,
      "num": "(3)"
     },
     " Essen ist wirklich eine Sensation! (4) Der jung",
     {
      "blank": 3,
      "num": "(4)"
     },
     " Koch ist ein Künstler! Er macht (5) aus den frisch",
     {
      "blank": 4,
      "num": "(5)"
     },
     " Zutaten Delikatessen. Nach der Arbeit durfte ich auch etwas essen! 😋 Und das Beste ist: Ich habe (6) den neu",
     {
      "blank": 5,
      "num": "(6)"
     },
     " Job! Der Chef hat mir heute Bescheid gegeben. Bis bald – Fortsetzung folgt …"
    ],
    "items": [
     {
      "ans": "en"
     },
     {
      "ans": "en"
     },
     {
      "ans": "e"
     },
     {
      "ans": "e"
     },
     {
      "ans": "en"
     },
     {
      "ans": "en"
     }
    ],
    "solutionText": "KB 4c: 1. en (Pl. Nom.) · 2. en (Dat. fem.) · 3. e (Nom. neutr.) · 4. e (Nom. mask.) · 5. en (Dat. Pl.) · 6. en (Akk. mask.)."
   },
   {
    "id": "kb_4d",
    "source": "KB",
    "badge": "KB 4d",
    "title": "Kursraum-Spiel: Nach Dingen fragen & antworten",
    "grammarId": "g_adj_best",
    "instruction": "Sehen Sie sich um und formulieren Sie Fragen und Antworten mit Adjektiven nach dem bestimmten Artikel.",
    "type": "writing",
    "promptText": "Wo ist das grüne Buch? — Es liegt auf dem kleinen Tisch.\nWer sieht den grauen Mantel? — Er hängt an der weißen Tür.",
    "solutionText": "KB 4d Beispiele: Wo ist die blaue Tasche? — Sie steht neben dem braunen Stuhl. · Wer hat den schwarzen Kuli? — Er liegt auf dem großen Heft."
   },
   {
    "id": "ub_2a",
    "source": "ÜB",
    "badge": "ÜB 2a",
    "title": "Gespräch über die Jobsuche: Antworten A–F zuordnen",
    "instruction": "Was passt zusammen? Ordnen Sie die Antworten A–F den Fragen 2–6 zu (1D als Beispiel).",
    "exampleLine": "1. Sag mal, hast du eigentlich einen Job neben dem Studium? → D",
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
      "txt": "Ich arbeite Teilzeit, meistens drei Abende in der Woche."
     },
     {
      "k": "B",
      "txt": "Ja. Es ist gut, dass ich Englisch spreche und auch Italienisch-Kenntnisse habe."
     },
     {
      "k": "C",
      "txt": "Ja, ich habe schon Erfahrung mit der Arbeit in Restaurants."
     },
     {
      "k": "D",
      "txt": "Ja, ich arbeite in einem Restaurant. Ich habe mich da vor drei Wochen beworben."
     },
     {
      "k": "E",
      "txt": "Ich habe eine Stellenanzeige im Internet gelesen."
     },
     {
      "k": "F",
      "txt": "Ja, natürlich, da muss man alle Unterlagen mitbringen."
     }
    ],
    "items": [
     {
      "q": "2. Wie hast du den Job gefunden?",
      "ans": "E"
     },
     {
      "q": "3. Hast du früher schon in Restaurants gearbeitet?",
      "ans": "C"
     },
     {
      "q": "4. Musst du auch Fremdsprachen sprechen?",
      "ans": "B"
     },
     {
      "q": "5. Musstest du zum Vorstellungsgespräch deine Zeugnisse mitbringen?",
      "ans": "F"
     },
     {
      "q": "6. Und wie oft arbeitest du?",
      "ans": "A"
     }
    ],
    "solutionText": "ÜB 2a: 1D (Beispiel) · 2E · 3C · 4B · 5F · 6A."
   },
   {
    "id": "ub_2b",
    "source": "ÜB",
    "badge": "ÜB 2b",
    "title": "Stellenanzeigen A–F den Personen 1–5 zuordnen",
    "instruction": "Lesen Sie die Beschreibungen 1–5 und die Stellenanzeigen A–F. Welche Anzeige passt für wen? Für eine Person gibt es keine Anzeige („–“).",
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:12px;\">\n        <div class=\"bk-dlg-col\"><div class=\"bk-dlg-col-head\">A · Kümmerst du dich gerne um andere?</div><div>Einkaufen, vorlesen, um Formulare kümmern für kranke Menschen. Arbeitszeiten flexibel Mo–Fr.</div></div>\n        <div class=\"bk-dlg-col\"><div class=\"bk-dlg-col-head\">B · Hotel International</div><div>Helfer/in an der Rezeption für drei Nächte pro Woche. Wichtig: Englisch- und Französisch-Kenntnisse.</div></div>\n        <div class=\"bk-dlg-col\"><div class=\"bk-dlg-col-head\">C · Café Stadtpark</div><div>Sucht Kellnerin / Kellner für Sonntag 10–18 Uhr (8 Std.), auch ohne Erfahrung in der Gastronomie.</div></div>\n        <div class=\"bk-dlg-col\"><div class=\"bk-dlg-col-head\">D · Reisebüro Südtours</div><div>Team in Innsbruck sucht Reisefan mit Büroerfahrung. Arbeitszeit: 13–18 Uhr (nachmittags).</div></div>\n        <div class=\"bk-dlg-col\"><div class=\"bk-dlg-col-head\">E · Flyer verteilen (draußen)</div><div>Wer verteilt unsere Flyer überall? In den Semesterferien, 3x in der Woche.</div></div>\n        <div class=\"bk-dlg-col\"><div class=\"bk-dlg-col-head\">F · Sport Merz</div><div>Dringend Verkäufer/in für Laden im Stadtzentrum. Arbeitszeit: Mo–Fr 9–13 Uhr.</div></div>\n      </div>",
    "type": "book-two-col",
    "options": [
     "A",
     "B",
     "C",
     "D",
     "E",
     "F",
     "–"
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "Hilfe für kranke Menschen (Mo–Fr flexibel)"
     },
     {
      "k": "B",
      "txt": "Hotel Rezeption (3 Nächte, Engl./Franz.)"
     },
     {
      "k": "C",
      "txt": "Café Stadtpark (Sonntag 10–18 Uhr)"
     },
     {
      "k": "D",
      "txt": "Reisebüro Südtours (13–18 Uhr)"
     },
     {
      "k": "E",
      "txt": "Flyer verteilen (draußen, Semesterferien)"
     },
     {
      "k": "F",
      "txt": "Sport Merz (Verkäufer/in Mo–Fr 9–13 Uhr)"
     },
     {
      "k": "–",
      "txt": "keine passende Anzeige"
     }
    ],
    "items": [
     {
      "q": "1. Lara studiert und sucht einen Job am Wochenende (8 Stunden).",
      "ans": "C"
     },
     {
      "q": "2. Mario spricht mehrere Sprachen und interessiert sich für andere Länder. Er kann nur nachmittags arbeiten.",
      "ans": "D"
     },
     {
      "q": "3. Jens ist Sportstudent und sucht eine Stelle in einem Sportgeschäft für einige Stunden am Nachmittag.",
      "ans": "–"
     },
     {
      "q": "4. Sarah macht eine Ausbildung zur Krankenpflegerin. Sie möchte gern abends anderen Menschen helfen.",
      "ans": "A"
     },
     {
      "q": "5. Nicole ist sportlich und möchte gern draußen arbeiten. Die Arbeitszeiten sind ihr egal.",
      "ans": "E"
     }
    ],
    "solutionText": "ÜB 2b: 1C · 2D · 3– (Sport Merz sucht nur vormittags 9–13 Uhr) · 4A · 5E."
   },
   {
    "id": "ub_2c",
    "source": "ÜB",
    "badge": "ÜB 2c",
    "title": "Sätze über Valentina verbinden",
    "instruction": "Was passt zusammen? Ordnen Sie die Satzteile 1–6 den Enden A–F zu.",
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
      "txt": "ganz viel über Wien erzählt."
     },
     {
      "k": "B",
      "txt": "ein Konto eröffnen."
     },
     {
      "k": "C",
      "txt": "in einem Restaurant arbeiten kann."
     },
     {
      "k": "D",
      "txt": "einen Termin für ein Vorstellungsgespräch."
     },
     {
      "k": "E",
      "txt": "den Stephansdom besichtigt."
     },
     {
      "k": "F",
      "txt": "ist sehr nett."
     }
    ],
    "items": [
     {
      "q": "1. Morgen habe ich",
      "ans": "D"
     },
     {
      "q": "2. Meine Vermieterin",
      "ans": "F"
     },
     {
      "q": "3. Sie hat mir schon",
      "ans": "A"
     },
     {
      "q": "4. Heute habe ich im Zentrum",
      "ans": "E"
     },
     {
      "q": "5. Ich hoffe, dass ich",
      "ans": "C"
     },
     {
      "q": "6. Bei der Bank muss ich noch",
      "ans": "B"
     }
    ],
    "solutionText": "ÜB 2c: 1D · 2F · 3A · 4E · 5C · 6B."
   },
   {
    "id": "ub_3a",
    "source": "ÜB",
    "badge": "ÜB 3a",
    "title": "Beim Vorstellungsgespräch: Arbeitgeber (A) oder Bewerberin (B)?",
    "images": [
     {
      "src": "assets/kap5/ub_3a_bewerberin.webp",
      "caption": "Bewerberin (B)",
      "size": "sm"
     },
     {
      "src": "assets/kap5/ub_3a_arbeitgeber.webp",
      "caption": "Arbeitgeber (A)",
      "size": "sm"
     }
    ],
    "instruction": "Was sagt der Arbeitgeber (A), was sagt die Bewerberin (B)? Kreuzen Sie für die Sätze 1–12 an.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "A · Arbeitgeber",
     "B · Bewerberin"
    ],
    "rows": [
     {
      "label": "1. Die Arbeit macht mir viel Spaß.",
      "ans": "B · Bewerberin"
     },
     {
      "label": "2. Ja, sehr gerne. Um wie viel Uhr soll ich kommen?",
      "ans": "B · Bewerberin"
     },
     {
      "label": "3. Haben Sie schon Erfahrung in diesem Bereich?",
      "ans": "A · Arbeitgeber"
     },
     {
      "label": "4. Wie ist das mit der Kleidung?",
      "ans": "B · Bewerberin"
     },
     {
      "label": "5. Wir zahlen pro Stunde 14,50 €.",
      "ans": "A · Arbeitgeber"
     },
     {
      "label": "6. Warum möchten Sie hier arbeiten?",
      "ans": "A · Arbeitgeber"
     },
     {
      "label": "7. Darf ich fragen, wie es mit der Bezahlung ist?",
      "ans": "B · Bewerberin"
     },
     {
      "label": "8. Wie oft können Sie denn bei uns arbeiten?",
      "ans": "A · Arbeitgeber"
     },
     {
      "label": "9. Können Sie nächsten Donnerstag einen Tag zur Probe arbeiten?",
      "ans": "A · Arbeitgeber"
     },
     {
      "label": "10. Ich habe schon in zwei Restaurants gearbeitet.",
      "ans": "B · Bewerberin"
     },
     {
      "label": "11. Ich bin flexibel. Ich arbeite gerne drei bis vier Mal in der Woche.",
      "ans": "B · Bewerberin"
     },
     {
      "label": "12. Hier tragen alle ein Hemd, eine Bluse oder ein T-Shirt. Wir haben da keine Regeln.",
      "ans": "A · Arbeitgeber"
     }
    ],
    "solutionText": "ÜB 3a: A (Arbeitgeber): 3, 5, 6, 8, 9, 12 · B (Bewerberin): 1, 2, 4, 7, 10, 11."
   },
   {
    "id": "ub_3b",
    "source": "ÜB",
    "badge": "ÜB 3b",
    "title": "Welche Fragen und Antworten aus 3a gehören zusammen?",
    "instruction": "Ordnen Sie den Fragen aus 3a jeweils die passende Antwort-Nummer zu (6 + 1 als Beispiel).",
    "exampleLine": "Frage 6 (Warum möchten Sie hier arbeiten?) + Antwort 1 (Die Arbeit macht mir viel Spaß.)",
    "type": "book-pair-2col",
    "items": [
     {
      "pre": "Frage 9 (Probearbeiten?) + Antwort ",
      "post": "",
      "ans": "2"
     },
     {
      "pre": "Frage 3 (Erfahrung?) + Antwort ",
      "post": "",
      "ans": "10"
     },
     {
      "pre": "Frage 4 (Kleidung?) + Antwort ",
      "post": "",
      "ans": "12"
     },
     {
      "pre": "Frage 7 (Bezahlung?) + Antwort ",
      "post": "",
      "ans": "5"
     },
     {
      "pre": "Frage 8 (Wie oft arbeiten?) + Antwort ",
      "post": "",
      "ans": "11"
     }
    ],
    "solutionText": "ÜB 3b: 6+1 (Beispiel) · 9+2 · 3+10 · 4+12 · 7+5 · 8+11."
   },
   {
    "id": "ub_3c",
    "source": "ÜB",
    "badge": "ÜB 3c",
    "title": "Fragen beim Vorstellungsgespräch ergänzen",
    "instruction": "Ergänzen Sie die sechs Fragen mit den Wörtern aus dem Wortkasten.",
    "type": "cloze",
    "wordBank": [
     "Unterlagen",
     "Bezahlung",
     "Teilzeit",
     "bewerben",
     "Kenntnisse",
     "Erfahrung"
    ],
    "items": [
     {
      "pre": "1. Warum ",
      "post": " Sie sich bei uns?",
      "ans": "bewerben"
     },
     {
      "pre": "2. Haben Sie schon ",
      "post": " als Verkäufer?",
      "ans": "Erfahrung"
     },
     {
      "pre": "3. Welche Fremdsprachen-",
      "post": " haben Sie?",
      "ans": "Kenntnisse"
     },
     {
      "pre": "4. Haben Sie Ihre ",
      "post": " dabei?",
      "ans": "Unterlagen"
     },
     {
      "pre": "5. Können Sie jeden Tag acht Stunden arbeiten oder geht bei Ihnen nur ",
      "post": "?",
      "ans": "Teilzeit"
     },
     {
      "pre": "6. Kommen wir zum Thema „Geld“. An welche ",
      "post": " denken Sie?",
      "ans": "Bezahlung"
     }
    ],
    "solutionText": "ÜB 3c: 1. bewerben · 2. Erfahrung · 3. Kenntnisse · 4. Unterlagen · 5. Teilzeit · 6. Bezahlung."
   },
   {
    "id": "ub_4a",
    "source": "ÜB",
    "badge": "ÜB 4a",
    "title": "Der neue Job im Café: Sätze ergänzen",
    "grammarId": "g_adj_best",
    "sideImg": {
     "src": "assets/kap5/ub_4a_kuchen.webp",
     "caption": "Der berühmte Schokokuchen (ÜB 4a)"
    },
    "instruction": "Ergänzen Sie die Ausdrücke aus dem Wortkasten in den Text (Lücke 1 „den neuen Job“ als Beispiel).",
    "type": "book-flow",
    "exampleLine": "(1) den neuen Job",
    "wordBank": [
     "den berühmten Schokokuchen",
     "den bekannten Koch",
     "der ganzen Welt",
     "Die netten Kollegen",
     "Die richtige Kleidung",
     "das weiße Hemd"
    ],
    "flowParts": [
     "Ich freue mich schon auf (1) den neuen Job im Café. (2) ",
     {
      "blank": 0,
      "num": "(2)"
     },
     " habe ich schon kennengelernt, sie sind alle sehr sympathisch. Nur (3) ",
     {
      "blank": 1,
      "num": "(3)"
     },
     " kenne ich noch nicht, da bin ich gespannt. Hoffentlich ist er nett. Alle sagen, dass das Essen sehr gut ist. Die Kuchen sind besonders lecker. Ich hoffe, dass ich (4) ",
     {
      "blank": 2,
      "num": "(4)"
     },
     " auch bald probieren kann. Zum Glück muss ich nichts mehr einkaufen: (5) ",
     {
      "blank": 3,
      "num": "(5)"
     },
     " für die Arbeit habe ich schon und (6) ",
     {
      "blank": 4,
      "num": "(6)"
     },
     " ist frisch gewaschen. In das Café kommen Gäste aus (7) ",
     {
      "blank": 5,
      "num": "(7)"
     },
     "."
    ],
    "items": [
     {
      "ans": "Die netten Kollegen"
     },
     {
      "ans": "den bekannten Koch"
     },
     {
      "ans": "den berühmten Schokokuchen"
     },
     {
      "ans": "Die richtige Kleidung",
      "alt": [
       "Das weiße Hemd"
      ]
     },
     {
      "ans": "das weiße Hemd",
      "alt": [
       "die richtige Kleidung"
      ]
     },
     {
      "ans": "der ganzen Welt"
     }
    ],
    "solutionText": "ÜB 4a: 1. den neuen Job · 2. Die netten Kollegen · 3. den bekannten Koch · 4. den berühmten Schokokuchen · 5. Die richtige Kleidung (das weiße Hemd) · 6. das weiße Hemd (die richtige Kleidung) · 7. der ganzen Welt."
   },
   {
    "id": "ub_4b",
    "source": "ÜB",
    "badge": "ÜB 4b",
    "title": "Rostock: Das Gegenteil mit bestimmtem Artikel notieren",
    "grammarId": "g_adj_best",
    "sideImg": {
     "src": "assets/kap5/ub_4b_rostock.webp",
     "caption": "Rostock am Hafen (ÜB 4b)"
    },
    "instruction": "Notieren Sie jeweils das passende Gegenteil der durchgestrichenen Adjektive in der richtigen Endung (-e oder -en).",
    "type": "book-flow",
    "exampleLine": "1. zum neuen → zum alten Hafen",
    "flowParts": [
     "Jetzt bin ich seit einer Woche endlich in Rostock. Ich gehe gern zum (1) alten Hafen und sehe die (kleinen →) (2) ",
     {
      "blank": 0,
      "num": "(2)"
     },
     " Schiffe. Heute Abend gehe ich mit einer Kollegin in das (schlechte →) (3) ",
     {
      "blank": 1,
      "num": "(3)"
     },
     " Restaurant am Hafen. Da gibt es die (unbekannten →) (4) ",
     {
      "blank": 2,
      "num": "(4)"
     },
     " Fischspezialitäten. Ich glaube, ich nehme den (großen →) (5) ",
     {
      "blank": 3,
      "num": "(5)"
     },
     " Fischteller. Und meine Kollegin hofft, dass der (unfreundliche →) (6) ",
     {
      "blank": 4,
      "num": "(6)"
     },
     " Kellner wieder da ist. Und dann trinken wir im (hässlichen →) (7) ",
     {
      "blank": 5,
      "num": "(7)"
     },
     " Restaurant noch eine Limonade. Sie machen sie dort selbst: sehr lecker!"
    ],
    "items": [
     {
      "ans": "großen"
     },
     {
      "ans": "gute",
      "alt": [
       "tolle",
       "leckere",
       "schöne"
      ]
     },
     {
      "ans": "bekannten",
      "alt": [
       "berühmten"
      ]
     },
     {
      "ans": "kleinen"
     },
     {
      "ans": "freundliche",
      "alt": [
       "nette",
       "sympathische"
      ]
     },
     {
      "ans": "schönen",
      "alt": [
       "netten",
       "gemütlichen"
      ]
     }
    ],
    "solutionText": "ÜB 4b: 1. alten · 2. großen · 3. gute/tolle/leckere · 4. bekannten/berühmten · 5. kleinen · 6. freundliche/nette/sympathische · 7. schönen/netten."
   },
   {
    "id": "ub_4c",
    "source": "ÜB",
    "badge": "ÜB 4c",
    "title": "Rostock-Tipps: Welches Adjektiv ist richtig?",
    "grammarId": "g_adj_best",
    "stimulusHtml": "<div class=\"note-box\"><strong>Merke (Adjektivendungen):</strong> Nach dem bestimmten Artikel gibt es nur <em>-e</em> und <em>-en</em>. Im Dativ haben Adjektive immer die Endung <em>-en</em>.</div>",
    "instruction": "Wählen Sie jeweils die richtige Adjektivform (-e oder -en) aus.",
    "type": "book-inline-choice",
    "dialogueLines": [
     {
      "sp": "1.",
      "parts": [
       "Die ",
       {
        "pick": 0,
        "opts": [
         "schöne",
         "schönen"
        ]
       },
       " Altstadt von Rostock liegt nahe beim ",
       {
        "pick": 1,
        "opts": [
         "interessante",
         "interessanten"
        ]
       },
       " Stadthafen."
      ]
     },
     {
      "sp": "2.",
      "parts": [
       "Im Zentrum ist der ",
       {
        "pick": 2,
        "opts": [
         "neue",
         "neuen"
        ]
       },
       " Markt."
      ]
     },
     {
      "sp": "3.",
      "parts": [
       "Besuchen Sie auch die ",
       {
        "pick": 3,
        "opts": [
         "bekannte",
         "bekannten"
        ]
       },
       " Kirche Sankt Marien."
      ]
     },
     {
      "sp": "4.",
      "parts": [
       "Im ",
       {
        "pick": 4,
        "opts": [
         "historische",
         "historischen"
        ]
       },
       " Museum finden Sie Informationen zur Geschichte von Rostock."
      ]
     },
     {
      "sp": "5.",
      "parts": [
       "Die ",
       {
        "pick": 5,
        "opts": [
         "gemütliche",
         "gemütlichen"
        ]
       },
       " Lokale am Stadthafen laden zu einer Pause ein."
      ]
     },
     {
      "sp": "6.",
      "parts": [
       "Möchten Sie shoppen gehen? In den ",
       {
        "pick": 6,
        "opts": [
         "schöne",
         "schönen"
        ]
       },
       " Geschäften in der Kröpeliner Straße finden Sie alles."
      ]
     }
    ],
    "items": [
     {
      "ans": "schöne"
     },
     {
      "ans": "interessanten"
     },
     {
      "ans": "neue"
     },
     {
      "ans": "bekannte"
     },
     {
      "ans": "historischen"
     },
     {
      "ans": "gemütlichen"
     },
     {
      "ans": "schönen"
     }
    ],
    "solutionText": "ÜB 4c: 1. schöne (Nom. fem.); interessanten (Dat. mask.: beim = bei dem) · 2. neue (Nom. mask.) · 3. bekannte (Akk. fem.) · 4. historischen (Dat. neutr.: im = in dem) · 5. gemütlichen (Nom. Pl.) · 6. schönen (Dat. Pl.)."
   },
   {
    "id": "ub_4d",
    "source": "ÜB",
    "badge": "ÜB 4d",
    "title": "In der Uni: Adjektivendungen ergänzen",
    "grammarId": "g_adj_best",
    "images": [
     {
      "src": "assets/kap5/ub_4d_uni.webp",
      "caption": "ÜB 4d · Gespräch im Hörsaal",
      "size": "lg"
     }
    ],
    "instruction": "Ergänzen Sie die Endungen (-e oder -en) in den vier kurzen Uni-Gesprächen.",
    "type": "book-dialogue",
    "wordBank": [
     "e",
     "en"
    ],
    "dialogueCols": [
     {
      "lines": [
       {
        "sp": "1. ○",
        "parts": [
         "Entschuldige, kannst du mir mal den rot",
         {
          "blank": 0,
          "num": "(1a)",
          "cls": "tiny"
         },
         " Stift da geben?"
        ]
       },
       {
        "sp": "1. ●",
        "parts": [
         "Klar, hier. Brauchst du auch den blau",
         {
          "blank": 1,
          "num": "(1b)",
          "cls": "tiny"
         },
         " Stift?"
        ]
       },
       {
        "sp": "2. ○",
        "parts": [
         "Ist das das aktuell",
         {
          "blank": 2,
          "num": "(2a)",
          "cls": "tiny"
         },
         " Kinoprogramm?"
        ]
       },
       {
        "sp": "2. ●",
        "parts": [
         "Ja, hast du schon den neu",
         {
          "blank": 3,
          "num": "(2b)",
          "cls": "tiny"
         },
         " Film von Fatih Akin gesehen?"
        ]
       },
       {
        "sp": "3. ○",
        "parts": [
         "Und, bist du mit dem neu",
         {
          "blank": 4,
          "num": "(3a)",
          "cls": "tiny"
         },
         " Fahrrad gekommen?"
        ]
       },
       {
        "sp": "3. ●",
        "parts": [
         "Nein, das ist schon kaputt. Ich bin mit dem alt",
         {
          "blank": 5,
          "num": "(3b)",
          "cls": "tiny"
         },
         " Fahrrad hier."
        ]
       },
       {
        "sp": "4. ○",
        "parts": [
         "Oh Mann. Ich verstehe die lang",
         {
          "blank": 6,
          "num": "(4a)",
          "cls": "tiny"
         },
         " Sätze vom Professor nicht. Und die schwer",
         {
          "blank": 7,
          "num": "(4b)",
          "cls": "tiny"
         },
         " Beispiele helfen mir auch nicht."
        ]
       },
       {
        "sp": "4. ●",
        "parts": [
         "Ja, das war bei mir früher auch so. Aber jetzt habe ich das Buch hier. Toll an dem Buch sind die einfach",
         {
          "blank": 8,
          "num": "(4c)",
          "cls": "tiny"
         },
         " Erklärungen und die schön",
         {
          "blank": 9,
          "num": "(4d)",
          "cls": "tiny"
         },
         " Beispiele."
        ]
       }
      ]
     }
    ],
    "items": [
     {
      "ans": "en"
     },
     {
      "ans": "en"
     },
     {
      "ans": "e"
     },
     {
      "ans": "en"
     },
     {
      "ans": "en"
     },
     {
      "ans": "en"
     },
     {
      "ans": "en"
     },
     {
      "ans": "en"
     },
     {
      "ans": "en"
     },
     {
      "ans": "en"
     }
    ],
    "solutionText": "ÜB 4d: 1. roten; blauen (Akk. mask.) · 2. aktuelle (Nom. neutr.); neuen (Akk. mask.) · 3. neuen; alten (Dat. neutr.) · 4. langen; schweren; einfachen; schönen (alle Plural!)."
   },
   {
    "id": "ub_4e",
    "source": "ÜB",
    "badge": "ÜB 4e",
    "title": "Tines Traum-Stadt: Artikel + Adjektiv + Nomen ergänzen",
    "grammarId": "g_adj_best",
    "sideImg": {
     "src": "assets/kap5/ub_4e_traumstadt.webp",
     "caption": "Tines Traum-Stadt (ÜB 4e)"
    },
    "instruction": "Ergänzen Sie die Sätze 2–7 mit dem bestimmten Artikel und der richtigen Adjektivendung (Satz 1 als Beispiel).",
    "exampleLine": "1. Am liebsten geht sie im Sommer in den schönen Park. (der Park, schön)",
    "type": "cloze",
    "items": [
     {
      "pre": "2. In ihrem Lieblingscafé trinkt sie immer ",
      "post": ". (der Tee, gleich)",
      "ans": "den gleichen Tee"
     },
     {
      "pre": "3. Am Morgen frühstückt sie immer am (an + dem) ",
      "post": ". (das Meer, blau)",
      "ans": "blauen Meer"
     },
     {
      "pre": "4. Wenn sie mittags Hunger hat, geht sie zum (zu + dem) ",
      "post": ". (der Markt, bekannt)",
      "ans": "bekannten Markt"
     },
     {
      "pre": "5. Dort isst sie besonders gerne ",
      "post": ". (die Nudeln, lecker)",
      "ans": "die leckeren Nudeln"
     },
     {
      "pre": "6. Am Nachmittag will sie noch eine Stadtrundfahrt mit ",
      "post": " machen. (der Bus, alt)",
      "ans": "dem alten Bus"
     },
     {
      "pre": "7. Am Abend isst sie oft in ",
      "post": ". (die Pizzeria, neu)",
      "ans": "der neuen Pizzeria"
     }
    ],
    "solutionText": "ÜB 4e: 2. den gleichen Tee (Akk. mask.) · 3. blauen Meer (am = an dem, Dat. neutr.) · 4. bekannten Markt (zum = zu dem, Dat. mask.) · 5. die leckeren Nudeln (Akk. Pl.) · 6. dem alten Bus (mit + Dat. mask.) · 7. der neuen Pizzeria (in + Dat. fem.)."
   },
   {
    "id": "ub_4f",
    "source": "ÜB",
    "badge": "ÜB 4f",
    "title": "Und Ihre (Traum-)Stadt? Fünf eigene Sätze schreiben",
    "grammarId": "g_adj_best",
    "instruction": "Was machen Sie in Ihrer (Traum-)Stadt? Schreiben Sie fünf Sätze wie in ÜB 4e.",
    "type": "writing",
    "promptText": "1. Am liebsten gehe ich in den großen Park.\n2. Im kleinen Café trinke ich immer ...\n3. ...",
    "solutionText": "ÜB 4f Beispiel: 1. Am Morgen gehe ich gern in die kleine Bäckerei. · 2. Am Nachmittag treffe ich Freunde im gemütlichen Café. · 3. Am Wochenende fahre ich mit der neuen Straßenbahn ins Zentrum."
   }
  ]
 },
 {
  "id": "mod3",
  "short": "3. Bank, Behörde, Polizei & Bitten",
  "title": "Modul 3 · Das muss ich erledigen & Höflich bitten (KB S. 56–57 · ÜB S. 135–137)",
  "sub": "Gespräche in Bank, Behörde & Polizei, Präpositionen mit/ohne & Konjunktiv II „könnte“ inkl. Phonetik",
  "tasks": [
   {
    "id": "kb_5a",
    "source": "KB",
    "badge": "KB 5a",
    "title": "In der Bank, bei der Behörde und bei der Polizei: Ausdrücke zuordnen",
    "images": [
     {
      "src": "assets/kap5/kb_5a_A.webp",
      "caption": "A · bei der Behörde",
      "size": "sm"
     },
     {
      "src": "assets/kap5/kb_5a_B.webp",
      "caption": "B · in der Bank",
      "size": "sm"
     },
     {
      "src": "assets/kap5/kb_5a_C.webp",
      "caption": "C · bei der Polizei",
      "size": "sm"
     }
    ],
    "instruction": "Was macht man bei der Behörde (A), in der Bank (B) und bei der Polizei (C)? Ordnen Sie jeden Ausdruck zu (es gibt teils mehrere Möglichkeiten).",
    "type": "choice",
    "items": [
     {
      "q": "1. einen Personalausweis beantragen",
      "opts": [
       "A · Behörde",
       "B · Bank",
       "C · Polizei"
      ],
      "ans": "A · Behörde"
     },
     {
      "q": "2. den Pass verlängern",
      "opts": [
       "A · Behörde",
       "B · Bank",
       "C · Polizei"
      ],
      "ans": "A · Behörde"
     },
     {
      "q": "3. Dokumente für die Einbürgerung abgeben",
      "opts": [
       "A · Behörde",
       "B · Bank",
       "C · Polizei"
      ],
      "ans": "A · Behörde"
     },
     {
      "q": "4. ein Konto eröffnen / einen Kredit beantragen / einen Vertrag unterschreiben",
      "opts": [
       "A · Behörde",
       "B · Bank",
       "C · Polizei"
      ],
      "ans": "B · Bank"
     },
     {
      "q": "5. einen Betrag überweisen",
      "opts": [
       "A · Behörde",
       "B · Bank",
       "C · Polizei"
      ],
      "ans": "B · Bank"
     },
     {
      "q": "6. melden, dass man die Geldbörse verloren hat",
      "opts": [
       "A · Behörde",
       "B · Bank",
       "C · Polizei"
      ],
      "ans": "C · Polizei"
     },
     {
      "q": "7. einen Diebstahl melden",
      "opts": [
       "C · Polizei (und B · Bank bei Karte)",
       "A · Behörde",
       "nur B · Bank"
      ],
      "ans": "C · Polizei (und B · Bank bei Karte)"
     },
     {
      "q": "8. den Führerschein abholen",
      "opts": [
       "A · Behörde oder C · Polizei",
       "nur B · Bank"
      ],
      "ans": "A · Behörde oder C · Polizei"
     },
     {
      "q": "9. die Papiere zeigen",
      "opts": [
       "A, B und C (überall)",
       "nur B · Bank"
      ],
      "ans": "A, B und C (überall)"
     }
    ],
    "solutionText": "KB 5a: A (Behörde): Personalausweis beantragen, Papiere zeigen, Führerschein abholen, Pass verlängern, Dokumente für Einbürgerung abgeben · B (Bank): Betrag überweisen, Papiere zeigen, Konto eröffnen, Kredit beantragen, Vertrag unterschreiben, Diebstahl melden (Karte sperren) · C (Polizei): melden, dass Geldbörse verloren, Papiere zeigen, Führerschein abholen, Diebstahl melden."
   },
   {
    "id": "kb_5b",
    "source": "KB",
    "badge": "KB 5b · 🎧 1.45–1.47",
    "title": "Drei Gespräche hören: Was ist jeweils das Problem / Anliegen?",
    "stimulusHtml": "",
    "instruction": "Hören Sie die drei Gespräche (1.45–1.47) und wählen Sie die passende Beschreibung der Situation.",
    "type": "choice",
    "items": [
     {
      "q": "Gespräch A (Track 1.45 · Behörde):",
      "opts": [
       "Frau Nowak beantragt einen neuen Pass (Formular, Foto, 75,90 € in ca. einer Woche).",
       "Frau Nowak möchte ein Konto eröffnen.",
       "Frau Nowak hat ihren Pass verloren und ist bei der Polizei."
      ],
      "ans": "Frau Nowak beantragt einen neuen Pass (Formular, Foto, 75,90 € in ca. einer Woche)."
     },
     {
      "q": "Gespräch B (Track 1.46 · Bank):",
      "opts": [
       "Herr Varga hat die PIN dreimal falsch eingetippt; der Automat hat die Bankkarte behalten.",
       "Herr Varga möchte einen Kredit über 10.000 Euro beantragen.",
       "Herr Varga möchte eine Überweisung machen."
      ],
      "ans": "Herr Varga hat die PIN dreimal falsch eingetippt; der Automat hat die Bankkarte behalten."
     },
     {
      "q": "Gespräch C (Track 1.47 · Polizei):",
      "opts": [
       "Herr Ziegler meldet einen Diebstahl: Jemand hat ihm an der U1 am Karlsplatz die Geldbörse gestohlen.",
       "Herr Ziegler möchte seinen neuen Führerschein abholen.",
       "Herr Ziegler fragt nach dem Weg zum Karlsplatz."
      ],
      "ans": "Herr Ziegler meldet einen Diebstahl: Jemand hat ihm an der U1 am Karlsplatz die Geldbörse gestohlen."
     }
    ],
    "solutionText": "KB 5b: A (Behörde): Frau Nowak beantragt einen neuen Pass. · B (Bank): Der Automat hat Herrn Vargas Bankkarte nach dreimal falscher PIN einbehalten. · C (Polizei): Herr Ziegler meldet den Diebstahl seiner Geldbörse.",
    "audioIds": [
     "kb_1_45",
     "kb_1_46",
     "kb_1_47"
    ]
   },
   {
    "id": "kb_5c",
    "source": "KB",
    "badge": "KB 5c · 🎧 1.45–1.47",
    "title": "Gespräche noch einmal hören: Welcher Satz passt?",
    "stimulusHtml": "",
    "instruction": "Hören Sie die Gespräche noch einmal und kreuzen Sie jeweils den richtigen Satz an.",
    "type": "choice",
    "items": [
     {
      "q": "Gespräch A (Behörde):",
      "opts": [
       "1. Frau Nowak ist ohne Foto zur Behörde gegangen.",
       "2. Frau Nowak bekommt ihren Pass in einer Woche."
      ],
      "ans": "2. Frau Nowak bekommt ihren Pass in einer Woche."
     },
     {
      "q": "Gespräch B (Bank):",
      "opts": [
       "3. Herr Varga möchte Geld zur Bank bringen.",
       "4. Herr Varga kann morgen seine Bankkarte abholen."
      ],
      "ans": "4. Herr Varga kann morgen seine Bankkarte abholen."
     },
     {
      "q": "Gespräch C (Polizei):",
      "opts": [
       "5. Herr Ziegler ist mit der U-Bahn zum Karlsplatz gefahren.",
       "6. Herr Ziegler zeigt der Polizistin seinen Ausweis."
      ],
      "ans": "5. Herr Ziegler ist mit der U-Bahn zum Karlsplatz gefahren."
     }
    ],
    "solutionText": "KB 5c: A2 (sie hat ein neues Foto dabei und wartet eine Woche) · B4 (ab 9:00 Uhr morgen abholen) · C5 (U1 Karlsplatz; sein Ausweis ist in der gestohlenen Geldbörse).",
    "audioIds": [
     "kb_1_45",
     "kb_1_46",
     "kb_1_47"
    ]
   },
   {
    "id": "kb_5d",
    "source": "KB",
    "badge": "KB 5d",
    "title": "Grammatik: Sätze mit „mit“ (+ Dativ) und „ohne“ (+ Akkusativ)",
    "grammarId": "g_mit_ohne",
    "instruction": "Bilden Sie die Sätze 2–5 mit „mit“ oder „ohne“ im richtigen Kasus (Satz 1 als Beispiel).",
    "exampleLine": "1. mein Führerschein → nicht Auto fahren: Ohne meinen Führerschein darf ich nicht Auto fahren.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. meine Bankkarte → kein Geld abheben: ",
      "post": " kann ich kein Geld abheben.",
      "ans": "Ohne meine Bankkarte"
     },
     {
      "pre": "3. eine Fahrkarte → U-Bahn fahren: ",
      "post": " kann man U-Bahn fahren.",
      "ans": "Mit einer Fahrkarte",
      "alt": [
       "Mit meiner Fahrkarte"
      ]
     },
     {
      "pre": "4. ein Konto → kein Geld überweisen: ",
      "post": " kann man kein Geld überweisen.",
      "ans": "Ohne ein Konto"
     },
     {
      "pre": "5. das Auto → zur Polizei fahren: ",
      "post": " kann man zur Polizei fahren.",
      "ans": "Mit dem Auto"
     }
    ],
    "solutionText": "KB 5d: 2. Ohne meine Bankkarte kann ich kein Geld abheben. · 3. Mit einer Fahrkarte kann man U-Bahn fahren. · 4. Ohne ein Konto kann man kein Geld überweisen. · 5. Mit dem Auto kann man zur Polizei fahren."
   },
   {
    "id": "kb_5e",
    "source": "KB",
    "badge": "KB 5e",
    "title": "Eigene Erfahrung: Bei Behörde, Bank oder Polizei",
    "instruction": "Wann waren Sie schon einmal bei einer Behörde, einer Bank oder bei der Polizei? Was haben Sie dort gemacht?",
    "type": "writing",
    "promptText": "Ich war mal bei der Behörde / Bank. Mein Visum war nicht mehr gültig und ...",
    "solutionText": "KB 5e Beispiel: Ich war letztes Jahr beim Einwohnermeldeamt. Ich bin umgezogen und musste meine neue Adresse anmelden. Ich habe meinen Pass und den Mietvertrag gezeigt."
   },
   {
    "id": "kb_6a",
    "source": "KB",
    "badge": "KB 6a",
    "title": "Lars braucht Hilfe: Bitten 1–3 den Bildern A–C zuordnen",
    "images": [
     {
      "src": "assets/kap5/kb_6a_lars.webp",
      "caption": "Lars telefoniert vor der Polizei",
      "size": "sm"
     },
     {
      "src": "assets/kap5/kb_6a_A.webp",
      "caption": "Bild A · Mitbewohner am Schreibtisch",
      "size": "sm"
     },
     {
      "src": "assets/kap5/kb_6a_B.webp",
      "caption": "Bild B · Mitarbeiter am Computer",
      "size": "sm"
     },
     {
      "src": "assets/kap5/kb_6a_C.webp",
      "caption": "Bild C · Freundin geht gerade raus",
      "size": "sm"
     }
    ],
    "instruction": "Welche Bitte von Lars passt zu welchem Bild (A, B, C)?",
    "type": "book-two-col",
    "options": [
     "1",
     "2",
     "3"
    ],
    "rightCol": [
     {
      "k": "1",
      "txt": "Kannst du mich bitte abholen?"
     },
     {
      "k": "2",
      "txt": "Könnten Sie bitte meine Karte sperren?"
     },
     {
      "k": "3",
      "txt": "Gib mir bitte die Nummer von meiner Kreditkarte."
     }
    ],
    "items": [
     {
      "q": "Bild A (Mitbewohner sucht Zettel am Schreibtisch)",
      "ans": "3"
     },
     {
      "q": "Bild B (Bank-Mitarbeiter mit Headset am PC)",
      "ans": "2"
     },
     {
      "q": "Bild C (Freundin greift gerade zum Autoschlüssel)",
      "ans": "1"
     }
    ],
    "solutionText": "KB 6a: A3 (Gib mir bitte die Nummer von meiner Kreditkarte.) · B2 (Könnten Sie bitte meine Karte sperren?) · C1 (Kannst du mich bitte abholen?)."
   },
   {
    "id": "kb_6b",
    "source": "KB",
    "badge": "KB 6b",
    "title": "Bitten vergleichen: Welche ist besonders höflich?",
    "redemittelId": "r_bitten",
    "grammarId": "g_koennte",
    "instruction": "Vergleichen Sie die drei Bitten aus 6a. Welche Bitte ist besonders höflich?",
    "type": "choice",
    "items": [
     {
      "q": "Welche Bitte aus 6a ist besonders höflich?",
      "opts": [
       "Bitte 2 („Könnten Sie bitte meine Karte sperren?“ — Konjunktiv II + Sie)",
       "Bitte 1 („Kannst du mich bitte abholen?“ — Präsens)",
       "Bitte 3 („Gib mir bitte die Nummer …“ — Imperativ)"
      ],
      "ans": "Bitte 2 („Könnten Sie bitte meine Karte sperren?“ — Konjunktiv II + Sie)"
     }
    ],
    "solutionText": "KB 6b: Bitte 2 ist besonders höflich (Konjunktiv II „Könnten Sie …?“). Bitte 1 („Kannst du …?“) ist höflicher als der Imperativ in Bitte 3 („Gib mir …“)."
   },
   {
    "id": "kb_6c",
    "source": "KB",
    "badge": "KB 6c",
    "title": "Um einen Gefallen bitten: Höfliche Bitten mit „könnte“ formulieren",
    "grammarId": "g_koennte",
    "redemittelId": "r_bitten",
    "instruction": "Notieren Sie zu jeder Situation eine höfliche Bitte mit „könnte“ und den Ausdrücken aus dem Wortkasten.",
    "type": "cloze",
    "wordBank": [
     "mich anrufen",
     "noch ein bisschen warten",
     "mit deinem Handy telefonieren",
     "mir Geld leihen",
     "etwas für mich ausdrucken"
    ],
    "items": [
     {
      "pre": "1. Sie haben Ihre Geldbörse vergessen. → ",
      "post": "",
      "ans": "Könntest du mir Geld leihen?",
      "alt": [
       "Könntest du mir bitte Geld leihen?",
       "Könnten Sie mir Geld leihen?",
       "Könnten Sie mir bitte Geld leihen?"
      ]
     },
     {
      "pre": "2. Ihr Handy ist weg. → ",
      "post": "",
      "ans": "Könntest du mich anrufen?",
      "alt": [
       "Könntest du mich bitte anrufen?",
       "Könnten Sie mich anrufen?",
       "Könnten Sie mich bitte anrufen?"
      ]
     },
     {
      "pre": "3. Ihr Drucker funktioniert nicht. → ",
      "post": "",
      "ans": "Könntest du etwas für mich ausdrucken?",
      "alt": [
       "Könntest du bitte etwas für mich ausdrucken?",
       "Könnten Sie etwas für mich ausdrucken?",
       "Könnten Sie bitte etwas für mich ausdrucken?"
      ]
     },
     {
      "pre": "4. Der Akku von Ihrem Handy ist leer. → ",
      "post": "",
      "ans": "Könnte ich mit deinem Handy telefonieren?",
      "alt": [
       "Könnte ich bitte mit deinem Handy telefonieren?",
       "Könnte ich mit Ihrem Handy telefonieren?",
       "Könnte ich bitte mit Ihrem Handy telefonieren?"
      ]
     },
     {
      "pre": "5. Ihre Freunde wollen schon gehen. → ",
      "post": "",
      "ans": "Könntet ihr noch ein bisschen warten?",
      "alt": [
       "Könntet ihr bitte noch ein bisschen warten?",
       "Könnten Sie noch ein bisschen warten?",
       "Könnten Sie bitte noch ein bisschen warten?"
      ]
     }
    ],
    "solutionText": "KB 6c: 1. Könntest du / Könnten Sie mir (bitte) Geld leihen? · 2. Könntest du / Könnten Sie mich (bitte) anrufen? · 3. Könntest du / Könnten Sie (bitte) etwas für mich ausdrucken? · 4. Könnte ich (bitte) mit deinem/Ihrem Handy telefonieren? · 5. Könntet ihr / Könnten Sie (bitte) noch ein bisschen warten?"
   },
   {
    "id": "kb_6d",
    "source": "KB",
    "badge": "KB 6d",
    "title": "Auf höfliche Bitten reagieren (Zustimmen & Ablehnen)",
    "redemittelId": "r_bitten",
    "instruction": "Schreiben Sie zu zwei Bitten aus 6c jeweils eine Zustimmung (👍) und eine höfliche Ablehnung (👎).",
    "type": "writing",
    "promptText": "Bitte: Könnte ich bitte mit deinem Handy telefonieren?\n👍 Ja, gern.\n👎 Tut mir leid, mein Akku ist leer.",
    "solutionText": "KB 6d Beispiele:\n• Könntest du mir bitte Geld leihen? — 👍 Ja, gern, wie viel brauchst du? / 👎 Tut mir leid, ich habe selbst kein Bargeld dabei.\n• Könntet ihr bitte noch ein bisschen warten? — 👍 Klar, kein Problem! / 👎 Schade, aber das geht nicht, weil mein Bus gleich fährt.",
    "videoId": "vid_13"
   },
   {
    "id": "kb_7a",
    "source": "KB",
    "badge": "KB 7a · 🎧 1.48",
    "title": "Phonetik: Freundlich oder unfreundlich gesprochen?",
    "audioId": "kb_1_48",
    "instruction": "Hören Sie Track 1.48 genau zu und markieren Sie, welche Bitten freundlich gesprochen sind und welche nicht.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "freundlich",
     "unfreundlich"
    ],
    "rows": [
     {
      "label": "1. Könnte ich mal telefonieren, bitte?",
      "ans": "freundlich"
     },
     {
      "label": "2. Könntest du mir bitte helfen?",
      "ans": "unfreundlich"
     },
     {
      "label": "3. Gib mir bitte kurz dein Buch.",
      "ans": "unfreundlich"
     },
     {
      "label": "4. Könnten Sie das bitte fertig machen?",
      "ans": "unfreundlich"
     },
     {
      "label": "5. Kannst du bitte die Musik ausmachen?",
      "ans": "unfreundlich"
     },
     {
      "label": "6. Könntet ihr bitte zu mir kommen?",
      "ans": "freundlich"
     }
    ],
    "solutionText": "KB 7a: Freundlich gesprochen sind nur die Bitten 1 und 6 (2–5 klingen trotz „bitte“/„könnte“ ungeduldig bzw. unfreundlich)."
   },
   {
    "id": "kb_7b",
    "source": "KB",
    "badge": "KB 7b · 🎧 1.49",
    "title": "Bitten freundlich nachsprechen",
    "audioId": "kb_1_49",
    "redemittelId": "r_bitten",
    "sideImg": {
     "src": "assets/kap5/kb_7b_klasse.webp",
     "caption": "KB 7b · Höfliche Bitten im Kurs"
    },
    "instruction": "Hören Sie jetzt alle Bitten freundlich und sprechen Sie nach.",
    "type": "writing",
    "promptText": "Notizen zur Betonung: ...",
    "solutionText": "KB 7b: Hören und nachsprechen (keine feste Lösung)."
   },
   {
    "id": "kb_7c",
    "source": "KB",
    "badge": "KB 7c",
    "title": "Die höflichen fünf Minuten",
    "redemittelId": "r_bitten",
    "sideImg": {
     "src": "assets/kap5/kb_7b_klasse.webp",
     "caption": "KB 7b · Höfliche Bitten im Kurs"
    },
    "instruction": "Die höflichen fünf Minuten. Wählen Sie eine Situation (im Unterricht, im Café, beim Essen mit Freunden …). Formulieren Sie sehr höfliche Bitten.",
    "type": "writing",
    "promptText": "Könntest du mir bitte einen Bleistift geben?\n...",
    "solutionText": "KB 7c Beispiele:\n• Im Unterricht: „Könnten Sie das bitte noch einmal erklären?“\n• Im Café: „Könnte ich bitte ein Glas Wasser und die Speisekarte haben?“\n• Mit Freunden: „Könntest du bitte ein Foto von uns machen?“"
   },
   {
    "id": "ub_5a",
    "source": "ÜB",
    "badge": "ÜB 5a",
    "title": "Warum geht man zur Bank? Aktivitäten zuordnen",
    "instruction": "Lesen Sie die Erklärungen 1–5 und ordnen Sie die passende Bank-Aktivität aus dem Wortkasten zu.",
    "type": "cloze",
    "wordBank": [
     "ein Konto eröffnen",
     "einen Kredit beantragen",
     "einen Vertrag unterschreiben",
     "Geld abheben",
     "Geld überweisen"
    ],
    "items": [
     {
      "pre": "1. Sie brauchen ein Konto für Ihren Lohn. → ",
      "post": "",
      "ans": "ein Konto eröffnen"
     },
     {
      "pre": "2. Sie schicken Geld an ein anderes Konto, zum Beispiel für eine Rechnung. → ",
      "post": "",
      "ans": "Geld überweisen"
     },
     {
      "pre": "3. Sie brauchen Bargeld von Ihrem Konto. → ",
      "post": "",
      "ans": "Geld abheben"
     },
     {
      "pre": "4. Sie brauchen mehr Geld. Sie haben nicht genug eigenes Geld für Ihre Pläne. → ",
      "post": "",
      "ans": "einen Kredit beantragen"
     },
     {
      "pre": "5. Für Ihren Kredit müssen Sie … → ",
      "post": "",
      "ans": "einen Vertrag unterschreiben"
     }
    ],
    "solutionText": "ÜB 5a: 1. ein Konto eröffnen · 2. Geld überweisen · 3. Geld abheben · 4. einen Kredit beantragen · 5. einen Vertrag unterschreiben."
   },
   {
    "id": "ub_5b",
    "source": "ÜB",
    "badge": "ÜB 5b · 🎧 1.41",
    "title": "Auf dem Amt: Dialog ergänzen & hören",
    "audioId": "ub_1_41",
    "instruction": "Hören Sie Track 1.41 (oder ergänzen Sie zuerst und hören Sie zur Kontrolle). Lücke 1 „Bitte“ ist als Beispiel vorgegeben.",
    "type": "book-dialogue",
    "exampleLine": "(1) Bitte",
    "wordBank": [
     "bezahlen",
     "brauchen",
     "Datum",
     "Foto",
     "prüfen",
     "kostet",
     "Ausweis",
     "Stimmen",
     "Tag",
     "Unterschrift",
     "wohne"
    ],
    "dialogueCols": [
     {
      "lines": [
       {
        "sp": "○",
        "parts": [
         "Guten Tag. (1) Bitte?"
        ]
       },
       {
        "sp": "●",
        "parts": [
         "Guten (2) ",
         {
          "blank": 0,
          "num": "(2)"
         },
         ", Schulz. Ich brauche einen neuen Personalausweis."
        ]
       },
       {
        "sp": "○",
        "parts": [
         "Haben Sie den alten (3) ",
         {
          "blank": 1,
          "num": "(3)"
         },
         " oder Ihren Pass dabei?"
        ]
       },
       {
        "sp": "●",
        "parts": [
         "Ja, hier ist mein Pass."
        ]
       },
       {
        "sp": "○",
        "parts": [
         "Und dann (4) ",
         {
          "blank": 2,
          "num": "(4)"
         },
         " wir noch ein Foto."
        ]
       },
       {
        "sp": "●",
        "parts": [
         "Das (5) ",
         {
          "blank": 3,
          "num": "(5)"
         },
         " hier ist ganz neu. Ich war letzte Woche beim Fotografen. Auf der Rückseite sehen Sie das (6) ",
         {
          "blank": 4,
          "num": "(6)"
         },
         "."
        ]
       },
       {
        "sp": "○",
        "parts": [
         "Gut. Jetzt muss ich noch Ihre Angaben (7) ",
         {
          "blank": 5,
          "num": "(7)"
         },
         ". Wie ist Ihre Adresse?"
        ]
       },
       {
        "sp": "●",
        "parts": [
         "Ich (8) ",
         {
          "blank": 6,
          "num": "(8)"
         },
         " hier in Nürnberg in der Karolinenstraße 12."
        ]
       },
       {
        "sp": "○",
        "parts": [
         "Ah ja, hier. (9) ",
         {
          "blank": 7,
          "num": "(9)"
         },
         " die alten Daten noch?"
        ]
       },
       {
        "sp": "●",
        "parts": [
         "Ja, es ist alles gleich geblieben. Wie viel (10) ",
         {
          "blank": 8,
          "num": "(10)"
         },
         " der Personalausweis denn?"
        ]
       },
       {
        "sp": "○",
        "parts": [
         "28,80 Euro. Bitte (11) ",
         {
          "blank": 9,
          "num": "(11)"
         },
         " Sie den Betrag gleich an der Kasse im Erdgeschoss. Gut, dann brauche ich hier noch Ihre (12) ",
         {
          "blank": 10,
          "num": "(12)"
         },
         "."
        ]
       }
      ]
     }
    ],
    "items": [
     {
      "ans": "Tag"
     },
     {
      "ans": "Ausweis"
     },
     {
      "ans": "brauchen"
     },
     {
      "ans": "Foto"
     },
     {
      "ans": "Datum"
     },
     {
      "ans": "prüfen"
     },
     {
      "ans": "wohne"
     },
     {
      "ans": "Stimmen"
     },
     {
      "ans": "kostet"
     },
     {
      "ans": "bezahlen"
     },
     {
      "ans": "Unterschrift"
     }
    ],
    "solutionText": "ÜB 5b: 1. Bitte · 2. Tag · 3. Ausweis · 4. brauchen · 5. Foto · 6. Datum · 7. prüfen · 8. wohne · 9. Stimmen · 10. kostet · 11. bezahlen · 12. Unterschrift."
   },
   {
    "id": "ub_5c",
    "source": "ÜB",
    "badge": "ÜB 5c",
    "title": "Bei der Polizei: Satzteile verbinden",
    "instruction": "Was passt zusammen? Ordnen Sie den Satzanfängen 1–5 die Enden A–E zu.",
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
      "txt": "weil der auch in der Geldbörse war."
     },
     {
      "k": "B",
      "txt": "alle wichtigen Angaben auf."
     },
     {
      "k": "C",
      "txt": "und ihm seine Geldbörse gestohlen."
     },
     {
      "k": "D",
      "txt": "weil er einen Diebstahl melden will."
     },
     {
      "k": "E",
      "txt": "dass es in der U-Bahn passiert ist."
     }
    ],
    "items": [
     {
      "q": "1. Herr Ziegler geht zur Polizei,",
      "ans": "D"
     },
     {
      "q": "2. Jemand hat an seiner Jacke gezogen",
      "ans": "C"
     },
     {
      "q": "3. Herr Ziegler hat keinen Ausweis,",
      "ans": "A"
     },
     {
      "q": "4. Er sagt der Polizistin,",
      "ans": "E"
     },
     {
      "q": "5. Die Polizistin schreibt",
      "ans": "B"
     }
    ],
    "solutionText": "ÜB 5c: 1D · 2C · 3A · 4E · 5B."
   },
   {
    "id": "ub_5d",
    "source": "ÜB",
    "badge": "ÜB 5d",
    "title": "mit oder ohne? Präposition und Artikelwort ergänzen",
    "grammarId": "g_mit_ohne",
    "instruction": "Ergänzen Sie in den Sätzen 2–6 die Präposition (mit/ohne) und das passende Artikelwort im richtigen Kasus (Satz 1 als Beispiel).",
    "exampleLine": "1. Der Führerschein ist weg. Ohne seinen (sein) Führerschein darf Lars nicht Auto fahren.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Er kann auch ",
      "post": " (seine) Geldbörse kein Ticket für die U-Bahn kaufen.",
      "ans": "ohne seine"
     },
     {
      "pre": "3. Lars braucht Hilfe. Er ruft ",
      "post": " (sein) Handy einen Freund an.",
      "ans": "mit seinem"
     },
     {
      "pre": "4. Valentina muss Geld verdienen. ",
      "post": " (ein) Job kann sie nicht studieren.",
      "ans": "Ohne einen"
     },
     {
      "pre": "5. Sie hat ein Vorstellungsgespräch ",
      "post": " (der) Chef von einem Restaurant.",
      "ans": "mit dem"
     },
     {
      "pre": "6. Valentina macht ",
      "post": " (ihr) Handy viele Fotos von Wien.",
      "ans": "mit ihrem"
     }
    ],
    "solutionText": "ÜB 5d: 2. ohne seine (Akk. fem.) · 3. mit seinem (Dat. neutr.) · 4. Ohne einen (Akk. mask.) · 5. mit dem (Dat. mask.) · 6. mit ihrem (Dat. neutr.)."
   },
   {
    "id": "ub_5e",
    "source": "ÜB",
    "badge": "ÜB 5e",
    "title": "Und Sie? mit oder ohne? Persönliche Sätze schreiben",
    "grammarId": "g_mit_ohne",
    "sideImg": {
     "src": "assets/kap5/ub_5e_lernen.webp",
     "caption": "Lernen mit Musik (ÜB 5e)"
    },
    "instruction": "Ergänzen Sie die Sätze 1–5 über sich selbst mit „mit“ oder „ohne“.",
    "type": "writing",
    "promptText": "1. Ich lerne nie ohne Musik.\n2. Ich gehe nie ... am Abend aus.\n3. Ich fahre nie ... in Urlaub.\n4. Ich ... nie ...\n5. Ich ... immer ...",
    "solutionText": "ÜB 5e Beispiele: 1. ohne Kaffee / mit dem Tablet · 2. ohne Geldbörse / mit Freunden · 3. ohne Pass / mit meiner Schwester · 4. Ich fahre nie ohne Helm Fahrrad. · 5. Ich schreibe immer mit dem Laptop Mails."
   },
   {
    "id": "ub_6a",
    "source": "ÜB",
    "badge": "ÜB 6a",
    "title": "Höfliche Bitten: Passende Form von „könnte“ ergänzen",
    "grammarId": "g_koennte",
    "instruction": "Ergänzen Sie in den Sätzen 2–6 die richtige Form von „könnte“ (Satz 1 als Beispiel).",
    "exampleLine": "1. Könnten Sie meine Bankkarte sperren?",
    "type": "cloze",
    "wordBank": [
     "Könnte",
     "Könntest",
     "Könntet",
     "Könnten"
    ],
    "items": [
     {
      "pre": "2. ",
      "post": " du für mich einkaufen?",
      "ans": "Könntest"
     },
     {
      "pre": "3. ",
      "post": " ihr mir helfen, bitte?",
      "ans": "Könntet"
     },
     {
      "pre": "4. ",
      "post": " ich bitte einen Kaffee haben?",
      "ans": "Könnte"
     },
     {
      "pre": "5. ",
      "post": " du mir die Tür aufmachen?",
      "ans": "Könntest"
     },
     {
      "pre": "6. ",
      "post": " wir uns später treffen?",
      "ans": "Könnten"
     }
    ],
    "solutionText": "ÜB 6a: 1. Könnten · 2. Könntest · 3. Könntet · 4. Könnte · 5. Könntest · 6. Könnten."
   },
   {
    "id": "ub_6b",
    "source": "ÜB",
    "badge": "ÜB 6b",
    "title": "Sagen Sie es höflicher: Bitten mit „könnte“ schreiben",
    "grammarId": "g_koennte",
    "redemittelId": "r_bitten",
    "stimulusHtml": "<div class=\"note-box\"><strong>Tipp:</strong> Bitten und Aufforderungen sind höflicher mit <em>„bitte“</em>: „Sprechen Sie <strong>bitte</strong> leise!“ / „Gibst du mir <strong>bitte</strong> das Buch?“</div>",
    "instruction": "Formen Sie die Aufforderungen 2–6 in höfliche Bitten mit „könnte“ und „bitte“ um (1 als Beispiel).",
    "exampleLine": "1. Helfen Sie mir! → Könnten Sie mir bitte helfen?",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Wiederhol das! → ",
      "post": "",
      "ans": "Könntest du das bitte wiederholen?"
     },
     {
      "pre": "3. Wartet auf mich! → ",
      "post": "",
      "ans": "Könntet ihr bitte auf mich warten?"
     },
     {
      "pre": "4. Bring Brot mit! → ",
      "post": "",
      "ans": "Könntest du bitte Brot mitbringen?"
     },
     {
      "pre": "5. Können Sie ins Büro kommen? → ",
      "post": "",
      "ans": "Könnten Sie bitte ins Büro kommen?",
      "alt": [
       "Könnten Sie ins Büro kommen?"
      ]
     },
     {
      "pre": "6. Hol mich bitte ab! → ",
      "post": "",
      "ans": "Könntest du mich bitte abholen?"
     }
    ],
    "solutionText": "ÜB 6b: 2. Könntest du das bitte wiederholen? · 3. Könntet ihr bitte auf mich warten? · 4. Könntest du bitte Brot mitbringen? · 5. Könnten Sie bitte ins Büro kommen? · 6. Könntest du mich bitte abholen?"
   },
   {
    "id": "ub_6c",
    "source": "ÜB",
    "badge": "ÜB 6c",
    "title": "Bildgeschichten A–C: Höfliche Bitten mit „könnte“ formulieren",
    "grammarId": "g_koennte",
    "redemittelId": "r_bitten",
    "images": [
     {
      "src": "assets/kap5/ub_6c_A.webp",
      "caption": "Bild A · krank auf dem Sofa",
      "size": "sm"
     },
     {
      "src": "assets/kap5/ub_6c_B.webp",
      "caption": "Bild B · Chaos & laute Musik",
      "size": "sm"
     },
     {
      "src": "assets/kap5/ub_6c_C.webp",
      "caption": "Bild C · im Büro (Chefin)",
      "size": "sm"
     }
    ],
    "instruction": "Was sagen die Personen auf den Bildern A, B und C? Schreiben Sie zu jedem Bild zwei höfliche Bitten mit „könnte“.",
    "type": "writing",
    "promptText": "A: Könntest du bitte in die Apotheke gehen? Könntest du mir bitte ...\nB: Könntet ihr bitte ...\nC: Könnten Sie bitte ...",
    "solutionText": "ÜB 6c Beispiele:\n• A: Könntest du bitte in die Apotheke gehen? Könntest du mir bitte einen Tee machen?\n• B: Könntet ihr bitte das Zimmer aufräumen? Könntet ihr bitte die Musik leiser machen?\n• C: Könnten Sie bitte in mein Büro kommen? Könnten Sie mir bitte die Unterlagen geben?"
   },
   {
    "id": "ub_6d",
    "source": "ÜB",
    "badge": "ÜB 6d",
    "title": "Partnerkarten A & B: Höfliche Bitten & Antworten",
    "redemittelId": "r_bitten",
    "images": [
     {
      "src": "assets/kap5/ub_6d_karten.webp",
      "caption": "ÜB 6d · Partnerkarten A & B",
      "size": "lg"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\"><strong>Redemittel:</strong> Hier, bitte! · Ja, gern! · Da ist … · Tut mir leid, ich … · Schade, aber das geht nicht, weil …</div>",
    "instruction": "Schreiben Sie passende Bitten und Reaktionen zu den Situationen auf den Karten A und B (1–6).",
    "type": "writing",
    "promptText": "1. A: Könnte ich bitte einen Bleistift haben? — B: Tut mir leid, ich habe keinen. Möchtest du einen Kuli?\n2. B: Könntest du bitte auf mich warten? — A: ...",
    "solutionText": "ÜB 6d Beispiele:\n• 2: Könntest du bitte auf mich warten? — Tut mir leid, ich habe einen Termin.\n• 3: Könntest du mir bitte einen Kaffee mitbringen? — Gern! Mit Zucker und Milch?\n• 4: Könntest du mir bitte das Brot geben? — Hier, bitte!\n• 5: Könntest du mir bitte mit dem Computer helfen? — Tut mir leid, ich bin morgen unterwegs.\n• 6: Könntest du bitte meinen Bericht lesen? — Schade, ich habe jetzt eine Besprechung, vielleicht später."
   },
   {
    "id": "ub_7a",
    "source": "ÜB",
    "badge": "ÜB 7a",
    "title": "Höflichkeitsstufen bewerten (unhöflich, höflich, sehr höflich)",
    "redemittelId": "r_bitten",
    "instruction": "Lesen Sie die Sätze 2–8 und bewerten Sie sie: unhöflich (☹️), höflich (🙂) oder sehr höflich (🙂🙂) (Satz 1 als Beispiel).",
    "exampleLine": "1. Gib mir den Schlüssel. → ☹️ unhöflich",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "☹️ unhöflich",
     "🙂 höflich",
     "🙂🙂 sehr höflich"
    ],
    "rows": [
     {
      "label": "2. Könntest du mir den Schlüssel geben?",
      "ans": "🙂🙂 sehr höflich"
     },
     {
      "label": "3. Den Schlüssel, bitte.",
      "ans": "☹️ unhöflich"
     },
     {
      "label": "4. Kann ich den Schlüssel haben?",
      "ans": "☹️ unhöflich"
     },
     {
      "label": "5. Bitte gib mir den Schlüssel.",
      "ans": "🙂 höflich"
     },
     {
      "label": "6. Könntest du mir bitte den Schlüssel geben?",
      "ans": "🙂🙂 sehr höflich"
     },
     {
      "label": "7. Ich brauche den Schlüssel.",
      "ans": "☹️ unhöflich"
     },
     {
      "label": "8. Kannst du mir den Schlüssel geben?",
      "ans": "🙂 höflich"
     }
    ],
    "solutionText": "ÜB 7a: 2. 🙂🙂 · 3. ☹️ · 4. ☹️ · 5. 🙂 · 6. 🙂🙂 · 7. ☹️ · 8. 🙂."
   },
   {
    "id": "ub_7b",
    "source": "ÜB",
    "badge": "ÜB 7b · 🎧 1.42",
    "title": "Phonetik: Welche Variante (a oder b) ist freundlich gesprochen?",
    "audioId": "ub_1_42",
    "stimulusHtml": "<div class=\"note-box\"><strong>Lerntipp:</strong> Hören Sie genau hin: Die Betonung ist oft wichtiger als die Wörter.</div>",
    "instruction": "Hören Sie jeden Satz zweimal (Track 1.42) und wählen Sie die freundlich gesprochene Variante (a oder b).",
    "type": "choice",
    "items": [
     {
      "q": "1. Können Sie mich morgen anrufen?",
      "opts": [
       "a",
       "b"
      ],
      "ans": "b"
     },
     {
      "q": "2. Bringen Sie mir bitte einen Tee.",
      "opts": [
       "a",
       "b"
      ],
      "ans": "a"
     },
     {
      "q": "3. Könnten Sie bitte draußen telefonieren?",
      "opts": [
       "a",
       "b"
      ],
      "ans": "b"
     },
     {
      "q": "4. Könnten Sie die Musik leiser machen?",
      "opts": [
       "a",
       "b"
      ],
      "ans": "b"
     }
    ],
    "solutionText": "ÜB 7b: 1b · 2a · 3b · 4b."
   },
   {
    "id": "ub_7c",
    "source": "ÜB",
    "badge": "ÜB 7c · 🎧 1.43",
    "title": "Phonetik: Freundliche Bitten nachsprechen",
    "audioId": "ub_1_43",
    "instruction": "Hören Sie die vier freundlichen Sätze (Track 1.43) und sprechen Sie sie mit freundlicher Betonung nach.",
    "type": "writing",
    "promptText": "Geübte Sätze (z. B. Melodie steigt freundlich am Satzende): ...",
    "solutionText": "ÜB 7c Tipp: Sprechen Sie alle 4 Sätze weich, ruhig und mit leicht steigender Intonation am Ende."
   }
  ]
 },
 {
  "id": "mod4",
  "short": "4. Rund um den Ring & Stadt",
  "title": "Modul 4 · Rund um den Ring & Eine Stadt beschreiben (KB S. 58–59 · ÜB S. 138)",
  "sub": "Stadtplan von Wien, Sehenswürdigkeiten, Radiosendung über Wien, Politik/Theater/Kunst & Blog über Bern",
  "tasks": [
   {
    "id": "kb_8a",
    "source": "KB",
    "badge": "KB 8a · 🎧 1.50",
    "title": "Stadt-Tour in Wien: Rund um den Ring",
    "audioId": "kb_1_50",
    "images": [
     {
      "src": "assets/kap5/kb_8a_stadtplan.webp",
      "caption": "KB 8a · Stadtplan Wien (Ringstraße)",
      "size": "lg"
     }
    ],
    "instruction": "Hören Sie das Gespräch (Track 1.50) und sehen Sie auf den Stadtplan. Wovon sprechen die beiden Frauen? Wo steigen sie ein und aus?",
    "type": "choice",
    "items": [
     {
      "q": "1. Wovon sprechen die beiden Frauen auf ihrer Tour mit der Straßenbahn?",
      "opts": [
       "Sie fahren den Ring entlang und sprechen über die Staatsoper, den Burggarten, die großen Museen/Museumsquartier, Heldenplatz und Volksgarten.",
       "Sie fahren mit dem Schiff auf der Donau.",
       "Sie besuchen nur den Stephansdom zu Fuß."
      ],
      "ans": "Sie fahren den Ring entlang und sprechen über die Staatsoper, den Burggarten, die großen Museen/Museumsquartier, Heldenplatz und Volksgarten."
     },
     {
      "q": "2. Wo steigen sie in die Straßenbahn ein und wo wieder aus?",
      "opts": [
       "Einsteigen bei der Staatsoper (Oper), aussteigen beim Parlament / Rathaus.",
       "Einsteigen beim Schottentor, aussteigen beim Stadtpark.",
       "Einsteigen beim Museumsquartier, aussteigen an der Universität."
      ],
      "ans": "Einsteigen bei der Staatsoper (Oper), aussteigen beim Parlament / Rathaus."
     }
    ],
    "solutionText": "KB 8a: Sie wollen mit der Straßenbahn zur Universität fahren und sprechen über die Ringstraße, Oper, Burggarten, Museumsquartier, Heldenplatz und Volksgarten (Clubdisco). Sie steigen bei der Wiener Staatsoper ein und fahren bis zum Parlament."
   },
   {
    "id": "kb_8b",
    "source": "KB",
    "badge": "KB 8b",
    "title": "Sehenswürdigkeiten A–D in Wien: Welcher Ort passt zu wem?",
    "images": [
     {
      "src": "assets/kap5/kb_8b_A.webp",
      "caption": "A · Burgtheater",
      "size": "sm"
     },
     {
      "src": "assets/kap5/kb_8b_B.webp",
      "caption": "B · Parlament",
      "size": "sm"
     },
     {
      "src": "assets/kap5/kb_8b_C.webp",
      "caption": "C · Volksgarten",
      "size": "sm"
     },
     {
      "src": "assets/kap5/kb_8b_D.webp",
      "caption": "D · Museumsquartier",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:12px;\">\n        <div class=\"bk-dlg-col\"><div class=\"bk-dlg-col-head\">A · Burgtheater</div><div>Das Burgtheater ist das wichtigste Theater in Österreich. Über 100 Schauspielerinnen und Schauspieler arbeiten hier, dazu kommen noch ca. 300 Angestellte in Verwaltung und Technik.</div></div>\n        <div class=\"bk-dlg-col\"><div class=\"bk-dlg-col-head\">B · Parlament</div><div>An der Ringstraße gibt es nicht nur Kunst und Kultur, hier macht man auch Politik. Das Rathaus steht direkt neben dem Parlament. Hier machen die Politiker neue Gesetze. (Theophil Hansen, 160 Jahre alt).</div></div>\n        <div class=\"bk-dlg-col\"><div class=\"bk-dlg-col-head\">C · Volksgarten</div><div>Ruhe und Entspannung finden Wiener und Touristen im Volksgarten. Im Sommer kann man in zwei Lokalen Pause machen. Fans von Kaiserin Sisi und Partygäste kommen gern (nachts: Volksgarten Clubdisco).</div></div>\n        <div class=\"bk-dlg-col\"><div class=\"bk-dlg-col-head\">D · Museumsquartier</div><div>Hinter den großen, alten Museen ist das Museumsquartier. Moderne Kunst finden Besucher im mumok und im Museum Leopold (viele Bilder von Egon Schiele und anderen österreichischen Malern).</div></div>\n      </div>",
    "instruction": "Lesen Sie die vier Texte A–D und ordnen Sie zu, welcher Ort für die Personen 1–5 interessant ist.",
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
      "txt": "Burgtheater"
     },
     {
      "k": "B",
      "txt": "Parlament"
     },
     {
      "k": "C",
      "txt": "Volksgarten (Park & Clubdisco)"
     },
     {
      "k": "D",
      "txt": "Museumsquartier (mumok & Museum Leopold)"
     }
    ],
    "items": [
     {
      "q": "1. Nadja geht am Ring spazieren und braucht eine Pause.",
      "ans": "C"
     },
     {
      "q": "2. Francisco möchte mehr über österreichische Künstler wissen.",
      "ans": "D"
     },
     {
      "q": "3. Aysu interessiert sich für Politik.",
      "ans": "B"
     },
     {
      "q": "4. Steffi möchte nachts ausgehen.",
      "ans": "C"
     },
     {
      "q": "5. Oscar und Claas sehen gerne Dramen und Komödien.",
      "ans": "A"
     }
    ],
    "solutionText": "KB 8b: 1 C (Volksgarten) · 2 D (Museumsquartier) · 3 B (Parlament) · 4 C (Volksgarten Clubdisco) · 5 A (Burgtheater)."
   },
   {
    "id": "kb_8c",
    "source": "KB",
    "badge": "KB 8c",
    "title": "Was wollen Sie in Wien sehen? Was finden Sie interessant?",
    "instruction": "Wählen Sie zwei Orte am Wiener Ring und begründen Sie kurz, warum sie Sie interessieren.",
    "type": "writing",
    "promptText": "In Wien möchte ich gern das Museumsquartier sehen, weil ich moderne Kunst und Bilder von Egon Schiele interessant finde ...",
    "solutionText": "KB 8c Beispiel: Ich möchte in Wien gern das Burgtheater besuchen und danach im Volksgarten eine Pause machen, weil ich Theater und ruhige Parks liebe."
   },
   {
    "id": "kb_9a",
    "source": "KB",
    "badge": "KB 9a · 🎧 1.51",
    "title": "Radiosendung: Was finden Mara und Filip an Wien gut / nicht so gut?",
    "audioId": "kb_1_51",
    "instruction": "Hören Sie die Radiosendung (Track 1.51) und ordnen Sie die Aussagen der Tabelle zu.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "findet gut",
     "findet nicht so gut"
    ],
    "rows": [
     {
      "label": "Mara · Das Leben, das gute Wasser, saubere Stadt & öffentlicher Verkehr (U-Bahn/Bus/Tram)",
      "ans": "findet gut"
     },
     {
      "label": "Mara · Zu viele Touristen, teure Mieten & schlechtes Winterwetter (Wind, Nebel)",
      "ans": "findet nicht so gut"
     },
     {
      "label": "Filip · Internationale Stadt (UNO) & gute Schulen für seine Kinder",
      "ans": "findet gut"
     },
     {
      "label": "Filip · Viele Leute sind unzufrieden und sehen die Dinge immer nur negativ",
      "ans": "findet nicht so gut"
     }
    ],
    "solutionText": "KB 9a:\n• Mara findet gut: das Leben, gutes Wasser, saubere Stadt, öffentliche Verkehrsmittel funktionieren gut. Nicht so gut: zu viele Touristen, teure Mieten, Winterwetter (Wind, Nebel).\n• Filip findet gut: internationale Stadt, gute Schulen. Nicht so gut: viele Leute sind unzufrieden / sehen Dinge negativ."
   },
   {
    "id": "kb_9b",
    "source": "KB",
    "badge": "KB 9b",
    "title": "Text über Ihre Stadt schreiben",
    "redemittelId": "r_stadt",
    "instruction": "Was finden Sie in Ihrer Stadt gut, was nicht so gut? Schreiben Sie einen kurzen Text über Ihre Stadt.",
    "type": "writing",
    "promptText": "Meine Stadt heißt ... Sie liegt im ... und ca. ... Menschen leben dort.\nMir ist wichtig, dass ...\nMir gefällt besonders, dass ...\nNicht so gut finde ich, dass ..., weil ...",
    "solutionText": "KB 9b Beispiel: Ich wohne in Hamburg im Norden von Deutschland. Etwa 1,8 Millionen Menschen leben hier. Mir gefällt besonders, dass die Stadt viel Wasser und schöne Parks hat. Weniger schön finde ich, dass es oft regnet und die Mieten sehr hoch sind."
   },
   {
    "id": "kb_9c",
    "source": "KB",
    "type": "writing",
    "badge": "KB 9c",
    "title": "Die eigene Stadt vorstellen",
    "redemittelId": "r_stadt",
    "instruction": "Hängen Sie Ihre Texte im Kursraum auf. Stellen Sie Ihre Stadt vor und zeigen Sie Fotos.",
    "promptText": "Stichwörter für die Präsentation: ...",
    "solutionText": "KB 9c: individuelle Lösung."
   },
   {
    "id": "kb_9d",
    "source": "KB",
    "type": "writing",
    "badge": "KB 9d",
    "title": "Über eine Stadt berichten",
    "redemittelId": "r_stadt",
    "instruction": "Wählen Sie einen Text aus 9c und notieren Sie die wichtigsten Informationen in Ihrer Sprache. Berichten Sie dann einem Freund / einer Freundin über die Stadt in Ihrer Sprache oder auf Deutsch.",
    "promptText": "Wichtige Informationen: ...",
    "solutionText": "KB 9d: individuelle Lösung."
   },
   {
    "id": "ub_8a",
    "source": "ÜB",
    "badge": "ÜB 8a",
    "title": "Wörter zu den Oberbegriffen Politik, Theater und Kunst ordnen",
    "instruction": "Ordnen Sie alle 12 Wörter dem passenden Oberbegriff zu: die Politik, das Theater oder die Kunst.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "die Politik",
     "das Theater",
     "die Kunst"
    ],
    "rows": [
     {
      "label": "das Parlament",
      "ans": "die Politik"
     },
     {
      "label": "das Rathaus",
      "ans": "die Politik"
     },
     {
      "label": "der Politiker / die Politikerin",
      "ans": "die Politik"
     },
     {
      "label": "das Gesetz",
      "ans": "die Politik"
     },
     {
      "label": "die Bühne",
      "ans": "das Theater"
     },
     {
      "label": "der Regisseur / die Regisseurin",
      "ans": "das Theater"
     },
     {
      "label": "der Schauspieler / die Schauspielerin",
      "ans": "das Theater"
     },
     {
      "label": "der Zuschauer / die Zuschauerin",
      "ans": "das Theater"
     },
     {
      "label": "das Bild",
      "ans": "die Kunst"
     },
     {
      "label": "der Maler / die Malerin",
      "ans": "die Kunst"
     },
     {
      "label": "die Ausstellung",
      "ans": "die Kunst"
     },
     {
      "label": "das Museum",
      "ans": "die Kunst"
     }
    ],
    "solutionText": "ÜB 8a: Politik: Parlament, Rathaus, Politiker/in, Gesetz · Theater: Bühne, Regisseur/in, Schauspieler/in, Zuschauer/in · Kunst: Bild, Maler/in, Ausstellung, Museum."
   },
   {
    "id": "ub_8b",
    "source": "ÜB",
    "badge": "ÜB 8b · 🎧 1.44",
    "title": "Eva und Hanan in Wien: Richtig oder falsch?",
    "audioId": "ub_1_44",
    "instruction": "Hören Sie das Gespräch (Track 1.44) und entscheiden Sie, ob die sechs Aussagen richtig oder falsch sind.",
    "type": "tf",
    "items": [
     {
      "q": "1. Eva und Hanan haben eine Reise nach Wien gemacht.",
      "ans": "richtig"
     },
     {
      "q": "2. Es war anstrengend, weil sie viel zu Fuß gegangen sind.",
      "ans": "richtig"
     },
     {
      "q": "3. Sie haben eine Ausstellung besucht.",
      "ans": "richtig"
     },
     {
      "q": "4. Der Freund von Eva kennt Clara Luzia.",
      "ans": "falsch"
     },
     {
      "q": "5. Eva findet die alten Gebäude in Wien schön.",
      "ans": "richtig"
     },
     {
      "q": "6. Evas Freund findet, dass Wien langweilig ist.",
      "ans": "falsch"
     }
    ],
    "solutionText": "ÜB 8b: 1 r · 2 r · 3 r (Egon Schiele im Museum Leopold) · 4 f („Von der habe ich noch nie gehört“) · 5 r · 6 f (er war positiv überrascht: es war total viel los)."
   },
   {
    "id": "ub_9",
    "source": "ÜB",
    "badge": "ÜB 9",
    "title": "Mein Blog über Bern: Themen den Zeilen zuordnen",
    "sideImg": {
     "src": "assets/kap5/ub_9_bern.webp",
     "caption": "Mein Blog: Bern (ÜB 9)"
    },
    "stimulusHtml": "<div class=\"note-box\" style=\"font-size:13px;line-height:1.55;\">\n        <strong>Zeile 1–2:</strong> Bern, Berne, Berna, Bärn – die Schweiz hat vier Landessprachen, die Stadt hat vier Namen.<br>\n        <strong>Zeile 2–5:</strong> Bern ist das Zentrum für die Verwaltung in der Schweiz. Das Parlament und die Regierung (der Bundesrat) arbeiten in Bern.<br>\n        <strong>Zeile 6–9:</strong> Bern ist nicht besonders groß, 140.000 Menschen leben in Bern. 75 % sind Schweizer Staatsbürger, das restliche Viertel hat eine andere Nationalität: die deutsche, die italienische, die spanische oder die portugiesische und viele, viele andere.<br>\n        <strong>Zeile 10–12:</strong> Die Altstadt mag ich gern. Es gibt viele schöne Ecken und Plätze, nicht nur den Zytglogge (Uhrturm), das Rathaus oder das Münster. Mir gefällt aber die Kornhausbrücke am besten.<br>\n        <strong>Zeile 13–15:</strong> Musikfans wie ich lieben das Gurtenfestival, wohl das schönste Festival in der Schweiz. Und natürlich liebe ich „Stiller Has“. Die Band singt ihre Lieder auf „Bärndütsch“.<br>\n        <strong>Zeile 15–18:</strong> Und noch mehr liebe ich die „Young Boys Bern“. 2018 und 2019 haben sie die Fußballmeisterschaft gewonnen. Ich habe alle Spiele hier in Bern gesehen, kein einziges habe ich verpasst.\n      </div>",
    "instruction": "Lesen Sie den Blog über Bern und notieren Sie zu jedem Thema die passenden Zeilennummern (z. B. 10–12).",
    "exampleLine": "Sprachen in der Schweiz: Zeile 1–2",
    "type": "cloze",
    "items": [
     {
      "pre": "Gebäude: Zeile ",
      "post": "",
      "ans": "10–12",
      "alt": [
       "10-12",
       "10 bis 12"
      ]
     },
     {
      "pre": "Sport: Zeile ",
      "post": "",
      "ans": "15–18",
      "alt": [
       "15-18",
       "15 bis 18"
      ]
     },
     {
      "pre": "Politik: Zeile ",
      "post": "",
      "ans": "2–5",
      "alt": [
       "2-5",
       "2 bis 5"
      ]
     },
     {
      "pre": "Musik: Zeile ",
      "post": "",
      "ans": "13–15",
      "alt": [
       "13-15",
       "13 bis 15"
      ]
     },
     {
      "pre": "Einwohner: Zeile ",
      "post": "",
      "ans": "6–9",
      "alt": [
       "6-9",
       "6 bis 9"
      ]
     }
    ],
    "solutionText": "ÜB 9: Sprachen in der Schweiz: Zeile 1–2 · Gebäude: Zeile 10–12 · Sport: Zeile 15–18 · Politik: Zeile 2–5 · Musik: Zeile 13–15 · Einwohner: Zeile 6–9."
   }
  ]
 },
 {
  "id": "mod5",
  "short": "5. Netzwerk-WG & Check",
  "title": "Modul 5 · Die Netzwerk-WG (Szenen 12–13), Rückblick R1–R3 & Wortschatz (KB S. 60–61 · ÜB S. 139–141)",
  "sub": "Video-Szenen 12–13 (Max sucht & probiert einen Aushilfsjob), Rückblick R1–R3 & Lernwortschatz-Check",
  "tasks": [
   {
    "id": "kb_10a",
    "source": "KB",
    "badge": "KB 10a · 🎬 Szene 12",
    "title": "Ein Job für Max: Aussagen den Fotos A–C zuordnen",
    "videoId": "vid_12",
    "images": [
     {
      "src": "assets/kap5/kb_10a_A.webp",
      "caption": "Foto A",
      "size": "sm"
     },
     {
      "src": "assets/kap5/kb_10a_B.webp",
      "caption": "Foto B",
      "size": "sm"
     },
     {
      "src": "assets/kap5/kb_10a_C.webp",
      "caption": "Foto C",
      "size": "sm"
     }
    ],
    "instruction": "Sehen/lesen Sie Szene 12 und ordnen Sie jedem Foto A–C die passende Aussage (1, 2 oder 3) zu.",
    "type": "book-two-col",
    "options": [
     "1",
     "2",
     "3"
    ],
    "rightCol": [
     {
      "k": "1",
      "txt": "Ja, wir brauchen dringend Hilfe."
     },
     {
      "k": "2",
      "txt": "Hallo, ich hab’ den Zettel gelesen. Sie suchen eine Aushilfe?"
     },
     {
      "k": "3",
      "txt": "Ich bin der Anton. Wir können uns gerne duzen, wenn du möchtest."
     }
    ],
    "items": [
     {
      "q": "Foto A (Max kommt herein und zeigt zum Zettel am Fenster)",
      "ans": "2"
     },
     {
      "q": "Foto B (Anton im Gespräch hinter der Theke)",
      "ans": "1"
     },
     {
      "q": "Foto C (Anton und Max geben sich die Hand)",
      "ans": "3"
     }
    ],
    "solutionText": "KB 10a: A2 · B1 · C3."
   },
   {
    "id": "kb_10b",
    "source": "KB",
    "badge": "KB 10b · 🎬 Szene 12",
    "title": "Ein Job für Max: Detailinformationen ankreuzen",
    "videoId": "vid_12",
    "instruction": "Sehen/lesen Sie Szene 12 noch einmal und wählen Sie für die Sätze 1–5 jeweils a oder b.",
    "type": "choice",
    "items": [
     {
      "q": "1. Das Geschäft sucht eine Aushilfe für …",
      "opts": [
       "a zwei bis drei Tage die Woche",
       "b drei bis vier Tage die Woche"
      ],
      "ans": "a zwei bis drei Tage die Woche"
     },
     {
      "q": "2. Die Arbeitszeiten sind …",
      "opts": [
       "a morgens von 7 bis 10 Uhr oder mittags von 11 bis 14 Uhr",
       "b morgens von 8 bis 11 Uhr und mittags von 12 bis 14 Uhr"
      ],
      "ans": "a morgens von 7 bis 10 Uhr oder mittags von 11 bis 14 Uhr"
     },
     {
      "q": "3. Der Stundenlohn ist …",
      "opts": [
       "a 12 Euro pro Stunde",
       "b 11 Euro pro Stunde"
      ],
      "ans": "b 11 Euro pro Stunde"
     },
     {
      "q": "4. Max hat … in einem Geschäft gearbeitet.",
      "opts": [
       "a schon einmal",
       "b noch nie"
      ],
      "ans": "b noch nie"
     },
     {
      "q": "5. Max kommt … um 7 Uhr zum Probearbeiten.",
      "opts": [
       "a morgen",
       "b am Freitag"
      ],
      "ans": "b am Freitag"
     }
    ],
    "solutionText": "KB 10b: 1a · 2a · 3b (11 €) · 4b (noch nie in einem Lebensmittel-Geschäft, nur in einer Kantine) · 5b (übermorgen = am Freitag)."
   },
   {
    "id": "kb_11a",
    "source": "KB",
    "badge": "KB 11a · 🎬 Szene 13",
    "title": "Das Probearbeiten: Aktivitäten in die richtige Reihenfolge bringen",
    "videoId": "vid_13",
    "sideImg": {
     "src": "assets/kap5/kb_11a_regal.webp",
     "caption": "KB 11a · Max beim Probearbeiten"
    },
    "instruction": "In welcher Reihenfolge (1–6) macht Max die Aufgaben in Szene 13? Nummerieren Sie A–F.",
    "type": "book-pair-2col",
    "items": [
     {
      "pre": "A · einen Kasten Mineralwasser bringen → Nr. ",
      "post": "",
      "ans": "4"
     },
     {
      "pre": "B · Äpfel in den Kühlraum stellen → Nr. ",
      "post": "",
      "ans": "3"
     },
     {
      "pre": "C · mit Anton einen Kaffee trinken → Nr. ",
      "post": "",
      "ans": "6"
     },
     {
      "pre": "D · das Regal mit den Nudeln aufräumen → Nr. ",
      "post": "",
      "ans": "2"
     },
     {
      "pre": "E · Anton begrüßen → Nr. ",
      "post": "",
      "ans": "1"
     },
     {
      "pre": "F · Kunden bedienen → Nr. ",
      "post": "",
      "ans": "5"
     }
    ],
    "solutionText": "KB 11a: 1 E (Anton begrüßen) → 2 D (Nudel-Regal aufräumen) → 3 B (Äpfel in die Kühlung) → 4 A (Kasten Mineralwasser) → 5 F (Kundin an der Kasse bedienen) → 6 C (mit Anton Kaffee trinken). Reihenfolge A–F: 4 – 3 – 6 – 2 – 1 – 5."
   },
   {
    "id": "kb_11b",
    "source": "KB",
    "badge": "KB 11b · 🎬 Szene 13",
    "title": "An der Kasse: Gespräch ergänzen",
    "videoId": "vid_13",
    "instruction": "Sehen Sie noch einmal und ergänzen Sie das Gespräch.",
    "type": "book-dialogue",
    "wordBank": [
     "Das macht",
     "Moment",
     "Passt",
     "Super",
     "Vielen Dank",
     "Auf Wiedersehen",
     "Tschüss"
    ],
    "dialogueCols": [
     {
      "img": {
       "src": "assets/kap5/kb_11b_kasse.webp",
       "caption": "KB 11b · Max an der Kasse"
      },
      "lines": [
       {
        "sp": "○",
        "parts": [
         "Zwei Brezen und ein Brot. (1) ",
         {
          "blank": 0,
          "num": "(1)"
         },
         " dann 2 Euro 80."
        ]
       },
       {
        "sp": "●",
        "parts": [
         "(2) ",
         {
          "blank": 1,
          "num": "(2)"
         },
         ", zwei … fünfzig, siebzig, achtzig. (3) ",
         {
          "blank": 2,
          "num": "(3)"
         },
         " ganz genau."
        ]
       },
       {
        "sp": "○",
        "parts": [
         "(4) ",
         {
          "blank": 3,
          "num": "(4)"
         },
         ", danke!"
        ]
       },
       {
        "sp": "●",
        "parts": [
         "Gut. (5) ",
         {
          "blank": 4,
          "num": "(5)"
         },
         "."
        ]
       },
       {
        "sp": "○",
        "parts": [
         "(6) ",
         {
          "blank": 5,
          "num": "(6)"
         },
         "!"
        ]
       },
       {
        "sp": "●",
        "parts": [
         "Wiedersehen. (7) ",
         {
          "blank": 6,
          "num": "(7)"
         },
         "!"
        ]
       }
      ]
     }
    ],
    "items": [
     {
      "ans": "Das macht"
     },
     {
      "ans": "Moment"
     },
     {
      "ans": "Passt"
     },
     {
      "ans": "Super"
     },
     {
      "ans": "Vielen Dank"
     },
     {
      "ans": "Auf Wiedersehen"
     },
     {
      "ans": "Tschüss",
      "alt": [
       "Tschüs"
      ]
     }
    ],
    "solutionText": "KB 11b: 1. Das macht · 2. Moment · 3. Passt · 4. Super · 5. Vielen Dank · 6. Auf Wiedersehen · 7. Tschüss."
   },
   {
    "id": "kb_11c",
    "source": "KB",
    "type": "writing",
    "badge": "KB 11c",
    "title": "Ähnliche Gespräche spielen",
    "videoId": "vid_13",
    "instruction": "Spielen Sie zu zweit ähnliche Gespräche.",
    "promptText": "○ Ein Brot und zwei Äpfel, bitte.\n● Das macht ...",
    "solutionText": "KB 11c: individuelle Lösung."
   },
   {
    "id": "ub_r1",
    "source": "ÜB",
    "badge": "ÜB R1 · 🎧 1.45",
    "title": "Rückblick R1: Vorstellungsgespräch hören",
    "audioId": "ub_1_45",
    "instruction": "Hören Sie das Vorstellungsgespräch (Track 1.45) und kreuzen Sie die richtigen Antworten an.",
    "type": "choice",
    "items": [
     {
      "q": "1. Wer sucht einen Job?",
      "opts": [
       "Herr Martens.",
       "Frau Demir."
      ],
      "ans": "Herr Martens."
     },
     {
      "q": "2. Es geht um einen Job als …",
      "opts": [
       "Koch/Köchin.",
       "Kellner/Kellnerin."
      ],
      "ans": "Koch/Köchin."
     },
     {
      "q": "3. Die Personen vereinbaren einen Termin am …",
      "opts": [
       "Montag um 16:30 Uhr.",
       "Montag um 17:30 Uhr."
      ],
      "ans": "Montag um 16:30 Uhr."
     }
    ],
    "solutionText": "ÜB R1: 1. Herr Martens. · 2. Koch/Köchin. · 3. Montag um 16:30 Uhr („halb fünf“)."
   },
   {
    "id": "ub_r2",
    "source": "ÜB",
    "badge": "ÜB R2",
    "title": "Rückblick R2: Bei der Polizei, in der Bank oder bei der Behörde",
    "images": [
     {
      "src": "assets/kap5/ub_r2_polizei.webp",
      "caption": "bei der Polizei",
      "size": "sm"
     },
     {
      "src": "assets/kap5/ub_r2_bank.webp",
      "caption": "in der Bank",
      "size": "sm"
     },
     {
      "src": "assets/kap5/ub_r2_behoerde.webp",
      "caption": "bei der Behörde",
      "size": "sm"
     }
    ],
    "instruction": "Was macht man bei der Polizei, in der Bank oder bei der Behörde? Notieren Sie je drei Situationen.",
    "type": "writing",
    "promptText": "Polizei: Man geht zur Polizei, wenn man die Geldbörse verloren hat / einen Diebstahl melden will / ...\nBank: ...\nBehörde: ...",
    "solutionText": "ÜB R2 Beispiele:\n• Polizei: Geldbörse verloren, Diebstahl melden, einen Unfall melden, den Führerschein abholen.\n• Bank: ein Konto eröffnen, Geld überweisen, Geld abheben, einen Kredit beantragen, eine Bankkarte sperren.\n• Behörde: einen Pass verlängern, einen Personalausweis beantragen, Dokumente für die Einbürgerung abgeben, ein Formular ausfüllen."
   },
   {
    "id": "ub_r3",
    "source": "ÜB",
    "badge": "ÜB R3",
    "title": "Rückblick R3: Höfliche Bitten mit „könnte“ formulieren",
    "redemittelId": "r_bitten",
    "grammarId": "g_koennte",
    "images": [
     {
      "src": "assets/kap5/ub_r3_1.webp",
      "caption": "Situation 1 · Kaffeeautomat",
      "size": "sm"
     },
     {
      "src": "assets/kap5/ub_r3_2.webp",
      "caption": "Situation 2 · Geldbörse vergessen",
      "size": "sm"
     },
     {
      "src": "assets/kap5/ub_r3_3.webp",
      "caption": "Situation 3 · Laut in der Bibliothek",
      "size": "sm"
     }
    ],
    "instruction": "Was kann man in diesen drei Situationen sagen? Formulieren Sie höfliche Bitten mit „könnte“.",
    "type": "writing",
    "promptText": "1. (Kaffee): Könntest du / Könnten Sie mir bitte auch einen Kaffee machen?\n2. (Döner-Stand, kein Geld): ...\n3. (Bibliothek, laut): ...",
    "solutionText": "ÜB R3 Lösungen:\n1. Könntest du / Könnten Sie mir bitte auch einen Kaffee machen? / Könnte ich bitte auch einen Kaffee haben?\n2. Könntest du mir bitte Geld leihen? / Könntest du bitte für mich bezahlen?\n3. Könntet ihr / Könnten Sie bitte leise sein? / Könntet ihr / Könnten Sie bitte draußen reden?"
   },
   {
    "id": "ub_lws",
    "source": "ÜB",
    "badge": "ÜB Lernwortschatz",
    "title": "Lernwortschatz: Was machen Sie in dieser Situation?",
    "instruction": "Ergänzen Sie zu den sieben Alltagssituationen aus dem Lernwortschatz passende Ausdrücke.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Ihr Pass ist nur noch einen Monat lang gültig: ",
      "post": "",
      "ans": "den Pass verlängern",
      "alt": [
       "Ich muss den Pass verlängern",
       "einen neuen Pass beantragen"
      ]
     },
     {
      "pre": "2. Sie möchten einen Personalausweis bekommen: ",
      "post": "",
      "ans": "einen Personalausweis beantragen",
      "alt": [
       "Ich muss einen Personalausweis beantragen"
      ]
     },
     {
      "pre": "3. Jemand hat Ihre Geldbörse gestohlen: ",
      "post": "",
      "ans": "den Diebstahl melden",
      "alt": [
       "einen Diebstahl melden",
       "zur Polizei gehen und den Diebstahl melden"
      ]
     },
     {
      "pre": "4. Vor Ihnen liegt ein Formular: ",
      "post": "",
      "ans": "das Formular ausfüllen",
      "alt": [
       "ein Formular ausfüllen",
       "es ausfüllen"
      ]
     },
     {
      "pre": "5. Sie brauchen für Ihren Job ein Konto: ",
      "post": "",
      "ans": "ein Konto eröffnen",
      "alt": [
       "Ich muss ein Konto eröffnen"
      ]
     },
     {
      "pre": "6. Sie haben Ihre Geldbörse vergessen und brauchen ein bisschen Geld: ",
      "post": "",
      "ans": "Geld leihen",
      "alt": [
       "sich Geld leihen",
       "jemanden bitten, mir Geld zu leihen"
      ]
     },
     {
      "pre": "7. Sie haben ein Problem und brauchen Hilfe: ",
      "post": "",
      "ans": "um Hilfe bitten",
      "alt": [
       "um einen Gefallen bitten",
       "jemanden um Hilfe bitten"
      ]
     }
    ],
    "solutionText": "ÜB Lernwortschatz: 1. den Pass verlängern · 2. einen Personalausweis beantragen · 3. den Diebstahl melden · 4. das Formular ausfüllen · 5. ein Konto eröffnen · 6. Geld leihen · 7. um Hilfe bitten."
   }
  ]
 }
];
  const VOCAB_DATA = [
 {
  "id": "verkehrsmittel",
  "thema": "in der Stadt",
  "aufgabe": "1a",
  "type": "noun",
  "de": "das Verkehrsmittel, -",
  "speak": "das Verkehrsmittel, die Verkehrsmittel",
  "en": "means of transport",
  "ex": "Busse und Bahnen sind wichtige Verkehrsmittel.",
  "ar": "وسيلة المواصلات"
 },
 {
  "id": "oeffentlich",
  "thema": "in der Stadt",
  "aufgabe": "1a",
  "type": "adj",
  "de": "öffentlich (die öffentlichen Verkehrsmittel)",
  "speak": "die öffentlichen Verkehrsmittel",
  "en": "public (public transport)",
  "ex": "Die öffentlichen Verkehrsmittel funktionieren in Wien sehr gut.",
  "ar": "عام"
 },
 {
  "id": "fahrer",
  "thema": "in der Stadt",
  "aufgabe": "1a",
  "type": "noun",
  "de": "der Fahrer, -",
  "speak": "der Fahrer, die Fahrer",
  "en": "driver (male)",
  "ex": "Der Fahrer steuert die Straßenbahn durch die Stadt.",
  "ar": "السائق"
 },
 {
  "id": "fahrerin",
  "thema": "in der Stadt",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Fahrerin, -nen",
  "speak": "die Fahrerin, die Fahrerinnen",
  "en": "driver (female)",
  "ex": "Die Fahrerin hält pünktlich an der Haltestelle.",
  "ar": "السائقة"
 },
 {
  "id": "transportieren",
  "thema": "in der Stadt",
  "aufgabe": "1b",
  "type": "verb",
  "de": "transportieren",
  "speak": "transportieren",
  "en": "to transport",
  "ex": "Die Straßenbahn transportiert jeden Tag viele Menschen.",
  "ar": "ينقل ، يحمل"
 },
 {
  "id": "polizei",
  "thema": "in der Stadt",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Polizei (Sg.)",
  "speak": "die Polizei",
  "en": "police",
  "ex": "Die Polizei sorgt für Sicherheit und Ordnung.",
  "ar": "البوليس ، الشرطة"
 },
 {
  "id": "beschuetzen",
  "thema": "in der Stadt",
  "aufgabe": "1b",
  "type": "verb",
  "de": "beschützen",
  "speak": "beschützen",
  "en": "to protect",
  "ex": "Die Polizei beschützt die Bürgerinnen und Bürger.",
  "ar": "يحمى ، يقى ، يحرس"
 },
 {
  "id": "feuerwehr",
  "thema": "in der Stadt",
  "aufgabe": "1d",
  "type": "noun",
  "de": "die Feuerwehr (Sg.)",
  "speak": "die Feuerwehr",
  "en": "fire department / fire brigade",
  "ex": "Eine große Stadt braucht eine schnelle Feuerwehr.",
  "ar": "رجال المطافئ ، إدارة مكافحة الحرائق"
 },
 {
  "id": "sicherheit",
  "thema": "in der Stadt",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Sicherheit (Sg.)",
  "speak": "die Sicherheit",
  "en": "safety / security",
  "ex": "Sicherheit im Straßenverkehr ist sehr wichtig.",
  "ar": "الأمن ، الأمان ، السلامة"
 },
 {
  "id": "sich_kuemmern",
  "thema": "in der Stadt",
  "aufgabe": "1b",
  "type": "verb",
  "de": "sich kümmern (sich um die Patienten kümmern)",
  "speak": "sich kümmern",
  "en": "to take care of",
  "ex": "Im Krankenhaus kümmern sich Pfleger um die Patienten.",
  "ar": "يعتنى بـ ، يهتم بـ"
 },
 {
  "id": "pflegen",
  "thema": "in der Stadt",
  "aufgabe": "1b",
  "type": "verb",
  "de": "pflegen",
  "speak": "pflegen",
  "en": "to nurse / care for",
  "ex": "Krankenpfleger pflegen kranke Menschen.",
  "ar": "يعتنى بـ ، يهتم بـ ، يرعى"
 },
 {
  "id": "operation",
  "thema": "in der Stadt",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Operation, -en",
  "speak": "die Operation, die Operationen",
  "en": "surgery / operation",
  "ex": "Nach einer Operation muss der Patient sich ausruhen.",
  "ar": "العملية ؛ العملية الجراحية"
 },
 {
  "id": "strassenreinigung",
  "thema": "in der Stadt",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Straßenreinigung (Sg.)",
  "speak": "die Straßenreinigung",
  "en": "street cleaning",
  "ex": "Die Straßenreinigung macht die Straße sauber.",
  "ar": "تنظيف الشوارع"
 },
 {
  "id": "aufraeumen",
  "thema": "in der Stadt",
  "aufgabe": "1b",
  "type": "verb",
  "de": "auf|räumen",
  "speak": "aufräumen",
  "en": "to tidy up / clean up",
  "ex": "Max räumt das Nudel-Regal auf.",
  "ar": "يرتب ، ينظم"
 },
 {
  "id": "ordnung",
  "thema": "in der Stadt",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Ordnung (Sg.)",
  "speak": "die Ordnung",
  "en": "order / tidiness",
  "ex": "Ein Polizist kümmert sich um Ordnung.",
  "ar": "النظام ، التنظيم"
 },
 {
  "id": "muell",
  "thema": "in der Stadt",
  "aufgabe": "1b",
  "type": "noun",
  "de": "der Müll (Sg.)",
  "speak": "der Müll",
  "en": "trash / garbage / waste",
  "ex": "Wir kümmern uns um den Müll und machen alles sauber.",
  "ar": "القمامة ، الزُبالة"
 },
 {
  "id": "muellabfuhr",
  "thema": "in der Stadt",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Müllabfuhr (Sg.)",
  "speak": "die Müllabfuhr",
  "en": "garbage collection",
  "ex": "Die Müllabfuhr leert zweimal pro Woche die Tonnen.",
  "ar": "التخلص من القمامة ، إزالة القمامة"
 },
 {
  "id": "muelltonne",
  "thema": "in der Stadt",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Mülltonne, -n",
  "speak": "die Mülltonne, die Mülltonnen",
  "en": "trash can / garbage bin",
  "ex": "Die Männer leeren die Mülltonnen.",
  "ar": "صندوق القمامة ، سلة المهملات"
 },
 {
  "id": "leeren",
  "thema": "in der Stadt",
  "aufgabe": "1b",
  "type": "verb",
  "de": "leeren (die Mülltonnen leeren)",
  "speak": "leeren",
  "en": "to empty",
  "ex": "Morgens leeren sie alle Mülltonnen in der Straße.",
  "ar": "يفرغ ، يخلى"
 },
 {
  "id": "krankenhaus",
  "thema": "in der Stadt",
  "aufgabe": "1a",
  "type": "noun",
  "de": "das Krankenhaus, \"-er",
  "speak": "das Krankenhaus, die Krankenhäuser",
  "en": "hospital",
  "ex": "Im Krankenhaus arbeiten Ärztinnen und Krankenpfleger.",
  "ar": "المستشفى",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "strassenbahn",
  "thema": "in der Stadt",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Straßenbahn, -en",
  "speak": "die Straßenbahn, die Straßenbahnen",
  "en": "tram / streetcar",
  "ex": "Fahren wir lieber mit der Straßenbahn, da sieht man auch was.",
  "ar": "الترام",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "patient",
  "thema": "in der Stadt",
  "aufgabe": "1b",
  "type": "noun",
  "de": "der Patient, -en",
  "speak": "der Patient, die Patienten",
  "en": "patient (male)",
  "ex": "Der Pfleger hilft dem Patienten.",
  "ar": "المريض",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "patientin",
  "thema": "in der Stadt",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Patientin, -nen",
  "speak": "die Patientin, die Patientinnen",
  "en": "patient (female)",
  "ex": "Ein Pfleger kümmert sich um eine Patientin.",
  "ar": "المريضة",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "u_bahn",
  "thema": "in der Stadt",
  "aufgabe": "5c",
  "type": "noun",
  "de": "die U-Bahn, -en",
  "speak": "die U-Bahn, die U-Bahnen",
  "en": "subway / underground",
  "ex": "Ich bin am Karlsplatz aus der U-Bahn ausgestiegen.",
  "ar": "مترو الأنفاق",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "aushilfe",
  "thema": "im Restaurant arbeiten",
  "aufgabe": "2a",
  "type": "noun",
  "de": "die Aushilfe, -n",
  "speak": "die Aushilfe, die Aushilfen",
  "en": "temp / part-time helper",
  "ex": "Sie suchen eine Aushilfe für zwei bis drei Tage die Woche.",
  "ar": "المساعد ، المعاون"
 },
 {
  "id": "bedienen",
  "thema": "im Restaurant arbeiten",
  "aufgabe": "1b",
  "type": "verb",
  "de": "bedienen (die Gäste bedienen)",
  "speak": "bedienen",
  "en": "to serve / wait on",
  "ex": "Im Restaurant bedienen die Kellner die Gäste.",
  "ar": "يخدم ، يقدم خدمة للزبون"
 },
 {
  "id": "servieren",
  "thema": "im Restaurant arbeiten",
  "aufgabe": "1b",
  "type": "verb",
  "de": "servieren (Essen und Getränke servieren)",
  "speak": "servieren",
  "en": "to serve (food/drinks)",
  "ex": "Eine Kellnerin serviert Getränke.",
  "ar": "يخدم ، يقدم خدمة"
 },
 {
  "id": "zutat",
  "thema": "im Restaurant arbeiten",
  "aufgabe": "4c",
  "type": "noun",
  "de": "die Zutat, -en",
  "speak": "die Zutat, die Zutaten",
  "en": "ingredient",
  "ex": "Der Koch macht aus den frischen Zutaten Delikatessen.",
  "ar": "المكونات (مع الطعام)"
 },
 {
  "id": "gast",
  "thema": "im Restaurant arbeiten",
  "aufgabe": "1b",
  "type": "noun",
  "de": "der Gast, \"-e",
  "speak": "der Gast, die Gäste",
  "en": "guest / customer",
  "ex": "Die Gäste im Café waren alle freundlich.",
  "ar": "الضيف، الزبون",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "kellner",
  "thema": "im Restaurant arbeiten",
  "aufgabe": "3a",
  "type": "noun",
  "de": "der Kellner, -",
  "speak": "der Kellner, die Kellner",
  "en": "waiter",
  "ex": "Der Kellner trägt ein weißes Hemd und eine schwarze Hose.",
  "ar": "النادل",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "kellnerin",
  "thema": "im Restaurant arbeiten",
  "aufgabe": "3a",
  "type": "noun",
  "de": "die Kellnerin, -nen",
  "speak": "die Kellnerin, die Kellnerinnen",
  "en": "waitress",
  "ex": "Valentina bewirbt sich als Kellnerin.",
  "ar": "النادلة",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "speisekarte",
  "thema": "im Restaurant arbeiten",
  "aufgabe": "2a",
  "type": "noun",
  "de": "die Speisekarte, -n",
  "speak": "die Speisekarte, die Speisekarten",
  "en": "menu",
  "ex": "Die aktuelle Speisekarte ist in meiner Tasche.",
  "ar": "قائمة الطعام",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "trinkgeld",
  "thema": "im Restaurant arbeiten",
  "aufgabe": "3b",
  "type": "noun",
  "de": "das Trinkgeld, -er",
  "speak": "das Trinkgeld, die Trinkgelder",
  "en": "tip / gratuity",
  "ex": "Wir zahlen 12,50 Euro pro Stunde und dazu kommt noch das Trinkgeld.",
  "ar": "الإكرامية",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "delikatesse",
  "thema": "im Restaurant arbeiten",
  "aufgabe": "4c",
  "type": "noun",
  "de": "die Delikatesse, -n",
  "speak": "die Delikatesse",
  "en": "delicacy",
  "ex": "Der Koch macht aus den frischen Zutaten Delikatessen.",
  "ar": "طعام شهى ، طعام رائع المذاق"
 },
 {
  "id": "stellenanzeige",
  "thema": "einen Job suchen",
  "aufgabe": "2a ÜB",
  "type": "noun",
  "de": "die Stellenanzeige, -n",
  "speak": "die Stellenanzeige, die Stellenanzeigen",
  "en": "job advertisement / posting",
  "ex": "Ich habe eine Stellenanzeige im Internet gelesen.",
  "ar": "إعلان عن الوظائف"
 },
 {
  "id": "sich_bewerben",
  "thema": "einen Job suchen",
  "aufgabe": "2a ÜB",
  "type": "verb",
  "de": "sich bewerben, er bewirbt, hat beworben",
  "speak": "sich bewerben, er bewirbt sich, hat sich beworben",
  "en": "to apply (for a job)",
  "ex": "Warum bewerben Sie sich bei uns?",
  "ar": "يتقدم لشغل وظيفة"
 },
 {
  "id": "vorstellungsgespraech",
  "thema": "einen Job suchen",
  "aufgabe": "2a",
  "type": "noun",
  "de": "das Vorstellungsgespräch, -e",
  "speak": "das Vorstellungsgespräch, die Vorstellungsgespräche",
  "en": "job interview",
  "ex": "Morgen habe ich einen Termin für ein Vorstellungsgespräch.",
  "ar": "المقابلة الشخصية للحصول على وظيفة"
 },
 {
  "id": "unterlagen",
  "thema": "einen Job suchen",
  "aufgabe": "2a ÜB",
  "type": "noun",
  "de": "die Unterlagen (Pl.)",
  "speak": "die Unterlagen",
  "en": "documents / application papers",
  "ex": "Haben Sie Ihre Unterlagen zum Termin mitgebracht?",
  "ar": "المستندات ، الأوراق"
 },
 {
  "id": "kenntnis",
  "thema": "einen Job suchen",
  "aufgabe": "2a ÜB",
  "type": "noun",
  "de": "die Kenntnis, -se (Italienisch-Kenntnisse haben)",
  "speak": "die Kenntnis, die Kenntnisse",
  "en": "knowledge / skills",
  "ex": "Welche Fremdsprachen-Kenntnisse haben Sie?",
  "ar": "المعرفة ، الخبرة ، الدراية"
 },
 {
  "id": "teilzeit",
  "thema": "einen Job suchen",
  "aufgabe": "2a ÜB",
  "type": "noun",
  "de": "die Teilzeit (Sg.)",
  "speak": "die Teilzeit",
  "en": "part-time",
  "ex": "Geht bei Ihnen nur Teilzeit?",
  "ar": "دوام جزئى ، عمل بنصف دوام"
 },
 {
  "id": "in_teilzeit_arbeiten",
  "thema": "einen Job suchen",
  "aufgabe": "2a ÜB",
  "type": "other",
  "de": "in Teilzeit arbeiten",
  "speak": "in Teilzeit arbeiten",
  "en": "to work part-time",
  "ex": "Ich studiere und möchte gern in Teilzeit arbeiten.",
  "ar": "يعمل بدوام جزئي",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "bezahlung",
  "thema": "einen Job suchen",
  "aufgabe": "3b",
  "type": "noun",
  "de": "die Bezahlung (Sg.)",
  "speak": "die Bezahlung",
  "en": "payment / pay / wages",
  "ex": "Darf ich fragen, wie es mit der Bezahlung ist?",
  "ar": "الدفع"
 },
 {
  "id": "lohn",
  "thema": "einen Job suchen",
  "aufgabe": "2a",
  "type": "noun",
  "de": "der Lohn, \"-e",
  "speak": "der Lohn, die Löhne",
  "en": "wage / salary",
  "ex": "Ich muss ein Konto für meinen Lohn eröffnen.",
  "ar": "الأجر"
 },
 {
  "id": "spontan",
  "thema": "einen Job suchen",
  "aufgabe": "3b",
  "type": "adj",
  "de": "spontan (spontan arbeiten können)",
  "speak": "spontan",
  "en": "spontaneous(ly)",
  "ex": "Können Sie auch spontan arbeiten?",
  "ar": "تلقائى ، عفوى"
 },
 {
  "id": "bescheid",
  "thema": "einen Job suchen",
  "aufgabe": "4c",
  "type": "noun",
  "de": "der Bescheid (Sg.) (Ich gebe Ihnen Bescheid.)",
  "speak": "der Bescheid",
  "en": "notice / reply / update",
  "ex": "Der Chef hat mir heute Bescheid gegeben.",
  "ar": "الرد ، الإخبار ، الإعلام"
 },
 {
  "id": "erfahrung",
  "thema": "einen Job suchen",
  "aufgabe": "3b",
  "type": "noun",
  "de": "die Erfahrung, -en",
  "speak": "die Erfahrung, die Erfahrungen",
  "en": "experience",
  "ex": "Haben Sie schon Erfahrung im Gastronomiebereich?",
  "ar": "الخبرة",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "zeugnis",
  "thema": "einen Job suchen",
  "aufgabe": "2a ÜB",
  "type": "noun",
  "de": "das Zeugnis, -se",
  "speak": "das Zeugnis, die Zeugnisse",
  "en": "certificate / reference",
  "ex": "Musstest du deine Zeugnisse mitbringen?",
  "ar": "الشهادة",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "flexibel",
  "thema": "einen Job suchen",
  "aufgabe": "3b",
  "type": "adj",
  "de": "flexibel",
  "speak": "flexibel",
  "en": "flexible",
  "ex": "Ich bin flexibel und kann an verschiedenen Tagen arbeiten.",
  "ar": "مرن ، لين"
 },
 {
  "id": "probearbeiten",
  "thema": "einen Job suchen",
  "aufgabe": "11a",
  "type": "noun",
  "de": "das Probearbeiten (Sg.)",
  "speak": "das Probearbeiten",
  "en": "trial shift / trial work",
  "ex": "Max kommt am Freitag um 7 Uhr zum Probearbeiten.",
  "ar": "العمل لفترة تجريبية",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "erwarten",
  "thema": "einen Job suchen",
  "aufgabe": "3a",
  "type": "verb",
  "de": "erwarten",
  "speak": "erwarten",
  "en": "to expect",
  "ex": "Welche Fragen erwarten Sie im Vorstellungsgespräch?",
  "ar": "يتوقع ، ينتظر"
 },
 {
  "id": "probetag",
  "thema": "einen Job suchen",
  "aufgabe": "4c",
  "type": "noun",
  "de": "der Probetag, -e",
  "speak": "der Probetag",
  "en": "trial day",
  "ex": "Gestern war mein Probetag. Alles war gut.",
  "ar": "يوم تجريبى ، يوم اختبار فى العمل"
 },
 {
  "id": "amt",
  "thema": "bei der Behörde",
  "aufgabe": "1a",
  "type": "noun",
  "de": "das Amt, \"-er",
  "speak": "das Amt, die Ämter",
  "en": "government office / agency",
  "ex": "Heute muss ich noch auf das Amt gehen.",
  "ar": "المصلحة ، الدائرة الحكومية ؛ المنصب ، الوظيفة"
 },
 {
  "id": "behoerde",
  "thema": "bei der Behörde",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Behörde, -n",
  "speak": "die Behörde, die Behörden",
  "en": "public authority / office",
  "ex": "Frau Nowak beantragt bei der Behörde einen neuen Pass.",
  "ar": "الهيئة الحكومية ، المصلحة الحكومية"
 },
 {
  "id": "beamte",
  "thema": "bei der Behörde",
  "aufgabe": "1b",
  "type": "noun",
  "de": "der Beamte, -n",
  "speak": "der Beamte, die Beamten",
  "en": "civil servant / official (male)",
  "ex": "Der Beamte prüft die Angaben im Formular.",
  "ar": "موظف الدولة ، موظف حكومى"
 },
 {
  "id": "beamtin",
  "thema": "bei der Behörde",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Beamtin, -nen",
  "speak": "die Beamtin, die Beamtinnen",
  "en": "civil servant / official (female)",
  "ex": "Die Beamtin am Schalter 11 hilft Herrn Schulz.",
  "ar": "موظفة حكومية"
 },
 {
  "id": "erledigen",
  "thema": "bei der Behörde",
  "aufgabe": "2a",
  "type": "verb",
  "de": "erledigen (ein paar Dinge erledigen)",
  "speak": "erledigen",
  "en": "to take care of / get done",
  "ex": "Ich muss noch dringend ein paar Dinge erledigen.",
  "ar": "يتم ، ينجز"
 },
 {
  "id": "ausfuellen",
  "thema": "bei der Behörde",
  "aufgabe": "1b",
  "type": "verb",
  "de": "aus|füllen (ein Formular ausfüllen)",
  "speak": "ausfüllen",
  "en": "to fill out (a form)",
  "ex": "Bitte füllen Sie das Formular vollständig aus.",
  "ar": "يملأ ، يُعبّئ"
 },
 {
  "id": "antrag",
  "thema": "bei der Behörde",
  "aufgabe": "1b",
  "type": "noun",
  "de": "der Antrag, \"-e",
  "speak": "der Antrag, die Anträge",
  "en": "application / request",
  "ex": "Sie prüft die Angaben und genehmigt den Antrag.",
  "ar": "الطلب"
 },
 {
  "id": "genehmigen",
  "thema": "bei der Behörde",
  "aufgabe": "1b",
  "type": "verb",
  "de": "genehmigen (einen Antrag genehmigen)",
  "speak": "genehmigen",
  "en": "to approve / authorize",
  "ex": "Der Stempel zeigt: Der Antrag ist genehmigt.",
  "ar": "وافق على ، صدق على"
 },
 {
  "id": "einbuergerung",
  "thema": "bei der Behörde",
  "aufgabe": "5a",
  "type": "noun",
  "de": "die Einbürgerung, -en",
  "speak": "die Einbürgerung, die Einbürgerungen",
  "en": "naturalization / citizenship",
  "ex": "Dokumente für die Einbürgerung beim Amt abgeben.",
  "ar": "منح الجنسية ، التجنّس بجنسية أخرى"
 },
 {
  "id": "dokument",
  "thema": "bei der Behörde",
  "aufgabe": "1b",
  "type": "noun",
  "de": "das Dokument, -e",
  "speak": "das Dokument, die Dokumente",
  "en": "document",
  "ex": "Die Leute kommen zu uns, weil sie Dokumente brauchen.",
  "ar": "الوثيقة ، المستند"
 },
 {
  "id": "abgeben",
  "thema": "bei der Behörde",
  "aufgabe": "5a",
  "type": "verb",
  "de": "ab|geben, er gibt ab, hat abgegeben",
  "speak": "abgeben, er gibt ab, hat abgegeben",
  "en": "to hand in / submit",
  "ex": "Wo muss ich den Antrag abgeben?",
  "ar": "يُسَلّم ، يقدم"
 },
 {
  "id": "angaben_pruefen",
  "thema": "bei der Behörde",
  "aufgabe": "1b",
  "type": "other",
  "de": "Angaben prüfen",
  "speak": "Angaben prüfen",
  "en": "to check details / information",
  "ex": "Jetzt muss ich noch Ihre Angaben im Formular prüfen.",
  "ar": "يراجع البيانات",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "personalausweis",
  "thema": "bei der Behörde",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Personalausweis, -e",
  "speak": "der Personalausweis, die Personalausweise",
  "en": "national ID card",
  "ex": "Ich brauche einen neuen Personalausweis.",
  "ar": "بطاقة الهوية الشخصية ، بطاقة إثبات الشخصية"
 },
 {
  "id": "beantragen",
  "thema": "bei der Behörde",
  "aufgabe": "5a",
  "type": "verb",
  "de": "beantragen",
  "speak": "beantragen",
  "en": "to apply for (formally)",
  "ex": "Sie möchte einen neuen Pass beantragen.",
  "ar": "يتقدم بطلب لـ"
 },
 {
  "id": "verlaengern",
  "thema": "bei der Behörde",
  "aufgabe": "5a",
  "type": "verb",
  "de": "verlängern (den Pass verlängern)",
  "speak": "verlängern",
  "en": "to renew / extend",
  "ex": "Mein Pass läuft ab, ich muss ihn verlängern.",
  "ar": "يمدد ، يطول"
 },
 {
  "id": "visum",
  "thema": "bei der Behörde",
  "aufgabe": "5e",
  "type": "noun",
  "de": "das Visum, Visa (ein Visum beantragen)",
  "speak": "das Visum, die Visa",
  "en": "visa",
  "ex": "Mein Visum war nicht mehr gültig.",
  "ar": "التأشيرة ، الفيزا"
 },
 {
  "id": "gueltig",
  "thema": "bei der Behörde",
  "aufgabe": "5e",
  "type": "adj",
  "de": "gültig (Der Pass ist nicht mehr gültig.)",
  "speak": "gültig",
  "en": "valid",
  "ex": "Ihr Pass ist nur noch einen Monat lang gültig.",
  "ar": "سارى ، صالح ، سارى المفعول"
 },
 {
  "id": "grenze",
  "thema": "bei der Behörde",
  "aufgabe": "5d",
  "type": "noun",
  "de": "die Grenze, -n",
  "speak": "die Grenze, die Grenzen",
  "en": "border",
  "ex": "Mit einem Pass dürfen Sie über die Grenze fahren.",
  "ar": "الحدود"
 },
 {
  "id": "formular",
  "thema": "bei der Behörde",
  "aufgabe": "1b",
  "type": "noun",
  "de": "das Formular, -e",
  "speak": "das Formular, die Formulare",
  "en": "form",
  "ex": "Haben Sie Ihren alten Pass, ein Foto und das Formular?",
  "ar": "الاستمارة",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "pass",
  "thema": "bei der Behörde",
  "aufgabe": "1b",
  "type": "noun",
  "de": "der Pass, \"-e",
  "speak": "der Pass, die Pässe",
  "en": "passport",
  "ex": "Ohne Ihren Pass können Sie nicht reisen.",
  "ar": "جواز السفر",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "unterschrift",
  "thema": "bei der Behörde",
  "aufgabe": "5b",
  "type": "noun",
  "de": "die Unterschrift, -en",
  "speak": "die Unterschrift, die Unterschriften",
  "en": "signature",
  "ex": "Gut, dann brauche ich hier noch Ihre Unterschrift.",
  "ar": "التوقيع",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "pruefen",
  "thema": "bei der Behörde",
  "aufgabe": "1b",
  "type": "verb",
  "de": "prüfen",
  "speak": "prüfen",
  "en": "to check",
  "ex": "Der Beamte prüft die Angaben.",
  "ar": "يفحص ، يختبر"
 },
 {
  "id": "angestellte",
  "thema": "in der Bank",
  "aufgabe": "8b",
  "type": "noun",
  "de": "der/die Angestellte, -n",
  "speak": "der Angestellte, die Angestellte",
  "en": "employee / clerk",
  "ex": "Die Angestellte in der Bank hilft Herrn Varga.",
  "ar": "الموظف / الموظفة"
 },
 {
  "id": "abheben",
  "thema": "in der Bank",
  "aufgabe": "5d",
  "type": "verb",
  "de": "ab|heben, er hebt ab, hat abgehoben",
  "speak": "abheben, er hebt ab, hat abgehoben",
  "en": "to withdraw (money)",
  "ex": "Ich wollte am Automaten Geld abheben.",
  "ar": "يسحب (يسحب نقوداً)"
 },
 {
  "id": "vom_konto_abheben",
  "thema": "in der Bank",
  "aufgabe": "5a ÜB",
  "type": "other",
  "de": "vom Konto Geld abheben",
  "speak": "vom Konto Geld abheben",
  "en": "to withdraw money from an account",
  "ex": "Ohne Bankkarte kann man kein Geld vom Konto abheben.",
  "ar": "يسحب نقودًا من الحساب",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "betrag",
  "thema": "in der Bank",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Betrag, \"-e",
  "speak": "der Betrag, die Beträge",
  "en": "amount (of money)",
  "ex": "Überweisen Sie den Betrag am besten noch heute.",
  "ar": "المبلغ من المال ، المقدار"
 },
 {
  "id": "betrag_ueberweisen",
  "thema": "in der Bank",
  "aufgabe": "5a",
  "type": "other",
  "de": "einen Betrag überweisen",
  "speak": "einen Betrag überweisen",
  "en": "to transfer an amount",
  "ex": "Ich muss noch einen Betrag für die Miete überweisen.",
  "ar": "يحوّل مبلغًا ماليًا",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "ausgeben",
  "thema": "in der Bank",
  "aufgabe": "2a",
  "type": "verb",
  "de": "aus|geben, er gibt aus, hat ausgegeben (Geld ausgeben)",
  "speak": "ausgeben, er gibt aus, hat ausgegeben",
  "en": "to spend (money)",
  "ex": "Ich will ja nicht gleich mein ganzes Geld ausgeben.",
  "ar": "ينفق ، يصرف"
 },
 {
  "id": "konto_eroeffnen",
  "thema": "in der Bank",
  "aufgabe": "2a",
  "type": "other",
  "de": "ein Konto eröffnen",
  "speak": "ein Konto eröffnen",
  "en": "to open a bank account",
  "ex": "In der Bank muss ich ein Konto für meinen Lohn eröffnen.",
  "ar": "يفتح حسابًا مصرفيًا",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "bankkarte",
  "thema": "in der Bank",
  "aufgabe": "5b",
  "type": "noun",
  "de": "die Bankkarte, -n",
  "speak": "die Bankkarte, die Bankkarten",
  "en": "bank card / debit card",
  "ex": "Der Automat hat meine Bankkarte nicht zurückgegeben.",
  "ar": "كارت البنك ، بطاقة البنك"
 },
 {
  "id": "sperren",
  "thema": "in der Bank",
  "aufgabe": "6a",
  "type": "verb",
  "de": "sperren",
  "speak": "sperren",
  "en": "to block / cancel (a card)",
  "ex": "Könnten Sie bitte meine Karte sperren?",
  "ar": "يحظر ، يغلق ، يقفل"
 },
 {
  "id": "kredit",
  "thema": "in der Bank",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Kredit, -e",
  "speak": "der Kredit, die Kredite",
  "en": "loan / credit",
  "ex": "Sie möchten bei der Bank einen Kredit beantragen.",
  "ar": "القرض ، السلفة"
 },
 {
  "id": "geldboerse",
  "thema": "in der Bank",
  "aufgabe": "5a",
  "type": "noun",
  "de": "die Geldbörse, -n",
  "speak": "die Geldbörse, die Geldbörsen",
  "en": "wallet / purse",
  "ex": "Ich habe meine Geldbörse zu Hause vergessen.",
  "ar": "محفظة النقود"
 },
 {
  "id": "leihen",
  "thema": "in der Bank",
  "aufgabe": "6c",
  "type": "verb",
  "de": "leihen, er leiht, hat geliehen",
  "speak": "leihen, er leiht, hat geliehen",
  "en": "to lend / borrow",
  "ex": "Könntest du mir bitte etwas Geld leihen?",
  "ar": "يستعير ، يقترض"
 },
 {
  "id": "automat",
  "thema": "in der Bank",
  "aufgabe": "5b",
  "type": "noun",
  "de": "der Automat, -en",
  "speak": "der Automat, die Automaten",
  "en": "ATM / machine",
  "ex": "Der Geldautomat steht direkt am Eingang.",
  "ar": "جهاز آلي، مثل الصرّاف الآلي",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "kreditkarte",
  "thema": "in der Bank",
  "aufgabe": "6a",
  "type": "noun",
  "de": "die Kreditkarte, -n",
  "speak": "die Kreditkarte, die Kreditkarten",
  "en": "credit card",
  "ex": "Gib mir bitte die Nummer von meiner Kreditkarte.",
  "ar": "بطاقة الائتمان",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "kontonummer",
  "thema": "in der Bank",
  "aufgabe": "5b",
  "type": "noun",
  "de": "die Kontonummer, -n",
  "speak": "die Kontonummer, die Kontonummern",
  "en": "account number",
  "ex": "Meine Kontonummer ist 812 409 211.",
  "ar": "رقم الحساب",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "eroeffnen",
  "thema": "in der Bank",
  "aufgabe": "2a",
  "type": "verb",
  "de": "eröffnen",
  "speak": "eröffnen",
  "en": "to open",
  "ex": "Ich muss in der Bank ein Konto für meinen Lohn eröffnen.",
  "ar": "يفتح ، يفتتح"
 },
 {
  "id": "diebstahl",
  "thema": "bei der Polizei",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Diebstahl, \"-e",
  "speak": "der Diebstahl, die Diebstähle",
  "en": "theft",
  "ex": "Ich möchte einen Diebstahl melden.",
  "ar": "السرقة"
 },
 {
  "id": "melden",
  "thema": "bei der Polizei",
  "aufgabe": "5a",
  "type": "verb",
  "de": "melden",
  "speak": "melden",
  "en": "to report",
  "ex": "Man hat mir die Geldbörse gestohlen, ich melde das bei der Polizei.",
  "ar": "يُبْلغ ، يُخْطر ؛ يجيب"
 },
 {
  "id": "weg_sein",
  "thema": "bei der Polizei",
  "aufgabe": "5b",
  "type": "other",
  "de": "weg sein (Das Handy war weg.)",
  "speak": "weg sein",
  "en": "to be gone / missing",
  "ex": "Meine Bankkarte ist weg!",
  "ar": "يضيع ، يختفى"
 },
 {
  "id": "protokoll",
  "thema": "bei der Polizei",
  "aufgabe": "5b",
  "type": "noun",
  "de": "das Protokoll, -e",
  "speak": "das Protokoll, die Protokolle",
  "en": "official report / record",
  "ex": "Da müssen wir ein Protokoll machen.",
  "ar": "المحضر",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "ausweis",
  "thema": "bei der Polizei",
  "aufgabe": "5b",
  "type": "noun",
  "de": "der Ausweis, -e",
  "speak": "der Ausweis, die Ausweise",
  "en": "ID / identification",
  "ex": "Haben Sie einen Ausweis dabei?",
  "ar": "بطاقة الهوية",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "stehlen",
  "thema": "bei der Polizei",
  "aufgabe": "5b",
  "type": "verb",
  "de": "stehlen, er stiehlt, hat gestohlen",
  "speak": "stehlen, er stiehlt, hat gestohlen",
  "en": "to steal",
  "ex": "Jemand hat ihm seine Geldbörse gestohlen.",
  "ar": "يسرق",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "stadtplan",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8a",
  "type": "noun",
  "de": "der Stadtplan, \"-e",
  "speak": "der Stadtplan, die Stadtpläne",
  "en": "city map",
  "ex": "Sehen Sie auf den Stadtplan von Wien.",
  "ar": "خريطة المدينة"
 },
 {
  "id": "tourist",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "der Tourist, -en",
  "speak": "der Tourist, die Touristen",
  "en": "tourist (male)",
  "ex": "In der Innenstadt sind im Sommer viele Touristen.",
  "ar": "السائح"
 },
 {
  "id": "touristin",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "die Touristin, -nen",
  "speak": "die Touristin, die Touristinnen",
  "en": "tourist (female)",
  "ex": "Touristinnen finden Ruhe im Volksgarten.",
  "ar": "السائحة"
 },
 {
  "id": "politiker",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "der Politiker, -",
  "speak": "der Politiker, die Politiker",
  "en": "politician (male)",
  "ex": "Im Parlament machen die Politiker neue Gesetze.",
  "ar": "السياسى"
 },
 {
  "id": "politikerin",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "die Politikerin, -nen",
  "speak": "die Politikerin, die Politikerinnen",
  "en": "politician (female)",
  "ex": "Die Politikerin arbeitet im Rathaus.",
  "ar": "السيدة التى تعمل بالسياسة"
 },
 {
  "id": "parlament",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "das Parlament, -e",
  "speak": "das Parlament, die Parlamente",
  "en": "parliament",
  "ex": "Das Rathaus steht direkt neben dem Parlament.",
  "ar": "البرلمان"
 },
 {
  "id": "gesetz",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "das Gesetz, -e",
  "speak": "das Gesetz, die Gesetze",
  "en": "law",
  "ex": "Hier machen die Politiker neue Gesetze.",
  "ar": "القانون"
 },
 {
  "id": "verwaltung",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "die Verwaltung (Sg.)",
  "speak": "die Verwaltung",
  "en": "administration",
  "ex": "Bern ist das Zentrum für die Verwaltung in der Schweiz.",
  "ar": "الإدارة"
 },
 {
  "id": "gebaeude",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "das Gebäude, -",
  "speak": "das Gebäude, die Gebäude",
  "en": "building",
  "ex": "An der Ringstraße stehen viele alte Gebäude.",
  "ar": "المبنى ، البناية ، العمارة"
 },
 {
  "id": "dom",
  "thema": "eine Stadt-Tour",
  "aufgabe": "2a",
  "type": "noun",
  "de": "der Dom, -e",
  "speak": "der Dom, die Dome",
  "en": "cathedral",
  "ex": "Gestern habe ich mir den Stephansdom angesehen.",
  "ar": "الكاتدرائية"
 },
 {
  "id": "disco",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "die Disco, -s",
  "speak": "die Disco, die Discos",
  "en": "disco / nightclub",
  "ex": "Nachts gehen wir in die Volksgarten Clubdisco.",
  "ar": "الديسكو"
 },
 {
  "id": "rathaus",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8a",
  "type": "noun",
  "de": "das Rathaus, \"-er",
  "speak": "das Rathaus, die Rathäuser",
  "en": "city hall / town hall",
  "ex": "Das Rathaus von Wien steht am Ring.",
  "ar": "مبنى البلدية",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "buehne",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8a ÜB",
  "type": "noun",
  "de": "die Bühne, -n",
  "speak": "die Bühne, die Bühnen",
  "en": "stage",
  "ex": "Die Schauspieler stehen auf der Bühne.",
  "ar": "خشبة المسرح",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "schauspieler",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "der Schauspieler, -",
  "speak": "der Schauspieler, die Schauspieler",
  "en": "actor",
  "ex": "Über 100 Schauspieler arbeiten im Burgtheater.",
  "ar": "الممثّل",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "schauspielerin",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "die Schauspielerin, -nen",
  "speak": "die Schauspielerin, die Schauspielerinnen",
  "en": "actress",
  "ex": "Die Schauspielerin spielt in einer Komödie.",
  "ar": "الممثّلة",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "regisseur",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8a ÜB",
  "type": "noun",
  "de": "der Regisseur, -e",
  "speak": "der Regisseur, die Regisseure",
  "en": "director (film/theater)",
  "ex": "Der Regisseur arbeitet am neuen Theaterstück.",
  "ar": "المخرج",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "maler",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "der Maler, -",
  "speak": "der Maler, die Maler",
  "en": "painter",
  "ex": "Egon Schiele war ein berühmter österreichischer Maler.",
  "ar": "الدهّان ، عامل البياض ؛ الرسّام"
 },
 {
  "id": "ausstellung",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b ÜB",
  "type": "noun",
  "de": "die Ausstellung, -en",
  "speak": "die Ausstellung, die Ausstellungen",
  "en": "exhibition",
  "ex": "Wir haben eine Ausstellung im Museum Leopold besucht.",
  "ar": "المعرض",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "haltestelle",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8a",
  "type": "noun",
  "de": "die Haltestelle, -n",
  "speak": "die Haltestelle, die Haltestellen",
  "en": "bus/tram stop",
  "ex": "Da vorne bei der Oper ist eine Haltestelle.",
  "ar": "محطّة انتظار المواصلات",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "aussteigen",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8a",
  "type": "verb",
  "de": "aus|steigen, er steigt aus, ist ausgestiegen",
  "speak": "aussteigen, er steigt aus, ist ausgestiegen",
  "en": "to get off (transit)",
  "ex": "Beim Parlament müssen wir aussteigen.",
  "ar": "ينزل من وسيلة المواصلات",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "clubdisco",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "die Clubdisco, -s",
  "speak": "die Clubdisco",
  "en": "club disco",
  "ex": "Die Fans von Partys feiern nachts in der Volksgarten Clubdisco.",
  "ar": "ديسكو النادى"
 },
 {
  "id": "drama",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "das Drama, Dramen",
  "speak": "das Drama",
  "en": "drama",
  "ex": "Oscar und Claas sehen gerne Dramen und Komödien.",
  "ar": "الدراما"
 },
 {
  "id": "kaiser",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "der Kaiser, -",
  "speak": "der Kaiser",
  "en": "emperor",
  "ex": "Kaiser und Kaiserin haben früher in Wien gelebt.",
  "ar": "الإمبراطور ، القيصر"
 },
 {
  "id": "kaiserin",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "die Kaiserin, -nen",
  "speak": "die Kaiserin",
  "en": "empress",
  "ex": "Fans von Kaiserin Sisi sind gerne im Volksgarten.",
  "ar": "الإمبراطورة"
 },
 {
  "id": "malerin",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "die Malerin, -nen",
  "speak": "die Malerin",
  "en": "painter (female)",
  "ex": "Im Museum gibt es Bilder von Malerinnen und Malern.",
  "ar": "الدهّانة ، عاملة البياض ؛ الرسّامة"
 },
 {
  "id": "ring",
  "thema": "eine Stadt-Tour",
  "aufgabe": "8b",
  "type": "noun",
  "de": "der Ring, -e",
  "speak": "der Ring",
  "en": "ring road",
  "ex": "Nadja geht in Wien am Ring spazieren.",
  "ar": "الطريق الدائرى ، الدوران ؛ الخاتم ، الدبلة"
 },
 {
  "id": "bitten",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6c",
  "type": "verb",
  "de": "bitten, er bittet, hat gebeten",
  "speak": "bitten, er bittet, hat gebeten",
  "en": "to ask / request",
  "ex": "Ich möchte Sie um einen Gefallen bitten.",
  "ar": "يطلب ، يرجو"
 },
 {
  "id": "gefallen_n",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6c",
  "type": "noun",
  "de": "der Gefallen, -",
  "speak": "der Gefallen, die Gefallen",
  "en": "favor",
  "ex": "Kannst du mir einen Gefallen tun?",
  "ar": "الجميل ، المعروف"
 },
 {
  "id": "um_gefallen_bitten",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6c",
  "type": "other",
  "de": "um einen Gefallen bitten",
  "speak": "um einen Gefallen bitten",
  "en": "to ask for a favor",
  "ex": "Höflich um einen Gefallen bitten.",
  "ar": "يطلب خدمة من شخص",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "dringend",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "2a",
  "type": "adj",
  "de": "dringend (Es ist dringend.)",
  "speak": "dringend",
  "en": "urgent(ly)",
  "ex": "Wir brauchen dringend Hilfe!",
  "ar": "عاجل ، مُلِحّ ، مستعجل"
 },
 {
  "id": "das_beste",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4c",
  "type": "noun",
  "de": "das Beste (Sg.)",
  "speak": "das Beste",
  "en": "the best thing",
  "ex": "Und das Beste ist: Ich habe den neuen Job!",
  "ar": "الأفضل ، الأحسن"
 },
 {
  "id": "naechste",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6d",
  "type": "noun",
  "de": "der/die Nächste, -n",
  "speak": "der Nächste, die Nächste",
  "en": "the next person",
  "ex": "Dann liest der/die Nächste eine Bitte vor.",
  "ar": "التالى ، القادم"
 },
 {
  "id": "fan",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8b",
  "type": "noun",
  "de": "der Fan, -s",
  "speak": "der Fan, die Fans",
  "en": "fan / enthusiast",
  "ex": "Fans von Kaiserin Sisi besuchen den Volksgarten.",
  "ar": "المشجع ، المُعجب"
 },
 {
  "id": "daumen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "2a",
  "type": "noun",
  "de": "der Daumen, -",
  "speak": "der Daumen, die Daumen",
  "en": "thumb",
  "ex": "Ich drücke dir beide Daumen!",
  "ar": "إصبع الإبهام"
 },
 {
  "id": "druecken",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "2a",
  "type": "verb",
  "de": "drücken (die Daumen drücken)",
  "speak": "die Daumen drücken",
  "en": "to press / keep fingers crossed",
  "ex": "Drückt mir die Daumen, morgen habe ich das Gespräch!",
  "ar": "يضغط (ادعوا لى التوفيق!)"
 },
 {
  "id": "bunt",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3c",
  "type": "adj",
  "de": "bunt",
  "speak": "bunt",
  "en": "colorful",
  "ex": "Darf sie bunte Kleidung im Restaurant tragen?",
  "ar": "مُلّون ، غنى بالألوان"
 },
 {
  "id": "modern",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "2a",
  "type": "adj",
  "de": "modern",
  "speak": "modern",
  "en": "modern",
  "ex": "Das Restaurant ist ganz modern.",
  "ar": "حديث ، عصرى"
 },
 {
  "id": "funktionieren",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9a",
  "type": "verb",
  "de": "funktionieren",
  "speak": "funktionieren",
  "en": "to work / function",
  "ex": "Mein Drucker funktioniert nicht.",
  "ar": "يعمل ، يشتغل"
 },
 {
  "id": "gedanke",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4a",
  "type": "noun",
  "de": "der Gedanke, -n",
  "speak": "der Gedanke, die Gedanken",
  "en": "thought",
  "ex": "Lesen Sie Valentinas Liste und ihre Gedanken.",
  "ar": "الفكرة"
 },
 {
  "id": "ruhe",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8b",
  "type": "noun",
  "de": "die Ruhe (Sg.)",
  "speak": "die Ruhe",
  "en": "peace / quiet / calm",
  "ex": "Ruhe und Entspannung finden Wiener im Volksgarten.",
  "ar": "الهدوء"
 },
 {
  "id": "entspannung",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8b",
  "type": "noun",
  "de": "die Entspannung (Sg.)",
  "speak": "die Entspannung",
  "en": "relaxation",
  "ex": "Im Park findet man Ruhe und Entspannung.",
  "ar": "الاسترخاء ، الراحة"
 },
 {
  "id": "neben",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "2a ÜB",
  "type": "other",
  "de": "neben (ein Job neben dem Studium)",
  "speak": "neben",
  "en": "next to / alongside",
  "ex": "Hast du einen Job neben dem Studium?",
  "ar": "بجوار ، بجانب"
 },
 {
  "id": "ueber",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "5d",
  "type": "other",
  "de": "über (über die Grenze fahren)",
  "speak": "über",
  "en": "across / over / about",
  "ex": "Mit einem Pass dürfen Sie über die Grenze fahren.",
  "ar": "عبر ؛ فوق ، على ، عن"
 },
 {
  "id": "vorstellen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "2a",
  "type": "verb",
  "de": "vor|stellen (Stell dir das vor!)",
  "speak": "sich vorstellen",
  "en": "to imagine",
  "ex": "Stellt euch vor: Ich habe schon einen Termin!",
  "ar": "يقدم شخصا ، يُعرف بشخص ما"
 },
 {
  "id": "wunder",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4c",
  "type": "noun",
  "de": "das Wunder, - (Kein Wunder!)",
  "speak": "das Wunder, die Wunder",
  "en": "wonder / miracle (No wonder!)",
  "ex": "Die Gäste sind freundlich. Kein Wunder bei dem Essen!",
  "ar": "المعجزة ، الإعجاز ، الأعجوبة"
 },
 {
  "id": "miete",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "die Miete, -n",
  "speak": "die Miete, die Mieten",
  "en": "rent",
  "ex": "In der Innenstadt werden die Mieten immer teurer.",
  "ar": "الإيجار",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "fortsetzung",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4c",
  "type": "noun",
  "de": "die Fortsetzung, -en",
  "speak": "die Fortsetzung",
  "en": "continuation",
  "ex": "Bis bald – Fortsetzung folgt …",
  "ar": "المتابعة ، الإستكمال ، المواصلة"
 },
 {
  "id": "sich_umsehen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4d",
  "type": "verb",
  "de": "sich um|sehen, er sieht sich um, hat sich umgesehen",
  "speak": "sich umsehen",
  "en": "to look around",
  "ex": "Jede und jeder sieht sich im Kursraum um.",
  "ar": "ينظر حوله ، يبحث هنا وهناك"
 },
 {
  "id": "ausdrucken",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6c",
  "type": "verb",
  "de": "aus|drucken",
  "speak": "ausdrucken",
  "en": "to print out",
  "ex": "Könnten Sie etwas für mich ausdrucken?",
  "ar": "يطبع"
 },
 {
  "id": "konjunktiv",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6c",
  "type": "noun",
  "de": "der Konjunktiv, -e",
  "speak": "der Konjunktiv",
  "en": "subjunctive",
  "ex": "Höfliche Bitten: Konjunktiv II mit „könnte“.",
  "ar": "الصيغة الإنشائية ، صيغة الاحتمال"
 },
 {
  "id": "wovon",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8a",
  "type": "other",
  "de": "wovon",
  "speak": "wovon",
  "en": "about what",
  "ex": "Wovon sprechen die beiden Frauen?",
  "ar": "عن أى شئ ، عن ماذا"
 },
 {
  "id": "dazu",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8b",
  "type": "other",
  "de": "dazu",
  "speak": "dazu",
  "en": "in addition",
  "ex": "Dazu kommen noch ungefähr 300 Angestellte in der Verwaltung und der Technik.",
  "ar": "إضافة إلى ذلك ، على ذلك"
 }
];
  const PAGE_MAP = {"kb_1a": 52, "kb_1b": 52, "kb_1c": 53, "kb_1d": 53, "kb_2a": 54, "kb_2b": 54, "kb_3a": 54, "kb_3b": 54, "kb_3c": 54, "kb_4a": 55, "kb_4b": 55, "kb_4c": 55, "kb_4d": 55, "kb_5a": 56, "kb_5b": 56, "kb_5c": 56, "kb_5d": 56, "kb_5e": 56, "kb_6a": 57, "kb_6b": 57, "kb_6c": 57, "kb_6d": 57, "kb_7a": 57, "kb_7b": 57, "kb_8a": 59, "kb_8b": 59, "kb_8c": 59, "kb_9a": 59, "kb_9b": 59, "kb_10a": 60, "kb_10b": 60, "kb_11a": 60, "kb_11b": 60, "ub_1a": 130, "ub_1b": 130, "ub_1c": 130, "ub_2a": 131, "ub_2b": 131, "ub_2c": 132, "ub_3a": 132, "ub_3b": 132, "ub_3c": 132, "ub_4a": 133, "ub_4b": 133, "ub_4c": 133, "ub_4d": 134, "ub_4e": 134, "ub_4f": 134, "ub_5a": 135, "ub_5b": 135, "ub_5c": 135, "ub_5d": 136, "ub_5e": 136, "ub_6a": 136, "ub_6b": 136, "ub_6c": 136, "ub_6d": 137, "ub_7a": 137, "ub_7b": 137, "ub_7c": 137, "ub_8a": 138, "ub_8b": 138, "ub_9": 138, "ub_r1": 139, "ub_r2": 139, "ub_r3": 139, "ub_lws": 141, "kb_7c": 57, "kb_9c": 59, "kb_9d": 59, "kb_11c": 60};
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
  "topic": "",
  "tasks": [
   "kb_1a",
   "kb_1b"
  ],
  "img": "assets/kap5_v2/bg/kb52.webp"
 },
 {
  "page": 53,
  "word": "dreiundfünfzig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "kb_1c",
   "kb_1d"
  ],
  "img": "assets/kap5_v2/bg/kb53.webp"
 },
 {
  "page": 54,
  "word": "vierundfünfzig",
  "side": "even",
  "topic": "",
  "tasks": [
   "kb_2a",
   "kb_2b",
   "kb_3a",
   "kb_3b",
   "kb_3c"
  ],
  "img": "assets/kap5_v2/bg/kb54.webp"
 },
 {
  "page": 55,
  "word": "fünfundfünfzig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "kb_4a",
   "kb_4b",
   "kb_4c",
   "kb_4d"
  ],
  "img": "assets/kap5_v2/bg/kb55.webp"
 },
 {
  "page": 56,
  "word": "sechsundfünfzig",
  "side": "even",
  "topic": "",
  "tasks": [
   "kb_5a",
   "kb_5b",
   "kb_5c",
   "kb_5d",
   "kb_5e"
  ],
  "img": "assets/kap5_v2/bg/kb56.webp"
 },
 {
  "page": 57,
  "word": "siebenundfünfzig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "kb_6a",
   "kb_6b",
   "kb_6c",
   "kb_6d",
   "kb_7a",
   "kb_7b",
   "kb_7c"
  ],
  "img": "assets/kap5_v2/bg/kb57.webp"
 },
 {
  "page": 58,
  "word": "achtundfünfzig",
  "side": "even",
  "topic": "",
  "tasks": [],
  "img": "assets/kap5_v2/bg/kb58.webp"
 },
 {
  "page": 59,
  "word": "neunundfünfzig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "kb_8a",
   "kb_8b",
   "kb_8c",
   "kb_9a",
   "kb_9b",
   "kb_9c",
   "kb_9d"
  ],
  "img": "assets/kap5_v2/bg/kb59.webp"
 },
 {
  "page": 60,
  "word": "sechzig",
  "side": "even",
  "topic": "",
  "tasks": [
   "kb_10a",
   "kb_10b",
   "kb_11a",
   "kb_11b",
   "kb_11c"
  ],
  "img": "assets/kap5_v2/bg/kb60.webp"
 },
 {
  "page": 61,
  "word": "einundsechzig",
  "side": "odd",
  "topic": "",
  "tasks": [],
  "img": "assets/kap5_v2/bg/kb61.webp"
 }
];
  const ubPages = [
 {
  "page": 130,
  "word": "einhundertdreißig",
  "side": "even",
  "topic": "",
  "tasks": [
   "ub_1a",
   "ub_1b",
   "ub_1c"
  ],
  "img": "assets/kap5_v2/bg/ub130.webp"
 },
 {
  "page": 131,
  "word": "einhunderteinunddreißig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "ub_2a",
   "ub_2b"
  ],
  "img": "assets/kap5_v2/bg/ub131.webp"
 },
 {
  "page": 132,
  "word": "einhundertzweiunddreißig",
  "side": "even",
  "topic": "",
  "tasks": [
   "ub_2c",
   "ub_3a",
   "ub_3b",
   "ub_3c"
  ],
  "img": "assets/kap5_v2/bg/ub132.webp"
 },
 {
  "page": 133,
  "word": "einhundertdreiunddreißig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "ub_4a",
   "ub_4b",
   "ub_4c"
  ],
  "img": "assets/kap5_v2/bg/ub133.webp"
 },
 {
  "page": 134,
  "word": "einhundertvierunddreißig",
  "side": "even",
  "topic": "",
  "tasks": [
   "ub_4d",
   "ub_4e",
   "ub_4f"
  ],
  "img": "assets/kap5_v2/bg/ub134.webp"
 },
 {
  "page": 135,
  "word": "einhundertfünfunddreißig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "ub_5a",
   "ub_5b",
   "ub_5c"
  ],
  "img": "assets/kap5_v2/bg/ub135.webp"
 },
 {
  "page": 136,
  "word": "einhundertsechsunddreißig",
  "side": "even",
  "topic": "",
  "tasks": [
   "ub_5d",
   "ub_5e",
   "ub_6a",
   "ub_6b",
   "ub_6c"
  ],
  "img": "assets/kap5_v2/bg/ub136.webp"
 },
 {
  "page": 137,
  "word": "einhundertsiebenunddreißig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "ub_6d",
   "ub_7a",
   "ub_7b",
   "ub_7c"
  ],
  "img": "assets/kap5_v2/bg/ub137.webp"
 },
 {
  "page": 138,
  "word": "einhundertachtunddreißig",
  "side": "even",
  "topic": "",
  "tasks": [
   "ub_8a",
   "ub_8b",
   "ub_9"
  ],
  "img": "assets/kap5_v2/bg/ub138.webp"
 },
 {
  "page": 139,
  "word": "einhundertneununddreißig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "ub_r1",
   "ub_r2",
   "ub_r3"
  ],
  "img": "assets/kap5_v2/bg/ub139.webp"
 },
 {
  "page": 140,
  "word": "einhundertvierzig",
  "side": "even",
  "topic": "",
  "tasks": [],
  "img": "assets/kap5_v2/bg/ub140.webp"
 },
 {
  "page": 141,
  "word": "einhunderteinundvierzig",
  "side": "odd",
  "topic": "",
  "tasks": [
   "ub_lws"
  ],
  "img": "assets/kap5_v2/bg/ub141.webp"
 }
];
  window.BOOK_CHAPTER_DATA = {
    config: CHAPTER_CONFIG, audioTracks: AUDIO_TRACKS, videoScenes: VIDEO_SCENES,
    grammarCards: GRAMMAR_CARDS, redemittelCards: REDEMITTEL_CARDS, modules: MODULES,
    tasksById, allTasks, vocabData: VOCAB_DATA, onlineExercises: ONLINE_EXERCISES,
    extraMedia: EXTRA_MEDIA, kbPages, ubPages
  };
})();
