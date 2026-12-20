/* ============================================================================
   Netzwerk neu A2 · Kapitel 1 — Karteikarten (spaced repetition)
   ----------------------------------------------------------------------------
   The meaning is given in simple German + icons / a picture from the book.
   Arabic is only a side help (AR button), never the basis of a card.

   kind "word": a word of the chapter (id = BOOK_CHAPTER_DATA.vocabData id:
                de, ar, ex and the task come from there)
   kind "nv":   Nomen-Verb-Verbindung (the cloze asks for the missing part)
   kind "rm":   Redemittel as a short chat: someone writes (a), you answer (b)
                with the key part of the phrase as a gap ({…})
   No double cards: a word inside an nv / rm card is listed there under
   "covers" (details in wordInfo) and has no word card of its own.

   Fields: p = meaning in simple German (never contains the answer)
           i = icons, img = picture from the book, f = forms, c = case/
           construction, rel = related words, cloze/ans = gap and answer,
           ar = Arabic (only for nv / rm; words use the chapter glossary),
           task = task id in the book
   Status: written by Claude, to be checked by the teacher (review page:
           Karteikarten-Pruefen.html?kap=1).
   ============================================================================ */
(() => {
  "use strict";
  const W = (id, o) => ({ kind: "word", id: "w_" + id, vocab: id, ...o });
  const NV = (id, o) => ({ kind: "nv", id: "nv_" + id, ...o });
  const RM = (id, o) => ({ kind: "rm", id: "rm_" + id, ...o });
  // A word that already sits inside a Nomen-Verb or Redemittel card gets no card of its own:
  // its details (article, plural, forms, case) show on the back of that card ("covers").
  const INFO = {};
  const C = (id, o) => { INFO[id] = { vocab: id, ...o }; return null; };
  const IMG = "assets/kap1/";

  const CARDS = [
    // ---------- Familie ----------
    W("geboren", { p: "An diesem Tag kommt ein Mensch auf die Welt.", i: "👶📅", c: "sein + …: Ich bin 2001 … .", rel: "der Geburtstag" }),
    C("geschieden", { p: "Mann und Frau waren verheiratet. Jetzt sind sie offiziell nicht mehr zusammen.", i: "💔📄", rel: "Gegenteil: verheiratet" }),
    W("heiraten", { p: "Zwei Menschen sagen „Ja“ zueinander und sind dann ein Ehepaar.", i: "💍", f: "heiratet · hat geheiratet", c: "+ A (jemanden …)", rel: "die Hochzeit" }),
    W("hochzeit", { p: "Das große Fest für ein Paar am Tag, an dem es „Ja“ sagt.", i: "👰🤵🎉", rel: "heiraten" }),
    W("romantisch", { p: "Kerzen, Blumen, leise Musik und Liebe: So ist ein Abend für zwei Verliebte.", i: "🕯️🌹❤️" }),
    W("rentner", { p: "Ein älterer Mann arbeitet nicht mehr. Er bekommt jeden Monat Geld, weil er früher gearbeitet hat.", i: "👴", rel: "die Rente" }),
    W("rentnerin", { p: "Eine ältere Frau arbeitet nicht mehr. Sie bekommt jeden Monat Geld, weil sie früher gearbeitet hat.", i: "👵", rel: "die Rente" }),

    // ---------- Beruf und Uni ----------
    C("ausbildung", { p: "Nach der Schule lernt man einen Beruf: in einer Firma und in der Berufsschule.", i: "🧑‍🔧📚" }),
    C("abschliessen", { p: "Etwas zu Ende bringen, z. B. die Schule oder das Studium. Danach hat man ein Zeugnis.", i: "🎓✅", f: "schließt ab · hat abgeschlossen", c: "+ A" }),
    W("beenden", { p: "Etwas fertig machen. Danach ist es vorbei.", i: "🏁", f: "beendet · hat beendet", c: "+ A", rel: "Gegenteil: anfangen, beginnen" }),
    W("arbeit", { p: "Das macht man im Beruf, oft von Montag bis Freitag. Man bekommt Geld dafür.", i: "💼" }),
    C("ueberstunde", { p: "Der Arbeitstag ist eigentlich vorbei, aber man bleibt noch eine Stunde länger im Büro.", i: "⏰💼➕" }),
    W("augenoptiker", { p: "Er testet die Augen und macht Brillen.", i: "👓👨" }),
    W("augenoptikerin", { p: "Sie testet die Augen und macht Brillen.", i: "👓👩" }),
    W("bankkaufmann", { p: "Er arbeitet in einer Bank und hilft den Kunden mit Geld und Konten.", i: "🏦👨" }),
    W("bankkauffrau", { p: "Sie arbeitet in einer Bank und hilft den Kunden mit Geld und Konten.", i: "🏦👩" }),
    W("biologie", { p: "Das Fach über Pflanzen, Tiere und den Körper.", i: "🧬🌿" }),
    W("mathematik", { p: "Das Fach mit Zahlen und Rechnen: 2 + 2 = 4.", i: "➗🔢" }),
    C("note", { p: "Für eine Prüfung bekommt man eine Zahl: 1 ist sehr gut, 6 ist sehr schlecht.", i: "📝1️⃣" }),

    // ---------- Wohnen ----------
    C("mieten", { p: "Man bezahlt jeden Monat und darf eine Wohnung (oder ein Auto) benutzen. Sie gehört einem aber nicht.", i: "🔑💶", f: "mietet · hat gemietet", c: "+ A", rel: "die Miete" }),
    W("renovieren", { p: "Eine alte Wohnung wieder schön machen: neue Farbe, neuer Boden.", i: "🖌️🏠", f: "renoviert · hat renoviert", c: "+ A" }),
    C("stadtzentrum", { p: "Die Mitte einer Stadt: viele Geschäfte, Cafés und Menschen.", i: "🏙️" }),
    C("land", { p: "Nicht in der Stadt: Felder, Tiere und kleine Dörfer.", i: "🌾🐄", c: "auf dem … leben", rel: "Gegenteil: in der Stadt" }),
    W("weitersuchen", { p: "Man hat etwas noch nicht gefunden, aber man gibt nicht auf.", i: "🔍➡️", f: "sucht weiter · hat weitergesucht" }),
    W("zusammenleben", { p: "Zwei oder mehr Menschen haben eine Wohnung und teilen den Alltag.", i: "🏠👫", f: "lebt zusammen · hat zusammengelebt" }),

    // ---------- Freizeit & Verabredung ----------
    C("vorschlagen", { p: "Man hat eine Idee für alle und sagt: „Wir können doch …!“", i: "💡🗣️", f: "schlägt vor · hat vorgeschlagen", c: "+ A", rel: "der Vorschlag" }),
    C("absagen", { p: "Man hat einen Termin, kann aber nicht kommen und sagt das vorher.", i: "❌📅", f: "sagt ab · hat abgesagt", c: "+ A", rel: "Gegenteil: zusagen" }),
    W("zusagen", { p: "Jemand lädt Sie ein und Sie antworten: „Ja, ich komme!“", i: "✅📅", f: "sagt zu · hat zugesagt", rel: "Gegenteil: absagen" }),
    C("einverstanden", { p: "Ich finde die Idee gut und sage Ja dazu.", i: "👍🤝" }),
    W("aendern", { p: "Etwas anders machen, z. B. die Uhrzeit oder den Plan.", i: "🔄", f: "ändert · hat geändert", c: "+ A" }),
    C("verein", { p: "Eine Gruppe mit dem gleichen Hobby, z. B. Fußball. Man ist dort Mitglied.", i: "⚽👥" }),
    C("anmelden", { p: "Man schreibt seinen Namen auf eine Liste und ist dann bei einem Kurs oder Club dabei.", i: "📝✅", f: "meldet sich an · hat sich angemeldet", c: "sich … (in / bei + D, für + A)" }),
    C("teilnehmen", { p: "Man ist bei einem Kurs oder Spiel dabei und macht mit.", i: "🙋", f: "nimmt teil · hat teilgenommen", c: "an + D" }),
    W("gemeinsam", { p: "Nicht allein, sondern zusammen mit anderen.", i: "👥", rel: "zusammen" }),
    C("organisieren", { p: "Alles für ein Fest oder eine Reise planen: Wer? Wann? Wo?", i: "🗂️🎉", f: "organisiert · hat organisiert", c: "+ A" }),
    W("flohmarkt", { p: "Draußen verkaufen Leute alte Sachen sehr billig.", i: "🧸👕💶" }),
    W("liegen", { p: "Der Körper ist waagerecht, z. B. im Bett oder auf dem Sofa.", i: "🛋️", f: "liegt · hat gelegen" }),
    W("pferd", { p: "Ein großes Tier mit vier Beinen. Man kann auf ihm sitzen und ausreiten.", i: "🐴" }),
    W("reiten", { p: "Man sitzt auf einem Pferd und das Pferd läuft.", i: "🏇", f: "reitet · ist geritten" }),
    W("spannend", { p: "So interessant, dass man unbedingt wissen möchte, wie es weitergeht.", i: "🤩📖" }),

    // ---------- Im Restaurant ----------
    W("aufenthalt", { p: "Die Zeit, die man an einem Ort ist, z. B. im Hotel oder im Restaurant.", i: "⏳📍", img: IMG + "kb_9c_lichtlos.webp" }),
    W("eingang", { p: "Durch diese Tür geht man in ein Haus hinein.", i: "🚪➡️", rel: "Gegenteil: der Ausgang" }),
    W("empfangen", { p: "Man wartet an der Tür und sagt „Herzlich willkommen!“ zu den Gästen.", i: "🤝🚪", f: "empfängt · hat empfangen", c: "+ A" }),
    W("platz", { p: "Hier sitzt man, z. B. im Restaurant, im Kino oder im Zug.", i: "💺" }),
    W("informieren", { p: "Man liest oder fragt, um etwas zu wissen, z. B. auf einer Homepage.", i: "ℹ️💻", f: "informiert (sich) · hat (sich) informiert", c: "(sich) über + A", img: IMG + "kb_9d_homepage.webp" }),
    W("auswaehlen", { p: "Es gibt viele Möglichkeiten und man nimmt eine davon.", i: "☝️📋", f: "wählt aus · hat ausgewählt", c: "+ A" }),
    C("reservierung", { p: "Man ruft vorher an: „Einen Tisch für zwei Personen um acht, bitte.“", i: "📞🍽️", rel: "reservieren" }),
    W("spaetestens", { p: "Nicht nach diesem Zeitpunkt. Früher ist kein Problem.", i: "⏰⛔" }),
    W("bitter", { p: "So schmeckt eine Grapefruit oder starker Kaffee ohne Zucker.", i: "☕", img: "assets/kap1_v2/ws_ub10/card_05.jpg" }),
    W("salzig", { p: "So schmecken Chips oder das Wasser im Meer.", i: "🧂", img: "assets/kap1_v2/ws_ub10/card_04.jpg" }),
    W("sauer", { p: "So schmeckt eine Zitrone.", i: "🍋", img: "assets/kap1_v2/ws_ub10/card_03.jpg" }),
    W("scharf", { p: "So schmeckt Chili: Der Mund brennt!", i: "🌶️", img: "assets/kap1_v2/ws_ub10/card_01.jpg" }),
    W("wc", { p: "Das kleine Zimmer mit der Toilette.", i: "🚻" }),
    W("weiterhelfen", { p: "Jemand hat ein Problem. Sie geben ihm Hilfe, und dann kommt er gut voran.", i: "🆘🤝", f: "hilft weiter · hat weitergeholfen", c: "+ D" }),
    W("aus_sein", { p: "Das Gerät funktioniert gerade nicht, man hat es ausgemacht.", i: "📴", rel: "Gegenteil: an sein" }),
    W("zigarette", { p: "Man raucht sie. Sie ist klein, weiß und brennt.", i: "🚬" }),

    // ---------- Mit allen Sinnen lernen ----------
    W("fuehlen", { p: "Man merkt mit den Händen oder der Haut, ob etwas warm, weich oder hart ist.", i: "✋", f: "fühlt · hat gefühlt", c: "+ A", img: IMG + "kb_10_sinne.webp" }),
    W("gegenstand", { p: "Ein Ding, eine Sache: z. B. ein Schlüssel, ein Stift, ein Löffel.", i: "🔑✏️🥄" }),
    W("sinn", { p: "Sehen, Hören, Riechen, Schmecken, Fühlen: Davon hat der Mensch fünf.", i: "👁️👂👃👅✋", img: IMG + "kb_10_sinne.webp" }),
    W("lernerfahrung", { p: "Das, was man in einem Kurs erlebt und danach weiß.", i: "🧠✨" }),
    W("von_zu", { p: "Man geht vom einen Ort zum nächsten: Station 1 → Station 2.", i: "📍➡️📍" }),
    W("zuhoeren", { p: "Man ist leise und passt genau auf, was jemand sagt.", i: "👂", f: "hört zu · hat zugehört", c: "+ D" }),

    // ---------- Wichtige Wörter & Grammatik ----------
    C("angst", { p: "Dieses Gefühl hat man im Dunkeln oder vor einem großen Hund.", i: "😨", c: "… haben (vor + D)" }),
    W("grippe", { p: "Eine Krankheit mit Fieber, Kopfschmerzen und Husten.", i: "🤒" }),
    W("handy", { p: "Das kleine Telefon für die Tasche.", i: "📱" }),
    W("fast", { p: "Nicht ganz, nur ein bisschen weniger: 99 von 100.", i: "🤏" }),
    W("also", { p: "Damit sagt man: Das ist das Ergebnis von dem, was ich gerade gesagt habe.", i: "➡️💡" }),
    C("fliessend", { p: "Man spricht eine Sprache sehr gut, ohne Pausen und ohne lange zu denken.", i: "🗣️💬" }),
    C("rufen", { p: "Man sagt laut den Namen von jemandem, damit er kommt.", i: "📣", f: "ruft · hat gerufen", c: "+ A", img: IMG + "ub_9b_kellner.webp" }),
    W("sehen", { p: "Mit den Augen etwas wahrnehmen. „Mal …!“ heißt: Wir warten, dann wissen wir es.", i: "👀", f: "sieht · hat gesehen", c: "+ A" }),
    C("weil", { p: "Mit diesem Wort beginnt ein Grund. Die Frage dazu: Warum?", i: "❓➡️", c: "Nebensatz: Verb am Ende" }),
    W("begruenden", { p: "Man sagt, warum man etwas macht oder denkt.", i: "💬❓", f: "begründet · hat begründet", c: "+ A" }),
    W("dafuer", { p: "Etwas fehlt, aber es gibt etwas anderes, das genauso gut ist.", i: "⚖️" }),
    W("was", { p: "Im Gespräch die kurze Form von „etwas“.", i: "💬" }),
    W("von_nach", { p: "Man fährt oder zieht aus einer Stadt in eine andere Stadt.", i: "🏙️➡️🏙️" }),
    W("folgend", { p: "Das, was danach oder unten kommt.", i: "⬇️" }),
    W("genitiv", { p: "Grammatik: Er zeigt, wem etwas gehört, z. B. Julias Schwester.", i: "🔤" }),
    W("hauptsatz", { p: "Grammatik: Dieser Satz kann allein stehen. Das konjugierte Verb ist auf Position 2.", i: "🔤" }),
    W("nebensatz", { p: "Grammatik: Er kann nicht allein stehen, z. B. „…, weil …“. Das Verb steht am Ende.", i: "🔤" }),
    W("folgen", { p: "Etwas kommt danach oder geht hinter etwas her.", i: "➡️", f: "folgt · ist gefolgt", c: "+ D" }),
    W("ganz", { p: "Hier: vollständig, total, z. B. „… am Ende“.", i: "💯" }),
    W("konjugiert", { p: "Grammatik: Das Verb hat die Endung für die Person, z. B. ich komme, er kommt.", i: "🔤" }),

    // ---------- Nomen-Verb-Verbindungen ----------
    NV("ausbildung_machen", { covers: ["ausbildung"], de: "eine Ausbildung machen", p: "Nach der Schule einen Beruf lernen.", i: "🧑‍🔧📚", cloze: "eine Ausbildung ___", ans: "machen", ar: "يعمل تدريبًا مهنيًا", task: "kb_1b" }),
    NV("ausbildung_abschliessen", { covers: ["abschliessen"], de: "die Ausbildung abschließen", p: "Am Ende die Prüfung schaffen und mit der Ausbildung fertig sein.", i: "🎓✅", cloze: "die Ausbildung ___", ans: "abschließen", ar: "ينهي التدريب المهني", task: "kb_3c" }),
    NV("ueberstunden_machen", { covers: ["ueberstunde"], de: "Überstunden machen", p: "Länger arbeiten, als man muss.", i: "⏰💼", cloze: "Überstunden ___", ans: "machen", ar: "يعمل ساعات إضافية", task: "kb_6b" }),
    NV("tisch_reservieren", { de: "einen Tisch reservieren", p: "Vorher im Restaurant anrufen: „Wir kommen um acht, zu viert.“", i: "📞🍽️", cloze: "einen Tisch ___", ans: "reservieren", ar: "يحجز طاولة", task: "ub_9b" }),
    NV("reservierung_machen", { covers: ["reservierung"], de: "eine Reservierung machen", p: "Vorher einen Platz für später sichern.", i: "📅🍽️", cloze: "eine Reservierung ___", ans: "machen", ar: "يقوم بحجز", task: "kb_9c" }),
    NV("fest_organisieren", { covers: ["organisieren"], de: "ein Fest organisieren", p: "Alles für eine Party planen.", i: "🗂️🎉", cloze: "ein Fest ___", ans: "organisieren", ar: "ينظّم حفلة", task: "kb_3a" }),
    NV("kurs_teilnehmen", { covers: ["teilnehmen"], de: "an einem Kurs teilnehmen", p: "In einem Kurs dabei sein und mitmachen.", i: "🙋📚", cloze: "an einem Kurs ___", ans: "teilnehmen", ar: "يشارك في دورة", task: "kb_3a" }),
    NV("verein_anmelden", { covers: ["verein", "anmelden"], de: "sich in einem Verein anmelden", p: "Mitglied in einem Sportclub werden.", i: "📝⚽", cloze: "sich in einem Verein ___", ans: "anmelden", ar: "يسجّل في نادٍ", task: "kb_3a" }),
    NV("verabredung_absagen", { covers: ["absagen"], de: "eine Verabredung absagen", p: "Sagen: „Ich kann leider nicht kommen.“", i: "❌📅", cloze: "eine Verabredung ___", ans: "absagen", ar: "يلغي موعدًا", task: "kb_8b" }),
    NV("termin_vorschlagen", { covers: ["vorschlagen"], de: "einen Termin vorschlagen", p: "Fragen: „Wie wäre es am Freitag um fünf?“", i: "💡📅", cloze: "einen Termin ___", ans: "vorschlagen", ar: "يقترح موعدًا", task: "kb_8c" }),
    NV("noten_bekommen", { covers: ["note"], de: "gute Noten bekommen", p: "In der Prüfung sehr gut sein.", i: "📝⭐", cloze: "gute Noten ___", ans: "bekommen", ar: "يحصل على درجات جيدة", task: "kb_3a" }),
    NV("auto_mieten", { covers: ["mieten"], de: "ein Auto mieten", p: "Für die Reise ein Auto benutzen und dafür bezahlen.", i: "🚗🔑", cloze: "ein Auto ___", ans: "mieten", ar: "يستأجر سيارة", task: "kb_3a" }),
    NV("wohnung_finden", { de: "eine Wohnung finden", p: "Lange suchen – und am Ende hat man ein Zuhause.", i: "🔍🏠", cloze: "eine Wohnung ___", ans: "finden", ar: "يجد شقة", task: "kb_3c" }),
    NV("stelle_finden", { de: "eine Stelle finden", p: "Einen neuen Job bekommen.", i: "💼✅", cloze: "eine Stelle ___", ans: "finden", ar: "يجد وظيفة", task: "ub_3c" }),
    NV("studium_beginnen", { de: "ein Studium beginnen", p: "Das erste Semester an der Uni fängt an.", i: "🎓🚀", cloze: "ein Studium ___", ans: "beginnen", ar: "يبدأ الدراسة الجامعية", task: "kb_3c" }),
    NV("angst_haben", { covers: ["angst"], de: "Angst haben", p: "Sich im Dunkeln nicht sicher fühlen.", i: "😨", cloze: "Ich ___ im Dunkeln ___.", ans: "habe … Angst", ar: "يخاف", task: "kb_9c" }),
    NV("besuch_bekommen", { de: "Besuch bekommen", p: "Freunde oder Familie kommen zu mir nach Hause.", i: "🏠👋", cloze: "Besuch ___", ans: "bekommen", ar: "يأتيه زوار", task: "ub_8b" }),
    NV("kellner_rufen", { covers: ["rufen"], de: "den Kellner rufen", p: "Im Restaurant laut machen, damit jemand zum Tisch kommt.", i: "📣🍽️", cloze: "den Kellner ___", ans: "rufen", ar: "ينادي النادل", task: "ub_9b", img: IMG + "ub_9b_kellner.webp" }),
    NV("rechnung_bezahlen", { de: "die Rechnung bezahlen", p: "Am Ende im Restaurant das Geld geben.", i: "🧾💶", cloze: "die Rechnung ___", ans: "bezahlen", ar: "يدفع الحساب", task: "ub_9b" }),
    NV("essen_bestellen", { de: "das Essen bestellen", p: "Dem Kellner sagen, was man essen möchte.", i: "🗣️🍝", cloze: "das Essen ___", ans: "bestellen", ar: "يطلب الطعام", task: "ub_9b" }),
    NV("radtour_machen", { de: "eine Radtour machen", p: "Mit dem Fahrrad einen Tag lang unterwegs sein.", i: "🚴🌳", cloze: "eine Radtour ___", ans: "machen", ar: "يقوم بجولة بالدراجة", task: "ub_8a" }),
    NV("picknick_machen", { de: "ein Picknick machen", p: "Draußen im Park auf einer Decke essen.", i: "🧺🌳", cloze: "ein Picknick ___", ans: "machen", ar: "يقوم بنزهة طعام", task: "ub_8b" }),
    NV("nachricht_bekommen", { de: "eine Nachricht bekommen", p: "Auf dem Handy steht: „1 neue SMS“.", i: "📱✉️", cloze: "eine Nachricht ___", ans: "bekommen", ar: "تصله رسالة", task: "kb_9c" }),
    NV("augen_zumachen", { de: "die Augen zumachen", p: "Nichts mehr sehen wollen: Die Augen sind geschlossen.", i: "🙈", cloze: "die Augen ___", ans: "zumachen", ar: "يغمض عينيه", task: "kb_10" }),

    // ---------- Redemittel: a short chat with people from the book ----------
    // who = who writes to you, a = their message, b = your reply ({…} = the gap = answer),
    // fn = what you do with the phrase, alt = other phrases from the book for the same thing,
    // hint = shown under the gap (Kurzformen: the long form), de = the line in the book.
    // --- sich vorstellen (KB 2b) ---
    RM("herkunft", { fn: "selbst", who: "Matteo", a: "Hallo, ich bin Matteo. Woher kommst du?", b: "Hallo! Ich {komme aus} Ägypten, aber ich lebe jetzt in Berlin.", de: "Ich komme aus … / Ich lebe jetzt in …", ar: "أنا من … / أعيش الآن في …", task: "kb_2b" }),
    RM("wohnen", { covers: ["stadtzentrum", "land"], fn: "selbst", who: "Matteo", a: "Wohnst du in der Stadt?", b: "Nein, ich lebe {auf dem Land}. Da ist es schön ruhig.", alt: "Ich wohne im Stadtzentrum. / Ich lebe in einem Apartment.", de: "Ich lebe auf dem Land. / Ich wohne im Stadtzentrum. / Ich lebe in einem Apartment.", ar: "أعيش في الريف / في وسط المدينة / في شقة", task: "kb_2b" }),
    RM("familie", { fn: "selbst", who: "Matteo", a: "Erzähl mal, hast du Geschwister?", b: "Ja, {mein Bruder} studiert Medizin, und meine Schwester ist noch in der Schule.", alt: "Meine Eltern … / Meine Schwester …", de: "Meine Eltern … / Mein Bruder … / Meine Schwester …", ar: "والداي … / أخي … / أختي …", task: "kb_2b" }),
    RM("familienstand", { covers: ["geschieden"], fn: "selbst", who: "Matteo", a: "Bist du verheiratet?", b: "Nein, ich bin {ledig}. Ich habe auch keine Kinder.", alt: "Ich bin verheiratet / geschieden. / Ich habe … Kinder.", de: "Ich bin verheiratet / geschieden / ledig. Ich habe … Kinder.", ar: "أنا متزوج / مطلّق / أعزب. لدي … أطفال", task: "kb_2b" }),
    RM("beruf", { fn: "selbst", who: "Matteo", a: "Und was machst du beruflich?", b: "Ich habe eine {Ausbildung} zur Bankkauffrau gemacht.", alt: "Ich arbeite als … / Ich studiere …", de: "Ich habe eine Ausbildung zum/zur … gemacht. / Ich arbeite als … / Ich studiere …", ar: "تدرّبت مهنيًا كـ … / أعمل كـ … / أدرس …", task: "kb_2b" }),
    RM("freizeit", { fn: "selbst", who: "Matteo", a: "Was machst du gern am Wochenende?", b: "{In der Freizeit} spiele ich Fußball oder ich koche gern.", alt: "In der Freizeit mache / gehe … / Ich … gern.", de: "In der Freizeit mache / gehe / spiele ich … / Ich … gern.", ar: "في وقت فراغي أمارس / أذهب / ألعب …", task: "kb_2b" }),
    RM("sprachen", { covers: ["fliessend"], fn: "selbst", who: "Matteo", a: "Du sprichst aber viele Sprachen!", b: "Ja, ich spreche Arabisch und Englisch {fließend}. Deutsch habe ich in Kairo gelernt.", alt: "Ich habe … gelernt.", de: "Ich spreche Deutsch / Englisch fließend. / Ich habe … gelernt.", ar: "أتحدث الألمانية / الإنجليزية بطلاقة / تعلمت …", task: "kb_2b" }),

    // --- sich verabreden (KB 8b) ---
    RM("vorschlag_zusammen", { fn: "vorschlag", who: "Julia", a: "Am Freitag kommt der neue Film mit Daniel Brühl!", b: "Cool! {Gehen wir} zusammen ins Kino?", de: "Gehen wir zusammen ins Kino?", ar: "هل نذهب معًا إلى …؟", task: "kb_8b" }),
    RM("vorschlag_lust", { fn: "vorschlag", who: "Jonas", a: "Was machst du am Sonntag?", b: "Ich möchte eine Radtour machen. Hast du auch {Lust}?", de: "Ich möchte … Hast du auch Lust?", ar: "أريد أن … هل لديك رغبة أيضًا؟", task: "kb_8b" }),
    RM("vorschlag_mitkommen", { fn: "vorschlag", who: "Julia", a: "Was machst du heute Nachmittag?", b: "Ich gehe schwimmen. {Kommst du mit}?", de: "Ich gehe schwimmen. Kommst du mit?", ar: "سأذهب إلى … هل تأتي معي؟", task: "kb_8b" }),
    RM("vorschlag_zeit", { fn: "vorschlag", who: "Jonas", a: "Wir müssen mal wieder zusammen kochen!", b: "Ja, gern! Hast du am Samstag {Zeit}?", de: "Hast du am Samstag Zeit?", ar: "هل لديك وقت يوم / الساعة …؟", task: "kb_8b" }),
    RM("zusage_idee", { fn: "zusage", who: "Julia", a: "Wollen wir am Sonntag ein Picknick im Park machen?", b: "Das ist eine gute {Idee}!", alt: "Oh ja, gern. / Einverstanden.", de: "Das ist eine gute Idee.", ar: "هذه فكرة جيدة", task: "kb_8b" }),
    RM("zusage_gern", { fn: "zusage", who: "Jonas", a: "Kommst du heute Abend zu meiner Party?", b: "Oh ja, {gern}!", alt: "Das ist eine gute Idee. / Einverstanden.", de: "Oh ja, gern.", ar: "أوه نعم، بكل سرور", task: "kb_8b" }),
    RM("zusage_passt", { covers: ["einverstanden"], fn: "zusage", who: "Julia", a: "Treffen wir uns um acht vor dem Kino?", b: "Ja, das {passt}. Bis dann!", alt: "Einverstanden.", de: "Einverstanden. / Ja, das passt.", ar: "موافق / نعم، هذا مناسب", task: "kb_8b" }),
    RM("absage_aber", { fn: "absage", who: "Jonas", a: "Kommst du morgen mit ins Museum?", b: "Ich möchte gern, {aber} ich muss leider arbeiten.", alt: "Schade, da geht es leider nicht.", de: "Ich möchte gern, aber …", ar: "أودّ ذلك، لكن …", task: "kb_8b" }),
    RM("absage_schade", { fn: "absage", who: "Julia", a: "Hast du am Montag um 18 Uhr Zeit?", b: "Schade, da {geht} es leider nicht.", alt: "Da kann ich leider nicht, weil …", de: "Schade, da geht es leider nicht.", ar: "للأسف، هذا الوقت لا يناسبني", task: "kb_8b" }),
    RM("absage_weil", { covers: ["weil"], fn: "absage", who: "Jonas", a: "Gehen wir am Samstag tanzen?", b: "Da kann ich leider nicht, {weil} ich Besuch bekomme.", alt: "Ich möchte gern, aber …", de: "Da kann ich leider nicht, weil …", ar: "للأسف لا أستطيع، لأن …", task: "kb_8b" }),
    RM("frage_wann", { fn: "frage", who: "Julia", a: "Ich möchte mal mit dir Tennis spielen.", b: "Super! {Wann} möchtest du spielen?", de: "Wann möchtest du …?", ar: "متى تريد أن …؟", task: "kb_8b" }),
    RM("frage_los", { fn: "frage", who: "Jonas", a: "Am Sonntag machen wir einen Ausflug an den See.", b: "Toll! Um wie viel Uhr {geht es los}?", alt: "Wann geht es los?", de: "Wann / Um wie viel Uhr geht es los?", ar: "متى / في أي ساعة نبدأ؟", task: "kb_8b" }),
    RM("frage_frueher", { fn: "frage", who: "Julia", a: "Treffen wir uns um 22 Uhr?", b: "Hm, geht es auch ein bisschen {früher}?", alt: "Geht es auch (ein bisschen) später?", de: "Geht es auch (ein bisschen) früher / später?", ar: "هل يمكن أبكر / أبعد قليلًا؟", task: "kb_8b" }),
    RM("frage_mitbringen", { fn: "frage", who: "Jonas", a: "Am Samstag feiere ich meinen Geburtstag!", b: "Super, ich komme! Kann ich etwas {mitbringen}?", de: "Kann ich etwas mitbringen?", ar: "هل أستطيع أن أحضر شيئًا؟", task: "kb_8b" }),

    // --- Kurzformen in Nachrichten (KB 6b): write the short form ---
    RM("kurz_mache", { fn: "kurz", who: "Marie", a: "Kannst du noch Brot kaufen?", b: "{Mach ich.} 👍", hint: "lang: „Das mache ich.“", de: "Mach ich.", ar: "سأفعل ذلك (صيغة مختصرة)", task: "kb_6b" }),
    RM("kurz_komme", { fn: "kurz", who: "Ben", a: "Party am Freitag bei mir! 🎉", b: "{Komme gern}!", hint: "lang: „Ich komme gern.“", de: "Komme gern.", ar: "آتي بكل سرور (مختصر)", task: "kb_6b" }),
    RM("kurz_gesehen", { fn: "kurz", who: "Marie", a: "Hallo! Wie geht's dir?", b: "Hey! {Lang nicht gesehen}! Mir geht's gut.", hint: "lang: „Ich habe dich lang nicht gesehen.“", de: "Lang nicht gesehen.", ar: "لم أرك منذ زمن (مختصر)", task: "kb_6b" }),
    RM("kurz_alles", { fn: "kurz", who: "Ben", a: "Hast du alles für das Picknick?", b: "Ja, {alles da}!", hint: "lang: „Es ist alles da.“", de: "Alles da.", ar: "كل شيء موجود (مختصر)", task: "kb_6b" })
  ];

  window.FLASHCARDS = window.FLASHCARDS || {};
  window.FLASHCARDS.kap1 = { chapter: 1, cards: CARDS.filter(Boolean), wordInfo: INFO };
})();
