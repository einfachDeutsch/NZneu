# Noto Emoji (SVG)

Source: https://github.com/googlefonts/noto-emoji (folder `2D/svg`), Apache License 2.0 (see `LICENSE`).
Only the icons used by the Karteikarten are kept here, with their original file names
(`emoji_u` + code points in hex, joined by `_`, without `fe0f`).

Used through `shared/flashcards/fc-icons.js`: the card data keeps plain emoji in its `i` field;
the helper shows the matching SVG, so the icons look the same on every device.
To add icons for a new chapter, fetch the missing `emoji_u….svg` files from the same folder.
