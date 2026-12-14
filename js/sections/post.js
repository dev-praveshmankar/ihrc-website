/* Blog details (blog.html): fills the article, the author card and "Read more blogs" from BLOGS
   (js/data/content.js). Layout after the 1 Finance blog page: the article on the left; on the right the author card
   and, under it, a dark join card. */
import { BLOGS } from '../data/content.js?v=13';
import { $, $$, esc } from '../lib/dom.js';
import { appear } from './appear.js';
import { card, MONTHS } from './blogs.js?v=25';

const long = (d) => { const [y, m, day] = d.split('-').map(Number); return `${MONTHS[m - 1]} ${day}, ${y}`; };   // live: "November 16, 2026"

export function initPost() {
  const root = $('[data-post]');
  if (!root) return;
  const b = BLOGS.find((x) => x.body);   // Review 9 Dec: one details page only, the first post
  document.title = `${b.title} · India HR Community`;

  $('[data-post-title]').textContent = b.title;
  const t = $('[data-post-date]'); t.textContent = long(b.date); t.dateTime = b.date;
  $('[data-post-img]').src = b.thumb;
  $('[data-post-body]').innerHTML = b.body.map((p) => `<p>${esc(p)}</p>`).join('');

  const a = $('[data-post-author]');   // Review 9 Dec: no bio (b.bio stays in the data)
  // Review 10 Dec (the user's sketch and the IHRC_InDev Figma member card): a short tinted band across the top with the
  // photo hanging off its lower edge, the gold star on the photo's corner (founding members only); name, role and
  // company below; the tags; then a full-width "Founding Member" strip at the foot, as in the Figma card.
  const STAR = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4.58 2.7C5.21 1.57 5.53 1 6 1s.79.57 1.42 1.7l.17.3c.18.32.27.48.41.59.14.1.31.15.66.22l.32.07c1.23.28 1.84.42 1.99.89.15.47-.27.96-1.11 1.94l-.22.25c-.24.28-.36.42-.41.59-.05.17-.04.36 0 .73l.03.34c.13 1.31.19 1.96-.19 2.25-.38.29-.96.03-2.11-.5l-.3-.14c-.33-.15-.49-.23-.66-.23-.17 0-.34.08-.66.23l-.3.14c-1.15.53-1.73.79-2.11.5-.38-.29-.32-.94-.19-2.25l.03-.34c.04-.37.05-.56 0-.73-.05-.17-.17-.31-.41-.59l-.22-.25C1.3 5.74.88 5.24 1.03 4.77c.15-.47.76-.61 1.99-.89l.32-.07c.35-.08.52-.12.66-.22.14-.11.23-.27.41-.59l.17-.3Z"/></svg>';
  a.innerHTML = `
    <span class="pa__top"><span class="pa__ph">
      <img class="pa__av" src="${esc(b.img)}" alt="">
      ${b.badge ? '<img class="pa__star" src="assets/images/blogs/founding-star.svg" alt="">' : ''}
    </span></span>
    <span class="pa__id"><span class="pa__line" title="${esc(b.name)}, ${esc(b.role)}"><b class="pa__n">${esc(b.name)}</b>, <span class="pa__r">${esc(b.role)}</span></span>${b.company && b.company !== 'NA' ? `<span class="pa__c">${esc(b.company)}</span>` : ''}</span>
    ${b.tags ? `<span class="pa__tags">${b.tags.map((x) => `<span>${esc(x)}</span>`).join('')}</span>` : ''}
    ${b.badge ? `<span class="pa__fm"><img class="pa__fm-i" src="assets/images/blogs/founding-star.svg" alt=""><span class="pa__fm-t">${esc(b.badge)}</span></span>` : ''}`;

  $('[data-post-more]').innerHTML = BLOGS.filter((x) => x !== b).slice(0, 3).map(card).join('');

  // Entrance (Review 9 Dec): heading block, right column, the text paragraph by paragraph, then Read more blogs.
  appear(['.post__back', '.post__t', '.post__date', '.post__img', '.pa', '.pj', ...$$('.post__body p'), '.post__more-head', ...$$('li', $('[data-post-more]'))]);
}
