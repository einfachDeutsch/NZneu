# Neue Wörter in die Karten-App aufnehmen (guide for any AI assistant)

The owner sends words, phrases, a pasted text or a link (article, video). Turn them into cards in
`shared/flashcards/meine-cards.js`. Everybody who uses the app sees them; the learning progress is personal.

1. **Read the source.** If a link cannot be read (paywall, no video transcript), say so and ask for the text. Never guess the content.
2. **Choose** words and expressions useful at A2–B1. Leave out A1 basics, names and rare words.
   Words the owner named himself are always taken. From a text take about 10–20, the most useful first.
3. **Base form**: *ist umgezogen* → `umziehen`; nouns with article and plural.
4. **One word, one card**: a word that already has a card in a chapter also belongs in "Meine Wörter", but with the same card.
   Add it to `shared` as `{ kap: 10, id: "w_…", src: "…" }`, never as a second card. If you write a card for it, the build stops
   and prints the right `shared` line. The card then shows in both sections with one learning progress.
5. **Show the list** (German + Arabic) and wait for his OK before publishing.
6. Add one entry to `sources` and the cards, then run `deno run -A karten/build.mjs` (or `node` / `bun`). It stops at mistakes.
7. Commit `shared/flashcards/meine-cards.js`, `karten/data.js`, `karten/files.js` and push, when the owner has agreed.

## Format
```js
sources: { umzug_dw: { title: "DW: Wohnung in Berlin", type: "artikel", url: "https://…", date: "2026-12-25" } }  // type: artikel | video | audio | text

{ id: "m_nachmieter", src: "umzug_dw", kind: "word", de: "der Nachmieter, Nachmieter", speak: "der Nachmieter",
  p: "…", i: "🏠🔑", f: "", c: "", rel: "", ex: "…", ar: "…" }
{ id: "m_platz_sparen", src: "…", kind: "nv", de: "Platz sparen", cloze: "Platz ___", ans: "sparen", p, i, ex, ar }
{ id: "m_auf_jeden_fall", src: "…", kind: "rm", de: "Auf jeden Fall!", fn: "zusage", who: "Julia", a: "…?", b: "Ja, {auf jeden Fall}! …", alt, ar }
```
- `p`: meaning in short, simple German (A1–A2 words), never with the answer in it. Arabic only in `ar`.
- `i`: one to three emoji, best those with a file in `assets/icons/noto/`.
- `f`: verb forms ("streicht · hat gestrichen"), `c`: case ("+ A"), `ex`: a short example, best the idea of the sentence in the source, in own words.
- `fn` (Redemittel): selbst, vorschlag, zusage, absage, frage, kurz, ueberrascht, kommentar, meinung, zustimmen, ablehnen, praesentieren. `who`: Matteo, Julia, Jonas, Marie, Ben.
- Never change or reuse the `id` of a published card.

After changes to the chapter cards or vocabulary run the build as well.
