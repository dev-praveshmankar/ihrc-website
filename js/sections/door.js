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
    if (swapped) setTimeout(() => ScrollTrigger.refresh(), 50);   // not rAF: it can be skipped in a background tab
  };

  function riseHero() {
    if (prefersReducedMotion()) return;
    gsap.from('[data-rise]', { y: 24, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.15 });
  }
  function riseInside() {
    if (prefersReducedMotion()) return;
    // opacity, not autoAlpha: the heading must stay focusable while it fades in. Quick, so the white never looks empty.
    gsap.from('[data-rise-in]', { y: 20, opacity: 0, duration: 0.6, ease: EASE, stagger: 0.08 });
  }

  /* Scroll hold. While the door opens (and for a moment after), scrolling is paused, so a visitor who scrolled to
     open the door lands on "You're inside" instead of scrolling straight past it into the next section. */
  const SCROLL_KEYS = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ', 'Spacebar']);
  const block = (e) => { if (e.type !== 'keydown' || SCROLL_KEYS.has(e.key)) e.preventDefault(); };
  let held = false, holdTimer = null;
  function holdScroll() {
    if (held) return;
    held = true;
    window.addEventListener('wheel', block, { passive: false });
    window.addEventListener('touchmove', block, { passive: false });
    window.addEventListener('keydown', block);
  }
  function releaseScroll(delay = 0) {
    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => {
      held = false;
      window.removeEventListener('wheel', block);
      window.removeEventListener('touchmove', block);
      window.removeEventListener('keydown', block);
    }, delay);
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
    holdScroll();
    const finish = () => {
      setStage(2);
      window.scrollTo(0, 0);           // always land at the top of "You're inside"
      riseInside();
      if (fromClick) insideHeading.focus({ preventScroll: true });
      releaseScroll(700);              // a short pause so trackpad momentum can't carry past the welcome
    };
    if (prefersReducedMotion()) { finish(); return; }
    // ~1.2s in all (was 1.9s): swing, zoom into the light, white flood, then the inside scene.
    openTl = gsap.timeline({ onComplete: finish })
      .to(leaf, { rotationY: -104, duration: 0.9, ease: EASE_DOOR }, 0)
      .to(beam, { opacity: 0.5, clipPath: BEAM.open, duration: 0.6, ease: 'power1.inOut' }, 0)
      .to(zoom, { scale: 5, duration: 1.0, ease: EASE_DOOR }, 0.25)
      .to(flood, { opacity: 1, duration: 0.4, ease: 'power1.inOut' }, 0.8);
    // Failsafe: if the animation is ever paused (e.g. the tab was hidden), finish it so scrolling is never stuck.
    const tl = openTl;
    setTimeout(() => { if (stage === 1 && openTl === tl) tl.progress(1); }, 2500);
  }

  function close() {
    if (openTl) openTl.kill();
    releaseScroll();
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

  // Conclave 2027 invitation: the paper card slides down into its envelope over the first ~280px of scroll.
  const env = $('[data-env]', scene);
  if (env && !prefersReducedMotion()) {
    gsap.fromTo(env, { '--pull': 0 }, { '--pull': 1, ease: 'none',
      scrollTrigger: { trigger: $('.inside', scene), start: 'top top', end: '+=280', scrub: 0.4, invalidateOnRefresh: true } });
  }

  // The hero glow fades and drifts up as you scroll away from the top.
  const glow = $('[data-hero-glow]', scene);
  if (glow && !prefersReducedMotion()) {
    gsap.to(glow, { opacity: 0, yPercent: -12, ease: 'none',
      scrollTrigger: { trigger: $('.outside', scene), start: 'top top', end: '+=320', scrub: true } });   // quick: the door opens after ~140px of scroll
  }

  resetDoor();
  riseHero();
}
