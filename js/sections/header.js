/* Header: hides on scroll down, returns on scroll up (except while the pinned members scene is on screen),
   shows page progress and the current section.
   Also owns the mobile menu and the floating Conclave pill (both depend on the current section). */
import { gsap, ScrollTrigger, EASE, prefersReducedMotion } from '../lib/motion.js';
import { $, $$ } from '../lib/dom.js';

export function initHeader() {
  const head = $('[data-head]'), prog = $('[data-prog]'), pill = $('[data-pill]');
  const links = $$('[data-nav]');
  const dur = prefersReducedMotion() ? 0 : 0.35;
  let hidden = false, pillOn = false, lastY = 0;

  // True while a pinned scene is fixed to the top of the screen (ScrollTrigger pins it at top 0).
  const pinView = $('[data-pin-view]');
  function inPinnedScene() {
    if (!pinView || !pinView.closest('.is-pinned')) return false;
    const r = pinView.getBoundingClientRect();
    return r.top <= 1 && r.bottom >= window.innerHeight * 0.5;
  }

  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate(self) {
      gsap.set(prog, { scaleX: self.progress });
      const y = self.scroll();
      let hide = hidden;
      if (Math.abs(y - lastY) > 8) { hide = y > lastY && y > 160; lastY = y; }
      if (y <= 160) hide = false;
      if (inPinnedScene()) hide = true;   // the pinned "What members get" scene fills the screen; the header would cover its top
      if (hide !== hidden) { hidden = hide; gsap.to(head, { yPercent: hide ? -100 : 0, duration: dur, ease: 'power1.out' }); }
      updateActive();
    }
  });

  function updateActive() {
    const ids = ['members', 'record', 'gatherings', 'why', 'teams', 'invite'];
    let active = '';
    ids.forEach((id) => { const s = document.getElementById(id); if (s && s.getBoundingClientRect().top <= 140) active = id; });
    links.forEach((a) => a.setAttribute('aria-current', a.dataset.nav === active ? 'location' : 'false'));
    const inv = document.getElementById('invite');
    const on = ['record', 'gatherings', 'why', 'teams'].includes(active) && inv.getBoundingClientRect().top > window.innerHeight * 0.85;
    if (on !== pillOn) {
      pillOn = on;
      pill.classList.toggle('is-on', on);
      pill.setAttribute('tabindex', on ? '0' : '-1');
      pill.setAttribute('aria-hidden', on ? 'false' : 'true');
      gsap.to(pill, { yPercent: on ? 0 : 160, autoAlpha: on ? 1 : 0, duration: prefersReducedMotion() ? 0 : 0.45, ease: EASE });
    }
  }
  gsap.set(pill, { yPercent: 160, autoAlpha: 0 });

  // Menu (below 1201px the nav links collapse into it).
  const btn = $('[data-menu-btn]'), menu = $('[data-menu]');
  const setMenu = (open) => { btn.setAttribute('aria-expanded', String(open)); menu.classList.toggle('is-open', open); btn.textContent = open ? 'Close' : 'Menu'; };
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setMenu(false); btn.focus(); } });
}
