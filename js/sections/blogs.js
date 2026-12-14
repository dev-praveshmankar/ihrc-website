/* Blogs list (blogs.html). Review 9 Dec: no thumbnails (product call pending); a soft-white panel with diagonal lines stands in.
   The author's photo shows only as the small round avatar at the foot.
   Blogs list (blogs.html): a grid of post cards with the live page's filters (year, month) plus a search
   over title, author, role and company. Posts come from BLOGS in js/data/content.js. */
import { BLOGS } from '../data/content.js?v=13';
import { $, $$, esc } from '../lib/dom.js';
import { appear } from './appear.js';

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];   // as the live cards write them
export const fmt = (d) => { const [y, m, day] = d.split('-').map(Number); return `${day} ${SHORT[m - 1]} ${y}`; };

export function card(b) {
  return `<li><a class="bcd" href="${esc(b.href)}">
    <span class="bcd__media" aria-hidden="true">${b.thumb ? `<img src="${esc(b.thumb)}" alt="" loading="lazy">` : ''}</span>
    <span class="bcd__body">
      <span class="bcd__t">${esc(b.title)}</span>
      <span class="bcd__foot">
        <img class="bcd__av" src="${esc(b.img)}" alt="" loading="lazy">
        <span class="bcd__by"><b>${esc(b.name)}</b><span>${esc(b.role)}</span></span>
        <time class="bcd__date" datetime="${b.date}">${fmt(b.date)}</time>
      </span>
    </span>
  </a></li>`;
}

export function initBlogs() {
  const list = $('[data-blogs]');
  if (!list) return;
  const q = $('[data-blog-q]'), year = $('[data-blog-year]'), month = $('[data-blog-month]'), empty = $('[data-blogs-empty]');

  [...new Set(BLOGS.map((b) => b.date.slice(0, 4)))].sort().reverse()
    .forEach((y) => year.insertAdjacentHTML('beforeend', `<option value="${y}">${y}</option>`));
  MONTHS.forEach((m, i) => month.insertAdjacentHTML('beforeend', `<option value="${String(i + 1).padStart(2, '0')}">${m}</option>`));

  function render() {
    const s = q.value.trim().toLowerCase();
    const rows = BLOGS.filter((b) => (!year.value || b.date.startsWith(year.value))
      && (!month.value || b.date.slice(5, 7) === month.value)
      && (!s || [b.title, b.name, b.role, b.company].join(' ').toLowerCase().includes(s)));
    list.innerHTML = rows.map(card).join('');
    appear($$('li', list));   // cards rise in (again after each search or filter)
    empty.hidden = rows.length > 0;
  }
  q.addEventListener('input', render);
  year.addEventListener('change', render);
  month.addEventListener('change', render);
  appear(['.post__crumb', '.blogs__head', '.blogs__bar']);
  render();
}
