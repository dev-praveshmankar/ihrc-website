/* Conversations. Discussion cards (see CONVERSATIONS in js/data/content.js): the platform at the top left, the topic
   with one highlighted word, and the speaker (photo, name, designation) at the bottom.
   Review 4 Dec (reference: airtribe.live "journeys worth reading"): the cards sit in columns that scroll by on their
   own, in a window that fades out at the top and bottom, so every card comes fully into view in turn. The outer
   columns move up, the middle one down; a column slows to a quarter of its speed while the pointer is on it. Each column runs through all the
   cards, starting at a different one, so the cards side by side are different. 3 columns on desktop, 2 on tablet.
   Review 8 Dec: phones get 2 rows of small, compact cards instead, in a zigzag like desktop: the top row slides
   right to left, the bottom one left to right.
   Reduced motion: the columns (rows) stay still. The phone single column is kept in backup/record-mobile-columns/.
   The previous grid (last row fading out, cards dropping on scroll-out) is kept in backup/record-grid/. */
import { gsap, MQ, prefersReducedMotion } from '../lib/motion.js';
import { $ } from '../lib/dom.js';
import { CONVERSATIONS, SPEAKER_PHOTOS, speakerSrc } from '../data/content.js?v=35';

const SPEED = 28;   // px per second

function card(f) {
  const a = document.createElement('article');
  a.className = 'file';
  const photo = SPEAKER_PHOTOS[f.who];
  a.innerHTML = `<div class="file__type"><span></span></div><p class="file__q"></p>
    <div class="file__who">${photo ? `<img src="${speakerSrc(photo)}" alt="" loading="lazy">` : '<span class="file__av" aria-hidden="true"></span>'}<span><span class="file__name"></span><span class="file__role"></span></span></div>`;
  $('.file__type span', a).textContent = f.platform;
  const q = $('.file__q', a);
  q.append(f.a);
  const x = document.createElement('span'); x.className = 'x'; x.textContent = f.x; q.append(x);
  q.append(f.b);
  $('.file__name', a).textContent = f.who;
  $('.file__role', a).textContent = f.role;
  return a;
}

export function initRecord() {
  const box = $('[data-files]');
  const all = CONVERSATIONS;

  const rows = () => window.innerWidth <= 760;   // phones: horizontal rows instead of columns
  const count = () => (rows() ? 2 : window.innerWidth <= 980 ? 2 : 3);
  let built = '';

  /* Columns: each holds every card once (starting at a different one), then the same set again, copied and hidden from
     screen readers, so the track can slide by half its height and start over without a jump. */
  function build() {
    const n = count(), r = rows(), key = `${n}${r}`;
    if (key === built) return;
    built = key;
    box.innerHTML = '';
    box.classList.toggle('files--rows', r);
    box.style.setProperty('--cols', n);
    const step = Math.ceil(all.length / n);
    for (let i = 0; i < n; i++) {
      const col = document.createElement('div');
      col.className = 'files__col' + (i % 2 ? ' files__col--down' : '');   // alternate directions, like the desktop columns (rows: top right to left, bottom left to right)
      const track = document.createElement('div');
      track.className = 'files__track';
      const order = all.map((_, k) => all[(k + i * step) % all.length]);
      const set = document.createElement('div');
      set.className = 'files__set';
      // only the first column is read out; the others repeat the same cards
      if (i) set.setAttribute('aria-hidden', 'true');
      order.forEach((f) => set.appendChild(card(f)));
      const copy = set.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      track.append(set, copy);
      col.appendChild(track);
      box.appendChild(col);
    }
    time();
  }

  // the same speed in every column (row), whatever its height (width)
  function time() {
    const r = box.classList.contains('files--rows');
    box.querySelectorAll('.files__track').forEach((t) => {
      const h = r ? t.firstElementChild.offsetWidth : t.firstElementChild.offsetHeight;
      if (h) t.style.setProperty('--dur', `${(h / SPEED).toFixed(1)}s`);
    });
  }

  /* Review 11 Dec: the cards stand still so people can read them. Every conversation is shown once, in a plain grid
     (3 across on desktop, 2 on tablet, a row you swipe by hand on phones). Nothing moves on its own and nothing is
     faded out. The scrolling columns are kept in backup/record-scrolling-columns/. */
  const STATIC = true;
  function still() {
    box.innerHTML = '';
    box.classList.add('files--grid');
    all.forEach((f) => box.appendChild(card(f)));
  }

  /* Review 14 Dec: phones get the two sliding rows back (top row right to left, bottom left to right, about 2.5 small
     cards across); desktop and tablet keep the still grid. The phone swipe row is kept in backup/record-mobile-swipe/. */
  function render() {
    if (STATIC && !rows()) {
      if (built !== 'grid') { built = 'grid'; box.classList.remove('files--rows'); still(); }
      return;
    }
    box.classList.remove('files--grid');
    build();
  }
  render();
  window.addEventListener('resize', () => { render(); if (rows()) time(); });

  /* Pointer on a column: it eases down to a quarter of its speed (it keeps moving), and back up when the pointer leaves. */
  const SLOW = 0.25;
  const ease = (col, to) => {
    const t = col.querySelector('.files__track'), an = t && t.getAnimations()[0];
    if (!an) return;
    const v = col._rate || (col._rate = { r: an.playbackRate || 1 });
    gsap.to(v, { r: to, duration: 0.6, ease: 'power2.out', overwrite: true, onUpdate: () => { an.playbackRate = v.r; } });
  };
  box.addEventListener('pointerover', (e) => { const c = e.target.closest('.files__col'); if (c && !c.contains(e.relatedTarget)) ease(c, SLOW); });
  box.addEventListener('pointerout', (e) => { const c = e.target.closest('.files__col'); if (c && !c.contains(e.relatedTarget)) ease(c, 1); });
  if (document.fonts) document.fonts.ready.then(time);
  if (prefersReducedMotion()) box.classList.add('files--still');

  /* Curved top edge: starts as a dome when the section comes into view, straight by the time it nears the top. */
  const section = $('#record');
  gsap.matchMedia().add(MQ.motionOk, () => {
    gsap.fromTo(section, { '--curve': () => (window.innerWidth <= 760 ? '64px' : '160px') }, {
      '--curve': '0px', ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'top 15%', scrub: true, invalidateOnRefresh: true }
    });
  });

  /* Hover: the card tilts in 3D toward the pointer (up to 6deg each way). Delegated, since the columns are rebuilt. */
  gsap.matchMedia().add(`${MQ.motionOk} and (hover: hover) and (pointer: fine)`, () => {
    let cur = null;
    const reset = () => { if (cur) { cur.style.removeProperty('--rx'); cur.style.removeProperty('--ry'); cur = null; } };
    const move = (e) => {
      const c = e.target.closest('.file');
      if (c !== cur) reset();
      if (!c) return;
      cur = c;
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`);
      c.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
    };
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerleave', reset);
    return () => { box.removeEventListener('pointermove', move); box.removeEventListener('pointerleave', reset); reset(); };
  });
}
