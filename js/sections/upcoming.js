/* Upcoming events (design: Figma IHRC_InDev, Upcoming Events Section). One card per event from UPCOMING_EVENTS
   (js/data/content.js): date, time and place in a pill, the title and line, a Register button, and a row of
   speaker tiles. The section and the header's "Upcoming Events" link (with a blinking dot) stay hidden unless
   there is at least one event. */
import { $, $$, esc } from '../lib/dom.js';
import { gsap, prefersReducedMotion } from '../lib/motion.js';
import { UPCOMING_EVENTS } from '../data/content.js';
import { openRegister } from './register.js?v=2';

const ICON = {
  cal: '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M6 1.5v2.25M12 1.5v2.25M3.75 2.25h10.5c.83 0 1.5.67 1.5 1.5v10.5c0 .83-.67 1.5-1.5 1.5H3.75c-.83 0-1.5-.67-1.5-1.5V3.75c0-.83.67-1.5 1.5-1.5zM2.25 6.75h13.5M6 9.75h.01M9 9.75h.01M12 9.75h.01M6 12.75h.01M9 12.75h.01M12 12.75h.01"/></svg>',
  online: '<svg viewBox="0 0 18 18" aria-hidden="true"><rect x="1.5" y="4.5" width="10.5" height="9" rx="1.5"/><path d="M12 8l4.2-2.6v7.2L12 10"/></svg>',
  venue: '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M9 16.5s5.25-4.6 5.25-9a5.25 5.25 0 0 0-10.5 0c0 4.4 5.25 9 5.25 9z"/><circle cx="9" cy="7.5" r="1.9"/></svg>'
};

// Hidden for now (4 Dec): the section and the header/menu links stay hidden even when UPCOMING_EVENTS has events.
// Set to true to show them again.
const SHOW_UPCOMING = true;

export function initUpcoming() {
  if (!SHOW_UPCOMING) return;
  const list = $('[data-upcoming]');
  const events = UPCOMING_EVENTS || [];
  if (!list || !events.length) return;   // nothing coming up: the section and the header link stay hidden

  list.innerHTML = events.map((e) => `
    <article class="ucard">
      <div class="ucard__top">
        <p class="ucard__when">
          <span class="ucard__i">${ICON.cal}${esc(e.date)}, ${esc(e.time)}</span>
          <span class="ucard__sep" aria-hidden="true"></span>
          <span class="ucard__i">${ICON[e.where] || ICON.venue}${esc(e.place)}</span>
        </p>
        <div class="ucard__row">
          <div class="ucard__copy"><h3 class="ucard__t">${esc(e.title)}</h3><p class="ucard__d">${esc(e.desc)}</p></div>
          <a class="btn ucard__cta" href="${esc(e.register || '#')}" data-register aria-haspopup="dialog">Register</a>
        </div>
      </div>
      <div class="ucard__strip">
        <div class="ucard__people">${(e.speakers || []).map((p) => `
          <div class="sp">
            <div class="sp__ph"><img src="${p.photo}" alt="" loading="lazy" decoding="async"></div>
            <div class="sp__txt"><p class="sp__n">${esc(p.name)}</p><p class="sp__r">${esc(p.role)}</p></div>
          </div>`).join('')}
        </div>
        <span class="ucard__fade ucard__fade--r" aria-hidden="true"></span>
        <button type="button" class="ucard__arrow ucard__arrow--r" aria-label="More speakers"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5L13 10l-5.5 5.5"/></svg></button>
      </div>
    </article>`).join('');

  // Speaker row: drag with the mouse to scroll it sideways (touch and trackpads scroll it natively).
  $$('.ucard__people', list).forEach((row) => {
    let x0 = 0, s0 = 0, down = false;
    row.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      down = true; x0 = e.clientX; s0 = row.scrollLeft; row.classList.add('is-drag'); row.setPointerCapture(e.pointerId);
    });
    row.addEventListener('pointermove', (e) => { if (down) row.scrollLeft = s0 - (e.clientX - x0); });
    const up = () => { if (!down) return; down = false; row.classList.remove('is-drag'); };
    row.addEventListener('pointerup', up);
    row.addEventListener('pointercancel', up);

    // "More" cue: a white fade and an arrow button on the right edge while speakers are hidden there; the arrow moves
    // the row one tile at a time. Nothing on the left. With three speakers or fewer the row doesn't scroll, so it never shows.
    const strip = row.parentElement;
    const tile = () => (row.firstElementChild ? row.firstElementChild.offsetWidth : row.clientWidth);
    const sync = () => {
      const max = row.scrollWidth - row.clientWidth;
      strip.classList.toggle('has-more-r', row.scrollLeft < max - 2);
    };
    $('.ucard__arrow--r', strip).addEventListener('click', () => row.scrollBy({ left: tile(), behavior: 'smooth' }));
    row.addEventListener('scroll', sync, { passive: true });
    new ResizeObserver(sync).observe(row);
    sync();

    // Hint nudge: the first time the row comes into view, it slides left a little and settles back, to show it moves.
    if (!prefersReducedMotion() && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(([en]) => {
        if (!en.isIntersecting || row.scrollWidth <= row.clientWidth + 2) return;
        io.disconnect();
        setTimeout(() => {
          row.classList.add('is-drag');   // no snapping during the nudge
          gsap.timeline({ onComplete: () => row.classList.remove('is-drag') })
            .to(row, { scrollLeft: 72, duration: 0.55, ease: 'power2.out' })
            .to(row, { scrollLeft: 0, duration: 0.6, ease: 'power2.inOut', delay: 0.25 });
        }, 400);
      }, { threshold: 0.6 });
      io.observe(row);
    }
  });

  // Register opens the registration dialog for that event (js/sections/register.js); new-tab clicks still follow the link.
  $$('[data-register]', list).forEach((a) => a.addEventListener('click', (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
    ev.preventDefault();
    const card = a.closest('.ucard');
    openRegister({ when: $('.ucard__when', card), title: $('.ucard__t', card).textContent, from: a });
  }));

  $('#upcoming').hidden = false;
  $$('[data-upcoming-link]').forEach((a) => { a.hidden = false; });
}
