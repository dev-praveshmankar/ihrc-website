/* Logo marquee: moves at a constant speed; scrolling only flips its direction. Pauses on hover. */
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion.js';
import { $ } from '../lib/dom.js';
import { LOGOS } from '../data/content.js?v=14';

export function initLogos() {
  const track = $('[data-track]');
  // Four copies so the -50% loop is seamless at any screen width. Only the first copy is read out.
  for (let rep = 0; rep < 4; rep++) {
    LOGOS.forEach((l) => {
      const cell = document.createElement('div');
      cell.className = 'logo-cell';
      if (rep) cell.setAttribute('aria-hidden', 'true');
      const img = document.createElement('img');
      img.src = l.src; img.alt = rep ? '' : l.alt; img.loading = 'lazy'; img.style.setProperty('--w', l.w);
      cell.appendChild(img);
      track.appendChild(cell);
    });
  }
  if (prefersReducedMotion()) return;

  // Drifts right-to-left while scrolling down and left-to-right while scrolling up. The speed never changes:
  // how fast you scroll has no effect, only which way.
  const SPEED = 50 / 60;           // % of track per second (one loop = 60s)
  let pos = 0, dir = -1, paused = false;
  ScrollTrigger.create({
    start: 0, end: 'max',   // whole page, so the direction is right whenever the row comes into view
    onUpdate: (self) => { dir = self.direction === 1 ? -1 : 1; }
  });
  gsap.ticker.add((_, dt) => {
    if (paused) return;
    pos += dir * SPEED * (Math.min(dt, 100) / 1000);   // dt capped so a background tab can't jump it
    if (pos <= -50) pos += 50; else if (pos > 0) pos -= 50;
    gsap.set(track, { xPercent: pos });
  });

  const marquee = track.parentElement;
  marquee.addEventListener('mouseenter', () => { paused = true; });
  marquee.addEventListener('mouseleave', () => { paused = false; });
}
