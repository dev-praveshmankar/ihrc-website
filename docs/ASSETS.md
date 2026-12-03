# Assets

All images live in `assets/images/`, in one folder per page section. Folder names match the section ids in `index.html` and the CSS and JS file names, so a developer can go from a section in Figma to its files without searching.

## Structure

| Folder | Section | Contents | Versions |
|---|---|---|---|
| `global/` | Header, footer, Who's behind | `ihrc-logo-dark.svg` (white text, for dark backgrounds), `ihrc-logo-light.svg` (dark text, for light backgrounds), `1finance-logo.svg` | one |
| `logos/` | Members from leading organisations | `logo-<company>.svg` | one (SVG scales) |
| `gatherings/desktop/` | Past gatherings event cards | `gatherings-<event>-<year>.jpg` | desktop |
| `gatherings/mobile/` | Past gatherings event cards | same file names | mobile, 600px wide |
| `gatherings/speakers/` | Past gatherings story panel | `speaker-<surname>.jpg`, 200 × 200 | one |
| `teams/desktop/` | Take it back with you | `teams-<programme>.jpg` | desktop |
| `teams/mobile/` | Take it back with you | same file names | mobile, 600px wide |

The door, the room graphic and the card icons are drawn in code (HTML, CSS and inline SVG), so they have no image files.

## Naming

- Lower case, words joined with hyphens: `<section>-<subject>[-<year>].<ext>`.
- A desktop image and its mobile version have the **same file name** in the `desktop/` and `mobile/` folders.
- Logos and icons are SVG. Photos are JPG (or WebP once the pipeline supports it).

## Desktop and mobile images

Photos are served with `<picture>`, so phones download the smaller file:

```html
<picture>
  <source media="(max-width: 760px)" srcset="assets/images/teams/mobile/teams-plan-my-tax-webinar.jpg">
  <img src="assets/images/teams/desktop/teams-plan-my-tax-webinar.jpg" alt="Tax Webinar Session" width="964" height="1159" loading="lazy">
</picture>
```

The event cards are built in `js/sections/gatherings.js` the same way, using `gatheringSrc(file, 'desktop' | 'mobile')` from `js/data/content.js`.

## Adding or replacing an image

1. Export from Figma at 2× for desktop. For mobile, export at 600px wide (or 2× of the mobile frame size, if the mobile design differs).
2. Save both files with the same name in the section's `desktop/` and `mobile/` folders.
3. If the copy or file name changes, update `js/data/content.js` (event cards, speakers, logos) or `index.html` (teams).
4. Write `alt` text that describes the image, or use `alt=""` when it is decorative and the text next to it already says the same thing.

## Current sizes

The source images came from the Design board and are small: gatherings are 803–964px wide and teams are 964 × 1159. They are fine for review. Before launch, swap in full-resolution exports from Figma (about 1600px for desktop and 800px for mobile).

## Self-hosted dependencies (the site makes no third-party requests)

| Folder | What | Source / licence |
|---|---|---|
| `assets/vendor/` | `gsap.min.js`, `ScrollTrigger.min.js` (v3.12.5), loaded as globals in `index.html` | GSAP standard licence (gsap.com/standard-license) |
| `assets/fonts/` | Outfit (headings) and Inter (body), variable `.woff2`, latin + latin-ext subsets; declared in `css/fonts.css` | Google Fonts, SIL Open Font License |
| `assets/data/pattern.json` | Square-pattern data extracted from the brand pattern SVGs | IHRC brand assets |
