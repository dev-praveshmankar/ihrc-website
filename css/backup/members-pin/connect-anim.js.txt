/* Member benefits, step 01 "Build connections that matter": the animation in the dark panel on the right.
   Reference: the first ~3 seconds of the shared motion clip (avatars orbit as a cluster with spinning rings, then
   spread out and each opens into a profile card, ending as a 2x2 grid). Loops while step 01 is showing.
   Styled after the dark reference cards (gradient icon chips, outlined tags, dark glass cards); no photos. */
import { gsap, prefersReducedMotion } from '../lib/motion.js';

// Generic member types with simple line icons (no photos), each chip tinted with a light gradient.
const ICON = {
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 13.6c3 .2 5.5 2.7 5.5 5.9"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>'
};
const PEOPLE = [
  ['HR Leader', 'user', 'mint', 'Fintech · Mumbai'],
  ['Founder', 'briefcase', 'beige', 'SaaS · Bengaluru'],
  ['CXO', 'users', 'green', 'Manufacturing · Pune'],
  ['People Head', 'chat', 'white', 'Retail · Delhi']
];

export function createConnectAnim(panel) {
  const root = document.createElement('div');
  root.className = 'cx';
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = PEOPLE.map(([label, icon, tone, meta], i) => `
    <div class="cx__card cx__card--${i}" data-cx-card>
      <span class="cx__bg" data-cx-bg></span>
      <span class="cx__av cx__av--${tone}" data-cx-av>
        <svg class="cx__ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" pathLength="100"></circle></svg>
        <svg class="cx__ico" viewBox="0 0 24 24">${ICON[icon]}</svg>
      </span>
      <span class="cx__body" data-cx-body>
        <span class="cx__name">${label}</span>
        <span class="cx__meta">${meta}</span>
        <span class="cx__btn">CONNECT</span>
      </span>
    </div>`).join('');
  panel.appendChild(root);

  const cards = [...root.querySelectorAll('[data-cx-card]')];
  const avs = cards.map((c) => c.querySelector('[data-cx-av]'));
  const bgs = cards.map((c) => c.querySelector('[data-cx-bg]'));
  const bodies = cards.map((c) => c.querySelector('[data-cx-body]'));
  const rings = avs.map((a) => a.querySelector('.cx__ring'));
  let tl = null, active = false;

  // Where each avatar sits in the opening cluster: around the centre of the panel, as an offset from its own
  // resting place in its card. theta turns the whole cluster (the orbit).
  let rest = [], cx = 0, cy = 0, R = 0;
  function measure() {   // resting avatar centres (no transforms applied), and the cluster's centre and radius
    const box = root.getBoundingClientRect();
    cx = box.width / 2; cy = box.height / 2; R = Math.min(box.width, box.height) * 0.2;
    rest = avs.map((a) => { const r = a.getBoundingClientRect(); return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 }; });
  }
  function clusterOffsets(theta) {
    return rest.map((p, i) => {
      const ang = theta + (i * Math.PI) / 2 - Math.PI / 4;
      return { x: cx + R * Math.cos(ang) - p.x, y: cy + R * Math.sin(ang) - p.y };
    });
  }

  function build() {
    if (tl) tl.kill();
    gsap.set([avs, bgs, bodies, rings], { clearProps: 'all' });
    measure();
    const orbit = { t: 0 };
    const place = () => clusterOffsets(orbit.t).forEach((o, i) => gsap.set(avs[i], { x: o.x, y: o.y }));
    tl = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: 'power3.inOut' } })
      .set(bgs, { clipPath: 'inset(0 100% 100% 0 round 10px)', opacity: 0 })
      .set(bodies, { opacity: 0, x: -8 })
      .set(avs, { scale: 1.9, opacity: 1 })
      .set(rings, { opacity: 1 })
      .call(() => { orbit.t = 0; place(); })
      .fromTo(avs, { opacity: 0 }, { opacity: 1, duration: 0.35, stagger: 0.06, ease: 'power1.out' })
      // 1) the cluster turns slowly, rings spinning (CSS)
      .to(orbit, { t: Math.PI * 0.45, duration: 1.3, ease: 'sine.inOut', onUpdate: place }, 0)
      // 2) the avatars spread out to their cards and shrink
      .to(avs, { x: 0, y: 0, scale: 1, duration: 0.7, stagger: 0.05 }, 1.25)
      .to(rings, { opacity: 0, duration: 0.3 }, 1.55)
      // 3) each card opens out from its avatar, then its text comes in
      .to(bgs, { clipPath: 'inset(0 0% 0% 0 round 10px)', opacity: 1, duration: 0.6, stagger: 0.08 }, 1.75)
      .to(bodies, { opacity: 1, x: 0, duration: 0.45, stagger: 0.08, ease: 'power2.out' }, 2.05)
      // hold, then fade out and start again
      .to(root, { opacity: 0, duration: 0.45, ease: 'power1.in' }, 5.6)
      .set(root, { opacity: 1 });
  }

  function showFinal() { gsap.set([avs, bgs, bodies, rings, root], { clearProps: 'all' }); root.classList.add('is-still'); }

  const onResize = () => { if (tl) { const on = active; build(); if (on) tl.play(0); } };
  window.addEventListener('resize', onResize);

  return {
    el: root,
    setActive(on) {
      root.classList.toggle('is-on', on);
      if (prefersReducedMotion()) { showFinal(); return; }
      if (on === active) return;
      active = on;
      if (on) { build(); tl.play(0); } else if (tl) { tl.pause(); }
    }
  };
}
