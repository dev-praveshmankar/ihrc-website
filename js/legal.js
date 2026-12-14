/* Policy pages (terms-of-membership.html, privacy-policy.html, community-rules.html): header, the join card at the foot,
   the blog pages' basic entrance, and the pinned list of sections on the left, which marks the section being read. */
import { initHeader } from './sections/header.js?v=27';
import { initInvite } from './sections/invite.js';
import { appear } from './sections/appear.js';

function initToc() {
  const links = [...document.querySelectorAll('[data-toc] a')];
  const secs = links.map((a) => document.querySelector(a.getAttribute('href')));
  if (!links.length) return;
  let on = -1;
  const update = () => {
    const line = window.innerHeight * 0.35;   // a section counts as being read once its top passes 35% down the screen
    let i = 0;
    secs.forEach((s, k) => { if (s.getBoundingClientRect().top <= line) i = k; });
    if (i === on) return;
    links[on]?.classList.remove('is-on');
    links[i].classList.add('is-on');
    const box = links[i].parentElement, a = links[i];   // keep the marked item in view when the list is taller than its box (the page itself never moves)
    if (a.offsetTop < box.scrollTop) box.scrollTop = a.offsetTop;
    else if (a.offsetTop + a.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = a.offsetTop + a.offsetHeight - box.clientHeight;
    on = i;
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

appear(['.lg__t', '.lg__upd', '.lg__toc', '.lg__lead', '.lg__main > .lg__note', '.lg__sec', '.lg__body > .lg__note']);
initToc();
initInvite();
initHeader();
