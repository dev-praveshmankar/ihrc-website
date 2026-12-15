"""Build blogs.html (the blogs list) and blog.html (one post) from index.html, so the shared parts never drift: the head, header, join card
(the live blogs page ends with the same benefits and sign-in card) and footer are copied; links to homepage sections
become index.html#..., except the join card, which is on this page too. The list itself is rendered by
js/sections/blogs.js from BLOGS in js/data/content.js. Run it after any change to the header, invite card or footer:

  python3 -I tools/build-blogs.py
"""
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()

head = s[:s.index('<body>')].replace(
    '<title>India HR Community · A community for HR leaders</title>', '<title>Blogs · India HR Community</title>')
header = s[s.index('<header class="head"'):s.index('</header>') + len('</header>')]
inv = s[s.index('<section id="invite"'):]
inv = inv[:inv.index('</section>') + len('</section>')]
footer = s[s.index('<footer class="foot"'):s.index('</footer>') + len('</footer>')]

def links(x):
    x = x.replace('href="#top"', 'href="index.html"')
    return re.sub(r'href="#(?!invite")([a-z][\w-]*)"', r'href="index.html#\1"', x)

header, footer = links(header), links(footer)
# Review 10 Dec: inner pages leave out the homepage-only items Member benefits and Conversations (header and menu).
header = re.sub(r'\n\s*<a[^>]*href="index\.html#(members|record)"[^>]*>[^<]*</a>', '', header)
header = header.replace('<a class="nl" href="blogs.html">', '<a class="nl" href="blogs.html" aria-current="page">')

blogs = '''<section class="blogs" aria-labelledby="blogs-h">
  <div class="wrap">
    <nav class="post__crumb" aria-label="Breadcrumb"><a class="post__home" href="index.html" aria-label="Home"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg></a><span aria-hidden="true">/</span><span aria-current="page">Blogs</span></nav><!-- Review 10 Dec: breadcrumb on the Blogs list only (the heading below may go) -->
    <div class="blogs__head">
      <h1 id="blogs-h" class="h-xl">Blogs</h1>
    </div>
    <div class="blogs__bar" role="search">
      <label class="blogs__search"><span class="sr-only">Search blogs</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.4-4.4"/></svg>
        <input type="search" placeholder="Search..." autocomplete="off" data-blog-q>
      </label>
      <div class="blogs__filters">
        <label class="blogs__sel"><span class="sr-only">Year</span><select data-blog-year><option value="">All years</option></select></label>
        <label class="blogs__sel"><span class="sr-only">Month</span><select data-blog-month><option value="">All months</option></select></label>
      </div>
    </div>
    <ul class="blogs__grid" data-blogs aria-live="polite"></ul>
    <p class="blogs__empty" data-blogs-empty hidden>No blogs found</p>
  </div>
</section>'''


post = '''<article class="post" data-post>
  <div class="wrap post__wrap">
    <a class="post__back" href="blogs.html"><span class="post__back-i" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></span>All blogs</a><!-- Review 10 Dec: a back link (arrow in a circle) in place of the "Blogs / title" breadcrumb -->
    <div class="post__grid">
      <div class="post__main">
        <h1 class="post__t" data-post-title></h1>
        <time class="post__date" data-post-date></time>
        <div class="post__body" data-post-body></div>
      </div>
      <aside class="post__side">
        <img class="post__img" data-post-img alt=""><!-- Review 9 Dec (as the 1 Finance blog): the picture leads the right column -->
        <div class="post__stick"><!-- Review 9 Dec: author card and join card stick together while the article scrolls -->
        <div class="pa" data-post-author></div>
        <!-- Join card (reference: the Photon "Start building" card): the community mark on forest green, the homepage's
             Conversations heading, the live site's tagline, and the homepage's join button (Review 9 Dec: no benefits link). -->
        <div class="pj">
          <img class="pj__mark" src="assets/favicon/favicon.svg" alt="">
          <p class="pj__h">Be a part of the <span>conversations</span></p><!-- Review 9 Dec: heading no longer repeats the button; homepage copy (the Conversations heading). Tried before: "Share your ideas. Build your voice" -->
          <p class="pj__sub"><span>Invite-Only Community</span> <span aria-hidden="true">&middot;</span> <span>No Membership Fees</span></p>
          <a class="btn btn--mint pj__btn" href="#invite">Join India HR Community <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
        </div>
        </div>
      </aside>
    </div>
  </div>
  <section class="post__more" aria-labelledby="more-h">
    <div class="wrap">
      <div class="post__more-head">
        <h2 id="more-h" class="h-xl">Read more blogs</h2>
        <a class="btn btn--ghost-light" href="blogs.html">View all blogs</a>
      </div>
      <ul class="blogs__grid" data-post-more></ul>
    </div>
  </section>
</article>'''

def page(cls, note, title, body, js):
    h = head.replace('<title>Blogs · India HR Community</title>', f'<title>{title}</title>')
    return f'''{h}<body class="{cls}">
<a class="skip-link" href="#main">Skip to content</a>
<!-- {note} -->

{header}

<main id="main">
{body}

{inv}
</main>

{footer}

<script src="assets/vendor/gsap.min.js"></script>
<script src="assets/vendor/ScrollTrigger.min.js"></script>
<script type="module" src="js/{js}?v=38"></script>
</body>
</html>
'''

for name, out in [
    ('blogs.html', page('page-blogs', "BLOGS PAGE, built from index.html by tools/build-blogs.py (edit index.html, then rebuild; don't edit this file).\n     The list, search and filters: css/sections/blogs.css, js/sections/blogs.js; posts in js/data/content.js (BLOGS).",
                        'Blogs · India HR Community', blogs, 'blogs.js')),
    ('blog.html', page('page-blog', "BLOG DETAILS PAGE (blog.html: one page, the first post), built by tools/build-blogs.py (don't edit this file).\n     Styles: css/sections/post.css; filled by js/sections/post.js from BLOGS in js/data/content.js.",
                       'Blog · India HR Community', post, 'blog.js')),
]:
    open(os.path.join(ROOT, name), 'w', encoding='utf-8').write(out)
    print(name + ':', len(out), 'bytes')
