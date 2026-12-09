/* Headings and blocks marked data-reveal fade and un-blur as they enter (data-reveal="plain" skips the blur) (scrubbed to scroll, like the reference). */
import { gsap, MQ } from '../lib/motion.js';

/* Review 8 Dec: on phones the screen is short and blocks near the end of a section never got up to 60%, so they stayed
   blurred; there the reveal is done once the block is 15% into the screen. */
const end = () => (window.innerWidth <= 760 ? 'top 85%' : 'top 60%');

export function initReveal() {
  const mm = gsap.matchMedia();
  mm.add(MQ.motionOk, () => {
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      const blur = el.dataset.reveal !== 'plain';   // data-reveal="plain": fade and rise only, no blur (used on photo rows)
      gsap.fromTo(el,
        { opacity: 0, y: 32, ...(blur && { filter: 'blur(6px)' }) },
        { opacity: 1, y: 0, ...(blur && { filter: 'blur(0px)' }), ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: end, scrub: true, invalidateOnRefresh: true } });
    });
  });
}
