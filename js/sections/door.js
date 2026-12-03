/* Hero: the welcome over the India HR Conclave 2026 highlights video (reference: rox.com).
   The text rises in once on load.
   Scroll-out (reference: jaeco.fr): the hero holds still under the header while the numbers section slides up over
   it; as it is covered, the video squashes, tilts and shrinks (jaeco.fr/projets). Tied to the scroll, reversible.
   The split-door opening this replaced is kept in css/backup/hero-doors/. */
import { gsap, EASE, MQ, prefersReducedMotion } from '../lib/motion.js';
import { $ } from '../lib/dom.js';

export function initDoor() {
  const scene = $('.door-scene');
  if (!scene) return;
  const video = $('.inside__video', scene);
  if (prefersReducedMotion()) { if (video) { video.pause(); video.removeAttribute('autoplay'); } return; }
  gsap.from('.inside .eyebrow, .inside-h, .inside .row-ctas', { y: 24, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.15, delay: 0.1 });

  const hero = $('.inside', scene);
  gsap.matchMedia().add(`${MQ.motionOk} and (min-width: 761px)`, () => {
    // Same motion as jaeco.fr/projets: no depth and no fade. The film squashes flat around its centre (rotating on X
    // and Y without perspective only narrows it), tilts 3deg and shrinks to 90%, staying solid while it is covered.
    gsap.to(hero, {
      scale: 0.9, rotationX: 48, rotationY: -10, rotationZ: 3, transformOrigin: '50% 50%', ease: 'none',
      scrollTrigger: { trigger: scene, start: 'top top', end: () => `+=${scene.offsetHeight}`, pin: true, pinSpacing: false,
        scrub: true, invalidateOnRefresh: true,
        // Once covered, the hero is hidden: it is taller than the numbers section and would otherwise show below it.
        onLeave: () => gsap.set(scene, { visibility: 'hidden' }), onEnterBack: () => gsap.set(scene, { visibility: 'visible' }) }
    });
    return () => { gsap.set(hero, { clearProps: 'all' }); gsap.set(scene, { clearProps: 'visibility' }); };
  });
}
