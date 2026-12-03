/* Headings and blocks marked data-reveal fade and un-blur as they enter (data-reveal="plain" skips the blur) (scrubbed to scroll, like the reference). */
import { gsap, MQ } from '../lib/motion.js';

export function initReveal() {
  const mm = gsap.matchMedia();
  mm.add(MQ.motionOk, () => {
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      const blur = el.dataset.reveal !== 'plain';   // data-reveal="plain": fade and rise only, no blur (used on photo rows)
      gsap.fromTo(el,
        { opacity: 0, y: 32, ...(blur && { filter: 'blur(6px)' }) },
        { opacity: 1, y: 0, ...(blur && { filter: 'blur(0px)' }), ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 60%', scrub: true } });
    });
  });
}
