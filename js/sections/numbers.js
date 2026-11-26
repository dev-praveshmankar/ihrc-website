/* Numbers count up over 2.4s with a bar under each; they reset when the section leaves and count again on return. */
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion.js';
import { $, $$ } from '../lib/dom.js';

export function initNumbers() {
  const grid = $('[data-numbers]');
  const vals = $$('[data-target]', grid), bars = $$('.num__bar i', grid);
  const state = { t: 0 };
  const paint = () => {
    vals.forEach((n) => { n.textContent = String(Math.round(+n.dataset.target * state.t)); });
    bars.forEach((b) => { b.style.width = Math.round(state.t * 100) + '%'; });
  };
  if (prefersReducedMotion()) { state.t = 1; paint(); return; }

  let tween = null;
  const run = () => { if (tween) tween.kill(); state.t = 0; tween = gsap.to(state, { t: 1, duration: 2.4, ease: 'power2.out', onUpdate: paint }); };
  const reset = () => { if (tween) tween.kill(); state.t = 0; paint(); };
  ScrollTrigger.create({ trigger: grid, start: 'top 75%', end: 'bottom top', onEnter: run, onEnterBack: run, onLeave: reset, onLeaveBack: reset });
  paint();
}
