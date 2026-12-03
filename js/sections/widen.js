/* Cards rise in one after another (Past events row and the programme photos; mark the row with data-widen).
   Each card starts a little lower, at 90% size and faded out, and rises into place in turn, left to right,
   as the row scrolls from the bottom of the screen to 40% from the top. Tied to the scroll, reversible. Desktop only. */
import { gsap, MQ } from '../lib/motion.js';

export function initWiden() {
  gsap.matchMedia().add(`${MQ.motionOk} and (min-width: 981px)`, () => {
    const rows = gsap.utils.toArray('[data-widen]');
    const all = rows.flatMap((row) => [...row.children]);
    const tls = rows.map((row) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top bottom', end: 'top 40%', scrub: 0.6 } });
      // Each card takes 1 unit and starts 0.35 after the one before, so they overlap a little but arrive in turn.
      [...row.children].forEach((c, i) => tl.fromTo(c, { y: 80, scale: 0.9, opacity: 0 }, { y: 0, scale: 1, opacity: 1, ease: 'power2.out', duration: 1 }, i * 0.35));
      return tl;
    });
    return () => { tls.forEach((tl) => tl.scrollTrigger && tl.scrollTrigger.kill()); gsap.set(all, { clearProps: 'transform,opacity' }); };
  });
}
