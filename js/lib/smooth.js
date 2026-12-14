/* Slow, eased page scrolling (review 4 Dec, reference: airtribe.live). The mouse wheel and trackpad no longer jump
   the page: each scroll sets a target and the page glides to it (a light-weight version of what Lenis does).
   The page still scrolls the window itself, so ScrollTrigger, sticky elements and the scrollbar work as before.
   Off for touch screens (their own momentum is already smooth), for reduced motion, and while ctrl is held (zoom). */
import { ScrollTrigger, prefersReducedMotion } from './motion.js';

const EASE = 0.085;   // share of the remaining distance covered each frame: lower = slower and softer
let target = 0, current = 0, running = false, on = false;

const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
const clamp = (v) => Math.max(0, Math.min(maxScroll(), v));

function tick() {
  const d = target - current;
  if (!running) return;
  if (Math.abs(d) < 0.5) { current = target; set(current); running = false; return; }
  current += d * EASE;
  set(current);
  requestAnimationFrame(tick);
}
const set = (y) => window.scrollTo(0, y);
function go() { if (!running) { running = true; requestAnimationFrame(tick); } }

function onWheel(e) {
  if (e.ctrlKey || e.defaultPrevented) return;
  if (document.querySelector('dialog[open]')) return;   // Review 11 Dec: a popup is open, so the page stays put (the popup scrolls itself)
  // let scrollable boxes inside the page (dialogs, carousels) scroll themselves
  for (let el = e.target; el && el !== document.body; el = el.parentElement) {
    if (el.nodeType !== 1) continue;
    const cs = getComputedStyle(el);
    if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1) return;
  }
  e.preventDefault();
  const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1;
  if (!running) current = target = window.scrollY;
  target = clamp(target + e.deltaY * unit);
  go();
}
// keyboard, scrollbar or a script moved the page: follow it instead of pulling it back
function onScroll() { if (!running) current = target = window.scrollY; }
// a key press or a click (scrollbar drag, link) hands control back to the browser straight away
const stop = () => { running = false; current = target = window.scrollY; };

export function initSmoothScroll() {
  if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  on = true;
  current = target = window.scrollY;
  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('keydown', stop);
  window.addEventListener('mousedown', stop);
  ScrollTrigger.addEventListener('refresh', () => { target = clamp(target); });
}

/* Glide to a position or element (used by in-page links). Falls back to the browser's smooth scroll. */
export function smoothScrollTo(el) {
  const y = typeof el === 'number' ? el : el.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0);
  if (!on) { window.scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' }); return; }
  current = window.scrollY;
  target = clamp(y);
  go();
}

