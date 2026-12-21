// Capture each original chapter before loading the next one.
if (window.BOOK_CHAPTER_DATA) {
  (window.PLATFORM_SOURCES ||= []).push(window.BOOK_CHAPTER_DATA);
  window.BOOK_CHAPTER_DATA = null;
}
