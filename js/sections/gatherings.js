/* Past gatherings: film reel (drag with the mouse, arrows step 460px, click a frame) and the story panel below it. */
import { gsap, EASE, prefersReducedMotion } from '../lib/motion.js';
import { $, esc } from '../lib/dom.js';
import { EDITIONS, SPEAKER_PHOTOS, speakerSrc, gatheringSrc } from '../data/content.js';

const initialsOf = (nm) => {
  const parts = nm.replace(/\./g, '').split(' ').filter(Boolean);
  return (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : parts[0].slice(0, 2)).toUpperCase();
};

export function initGatherings() {
  const row = $('[data-reel-row]'), reel = $('[data-reel]'), story = $('[data-story]');
  const holes = '<i></i>'.repeat(16);
  let current = 0;

  const frames = EDITIONS.map((e, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'frame'; b.setAttribute('aria-pressed', 'false');
    b.setAttribute('aria-controls', 'gath-story');
    b.innerHTML = `<span class="frame__holes" aria-hidden="true">${holes}</span>
      <span class="frame__img"><picture><source media="(max-width: 760px)" srcset="${gatheringSrc(e.file, 'mobile')}"><img src="${gatheringSrc(e.file, 'desktop')}" alt="" style="object-position:${e.pos}" draggable="false" loading="lazy"></picture></span>
      <span class="frame__cap"><span class="frame__label">${esc(e.label)}</span><span class="frame__title">${esc(e.title)}</span><span class="frame__meta">${esc(e.meta.split(/ [·|] /)[0])}</span></span>
      <span class="frame__holes" aria-hidden="true">${holes}</span>`;
    b.addEventListener('click', () => pick(i));
    row.appendChild(b);
    return b;
  });

  function renderStory() {
    const e = EDITIONS[current];
    const people = e.people.map(([nm, role]) => {
      const photo = SPEAKER_PHOTOS[nm];
      const media = photo ? `<img src="${speakerSrc(photo)}" alt="" width="52" height="52" loading="lazy">` : `<span class="story__ini" aria-hidden="true">${initialsOf(nm)}</span>`;
      return `<li>${media}<span><span class="story__name">${esc(nm)}</span><span class="story__role">${esc(role)}</span></span></li>`;
    }).join('');
    story.innerHTML = `<div class="story__main"><div class="story__label">${esc(e.label)}</div><h3 class="story__title">${esc(e.title)}</h3><div class="story__meta">${esc(e.meta)}</div><p class="story__intro">${esc(e.intro)}</p>
      <a class="watch" href="https://youtube.com/@indiahrcommunity" target="_blank" rel="noopener"><span class="watch__play" aria-hidden="true"></span><span class="watch__txt"><b>${esc(e.watch)}</b><small>Full sessions on the India HR Community YouTube channel (opens in a new tab)</small></span><span class="watch__arr" aria-hidden="true">↗</span></a></div>
      <div class="story__people"><div class="story__plabel">${esc(e.peopleLabel)}</div><ul class="story__ul">${people}</ul></div>`;
    frames.forEach((f, i) => f.setAttribute('aria-pressed', String(i === current)));
  }
  function pick(i) {
    if (i === current) return;
    current = i;
    renderStory();
    if (!prefersReducedMotion()) gsap.from(story, { y: 24, opacity: 0, duration: 0.9, ease: EASE });
  }

  const step = (dir) => reel.scrollBy({ left: dir * 460, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  $('[data-reel-back]').addEventListener('click', () => step(-1));
  $('[data-reel-next]').addEventListener('click', () => step(1));

  // Mouse drag; touch uses native scrolling.
  let down = false, moved = false, sx = 0, sl = 0;
  reel.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button !== 0) return; down = true; moved = false; sx = e.clientX; sl = reel.scrollLeft; });
  window.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 5) { moved = true; reel.style.scrollSnapType = 'none'; reel.style.cursor = 'grabbing'; }
    if (moved) reel.scrollLeft = sl - dx;
  });
  window.addEventListener('pointerup', () => { if (!down) return; down = false; if (moved) { reel.style.cursor = ''; reel.style.scrollSnapType = ''; } });
  reel.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  reel.addEventListener('dragstart', (e) => e.preventDefault());

  story.id = 'gath-story';
  story.setAttribute('aria-live', 'polite');
  renderStory();
}
