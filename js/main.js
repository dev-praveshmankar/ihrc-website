/* Entry point. One module per section, in page order. */
import { ScrollTrigger, prefersReducedMotion } from './lib/motion.js';
import { initSmoothScroll, smoothScrollTo } from './lib/smooth.js?v=2';
import { initHeader } from './sections/header.js?v=32';
import { initDoor } from './sections/door.js';
import { initSound } from './sections/sound.js';
import { initNumbers } from './sections/numbers.js';
import { initLogos } from './sections/logos.js?v=2';
import { initUpcoming } from './sections/upcoming.js?v=8';
import { initRegister } from './sections/register.js?v=2';
import { initMembers } from './sections/members.js?v=25';
import { initRecord } from './sections/record.js?v=10';
import { initGatherings } from './sections/gatherings.js?v=13';
import { initTeams } from './sections/teams.js';
import { initGlow } from './sections/glow.js';
import { initPattern } from './sections/pattern.js';
import { initInvite } from './sections/invite.js';
import { initReveal } from './sections/reveal.js';
import { initWords } from './sections/words.js';
import { initWiden } from './sections/widen.js';

initInvite();      // listens for picks, so it starts before Off the record
initHeader();
initDoor();
initSound();
initNumbers();
initLogos();
initRegister();
initUpcoming();
initMembers();
initRecord();
initGatherings();
initTeams();
initGlow();
initPattern();
initReveal();
initWords();
initWiden();

// Images and fonts change section heights; recalculate pin and trigger positions once they are in.
window.addEventListener('load', () => ScrollTrigger.refresh());
if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());

// Anything else that changes the page height (the door scene swap, late images, copy changes) would leave the
// pinned "What members get" section measured at the wrong scroll position: it then pins too early, over the numbers
// and logos, and reappears when scrolling back up. Re-measure whenever the page height actually changes.
let lastHeight = 0, refreshTimer;
new ResizeObserver(() => {
  const h = document.documentElement.scrollHeight;
  if (Math.abs(h - lastHeight) < 2) return;
  lastHeight = h;
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120);
}).observe(document.body);

// Smooth scrolling for in-page links (menu, "Explore Membership Benefits", etc.). This lives here instead of
// html { scroll-behavior: smooth } because that CSS also smooths ScrollTrigger's own jumps while it re-measures,
// which left the pinned "What members get" section measured at the wrong place, overlapping the logos.
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.getAttribute('href').length < 2 || a.classList.contains('skip-link')) return;   // skip link keeps its native jump + focus
  const target = document.getElementById(a.getAttribute('href').slice(1));
  if (!target) return;
  e.preventDefault();
  smoothScrollTo(target);
  history.pushState(null, '', a.getAttribute('href'));
});

initSmoothScroll();   // slow, eased wheel scrolling (js/lib/smooth.js)
