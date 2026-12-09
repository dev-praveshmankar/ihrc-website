/* For your teams. A stat with data-count (none at the moment) counts up when it scrolls into view (and again on return). The programme photos
   only zoom gently on hover (CSS, css/sections/teams.css). */
import { gsap, ScrollTrigger, MQ, prefersReducedMotion } from '../lib/motion.js';
import { $ } from '../lib/dom.js';

export function initTeams() {
  /* "to your workplace": the beige band fills from the left as the section comes up, the same as "a network" in
     What members get (js/sections/members.js). Scrubbed, so it empties again when scrolling back up. */
  const hl = $('#teams-h .hl');
  if (hl) gsap.matchMedia().add(MQ.motionOk, () => {
    gsap.fromTo(hl, { '--hl': 0 }, { '--hl': 1, ease: 'none',
      scrollTrigger: { trigger: '#teams', start: 'top 85%', end: 'top 10%', scrub: true } });
  });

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
