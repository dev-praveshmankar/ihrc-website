/* Basic entrance for the Blogs pages (Review 9 Dec: "like the home page, not so fancy"): each block fades in and rises
   24px once, as it comes into view; blocks arriving together (a row of cards) follow one another by 0.08s.
   No blur and not tied to the scroll position, unlike the homepage's reveal. Off when reduced motion is asked for. */
import { gsap, ScrollTrigger, EASE, prefersReducedMotion } from '../lib/motion.js';

export function appear(targets) {
  const els = [].concat(targets).flatMap((t) => (typeof t === 'string' ? gsap.utils.toArray(t) : t)).filter(Boolean);
  if (!els.length || prefersReducedMotion()) return;
  gsap.set(els, { opacity: 0, y: 24 });
  ScrollTrigger.batch(els, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, ease: EASE, stagger: 0.08, clearProps: 'transform' })
  });
}
