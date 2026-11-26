# Design guidelines

The design guideline has not been shared yet. Until then, the values below come from the Figma frame (node `6942:13608`) and live in `css/tokens.css`.

## Current tokens

| Token | Value | Use |
|---|---|---|
| `--ink` | #0A0C0B | dark backgrounds, body text on light |
| `--mint` | #76DDAC | accent, primary buttons, highlights |
| `--green` | #0B7443 | eyebrows on light backgrounds, stamp |
| `--paper` | #F5F5F3 | light section backgrounds, cards |
| `--g-100` … `--g-700` | #D5D9D6 … #3A403C | greys for secondary text and lines |
| `--f-head` | Inter 200–700 | headings and numbers |
| `--f-body` | Fira Sans 300–600 | body, labels, buttons |
| `--max` | 1320px | content width |

## When the guideline arrives

1. Update `css/tokens.css` first; every section reads from it.
2. Some colours are still hard-coded: the card themes in `css/sections/members.css` and the SVG fills in `js/sections/members.js`. Change those next.
3. Re-run `qa/a11y.html` at both widths. Colour changes can break contrast.
4. Record the guideline's type scale and spacing here, and map each to a token.
