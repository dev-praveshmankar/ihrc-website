# QA checklist

Test on **desktop** at 1366 × 820 and 1440 × 900, and on **mobile** at 375 × 812 and 390 × 844. Check 768px (tablet) once. Browsers: latest Chrome, Safari (macOS and iOS), Firefox and Edge.

Before each round, run `qa/a11y.html` at both widths. It must report 0 violations.

## Global

| Check | Desktop | Mobile |
|---|---|---|
| No horizontal scroll at any point | ☐ | ☐ |
| Header hides on scroll down and shows on scroll up; the progress bar fills | ☐ | ☐ |
| Nav links underline the current section | ☐ | n/a |
| Menu button opens and closes; Escape closes it; links close it | n/a | ☐ |
| "Skip to content" appears on the first Tab and jumps to the page | ☐ | ☐ |
| Every image loads from the right `desktop/` or `mobile/` folder (Network tab) | ☐ | ☐ |
| With reduced motion on (System Settings), nothing moves and every section is readable | ☐ | ☐ |

## Per section

| Section | Check | Desktop | Mobile |
|---|---|---|---|
| Hero | Heading, text and buttons rise in on load | ☐ | ☐ |
| Hero | Hovering the door makes it peek open and widens the floor light | ☐ | n/a (door hidden) |
| Hero | "Step inside", clicking the door, or scrolling 140px opens it (swing, zoom, white) and shows "You're inside" | ☐ | ☐ |
| You're inside | "Close the door and replay" goes back to the closed door; scrolling back to the top also closes it | ☐ | ☐ |
| Numbers | Count up to 3000+, 500+, 50+ and 10M+ with bars; they count again after scrolling away and back | ☐ | ☐ |
| Logos | Marquee moves right to left on scroll down, left to right on scroll up, and pauses on hover | ☐ | ☐ |
| What members get | The section pins; cards 02–04 rise and stack; the panel name and number change | ☐ | n/a (list) |
| What members get | Connect: tapping a seat draws a line to YOU; "Connect the whole room" and "Start over" work | ☐ | n/a |
| What members get | Learn shows rings, Grow moves a seat to the centre, Thrive draws a pulse; the 4 bars jump to each step | ☐ | n/a |
| What members get | Shows four readable cards, one after another | n/a | ☐ |
| Off the record | Hover or Tab reveals the hidden word; "+ On my table too" toggles; the CTA counts the picks | ☐ | ☐ |
| Gatherings | Three event cards in a row; hover zooms the photo and shows the audience line; each card opens YouTube in a new tab; cards swipe sideways on mobile | ☐ | ☐ |
| Who's behind / Teams | Beat cells tint and photos zoom on hover | ☐ | n/a |
| Ask for a seat | The card updates as you type; the number changes with the name; the status changes | ☐ | ☐ |
| Ask for a seat | Sending without a name or email shows the error and focuses the field | ☐ | ☐ |
| Ask for a seat | A valid send shows "Request received.", the stamp lands, and picked topics show on the card | ☐ | ☐ |
| Conclave pill | Appears from Off the record to Teams and hides at the form | ☐ | ☐ (button only) |
| Footer | All links present; email and phone links open the mail and phone apps | ☐ | ☐ |

## Reporting

For each bug, give the section, the viewport size, the browser, the steps, and a screen recording. GSAP bugs usually depend on scroll speed and window height, so include the window height.
