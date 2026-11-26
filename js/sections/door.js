/* Scene 1, the door. Stage 0 closed, 1 opening, 2 inside.
   Hover peeks the door open; clicking "Step inside", clicking the door or starting to scroll opens it.
   Returning to the top (or "Close the door and replay") closes it again. */
import { gsap, ScrollTrigger, EASE, EASE_DOOR, prefersReducedMotion } from '../lib/motion.js';
import { $, $$ } from '../lib/dom.js';

const BEAM = {
  rest: 'polygon(90% 0%, 100% 0%, 118% 100%, 72% 100%)',
  peek: 'polygon(62% 0%, 100% 0%, 128% 100%, 30% 100%)',
  open: 'polygon(0% 0%, 100% 0%, 150% 100%, -50% 100%)'
};

export function initDoor() {
  const scene = $('.door-scene');
  const leaf = $('.door__leaf', scene), zoom = $('.zoom', scene), beam = $('.beam', scene), flood = $('.flood', scene);
  const insideHeading = $('.inside-h', scene);
  insideHeading.setAttribute('tabindex', '-1');
  let stage = 0, wentDown = false, openTl = null;

  // Swapping between the outside and inside scenes changes the page height, so triggers below are re-measured.
  const setStage = (s) => {
    const swapped = (s === 2) !== (stage === 2);
    stage = s;
    scene.dataset.stage = String(s);
    if (swapped) requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  function riseHero() {
    if (prefersReducedMotion()) return;
    gsap.from('[data-rise]', { y: 24, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.15 });
  }
  function riseInside() {
    if (prefersReducedMotion()) return;
    // opacity, not autoAlpha: the heading must stay focusable while it fades in.
    gsap.from('[data-rise-in]', { y: 24, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.15 });
  }
  function resetDoor() {
    gsap.set(leaf, { rotationY: -7 });
    gsap.set(zoom, { scale: 1 });
    gsap.set(beam, { opacity: 0.18, clipPath: BEAM.rest });
    gsap.set(flood, { opacity: 0 });
  }

  function open(fromClick) {
    if (stage) return;
    setStage(1);
    const finish = () => {
      setStage(2);
      riseInside();
      if (fromClick) insideHeading.focus({ preventScroll: true });
    };
    if (prefersReducedMotion()) { finish(); return; }
    openTl = gsap.timeline({ onComplete: finish })
      .to(leaf, { rotationY: -104, duration: 1.3, ease: EASE_DOOR }, 0)
      .to(beam, { opacity: 0.5, clipPath: BEAM.open, duration: 0.9, ease: 'power1.inOut' }, 0)
      .to(zoom, { scale: 5, duration: 1.5, ease: EASE_DOOR }, 0.45)
      .to(flood, { opacity: 1, duration: 0.7, ease: 'power1.inOut' }, 1.1)
      .to({}, { duration: 0.1 }, 1.8); // the reference swaps scenes at 1.9s
  }

  function close() {
    if (openTl) openTl.kill();
    wentDown = false;
    resetDoor();
    setStage(0);
    window.scrollTo(0, 0);
    riseHero();
  }

  // Peek on hover (desktop only; the door is hidden below 981px).
  const doorBtn = $('[data-door]');
  doorBtn.addEventListener('mouseenter', () => { if (!stage) { gsap.to(leaf, { rotationY: -26, duration: 0.6, ease: 'power1.inOut' }); gsap.to(beam, { opacity: 0.3, clipPath: BEAM.peek, duration: 0.9 }); } });
  doorBtn.addEventListener('mouseleave', () => { if (!stage) { gsap.to(leaf, { rotationY: -7, duration: 0.6, ease: 'power1.inOut' }); gsap.to(beam, { opacity: 0.18, clipPath: BEAM.rest, duration: 0.9 }); } });

  $$('[data-open-door]').forEach((b) => b.addEventListener('click', () => open(true)));
  $('[data-close-door]').addEventListener('click', close);

  // Scroll opens the door; coming back to the very top closes it.
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate(self) {
      const y = self.scroll();
      if (!stage) { if (y > 140 && y < 900) open(false); return; }
      if (stage === 2) {
        if (y > 260) wentDown = true;
        if (y < 12 && wentDown) { wentDown = false; resetDoor(); setStage(0); }
      }
    }
  });

  resetDoor();
  riseHero();
}
