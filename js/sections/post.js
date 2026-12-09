/* Blog details (blog.html): fills the article, the author card and "Read more blogs" from BLOGS
   (js/data/content.js). Layout after the 1 Finance blog page: the article on the left; on the right the author card
   and, under it, a dark join card. */
import { BLOGS } from '../data/content.js?v=10';
import { $, $$, esc } from '../lib/dom.js';
import { appear } from './appear.js';
import { card, MONTHS } from './blogs.js?v=25';

const long = (d) => { const [y, m, day] = d.split('-').map(Number); return `${MONTHS[m - 1]} ${day}, ${y}`; };   // live: "November 16, 2026"

export function initPost() {
  const root = $('[data-post]');
  if (!root) return;
  const b = BLOGS.find((x) => x.body);   // Review 9 Dec: one details page only, the first post
  document.title = `${b.title} · India HR Community`;

  $('[data-post-crumb]').textContent = b.title;
  $('[data-post-title]').textContent = b.title;
  const t = $('[data-post-date]'); t.textContent = long(b.date); t.dateTime = b.date;
  $('[data-post-img]').src = b.thumb;
  $('[data-post-body]').innerHTML = b.body.map((p) => `<p>${esc(p)}</p>`).join('');

  const a = $('[data-post-author]');   // Review 9 Dec: no bio (b.bio stays in the data)
  a.innerHTML = `
    ${b.badge ? `<span class="pa__badge"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5Z"/></svg>${esc(b.badge)}</span>` : ''}
    <span class="pa__who">
      <img class="pa__av" src="${esc(b.img)}" alt="">
      <span class="pa__id"><b class="pa__n">${esc(b.name)}</b>
      <span class="pa__r">${esc(b.role)}</span>${b.company && b.company !== 'NA' ? `<span class="pa__c">${esc(b.company)}</span>` : ''}</span>
    </span>
    ${b.tags ? `<span class="pa__tags">${b.tags.map((x) => `<span>${esc(x)}</span>`).join('')}</span>` : ''}`;

  $('[data-post-more]').innerHTML = BLOGS.filter((x) => x !== b).slice(0, 3).map(card).join('');

  // Entrance (Review 9 Dec): heading block, right column, the text paragraph by paragraph, then Read more blogs.
  appear(['.post__crumb', '.post__t', '.post__date', '.post__img', '.pa', '.pj', ...$$('.post__body p'), '.post__more-head', ...$$('li', $('[data-post-more]'))]);
}
