/* Member benefits (reference: founderled.io). One card per benefit (REASONS in js/data/content.js): heading and
   points on the left, a photo filling the right half. Every card sticks at the same spot (CSS position: sticky,
   css/sections/members.css). As the next card slides up over it, the covered card shrinks to 85%; once it is half
   covered it also blurs and fades, so it sinks away behind the new one. Each card also starts 10% narrower and widens to
   full as it rises into place, and a bar indicator on the left marks the current card. Tied to the scroll, reversible.
   Review 8 Dec: the stacking (shrink, blur, fade) now runs on phones too (not tablet); the widening and the bar
   indicator stay desktop only. */
import { gsap, ScrollTrigger, MQ } from '../lib/motion.js';
import { $ } from '../lib/dom.js';
import { REASONS } from '../data/content.js?v=30';

/* One line icon per benefit, same order as REASONS (24px grid, from the design team):
   connect (people linked), learn (presentation board), grow (newspaper: publish your articles), thrive (briefcase with a plus). */
const ICONS = [
  '<path d="M20.4528 8.90987C19.9228 7.4593 19.0284 6.16952 17.8557 5.1646C16.683 4.15968 15.2715 3.47344 13.7568 3.17188"/><path d="M21 22C21 20.9391 20.5786 19.9217 19.8284 19.1716C19.0783 18.4214 18.0609 18 17 18C15.9391 18 14.9217 18.4214 14.1716 19.1716C13.4214 19.9217 13 20.9391 13 22"/><path d="M3 12.0002C2.99995 10.9864 3.38485 10.0104 4.07688 9.26956C4.7689 8.5287 5.71643 8.07824 6.72787 8.00927C7.73931 7.9403 8.73922 8.25796 9.52541 8.89802C10.3116 9.53808 10.8254 10.4528 10.963 11.4572"/><path d="M3.88867 15.8984C4.4096 16.9818 5.14228 17.9498 6.04346 18.7454C6.94464 19.5409 7.99607 20.1479 9.13567 20.5304"/><path d="M20 15C20 16.6569 18.6569 18 17 18C15.3431 18 14 16.6569 14 15C14 13.3431 15.3431 12 17 12C18.6569 12 20 13.3431 20 15Z"/><path d="M10 5C10 6.65685 8.65685 8 7 8C5.34315 8 4 6.65685 4 5C4 3.34315 5.34315 2 7 2C8.65685 2 10 3.34315 10 5Z"/>',
  '<path d="M2 3H22"/><path d="M21 3V14C21 14.5304 20.7893 15.0391 20.4142 15.4142C20.0391 15.7893 19.5304 16 19 16H5C4.46957 16 3.96086 15.7893 3.58579 15.4142C3.21071 15.0391 3 14.5304 3 14V3"/><path d="M7 21L12 16L17 21"/><path stroke-width="1" d="M16.2797 8.56274C16.3692 8.52325 16.4452 8.45838 16.4982 8.37614C16.5512 8.29391 16.5789 8.19794 16.5779 8.10011C16.5769 8.00228 16.5472 7.9069 16.4925 7.82578C16.4378 7.74466 16.3605 7.68137 16.2702 7.64374L11.9847 5.69174C11.8544 5.63232 11.7129 5.60156 11.5697 5.60156C11.4265 5.60156 11.285 5.63232 11.1547 5.69174L6.86972 7.64174C6.78071 7.68073 6.70498 7.74481 6.65181 7.82615C6.59863 7.90749 6.57031 8.00256 6.57031 8.09974C6.57031 8.19692 6.59863 8.29199 6.65181 8.37333C6.70498 8.45467 6.78071 8.51875 6.86972 8.55774L11.1547 10.5117C11.285 10.5712 11.4265 10.6019 11.5697 10.6019C11.7129 10.6019 11.8544 10.5712 11.9847 10.5117L16.2797 8.56274Z"/><path stroke-width="1" d="M16.5703 8.10156V11.1016"/><path stroke-width="1" d="M8.57031 9.35156V11.1016C8.57031 11.4994 8.88638 11.8809 9.44899 12.1622C10.0116 12.4435 10.7747 12.6016 11.5703 12.6016C12.366 12.6016 13.129 12.4435 13.6916 12.1622C14.2542 11.8809 14.5703 11.4994 14.5703 11.1016V9.35156"/>',   // Review 14 Dec: learn (board with graduation cap), from the design team
  '<path d="M15 14C15.2 13 15.7 12.3 16.5 11.5C17.5 10.6 18 9.3 18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 9 6.2 10.2 7.5 11.5C8.2 12.2 8.8 13 9 14"/><path d="M9 18H15"/><path d="M10 22H14"/>',   // Review 14 Dec: share ideas (bulb), from the design team
  '<path d="M13.354 20H4C3.46957 20 2.96086 19.7893 2.58579 19.4142C2.21071 19.0391 2 18.5304 2 18V8C2 7.46957 2.21071 6.96086 2.58579 6.58579C2.96086 6.21071 3.46957 6 4 6H20C20.5304 6 21.0391 6.21071 21.4142 6.58579C21.7893 6.96086 22 7.46957 22 8V11.354"/><path d="M16 11.354V4C16 3.46957 15.7893 2.96086 15.4142 2.58579C15.0391 2.21071 14.5304 2 14 2H10C9.46957 2 8.96086 2.21071 8.58579 2.58579C8.21071 2.96086 8 3.46957 8 4V20"/><path stroke-width="1.13525" d="M19.5703 22.1016L15.5703 18.1016H17.5703C20.2368 18.1016 20.2368 14.1016 17.5703 14.1016"/><path stroke-width="1.13525" d="M15.5703 14.1016H21.5703"/><path stroke-width="1.13525" d="M15.5703 16.1016H21.5703"/>'   // Review 14 Dec: thrive (briefcase with rupee), from the design team
];

const TICK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10.5l3.2 3.2L15 6.8"/></svg>';

export function initMembers() {
  const stack = $('[data-stack]');
  if (!stack) return;

  const cards = REASONS.map((r, n) => {
    const a = document.createElement('article');
    a.className = 'bcard';
    a.innerHTML = `<div class="bcard__text"><span class="bcard__icon" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[n % ICONS.length]}</svg></span><h3 class="bcard__t"></h3><ul class="bcard__ul"></ul></div>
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

  // "a network": the beige band behind it fills from the left, starting before the section arrives and finishing
  // as its title reaches the top of the screen. Scrubbed, so it empties again when scrolling back up.
  const hl = $('#members-h .hl');
  if (hl) gsap.matchMedia().add(MQ.motionOk, () => {
    gsap.fromTo(hl, { '--hl': 0 }, { '--hl': 1, ease: 'none',
      scrollTrigger: { trigger: '#members', start: 'top 85%', end: 'top 10%', scrub: true } });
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
    return () => gsap.set(cards, { clearProps: 'width' });
  });

  // desktop and phones (tablet keeps the flat list)
  gsap.matchMedia().add(`${MQ.motionOk} and (min-width: 981px), ${MQ.motionOk} and (max-width: 760px)`, () => {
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
    return () => gsap.set(cards, { clearProps: 'transform,opacity,filter' });
  });

  // Review 15 Dec: phones keep every photo 1:1, so on phones with larger text a card can be taller than the room
  // under the sticky title. The stack spacing uses the tallest card's real height, and when title + card don't fit
  // the screen the title scrolls away and the cards stick near the top instead (no card slides over the title).
  const sec = document.getElementById('members');
  const probe = document.createElement('div');
  probe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none';
  document.body.appendChild(probe);
  const fit = () => {
    if (!sec) return;
    if (!matchMedia('(max-width: 760px)').matches) { sec.style.removeProperty('--mcard-h'); sec.classList.remove('members--tall'); return; }
    const h = Math.max(...cards.map((c) => c.offsetHeight));
    const cs = getComputedStyle(sec);
    const room = probe.offsetHeight - 2 * parseFloat(cs.getPropertyValue('--m')) - parseFloat(cs.getPropertyValue('--title-h')) - parseFloat(cs.getPropertyValue('--stack-gap'));
    sec.style.setProperty('--mcard-h', h + 'px');
    sec.classList.toggle('members--tall', h > room + 1);
    ScrollTrigger.refresh();
  };
  fit();
  if (document.fonts) document.fonts.ready.then(fit);
  let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(fit, 150); });
}
