# Adding a chapter to the v2 Digital Edition

All chapters share one engine. A chapter is only data files plus one small HTML shell.
Kapitel 4 (`Kapitel 4 v2.html`) is the reference chapter with hand-made, print-faithful pages.
Kapitel 1 (`Kapitel 1 v2.html`) is the reference for what a chapter offers.
Kapitel 2 (`Kapitel 2 v2.html`) is the template for new chapters: full page images from the book PDFs,
a transparent text layer and answer fields on the printed page.

## Shared engine (same for every chapter, do not copy)

| File | Role |
|---|---|
| `shared/book-view.js` + `book-view.css` | Book viewer, task checking, audio/video docks, Lesemodus, zoom, bottom nav, Fehler, resume |
| `shared/book-annotations.js` | Pen, marker, notes, Mark & Translate |
| `shared/book-studio-addons.js` | Wortschatz üben, Allgemeine Medien, progress, bookmarks/lists |
| `shared/teacher-notes.js` | "Notizen" button + drawer (reads `TEACHER_NOTES.kap<N>`) |
| `shared/review-mode.js` + `.css` | Lernen / Wiederholen + Abschlusstest (reads `CHAPTER_TESTS.kap<N>`) |
| `shared/task-types.js` + `.css` | Renders classic task types (`book-two-col`, `book-pair-2col`, `book-double-blank`, `book-odd-one`, `book-flow`, `book-dialogue`, `book-inline-choice`, `book-matrix`, `book-order-dialog`, `book-horizontal`, `book-ub9a`, `matching`, `choice`, `tf`, `cloze`, `writing`) with the same answer keys as `shared/engine.js`. Load it in chapters that use classic task data (Kap. 4 does not need it). |

The engine takes the chapter number from `config.nr` and derives everything else:
storage keys (`netzwerk_interactive_kap<N>_v1`, `netzwerk_v2_{ui,tries,annots,lists,extra,review}_kap<N>`),
page title, header, "Klassische Ansicht" link (`Kapitel <N>.html`), `netzwerk_last_chapter`, sidebar labels and page ranges.
The progress, tries, annotation, list and extra keys already match the patterns in `cloud_sync.js`, so they sync without changes.

## Files per chapter

| File | Required | Global it sets |
|---|---|---|
| `shared/kap<N>-book-data.js` | yes | `window.BOOK_CHAPTER_DATA` |
| `shared/pages/kap<N>-pages.js` | no (generic layout is used without it) | `window.BOOK_PAGE_RENDERERS.kap<N>` |
| `shared/notes/<teacher>-a2-kap<N>.js` | no ("Lehrer-Tipps" says none yet) | `window.TEACHER_NOTES.kap<N>` |
| `shared/tests/kap<N>-test.js` | no ("Abschlusstest" says none yet) | `window.CHAPTER_TESTS.kap<N>` |
| `shared/pages/kap<N>-page-text.js`, `kap<N>-fields.js` | for the image route | `window.KAP<N>_PAGE_TEXT`, `window.KAP<N>_FX` |
| `shared/flashcards/kap<N>-cards.js` | no (no Karteikarten tab without it) | `window.FLASHCARDS.kap<N>` |
| `assets/kap<N>_v2/…` | as needed | images used by the data/pages files |

### 1. Data file `shared/kap<N>-book-data.js`

Copy the structure of `shared/kap4-book-data.js` and end it with
`window.BOOK_CHAPTER_DATA = { config, audioTracks, videoScenes, grammarCards, redemittelCards, modules, tasksById, allTasks, vocabData, onlineExercises, extraMedia, kbPages, ubPages }`.

`config` fields the engine reads:

- `nr` (required), `title`, `storageKey` (default `netzwerk_interactive_kap<N>_v1`), `backupName`
- `coverTopic`: sidebar label for the opening spread
- `specialPages`: `{ kurzKlar: { src: "KB", page: 53 }, rueckblick: { src: "UB", page: 55 }, lernwortschatz: { src: "UB", pages: [56, 57] } }` (links in "Buch-Referenzen", full chapter vocab on those pages)
- `searchExample`: example text in the search box
- `canDoItems`, `mediaSubtitle`, `kbAudioTitle`, … (same as Kap. 4)

Tasks: `{ id, source: "KB"|"ÜB", badge, title, instruction, type, items: [{ q, ans, alt }], options, wordBank, solutionText, audioId, audioId2, audioIds, videoId, grammarId, redemittelId }`.
Use `audioIds` when a task has 3+ tracks. Audio lines need `{ sp, txt, start, end }` (see AI_HANDOFF.md).

Optional `extraMedia`: `wortschatzModules` (with `deck: "pics"|"opposites"`), `pictureDeck` + `pictureDeckInfo { book, ref, aufgabe, taskId }`,
`oppositeDeck` + `oppositeDeckInfo`, `dachPins`, `dachFacts`, `clipsOverview`, `clipsOverviewNote`, `verlagsliste`.
Anything left out is simply hidden (no empty tabs).

### 2. Page file `shared/pages/kap<N>-pages.js` (optional, for print-faithful pages)

```js
(() => {
  window.BOOK_PAGE_RENDERERS = window.BOOK_PAGE_RENDERERS || {};
  window.BOOK_PAGE_RENDERERS.kap5 = function (kit) {
    const { DATA, escapeHtml, wrapEx, blankHtml, getTaskAnswerMap } = kit; // kit.state / kit.ui are live
    const R = {};
    R.kb_1a = (t, ctx) => wrapEx(t.id, "", `…`); // ctx.mode = "book" | "cutout"
    function renderKbPageHtml(meta) { … }        // return <div class="bk-page …">…</div>
    function renderUbPageHtml(meta) { … }
    function bind(root, api) { … }               // only for chapter-only widgets; api.saveState(), api.rerender(taskId)
    return { R, renderKbPageHtml, renderUbPageHtml, bind };
  };
})();
```

Every key is optional. A task without `R[id]` gets the generic layout (instruction, pictures, word bank,
one field per item, select box when `options` exist, text area for `type: "writing"`). A missing
`renderKbPageHtml` / `renderUbPageHtml` stacks the page's tasks under the normal page header/footer.
So a new chapter works with the data file alone, and hand-made renderers can follow task by task.
When `shared/task-types.js` is loaded, tasks without `R[id]` use it instead of the simple generic layout.

**Original pages as images (Kap. 2 route, for all new chapters).** The page is the image
`assets/kap<N>_v2/bg/kb16.webp` (1497×1996, from the book PDF). On top lie the transparent text
(`shared/pages/kap<N>-page-text.js`) and the answer fields, tool strips and task regions
(`shared/pages/kap<N>-fields.js`). Copy `shared/pages/kap2-pages.js` and `.css` as the renderer.
Lesemodus (task cards) exists on phones only (≤ 640 px); on laptop and tablet the book page is the only view.
Page numbers are those of the A2.1 / A2.2 books (`PAGE_MAP`). Old task data from `Kapitel <N>.html` can be
converted (same ids and answers, so progress stays shared with the classic page).

### 3. HTML shell `Kapitel <N> v2.html`

Copy `Kapitel 2 v2.html` and change the chapter number everywhere (title, labels, the chapter's `<link>` and script lines):

```html
<script src="shared/kap5-book-data.js"></script>
<script src="shared/pages/kap5-page-text.js"></script>
<script src="shared/pages/kap5-fields.js"></script>
<script src="shared/pages/kap5-pages.js"></script>
<script src="shared/notes/elhalawany-a2-kap5.js"></script>
<script src="shared/tests/kap5-test.js"></script>
<script src="shared/flashcards/kap5-cards.js"></script>
```

Titles and labels in the shell are filled in by the engine.

### 4. Publish

- `sw.js`: add the new files to `CORE_ASSETS` and bump `CACHE_NAME`.
- `index.html`: add the chapter number to `V2_CHAPTERS` and set its card `href: v2Href(<N>)`.

## Rules that still apply

- No Arabic shown by default, only behind the `AR` button / settings toggle. Keep `.ar` fields in data.
- Plain `<script>` tags only, no `fetch()` for chapter data (must work from `file://`).
- Never break the old `Kapitel <N>.html` pages or their `netzwerk_interactive_kap<N>_v1` progress.
