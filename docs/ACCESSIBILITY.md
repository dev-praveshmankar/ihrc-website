# Accessibility

Target: **WCAG 2.2 AA**.

## Automated check

Start the local server and open `http://localhost:8766/qa/a11y.html`. Click **Run at 1366px** and **Run at 375px**. The page loads the site in a frame and runs axe-core 4.10.2 with the WCAG 2.0, 2.1 and 2.2 A/AA rule sets plus best practices.

**Last run (26 Nov 2026):** 0 violations at 1366px and at 375px.

axe asked for three items to be reviewed by hand. They were checked and pass:
- The reel arrow buttons show a single arrow character, black on white and white on black.
- "Push the door" is #858C88 on #0A0C0B, about 5.5:1.
- The reel frame titles are white on #0A0C0B.

## What is built in

- **Landmarks:** header, `<main>` and footer, plus a "Skip to content" link as the first focusable element.
- **Headings:** one `<h1>` per visible state ("Not everyone gets in." outside the door, "Welcome inside…" inside), then `<h2>` per section and `<h3>` for cards.
- **Door:** after "Step inside" is clicked, focus moves to the "Welcome inside" heading.
- **Marquee:** a Pause/Play button (WCAG 2.2.2), plus pause on hover.
- **Mobile menu:** `aria-expanded` and `aria-controls`; Escape closes it.
- **Toggle buttons** (On my table, reel frames) use `aria-pressed`.
- **Story panel and room caption** use `aria-live="polite"`, so changes are announced.
- **Form:**
  - Every input has a visible label.
  - Errors use `role="alert"`, and the invalid field gets `aria-invalid` and focus.
  - After sending, focus moves to the "Request received" message.
- **Hidden text:** the redacted topic is still in the DOM, so screen readers read it. Withheld speaker names are read as "name withheld" instead of the block characters.
- **Room graphic:** `role="img"` with a label per step. The seats can be clicked, and the same actions are available as real buttons ("Connect a seat +", "Connect the whole room").
- **Reduced motion:** honoured everywhere (see ANIMATION.md).
- **Fades:** content fades with opacity, never `visibility`, so screen readers and keyboards can always reach it.

## Manual checks each release

1. **Keyboard only:** Tab through the whole page. Focus is always visible, nothing traps focus, and the order follows the page.
2. **Screen reader:** VoiceOver on macOS and iOS. The headings list makes sense, buttons announce their state, and the form errors are read out.
3. **Zoom:** at 200% browser zoom and at 320px width, nothing is cut off and nothing scrolls sideways.
4. **Contrast:** re-check whenever the design guideline changes colours in `css/tokens.css`.
5. **Touch targets:** at least 44 × 44px on mobile.

## Known gaps

- The seats in the room graphic can't be reached by keyboard on their own; the buttons below the graphic cover the same actions.
- The form has no backend yet, so server-side error messages still need designing.
