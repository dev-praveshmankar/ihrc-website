/* Logo marquee: 90s loop, pauses on hover, and has a Pause button (WCAG 2.2.2, moving content). */
import { gsap, prefersReducedMotion } from '../lib/motion.js';
import { $ } from '../lib/dom.js';
import { LOGOS } from '../data/content.js';

export function initLogos() {
  const track = $('[data-track]');
  const toggle = $('[data-marquee-toggle]');
  // Four copies so the -50% loop is seamless at any screen width. Only the first copy is read out.
  for (let rep = 0; rep < 4; rep++) {
    LOGOS.forEach((l) => {
      const cell = document.createElement('div');
      cell.className = 'logo-cell';
      if (rep) cell.setAttribute('aria-hidden', 'true');
      const img = document.createElement('img');
      img.src = l.src; img.alt = rep ? '' : l.alt; img.loading = 'lazy'; img.height = 36;
      cell.appendChild(img);
      track.appendChild(cell);
    });
  }
  if (prefersReducedMotion()) { toggle.parentElement.hidden = true; return; }

  const loop = gsap.to(track, { xPercent: -50, duration: 90, ease: 'none', repeat: -1 });
  let pausedByUser = false;
  const marquee = track.parentElement;
  marquee.addEventListener('mouseenter', () => loop.pause());
  marquee.addEventListener('mouseleave', () => { if (!pausedByUser) loop.resume(); });
  toggle.addEventListener('click', () => {
    pausedByUser = !pausedByUser;
    pausedByUser ? loop.pause() : loop.resume();
    toggle.setAttribute('aria-pressed', String(pausedByUser));
    toggle.textContent = pausedByUser ? 'Play logos' : 'Pause logos';
  });
}
