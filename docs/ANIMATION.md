# Animation (GSAP)

GSAP 3.12.5 and ScrollTrigger load from jsDelivr in `index.html`, pinned to that version. Shared setup is in `js/lib/motion.js`:
- **Eases:** `EASE = power3.out` matches `cubic-bezier(.2,.7,.2,1)`, and `EASE_DOOR = power3.inOut` matches `cubic-bezier(.7,0,.2,1)`.
- **Media queries:** `MQ` holds the breakpoints, kept in sync with `css/responsive.css`.

Timings match the reference Design board, "Homepage v2: The Room".

| Section | Animation | Trigger | Timing | File |
|---|---|---|---|---|
| Hero | Heading, text and buttons rise in | Page load and replay | y 24→0, opacity 0→1, 0.9s, stagger 0.15s | `door.js` |
| Hero | Door peeks open; the floor light widens | Hover over the door | rotationY −7°→−26°, 0.6s; light clip-path 0.9s | `door.js` |
| Hero | Door swings, the view zooms through it, the screen floods white, then "You're inside" | Click "Step inside" or the door, or scroll past 140px | swing −104° 1.3s at 0; zoom ×5 1.5s at 0.45s; flood 0.7s at 1.1s; scene swap at 1.9s | `door.js` |
| Hero | Door closes again | "Close the door and replay", or scrolling back to the top | instant reset | `door.js` |
| You're inside | Heading, text and cards rise in | Scene swap | same as the hero rise | `door.js` |
| Header | Hides on scroll down, shows on scroll up | Scroll direction past 160px | yPercent 0↔−100, 0.35s | `header.js` |
| Header | Progress bar | Scroll | scaleX = page progress | `header.js` |
| Numbers | Count up, with a bar under each | Grid reaches 75% of the viewport; resets when it leaves | 2.4s, `power2.out` | `numbers.js` |
| Logos | Marquee that follows scroll direction (right→left on scroll down, left→right on scroll up), edges faded with a CSS mask | Always; scroll speed adds a boost; pauses on hover | xPercent wraps 0↔−50, 60s per loop, boost up to ×7 decaying | `logos.js` |
| What members get | Scene pinned; cards rise and stack | Scroll, 1840px pinned | each card: yPercent (1−q)·175, y −44px and scale −2.5% per card above it | `members.js` |
| What members get | Room graphic changes per reason | The step changes (q ≥ 0.5) | CSS transitions 0.4–0.8s on SVG styles | `members.js` |
| Off the record | Hidden topic revealed | Hover, focus, or the card is picked | CSS transition 0.45s | `record.css` |
| Gatherings | Story panel rises in | A frame is picked | y 24→0, opacity 0→1, 0.9s | `gatherings.js` |
| Ask for a seat | Stamp lands | Form sent | scale 2.2→0.92 (0.42s) →1 (0.28s), rotation −14° | `invite.js` |
| Ask for a seat | Picks appear on the card | First topic picked | y 12→0, opacity 0→1, 0.5s | `invite.js` |
| Conclave pill | Slides up | In Off the record, Gatherings, Who's behind or Teams | yPercent 160→0, 0.45s | `header.js` |
| Headings (`data-reveal`) | Fade and un-blur | Scrubbed from element top at viewport bottom to 60% | opacity, y 32, blur 6px | `reveal.js` |

Hover states (card lift, image zoom, cell tint, logo scale ×1.2 on a grey cell) and the ambient loops (pulse, rings, heartbeat) stay in CSS on purpose: they don't depend on scroll, and CSS is cheaper for them.

## Rules

- **Fade with opacity, not `autoAlpha`,** on anything a screen reader or keyboard must reach. `autoAlpha` sets `visibility: hidden`, which removes content from the accessibility tree until the animation runs. It's used only for the decorative stamp and for the Conclave pill while the pill is off screen.
- **Reduced motion:** every module checks `prefersReducedMotion()`, or runs inside `gsap.matchMedia(MQ.motionOk)`. With reduced motion on, content shows in its final state, nothing is pinned, and the marquee stops.
- **Layout changes:** after anything that changes page height (such as the door scene swap), call `ScrollTrigger.refresh()`.
- **Moving to npm** when a build step arrives: `npm i gsap@3.12.5`, then replace the globals in `js/lib/motion.js` with `import { gsap } from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';`.
