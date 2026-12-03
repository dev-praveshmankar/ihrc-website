/* For your teams. A stat with data-count (none at the moment) counts up when it scrolls into view (and again on return). The programme photos
   only zoom gently on hover (CSS, css/sections/teams.css). */
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion.js';
import { $ } from '../lib/dom.js';

export function initTeams() {
  /* ---------- stat count-up ---------- */
  const num = $('#teams [data-count]');
  if (num && !prefersReducedMotion()) {
    const target = +num.dataset.count, state = { v: 0 };
    const paint = () => { num.textContent = String(Math.round(state.v)); };
    let tween = null;
    const run = () => { if (tween) tween.kill(); state.v = 0; tween = gsap.to(state, { v: target, duration: 1.8, ease: 'power2.out', onUpdate: paint }); };
    const reset = () => { if (tween) tween.kill(); state.v = 0; paint(); };
    ScrollTrigger.create({ trigger: num, start: 'top 85%', end: 'bottom top', onEnter: run, onEnterBack: run, onLeave: reset, onLeaveBack: reset });
    paint();
  }
}
