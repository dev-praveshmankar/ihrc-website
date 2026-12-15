/* Header: hides on scroll down, returns on scroll up (except while the pinned members scene is on screen),
   shows page progress and the current section.
   Also owns the mobile menu and the floating Conclave pill (both depend on the current section). */
import { gsap, ScrollTrigger, EASE, prefersReducedMotion } from '../lib/motion.js';
import { $, $$ } from '../lib/dom.js';
import { UPCOMING_EVENTS, SHOW_UPCOMING } from '../data/content.js?v=31';

export function initHeader() {
  const head = $('[data-head]'), prog = $('[data-prog]'), pill = $('[data-pill]');
  const links = $$('[data-nav]');
  // Review 10 Dec: the Upcoming events link (header and menu) shows on every page while UPCOMING_EVENTS has an event,
  // not only on the homepage, where js/sections/upcoming.js also fills the section.
  if (SHOW_UPCOMING && (UPCOMING_EVENTS || []).length) $$('[data-upcoming-link]').forEach((a) => { a.hidden = false; });
  const dur = prefersReducedMotion() ? 0 : 0.35;
  let hidden = false, pillOn = false, lastY = 0;

  // True while a pinned scene is fixed to the top of the screen (ScrollTrigger pins it at top 0).
  const pinView = $('[data-pin-view]');
  const benefits = $('#members .bstack');
  function inPinnedScene() {
    // Member benefits: the sticky title and cards fill the screen, so the header stays out of the way
    // (Review 8 Dec: on phones too, since they stack the cards under a sticky title; not on tablet)
    if (benefits && (window.innerWidth > 980 || window.innerWidth <= 760)) {
      const b = benefits.getBoundingClientRect();
      if (b.top < window.innerHeight * 0.6 && b.bottom > window.innerHeight * 0.4) return true;
    }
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
      if (inPinnedScene()) hide = true;
      if (document.querySelector('[data-menu-btn]')?.getAttribute('aria-expanded') === 'true') hide = false;   // never slide away with the menu open   // the pinned "What members get" scene fills the screen; the header would cover its top
      if (hide !== hidden) { hidden = hide; document.documentElement.classList.toggle('head-hidden', hide);   /* lets pinned blocks (blog page cards) move up while the header is away */ gsap.to(head, { yPercent: hide ? -100 : 0, duration: dur, ease: 'power1.out', overwrite: true });   /* overwrite: a new hide/show replaces one still running, so the two never fight */ }
      updateActive();
    }
  });

  function updateActive() {
    const ids = ['members', 'record', 'teams', 'why', 'gatherings', 'invite'];   // page order (Review 8 Dec: 1 Finance and Teams moved up, after Conversations)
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
  const setMenu = (open) => { btn.setAttribute('aria-expanded', String(open)); menu.classList.toggle('is-open', open); btn.setAttribute('aria-label', open ? 'Close' : 'Menu'); const t = btn.querySelector('.menu-btn__txt'); if (t) t.textContent = open ? 'Close' : 'Menu'; };
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setMenu(false); btn.focus(); } });

  // Past events dropdown (desktop): opens on hover or focus in CSS; a click pins it open, a click outside or Escape closes it.
  $$('[data-dd]').forEach((dd) => {
    const b = $('[data-dd-btn]', dd);
    const set = (open) => b.setAttribute('aria-expanded', String(open));
    b.addEventListener('click', () => set(b.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('click', (e) => { if (!dd.contains(e.target)) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && b.getAttribute('aria-expanded') === 'true') { set(false); b.focus(); } });
  });
}
