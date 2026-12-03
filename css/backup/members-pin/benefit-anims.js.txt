/* Member benefits, steps 02-04: one looping animation per card, in the same visual language as step 01
   (js/sections/connect-anim.js): gradient icon chips, dark glass cards, outlined monospace tags. Each tells its
   own card's story:
   02 Learn  - a webinar plays; three takeaways check off one by one; a research chart grows.
   03 Grow   - the member portal: a question is typed and posted, lands in Discussions, gets likes and comments, earns points.
   04 Thrive - an expert-led wellbeing session goes live, employees join, practical insights come in.
   Each plays only while its step is showing; with reduced motion it shows its finished state. */
import { gsap, prefersReducedMotion } from '../lib/motion.js';

const I = {
  play: '<path d="M8 5.5v13l10-6.5z" fill="#fff" stroke="none"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  share: '<path d="M4 12v7h16v-7"/><path d="M12 15V4M8 8l4-4 4 4"/>',
  star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.9z"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
  up: '<path d="M4 17l6-6 4 4 6-7"/><path d="M14 8h6v6"/>',
  wallet: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 14.5h2"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  building: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"/>',
  thumb: '<path d="M7 10v10H4V10zM7 10l4-7a2 2 0 0 1 3 2l-1 5h6a2 2 0 0 1 2 2.3l-1.3 6A2 2 0 0 1 17.7 20H7"/>',
  send: '<path d="M4 12l16-8-6 16-2-7z"/>',
  down: '<path d="M4 7l6 6 4-4 6 7"/><path d="M14 16h6v-6"/>'
};
const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const chip = (k, tone = '', size = '') => `<span class="ba-chip${tone ? ` ba-chip--${tone}` : ''}${size ? ` ba-chip--${size}` : ''}">${svg(k)}</span>`;
const count = (el, to) => {   // counts a number up inside el
  const o = { v: 0 };
  return gsap.fromTo(o, { v: 0 }, { v: to, duration: 1.3, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v); } });
};

function makeAnim(panel, name, html, build) {
  const root = document.createElement('div');
  root.className = `ba ba--${name}`;
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = html;
  panel.appendChild(root);
  const q = (k) => [...root.querySelectorAll(`[data-a="${k}"]`)];
  let tl = null, active = false;
  function start() {
    if (tl) tl.kill();
    gsap.set(root.querySelectorAll('[data-a]'), { clearProps: 'transform,opacity,clipPath,color,backgroundColor,borderColor,boxShadow,strokeDashoffset' });   // not 'all': keeps each bar's own width/height
    gsap.set(root, { clearProps: 'opacity' });
    tl = build(root, q);
  }
  return {
    setActive(on) {
      root.classList.toggle('is-on', on);
      if (on === active) return;
      active = on;
      if (on) { start(); if (prefersReducedMotion()) tl.pause(4.4, false); /* false: also run the counters */ else tl.play(0); }
      else if (tl) tl.pause();
    }
  };
}
const loop = () => gsap.timeline({ repeat: -1, defaults: { ease: 'power3.out' } });
const fadeAndRestart = (tl, root) => tl.to(root, { opacity: 0, duration: 0.45, ease: 'power1.in' }, 5.8).set(root, { opacity: 1 });

/* ---------- 02 Learn from those shaping the industry ---------- */
export function createLearnAnim(panel) {
  const take = (n, t) => `<div class="lr-take ba-glass" data-a="take"><span data-a="tick">${chip('check', 'mint', 'sm')}</span><span class="ba-txt">${t}</span><span class="ba-tag">0${n}</span></div>`;
  const bars = [38, 62, 48, 80, 70].map((h) => `<i data-a="bar" style="height:${h}%"></i>`).join('');
  return makeAnim(panel, 'learn', `
    <div class="lr-win ba-glass" data-a="win">
      <div class="lr-bar"><i></i><i></i><i></i><span class="lr-title">The future of hybrid work</span><span class="ba-tag">WEBINAR</span></div>
      <div class="lr-screen"><span class="lr-live">LIVE</span><span data-a="play">${chip('play', 'mint', 'lg')}</span>
        <span class="lr-host">${chip('user', 'beige', 'sm')}<span class="ba-who"><b>CHRO, guest speaker</b><small>32 min · 1.2k watching</small></span></span></div>
      <div class="lr-prog"><span data-a="fill"></span></div>
    </div>
    <div class="lr-row">
      <div class="lr-takes">${take(1, 'Design a hybrid policy')}${take(2, 'Measure engagement')}${take(3, 'Plan for future skills')}</div>
      <div class="lr-res ba-glass" data-a="res"><span class="ba-tag">RESEARCH</span><div class="lr-bars">${bars}</div></div>
    </div>`,
  (root, q) => {
    const tl = loop()
      .from(q('win'), { y: 20, opacity: 0, duration: 0.5 })
      .from(q('play'), { scale: 0.5, opacity: 0, duration: 0.45, ease: 'back.out(2.2)' }, 0.25)
      .to(q('play'), { scale: 0.92, duration: 0.5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 0.7)
      .fromTo(q('fill'), { scaleX: 0 }, { scaleX: 1, duration: 2.5, ease: 'none' }, 0.6)
      .from(q('take'), { x: -18, opacity: 0, duration: 0.45, stagger: 0.7 }, 1.0)
      .from(q('tick'), { scale: 0, duration: 0.4, stagger: 0.7, ease: 'back.out(3)' }, 1.2)
      .from(q('res'), { y: 16, opacity: 0, duration: 0.5 }, 3.0)
      .from(q('bar'), { scaleY: 0, transformOrigin: '50% 100%', duration: 0.55, stagger: 0.08 }, 3.2);
    return fadeAndRestart(tl, root).timeScale(1.4);   // 40% faster
  });
}

/* ---------- 03 Share your ideas. Build your voice ----------
   The member portal flow (from the IHRC_InDev portal screens), drawn in the same style as cards 01, 02 and 04: a
   question is typed and posted; it appears as a discussion with topic tags; likes and comments tick up, a reply from
   another member comes in, and the member earns points. */
export function createGrowAnim(panel) {
  const Q = 'How do you handle candidate ghosting at the offer stage?';
  return makeAnim(panel, 'grow', `
    <div class="gq-compose ba-glass" data-a="compose">
      <div class="gq-row">${chip('pen', 'beige')}<span class="ba-who"><b>Ask the community</b><small>What's your HR question today?</small></span></div>
      <div class="gq-input"><span data-a="typed"></span><i class="gq-caret"></i></div>
      <div class="gq-foot"><small><b data-a="chars">0</b>/1000</small><span class="ba-tag gq-post" data-a="post">POST</span></div>
    </div>
    <div class="gq-card ba-glass" data-a="card">
      <div class="gq-row">${chip('user', 'mint')}<span class="ba-who"><b>Priya Sharma</b><small>Head of Talent Acquisition · just now</small></span><span class="ba-tag">DISCUSSION</span></div>
      <b class="gq-q">${Q}</b>
      <div class="gq-tags"><span class="ba-tag" data-a="tag">PAY &amp; BENEFITS</span><span class="ba-tag" data-a="tag">HIRING</span></div>
      <div class="gq-acts"><span>${svg('thumb')}<b data-a="likes">0</b></span><span>${svg('chat')}<b data-a="comments">0</b></span><span class="ba-tag gq-pts" data-a="pts">+10 PTS</span></div>
      <div class="gq-reply" data-a="reply">${chip('user', 'green', 'sm')}<span class="ba-who"><b>Rahul Mehta</b><small>We moved to a 5-day decision window and saw a 30% improvement.</small></span></div>
    </div>`,
  (root, q) => {
    const typed = q('typed')[0], chars = q('chars')[0], t = { n: 0 };
    const type = () => { const n = Math.round(t.n); typed.textContent = Q.slice(0, n); chars.textContent = n; };
    const tl = loop()
      .call(() => { t.n = 0; type(); }, null, 0)
      .from(q('compose'), { y: 16, opacity: 0, duration: 0.45 })
      .fromTo(t, { n: 0 }, { n: Q.length, duration: 1.2, ease: 'none', onUpdate: type }, 0.4)
      .to(q('post'), { backgroundColor: '#0b7443', color: '#fff', duration: 0.15 }, 1.7)
      .to(q('post'), { scale: 0.92, duration: 0.1, yoyo: true, repeat: 1 }, 1.7)
      .call(() => { t.n = 0; type(); }, null, 1.95)
      .from(q('card'), { y: 18, opacity: 0, duration: 0.5 }, 1.95)
      .from(q('tag'), { opacity: 0, y: 4, duration: 0.25, stagger: 0.1 }, 2.25)
      .add(count(q('likes')[0], 42).duration(1.1), 2.4)
      .add(count(q('comments')[0], 18).duration(1.1), 2.5)
      .from(q('reply'), { opacity: 0, x: -12, duration: 0.4 }, 2.85)
      .from(q('pts'), { scale: 0, opacity: 0, duration: 0.35, ease: 'back.out(3)' }, 3.4)
      .to(q('pts'), { backgroundColor: '#0b7443', color: '#fff', duration: 0.2 }, 3.6);
    return fadeAndRestart(tl, root).timeScale(1.4);   // 40% faster
  });
}

/* ---------- 04 Make financial wellbeing part of your workplace ----------
   A complimentary, expert-led financial wellbeing session for your team: it goes live, employees join, and the
   practical insights it covers come in one by one (personal finance, tax, planning). */
export function createThriveAnim(panel) {
  const avs = ['mint', 'beige', 'green', '', 'mint', 'beige'].map((t) => `<span data-a="av">${chip('user', t, 'sm')}</span>`).join('');
  const tip = (icon, tone, text, tag) => `<div class="ss-tip ba-glass" data-a="tip">${chip(icon, tone, 'sm')}<span class="ba-txt">${text}</span><span class="ba-tag">${tag}</span></div>`;
  return makeAnim(panel, 'thrive', `
    <div class="ss-session ba-glass" data-a="session">
      <div class="ss-row">${chip('play', 'green')}<span class="ba-who"><b>Financial wellbeing session</b><small>Expert-led · Complimentary for your team</small></span><span class="ba-tag ss-live" data-a="live">LIVE</span></div>
      <div class="ss-team"><span class="ss-avs">${avs}</span><span class="ss-count"><b data-a="num">0</b> employees joined</span></div>
    </div>
    <span class="ss-label" data-a="label">PRACTICAL INSIGHTS</span>
    ${tip('wallet', 'mint', 'Build a 6-month emergency fund', 'PERSONAL FINANCE')}
    ${tip('receipt', 'beige', 'Choose the right tax regime', 'TAX')}
    ${tip('up', 'green', 'Start investing early, stay consistent', 'PLANNING')}`,
  (root, q) => {
    const num = q('num')[0];
    const tl = loop()
      .from(q('session'), { y: 18, opacity: 0, duration: 0.5 })
      .to(q('live'), { backgroundColor: '#0b7443', color: '#fff', duration: 0.25 }, 0.55)
      .to(q('live'), { scale: 1.1, duration: 0.15, yoyo: true, repeat: 1 }, 0.55)
      .from(q('av'), { scale: 0, opacity: 0, duration: 0.3, stagger: 0.08, ease: 'back.out(2.2)' }, 0.8)
      .add(count(num, 124).duration(1.0), 0.85)
      .from(q('label'), { opacity: 0, duration: 0.3 }, 1.7)
      .from(q('tip'), { y: 14, opacity: 0, duration: 0.45, stagger: 0.35 }, 1.85)
      .from(root.querySelectorAll('.ss-tip .ba-chip'), { scale: 0, duration: 0.35, stagger: 0.35, ease: 'back.out(3)' }, 1.95);
    return fadeAndRestart(tl, root).timeScale(1.2);
  });
}
