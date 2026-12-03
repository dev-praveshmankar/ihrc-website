/* Member benefits (reference: founderled.io). One card per benefit (REASONS in js/data/content.js): heading and
   points on the left, a photo filling the right half. Every card sticks at the same spot (CSS position: sticky,
   css/sections/members.css). As the next card slides up over it, the covered card shrinks to 85%; once it is half
   covered it also blurs and fades, so it sinks away behind the new one. Each card also starts 10% narrower and widens to
   full as it rises into place, and a bar indicator on the left marks the current card. Tied to the scroll, reversible.
   Desktop only. */
import { gsap, ScrollTrigger, MQ } from '../lib/motion.js';
import { $ } from '../lib/dom.js';
import { REASONS } from '../data/content.js';

const TICK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10.5l3.2 3.2L15 6.8"/></svg>';

export function initMembers() {
  const stack = $('[data-stack]');
  if (!stack) return;

  const cards = REASONS.map((r) => {
    const a = document.createElement('article');
    a.className = 'bcard';
    a.innerHTML = `<div class="bcard__text"><h3 class="bcard__t"></h3><ul class="bcard__ul"></ul></div>
      <figure class="bcard__media"><img src="${r.img}" alt="" loading="lazy" decoding="async"></figure>`;
    $('.bcard__t', a).textContent = r.title;
    const ul = $('.bcard__ul', a);
    r.points.forEach((p) => {
      const li = document.createElement('li');
      li.innerHTML = TICK;
      li.append(p);
      ul.appendChild(li);
    });
    stack.appendChild(a);
    return a;
  });

  /* Step indicator: one bar per card, the card on top is lit. */
  const bind = document.createElement('div');
  bind.className = 'bind';
  bind.setAttribute('aria-hidden', 'true');
  bind.innerHTML = `<div class="bind__in">${cards.map(() => '<i></i>').join('')}</div>`;
  stack.prepend(bind);
  const bars = [...bind.querySelectorAll('i')];
  const light = (n) => bars.forEach((b, i) => b.classList.toggle('is-on', i === n));
  light(0);

  gsap.matchMedia().add('(min-width: 981px)', () => {
    // A card counts as current once it covers half of the one before it.
    const sts = cards.slice(1).map((card, j) => ScrollTrigger.create({
      trigger: card, start: () => `top ${parseFloat(getComputedStyle(card).top) + card.offsetHeight / 2}px`,
      invalidateOnRefresh: true, onEnter: () => light(j + 1), onLeaveBack: () => light(j)
    }));
    return () => sts.forEach((st) => st.kill());
  });

  gsap.matchMedia().add(`${MQ.motionOk} and (min-width: 981px)`, () => {
    // Each card starts 10% narrower and widens to full size as it travels from the bottom of the screen to its
    // sticky spot (the first one as the section comes up).
    cards.forEach((card) => {
      gsap.fromTo(card, { width: '90%' }, {
        width: '100%', ease: 'none',
        scrollTrigger: { trigger: card, start: 'top bottom', end: () => `top ${parseFloat(getComputedStyle(card).top)}px`, scrub: true, invalidateOnRefresh: true }
      });
    });
    // Each card (but the last) shrinks to 85% while the next one travels from the bottom of the screen to the sticky
    // spot. It stays sharp until the next card has covered half of it; only then does it blur and fade.
    const stickTop = (card) => parseFloat(getComputedStyle(card).top);
    cards.slice(0, -1).forEach((card, i) => {
      const next = cards[i + 1];
      gsap.fromTo(card, { scale: 1 }, {
        scale: 0.85, ease: 'none',
        scrollTrigger: { trigger: next, start: 'top bottom', end: () => `top ${stickTop(card)}px`, scrub: true, invalidateOnRefresh: true }
      });
      gsap.fromTo(card, { opacity: 1, filter: 'blur(0px)' }, {
        opacity: 0.4, filter: 'blur(5px)', ease: 'none',
        scrollTrigger: { trigger: next, start: () => `top ${stickTop(card) + card.offsetHeight / 2}px`, end: () => `top ${stickTop(card)}px`,
          scrub: true, invalidateOnRefresh: true }
      });
    });
    return () => gsap.set(cards, { clearProps: 'transform,opacity,filter,width' });
  });
}
