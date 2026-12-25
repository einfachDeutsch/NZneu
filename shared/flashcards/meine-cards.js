/* ============================================================================
   Meine Wörter — words from outside the book (articles, videos, everyday life).
   Shown in the Karten app (karten/) next to the 12 chapters.
   How to add words: karten/WOERTER-HINZUFUEGEN.md, then run karten/build.mjs.
   Deck number 900: progress is saved as netzwerk_v2_fc_kap900 and synced like a chapter.
   A word that already has a card in a chapter gets no second card: "shared" points to that card
   ({ kap, id, src }). It then belongs to both sections, with one id and one learning progress.
   Never change the id of a published card: the learning progress hangs on it.
   ============================================================================ */
window.FLASHCARDS = window.FLASHCARDS || {};
window.FLASHCARDS.kap900 = {
  chapter: 900,
  sources: {
    beispiel: { title: "Beispiel: Umzug", type: "text", url: "", date: "2026-12-25" }
  },
  shared: [
    { kap: 10, id: "w_einziehen", src: "beispiel" }
  ],
  cards: [
    { id: "m_nachmieter", src: "beispiel", kind: "word", de: "der Nachmieter, Nachmieter", speak: "der Nachmieter",
      p: "Ich ziehe aus. Diese Person wohnt danach in meiner Wohnung.", i: "🏠🔑", rel: "der Vormieter (wohnt vorher dort)",
      ex: "Wir suchen einen Nachmieter für unsere Wohnung.", ar: "المستأجر التالي (الذي يسكن بعدك)" },
    { id: "m_vermieter", src: "beispiel", kind: "word", de: "der Vermieter, Vermieter", speak: "der Vermieter",
      p: "Ihm gehört die Wohnung. Ich bezahle ihm jeden Monat Geld.", i: "👨🏠💶", rel: "der Mieter (wohnt in der Wohnung)",
      ex: "Der Vermieter hat uns den Schlüssel gegeben.", ar: "المؤجِّر / صاحب البيت" },
    { id: "m_umzugskarton", src: "beispiel", kind: "word", de: "der Umzugskarton, Umzugskartons", speak: "der Umzugskarton",
      p: "Eine große Box aus Papier. Man packt Bücher und Teller hinein, wenn man die Wohnung wechselt.", i: "📚➡️🏠",
      ex: "Die Bücher sind schon im Umzugskarton.", ar: "كرتونة نقل الأثاث" },
    { id: "m_streichen", src: "beispiel", kind: "word", de: "streichen", f: "streicht · hat gestrichen", c: "+ A",
      p: "Den Wänden eine neue Farbe geben.", i: "🖌️🏠",
      ex: "Am Wochenende streichen wir das Schlafzimmer.", ar: "يدهن (الحائط)" },
    { id: "m_sich_lohnen", src: "beispiel", kind: "word", de: "sich lohnen", f: "lohnt sich · hat sich gelohnt",
      p: "Es kostet Zeit oder Geld, aber das Ergebnis ist gut.", i: "👍💶",
      ex: "Der lange Weg lohnt sich: Die Wohnung ist wunderschön.", ar: "يستحق (العناء / الثمن)" },
    { id: "m_platz_sparen", src: "beispiel", kind: "nv", de: "Platz sparen", cloze: "Platz ___", ans: "sparen", f: "spart Platz · hat Platz gespart",
      p: "Die Wohnung ist klein. Mit einem Klappbett bleibt mehr frei.", i: "🛋️👍",
      ex: "Mit dem kleinen Tisch sparen wir viel Platz.", ar: "يوفّر مساحة" },
    { id: "m_auf_jeden_fall", src: "beispiel", kind: "rm", de: "Auf jeden Fall!", fn: "zusage", who: "Julia",
      a: "Kommst du am Samstag und hilfst mir beim Umzug?", b: "Ja, {auf jeden Fall}! Wann soll ich da sein?",
      alt: "Ja, klar! / Ja, natürlich!", ar: "بالتأكيد / على أي حال" }
  ]
};
