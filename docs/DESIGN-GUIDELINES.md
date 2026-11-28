# Design guidelines

Source: **IHRC Brand guidelines, v1.0, November 2026** (23-page PDF). This page is the web summary of that book and maps each rule to the code. All values live in `css/tokens.css`.

The feel: a premium room that feels like an invitation, not a sales pitch. **Premium** (space, big confident type), **warm and open** (invite-only, never secretive), **peer-led** (real people, real events), **honest** (no hype, no invented numbers).

## Colour

Every layout is **60% white or black, 30% green, 10% beige**.

| Token | Hex | Brand name | Use |
|---|---|---|---|
| `--ink` | #0A0C0B | Black | Dark base, text on white |
| `--white` | #FFFFFF | White | Light base |
| `--paper` | #F5F5F3 | Soft white | Alternate light sections |
| `--forest` | #002C21 | Forest | Dark green ground |
| `--forest-2` | #003C2A | Forest raised | Panels on Forest |
| `--green` | #0B7443 | Green deep | Green text on white (eyebrows, stamp) |
| `--green-data` | #049D5E | Green | Data marks only |
| `--mint` | #76DDAC | Mint | Light green: primary buttons, active bars, focus ring |
| `--beige` | #E8D299 | Beige | 10% accent: number suffixes, key words on black, lines, icons |
| `--beige-light` | #E7D3AD | Light beige | The highlight marker behind headline words on white |
| `--g-100` … `--g-700` | #D5D9D6 … #3A403C | (site greys) | Secondary text and hairlines |

**Contrast (from the book).** Black on white 17.2:1, white on black 17.2:1, beige on black 11.7:1, white on green 4.8:1.
**Never:** beige text on white (1.9:1), light beige text on white (1.4:1), green #049D5E text on black (3.6:1), light beige on green (3.3:1). Any pairing not listed must be checked before use.

**No gradients, glows or shadows** except the two brand gradients (green #00201B→#008263, beige #CFBB7D→#E7D3AD).

## Typography

Two typefaces, both from Google Fonts. Cirka is used in the wordmark only; never set text in it.

| Token | Font | Use |
|---|---|---|
| `--f-head` | **Outfit** 200–700 | Headings: headlines, numbers, quotes |
| `--f-sub` | **Inter** 300–700 | Secondary: subheads, card titles, names |
| `--f-body` | **Inter** 300–700 (+ italic 400) | Paragraphs, labels, buttons, forms, captions |

### Web type scale

| Style | Font | Size / line-height, tracking | Use | In code |
|---|---|---|---|---|
| Display | Outfit 600 | 112 / 0.96, -0.045em | The hero line, once | — |
| Headline | Outfit 600 | 64–76 / 1.04, -0.04em | Page and section titles | `.h-xl`, `.hero-h`, `.inside-h` |
| Subhead | Inter 600 | 24–40 / 1.1, -0.03em | Panels and card titles | `.story__title`, `.pcard__t`, `.event__title` |
| Stat | Outfit 600 | 80 / 1, -0.05em | Big numbers | `.num__v`, `.teams__num` |
| Quote | Outfit 300 | 34 / 1.2 | Pull quotes | — |
| Lead | Inter 300 | 20 / 1.6 | Intro paragraphs | `.hero-lede`, `.inside__p` |
| Body | Inter 400 | 17 / 1.65 | Body copy | `.story__intro` |
| Eyebrow | Inter 500, caps | 13, +0.22em | Above every title | `.eyebrow` |
| Caption | Inter 400 | 13 / 1.5 | Sources and footnotes | `.teams__src`, `.pin-side__source` |

Nothing smaller than these minimums. Headlines tight and heavy, labels small and widely spaced.

### Signature moves

- **Highlight marker** (`.hl`, light beige): one per headline, two to five words, sharp (never rounded), never on body copy, never in another colour. On black, set the key words in beige text (`.accent`) instead of a block.
- **Big numbers**: Outfit SemiBold. The suffix (`+`, `M+`) is always in the accent colour: beige on black, green deep on white.
- No italics in headlines or body (italic Inter for footnotes only). Sentence case for headlines and buttons; capitals only for eyebrows and labels. Paragraphs max 600px (`--measure`).

## Layout

| Rule | Value | Token / code |
|---|---|---|
| Container | 1320px max, 5% side padding | `--max`, `.wrap` |
| Section padding | 128px top and bottom (88px on mobile) | `--section-y` |
| Paragraph width | 600px max | `--measure` |
| Spacing scale | 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 | — |
| Corner radius | 0, everywhere | — |
| Dividers | 1px hairlines, never shadows | `--line-dark`, `--line-light` |
| Accent bars | 4px on active tabs · 6px on hero cards and quote panels | `.seg`, `.event`, `.file.is-picked` |
| Bullets | Small solid squares, never dots or ticks | `.pcard__ul li::before`, `.promise__items` |

**Section rhythm:** alternate grounds (black → white → soft white → black). Avoid two black sections back to back.

## Components

- **Buttons:** 56px tall, Inter Medium, sharp corners, no shadows. One primary button per view, verb first, sentence case. Approved CTAs: *Request an invitation · Ask for a seat · Register your interest · See the conclave → · Watch India HR Conclave 2026*. Avoid: *Sign up now, Join today!, Don't miss out, Click here, Learn more*.
- **Section header:** eyebrow, a headline that ends with a full stop, then one or two lines of context.
- **Cards:** sharp, 32px padding, number top right, Inter title, two lines of text.
- **Numbers:** ExtraLight or Bold with an accent suffix, divided by hairlines. Each number appears once per page.
- **Quote panel:** 6px beige top bar.

## Logo

- Dark grounds (black, green, green gradient): white-text logo. Light grounds (white, light beige): black-text logo. Use the supplied master files only; never recolour, stretch, rotate, box or redraw.
- Heights: nav 44px, footer 52px.
- Clear space = height of the green mark on every side.
- 1 Finance appears only as the endorsement "An initiative by" (Inter, same colour as the logo) at about a quarter of the IHRC logo height, under it or in the footer. Never side by side as a co-logo.

## Icons and imagery

- **Icons:** solid and geometric (circles, squares, straight cuts) on a 64px grid; one main colour plus one accent; readable at 24px. No outline icons, emoji, 3D, or icons inside rounded tiles or circles.
- **Images:** real IHRC event photos and supplied headshots only. Events cropped wide; headshots square, face filling the frame. No stock or AI people, rounded corners, filters or gradient overlays. Every image needs alt text.

## Voice

Like a peer who respects the reader's time. Confident and calm, plain and specific, welcoming, peer to peer, about financial wellbeing (never 1 Finance products).

- Short sentences, one idea each. Headlines end with a full stop.
- No em dashes. No buzzwords (unlock, elevate, seamless, curated journey, game-changer, delve).
- Say "Invite-only event", never "exclusive event". Prefer "is back" over "returns".
- UK English: organisation, programme, colour.
- Names: "India HR Community" in full first, then "IHRC". "1 Finance" (numeral, space, capital F).
- Approved figures only: 3000+ members, 500+ leaders at Conclave 2026, 50+ speakers, 10M+ reach. Outside stats carry their source.

## Known gaps (site vs brand book)

1. **Hex values in the LLM brief (page 22) differ from the palette (page 8):** black #00201B, green #008263, beige #CFBB7D. The site follows page 8, except light beige (#E7D3AD), which appears only on page 22.
2. **Outline icons** in "What members get" (`.pcard__ico svg`, stroke icons) break the solid-icon rule. Needs the solid icon set from the design team.
3. **Logo marquee edge fade** (`css/sections/logos.css`) uses a mask gradient; the book allows no gradients beyond the two brand ones.
4. **Copy:** some headlines don't end with a full stop, and "exclusive" appears in body copy and member perks (`index.html`, `js/data/content.js`). The approved hero line "Welcome inside India's exclusive community of HR Heads & Business Executives." is allowed as written.

After any colour change, re-run `qa/a11y.html` at both widths.
