/* Past gatherings: a row of event cards. Clicking a card plays that event's video in a popup on this page
   (YouTube embed, privacy-enhanced, loaded only on click). The card is still a real link to YouTube, so
   Ctrl/Cmd-click or a middle-click opens it in a new tab as usual.
   On scroll the cards rise into place one after another: they start as a staircase (each one lower than the
   one before) and settle level as the row moves up the screen. */
import { gsap, MQ } from '../lib/motion.js';
import { $, esc } from '../lib/dom.js';
import { EDITIONS, gatheringSrc } from '../data/content.js';

const VIDEOS = 'https://youtube.com/@indiahrcommunity';

// The pills: the figures from the meta (e.g. "500+ founders, HR heads & CXOs", "20+ speakers"), else its first part.
const pills = (meta) => { const parts = meta.split(/ [·|] /); const figs = parts.filter((x) => /\d+\+/.test(x)); return figs.length ? figs : [parts[0]]; };

/* Video popup: one <dialog> for the whole page. The iframe gets its src only when opened and loses it on close,
   so nothing loads from YouTube until a card is clicked and the video stops when the popup closes.
   Closes on the X button, Esc, or a click outside the video; focus goes back to the card. */
function makePlayer() {
  const dlg = document.createElement('dialog');
  dlg.className = 'vid';
  dlg.innerHTML = `<div class="vid__box"><button type="button" class="vid__close" aria-label="Close video">×</button>
    <div class="vid__frame"><iframe title="" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div></div>`;
  document.body.appendChild(dlg);
  const frame = dlg.querySelector('iframe');
  let back = null;
  // Stop the video, unlock the page and return focus. Runs straight away on our own close, and again (harmlessly)
  // on the dialog's 'close' event, which also covers Esc.
  const cleanup = () => {
    if (frame.getAttribute('src') !== 'about:blank') frame.src = 'about:blank';
    document.documentElement.classList.remove('vid-open');
    if (back) { const b = back; back = null; b.focus({ preventScroll: true }); }
  };
  const close = () => { if (dlg.open) dlg.close(); cleanup(); };
  dlg.addEventListener('close', cleanup);
  dlg.addEventListener('cancel', () => setTimeout(cleanup, 0));   // Esc
  dlg.querySelector('.vid__close').addEventListener('click', close);
  dlg.addEventListener('click', (ev) => { if (ev.target === dlg) close(); });   // the backdrop
  return {
    open(id, title, from) {
      back = from;
      frame.title = title;
      frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
      document.documentElement.classList.add('vid-open');
      dlg.showModal();
    }
  };
}

let player;

export function initGatherings() {
  const row = $('[data-events]');
  player = makePlayer();

  // One card per edition: the event name in a small pill with the year under it at the top left, the theme as the heading at the bottom left,
  // and the figures in glass pills above the title, shown on hover/focus. A light overlay keeps the white type readable.
  const cards = EDITIONS.map((e) => {
    const year = (e.label.match(/\d{4}/) || [''])[0];
    const name = e.label.replace(/\s*\d{4}\s*/, '');
    const a = document.createElement('a');
    a.className = 'ev';
    a.href = e.youtube ? `https://www.youtube.com/watch?v=${e.youtube}` : VIDEOS;
    a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', e.youtube ? `Play video: ${e.watch.replace(/^Watch /, '')}, ${e.title}` : `${e.watch}, ${e.title} (opens YouTube in a new tab)`);
    if (e.youtube) {
      a.setAttribute('aria-haspopup', 'dialog');
      a.addEventListener('click', (ev) => {
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;   // let new-tab clicks through
        ev.preventDefault();
        player.open(e.youtube, `${e.watch.replace(/^Watch /, '')}: ${e.title}`, a);
      });
    }
    a.innerHTML = `<picture class="ev__img"><source media="(max-width: 760px)" srcset="${gatheringSrc(e.file, 'mobile')}"><img src="${gatheringSrc(e.file, 'desktop')}" alt="" style="object-position:${e.pos}" draggable="false" loading="lazy"></picture>
      <span class="ev__shade" aria-hidden="true"></span>
      <span class="ev__top"><span class="ev__tag">${esc(name)}</span><span class="ev__year">${esc(year)}</span></span>
      ${e.youtube ? '<span class="ev__tip" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>Play</span>' : ''}
      <span class="ev__bot"><span class="ev__meta">${pills(e.meta).map((x) => `<span class="ev__pill">${esc(x)}</span>`).join('')}</span></span>`;
    row.appendChild(a);
    return a;
  });

  // "Play" tooltip that follows the pointer over a card (mouse only; touch screens never see it).
  gsap.matchMedia().add('(hover: hover) and (pointer: fine)', () => {
    const move = (ev) => { const c = ev.currentTarget, r = c.getBoundingClientRect(); c.style.setProperty('--tx', `${ev.clientX - r.left}px`); c.style.setProperty('--ty', `${ev.clientY - r.top}px`); };
    cards.forEach((c) => c.addEventListener('pointermove', move));
    return () => cards.forEach((c) => c.removeEventListener('pointermove', move));
  });

  // On scroll the cards rise in one after another (data-widen, js/sections/widen.js).
}
