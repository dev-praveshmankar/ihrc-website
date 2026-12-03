/* Numbers count up over 2.4s with a bar under each, once, the first time the grid comes into view. After that they
   stay at their final values (no reset), so scrolling back up never shows 0. */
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

  const run = () => gsap.to(state, { t: 1, duration: 2.4, ease: 'power2.out', onUpdate: paint });
  // once: counts the first time the grid reaches 75% down the screen (or if the page opens already past it)
  ScrollTrigger.create({ trigger: grid, start: 'top 75%', once: true, onEnter: run });
  paint();
}
