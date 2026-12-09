/* Sound on/off for the hero film (Review 8 Dec). The film starts muted (browsers only autoplay muted video); the
   button turns the sound on and off. The film also goes quiet again while it is scrolled out of view, and picks the
   sound back up when it returns, if the visitor had turned it on. */
import { $ } from '../lib/dom.js';

export function initSound() {
  const btn = $('[data-sound]'), video = $('.inside__video');
  if (!btn || !video) return;
  let wanted = false, inView = true;

  const apply = () => {
    video.muted = !(wanted && inView);
    btn.setAttribute('aria-pressed', String(wanted));
    btn.setAttribute('aria-label', wanted ? 'Turn sound off' : 'Turn sound on');
  };

  btn.addEventListener('click', () => {
    wanted = !wanted;
    if (wanted && video.paused) video.play().catch(() => {});
    apply();
  });

  new IntersectionObserver(([e]) => { inView = e.isIntersecting; apply(); }, { threshold: 0.25 }).observe(video.closest('.inside') || video);
  apply();
}
