/* Take it back with you. The stat counts up when it scrolls into view (and again on return), and the programme
   cards tilt in 3D toward the pointer on hover, like the Off the record cards. */
import { gsap, ScrollTrigger, MQ, prefersReducedMotion } from '../lib/motion.js';
import { $, $$ } from '../lib/dom.js';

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

  /* ---------- programme cards: 3D tilt toward the pointer ---------- */
  const cards = $$('#teams .prog');
  gsap.matchMedia().add(`${MQ.motionOk} and (hover: hover) and (pointer: fine)`, () => {
    const move = (e) => {
      const c = e.currentTarget, r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
      c.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
    };
    const leave = (e) => { e.currentTarget.style.removeProperty('--rx'); e.currentTarget.style.removeProperty('--ry'); };
    cards.forEach((c) => { c.addEventListener('pointermove', move); c.addEventListener('pointerleave', leave); });
    return () => cards.forEach((c) => { c.removeEventListener('pointermove', move); c.removeEventListener('pointerleave', leave); c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); });
  });
}
