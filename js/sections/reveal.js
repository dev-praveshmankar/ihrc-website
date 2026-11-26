/* Headings and blocks marked data-reveal fade and un-blur as they enter (scrubbed to scroll, like the reference). */
import { gsap, MQ } from '../lib/motion.js';

export function initReveal() {
  const mm = gsap.matchMedia();
  mm.add(MQ.motionOk, () => {
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, y: 32, filter: 'blur(6px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 60%', scrub: true } });
    });
  });
}
