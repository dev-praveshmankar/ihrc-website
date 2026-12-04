/* Conversations. A grid of discussion cards (see CONVERSATIONS in js/data/content.js): the platform at the top left,
   the topic with one highlighted word, and the speaker (photo, name, designation) at the bottom. The last row of cards
   fades out toward the bottom, like a list that continues. */
import { gsap, ScrollTrigger, MQ, prefersReducedMotion } from '../lib/motion.js';
import { $ } from '../lib/dom.js';
import { CONVERSATIONS, SPEAKER_PHOTOS, speakerSrc } from '../data/content.js';

const SHOW = 6; // cards on the page: two rows of three on desktop, the second row fading out

export function initRecord() {
  const box = $('[data-files]');

  const cards = CONVERSATIONS.slice(0, SHOW).map((f) => {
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
    box.appendChild(a);
    return a;
  });

  /* Fade starts at the top of the last row; the row count changes with the screen width. */
  function placeFade() {
    if (!cards.length) return;
    const tops = cards.map((c) => c.offsetTop), last = Math.max(...tops), multi = new Set(tops).size > 1;
    cards.forEach((c, i) => c.classList.toggle('is-fading', multi && tops[i] === last));
  }
  placeFade();
  new ResizeObserver(placeFade).observe(box);

  /* Curved top edge: starts as a dome when the section comes into view, straight by the time it nears the top. */
  const section = $('#record');
  gsap.matchMedia().add(MQ.motionOk, () => {
    gsap.fromTo(section, { '--curve': () => (window.innerWidth <= 760 ? '64px' : '160px') }, {
      '--curve': '0px', ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'top 15%', scrub: true, invalidateOnRefresh: true }
    });
  });

  /* Hover: the card tilts in 3D toward the pointer (up to 6deg each way). */
  gsap.matchMedia().add(`${MQ.motionOk} and (hover: hover) and (pointer: fine)`, () => {
    const move = (e) => {
      const c = e.currentTarget, r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`);
      c.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
    };
    const leave = (e) => { e.currentTarget.style.removeProperty('--rx'); e.currentTarget.style.removeProperty('--ry'); };
    cards.forEach((c) => { c.addEventListener('pointermove', move); c.addEventListener('pointerleave', leave); });
    return () => cards.forEach((c) => { c.removeEventListener('pointermove', move); c.removeEventListener('pointerleave', leave); c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); });
  });

  /* Scroll-out (reference: twain.ai). Nothing moves until you reach the end of the green section, so the cards and
     the "Join the conversation" button scroll and read normally. From there the whole group holds still on screen
     while the next section rises over it: first it covers the button, then the cards drop one at a time and slide
     underneath (bottom row, then top row, left to right).
     Every card drops the same distance with the same easing, and a card never starts before the one below it in
     its column, so nothing ever overlaps. */
  const foot = $('.record__foot');
  const TILT = [-2.5, 2, -2, 2.5, -2, 2];   // degrees; small enough that neighbours never touch (14px gap)
  gsap.matchMedia().add(`${MQ.motionOk} and (min-width: 761px)`, () => {
    const order = () => cards.slice().sort((a, b) => (b.offsetTop - a.offsetTop) || (a.offsetLeft - b.offsetLeft));
    let seq = order();
    const LEAD = 0.22;   // first share of the scroll: the rising section covers the button before any card moves
    const W = 0.34;      // share of the scroll each card takes to drop
    const st = ScrollTrigger.create({
      trigger: section, start: 'bottom bottom', end: () => `+=${Math.round(window.innerHeight * 0.95)}`,
      invalidateOnRefresh: true,
      onRefresh: () => { seq = order(); },
      onUpdate(self) {
        // hang: the group holds still on screen while the next section rises; D: each card's own fall
        const range = self.end - self.start, p = self.progress, hang = p * range, D = window.innerHeight * 0.6;
        const step = (1 - LEAD - W) / (seq.length - 1);
        foot.style.setProperty('--drop', `${hang.toFixed(1)}px`);
        seq.forEach((el, j) => {
          const q = Math.min(1, Math.max(0, (p - LEAD - j * step) / W)), e = q * q;   // ease-in: starts gently, then falls
          el.style.setProperty('--drop', `${(hang + e * D).toFixed(1)}px`);
          el.style.setProperty('--tilt', `${(q * TILT[cards.indexOf(el) % TILT.length]).toFixed(2)}deg`);
          el.style.setProperty('--sink', (1 - 0.05 * q).toFixed(3));
        });
      }
    });
    return () => { st.kill(); [...cards, foot].forEach((c) => ['--drop', '--tilt', '--sink'].forEach((v) => c.style.removeProperty(v))); };
  });

  /* Review 4 Dec: each card builds itself when it comes into view: the platform tab drops in, the quote mark and the
     question rise, the highlight band sweeps across the key word, then the speaker appears. Cards in a row follow
     one after another. Reduced motion: shown as they are. */
  if (!prefersReducedMotion() && 'IntersectionObserver' in window) {
    box.classList.add('files--anim');
    cards.forEach((c, i) => c.style.setProperty('--d', `${(i % 3) * 140}ms`));
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { threshold: 0.35 });
    cards.forEach((c) => io.observe(c));
  }
}
