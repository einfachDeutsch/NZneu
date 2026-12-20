/* Karteikarten icons: plain emoji in the card data → the same Noto Emoji SVG on every device.
   Files: assets/icons/noto/emoji_u<hex>[_<hex>…].svg (Apache 2.0). An emoji without a file
   falls back to the device's own emoji. */
(() => {
  "use strict";
  const BASE = (document.currentScript && document.currentScript.dataset.base) || "assets/icons/noto/";
  const seg = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter("de", { granularity: "grapheme" }) : null;
  const split = s => seg ? [...seg.segment(s)].map(x => x.segment) : Array.from(s);
  const file = g => "emoji_u" + Array.from(g).map(c => c.codePointAt(0)).filter(cp => cp !== 0xfe0f).map(cp => cp.toString(16).padStart(4, "0")).join("_") + ".svg";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function html(str, cls = "fc-ico") {
    return split(String(str || "")).filter(g => g.trim()).map(g =>
      `<img class="${cls}" src="${BASE}${file(g)}" alt="${esc(g)}" draggable="false" onerror="this.replaceWith(document.createTextNode(this.alt))">`
    ).join("");
  }
  window.FCIcons = { html, file };
})();
