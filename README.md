# IHRC website

Homepage for India HR Community. Static HTML, CSS and JS, with GSAP for animation. There is no build step.

- **Design:** Figma file `N8sNJrZN81tGGu676ydFMU`, landing page node `6942:13608` (1366 × 9507 frame).
- **Interaction reference:** Claude Design board "Homepage v2: The Room".
- **Design guideline:** to be provided. When it arrives, update `css/tokens.css` first (see [docs/DESIGN-GUIDELINES.md](docs/DESIGN-GUIDELINES.md)).

## Run it locally

ES modules need a local server; opening the file directly will not work.

```bash
python3 -m http.server 8766
```

Then open http://localhost:8766.

## Folder structure

```
index.html                 page markup, sections in Figma order
css/
  main.css                 entry: imports everything below in order
  tokens.css               colours, fonts, eases, max width (design-guideline values go here)
  base.css                 reset, layout helpers, type, buttons, a11y helpers
  sections/<section>.css   one file per section (header, hero, numbers, logos, members, record,
                           gatherings, why, teams, invite, pill, footer)
  motion.css               CSS-only ambient loops (pulse, rings, heartbeat)
  responsive.css           tablet and mobile overrides, reduced motion
js/
  main.js                  entry: starts each section
  lib/motion.js            GSAP setup, eases, media queries (breakpoints)
  lib/dom.js               small DOM helpers
  data/content.js          all copy and image paths the scripts render
  sections/<section>.js    one module per section
assets/images/
  global/                  logos used site-wide
  logos/                   member company logos (SVG, one size)
  gatherings/desktop|mobile/  event photos, two sizes
  gatherings/speakers/     speaker portraits
  teams/desktop|mobile/    programme photos, two sizes
qa/a11y.html               automated accessibility check (axe-core) at desktop and mobile widths
docs/                      handoff notes: assets, animation, QA, accessibility, design guidelines
```

## Breakpoints

| Name | Width | Design frame | QA widths |
|---|---|---|---|
| Desktop | 981px and up | 1366 | 1366, 1440 |
| Tablet | 761–980px | uses the mobile layout with wider gutters | 768 |
| Mobile | 760px and below | 375 | 375, 390 |

The pinned "What members get" scene runs only on desktop with a viewport height of 700–1399px and motion allowed. Everywhere else it shows as a list of cards.

## Docs

- [docs/ASSETS.md](docs/ASSETS.md): where images live, naming, and desktop and mobile sizes
- [docs/ANIMATION.md](docs/ANIMATION.md): every GSAP animation, its trigger and timing, and the file it lives in
- [docs/QA-CHECKLIST.md](docs/QA-CHECKLIST.md): what to test per section on desktop and mobile
- [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md): the automated check, its results, and the manual checks
- [docs/DESIGN-GUIDELINES.md](docs/DESIGN-GUIDELINES.md): placeholder until the guideline is shared

## Still to wire up

- The invitation form submit has no backend; see `TODO(dev)` in `js/sections/invite.js`.
- Links marked `href="#"`: Conclave 2027, See the conclave, the Conclave pill, Log in, Community Rules, Terms, Privacy.
