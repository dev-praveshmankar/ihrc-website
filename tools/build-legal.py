"""Build terms-of-membership.html, privacy-policy.html and community-rules.html (Terms of Membership, Privacy Policy, Community Rules) from index.html and
js/data/legal.json (Review 10 Dec, after mintlify.com/legal/privacy: big title, the page's numbered sections pinned on the left, text on the right), so the shared parts never drift: the head, header, join card and footer are copied from index.html, as
for the Blogs pages. The wording in legal.json is the live site's, word for word (indiahrcommunity.com/terms-of-membership,
/privacy-policy, /community-rules, taken 10 Dec 2026); the live pages' closing "What membership gets you?" panel is
left out, as the join card at the foot of each page carries it. Run it after any change to the header, invite card,
footer or legal.json:

  python3 -I tools/build-legal.py
"""
import html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
docs = json.load(open(os.path.join(ROOT, 'js/data/legal.json'), encoding='utf-8'))

head = s[:s.index('<body>')]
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

PAGES = [('terms', 'terms-of-membership.html'), ('privacy', 'privacy-policy.html'), ('rules', 'community-rules.html')]
MAIL = 'connect@indiahrcommunity.com'

def text(x):
    x = html.escape(x, quote=False)
    return x.replace(MAIL, f'<a href="mailto:{MAIL}">{MAIL}</a>')

def li(x):
    # Privacy Policy list items read "Label - text" on the live page: the label is set in bold.
    if ' - ' in x:
        a, b = x.split(' - ', 1)
        return f'<li><b>{text(a)}</b> {text(b)}</li>'
    return f'<li>{text(x)}</li>'

def blocks(bs):
    out, ul = [], []
    for t, x in bs + [['end', '']]:
        if t == 'li':
            ul.append(li(x)); continue
        if ul:
            out.append('<ul>' + ''.join(ul) + '</ul>'); ul = []
        if t == 'p':
            out.append(f'<p>{text(x)}</p>')
    return '\n          '.join(out)

def article(key):
    d = docs[key]
    secs, toc, n = [], [], 0
    for sec in d['sections']:
        h = sec['h']
        if h.isupper():   # Community Rules ends on "WHERE WE STAND": set as a closing note, like IN BRIEF
            secs.append(f'''<div class="lg__note"><p class="lg__eyebrow">{text(h)}</p>
          {blocks(sec['blocks'])}</div>''')
            continue
        n += 1
        toc.append(f'<a href="#s{n}">{text(h)}</a>')   # Review 10 Dec: no numbers in the list
        secs.append(f'''<section class="lg__sec" id="s{n}">
          <h2>{text(h)}</h2>
          {blocks(sec['blocks'])}
        </section>''')
    lead = ''
    if d['intro']:
        lead = f'<p class="lg__lead">{text(d["intro"])}</p>'
    if d['brief']:
        lead = f'<div class="lg__note"><p class="lg__eyebrow">IN BRIEF</p><p>{text(d["brief"])}</p></div>'
    upd = f'\n    <p class="lg__upd">Last updated: {text(d["updated"])}</p>' if d.get('updated') else ''   # as live (Terms, Privacy); the live Community Rules has none
    return f'''<article class="lg">
  <div class="wrap lg__wrap">
    <h1 class="lg__t">{text(d['title'])}</h1>{upd}
    <div class="lg__grid">
      <aside class="lg__side"><!-- Review 10 Dec: this page's sections (no numbers), pinned on the left while the text scrolls (the current one is marked) -->
        <nav class="lg__toc" aria-label="{text(d['title'])}" data-toc>{''.join(toc)}</nav>
      </aside>
      <div class="lg__main">
        {lead}
        <div class="lg__body">
        {(chr(10) + '        ').join(secs)}
        </div>
      </div>
    </div>
  </div>
</article>'''

for key, name in PAGES:
    d = docs[key]
    title = f'{d["title"]} · India HR Community'
    h = head.replace('<title>India HR Community · A community for HR leaders</title>', f'<title>{html.escape(title)}</title>')
    out = f'''{h}<body class="page-legal">
<a class="skip-link" href="#main">Skip to content</a>
<!-- {d['title'].upper()} PAGE, built from index.html and js/data/legal.json by tools/build-legal.py (don't edit this file).
     Wording: the live page {d['live']}. Styles: css/sections/legal.css (and the blog page's breadcrumb, title and join card, css/sections/post.css). -->

{header}

<main id="main">
{article(key)}

{inv}
</main>

{footer}

<script src="assets/vendor/gsap.min.js"></script>
<script src="assets/vendor/ScrollTrigger.min.js"></script>
<script type="module" src="js/legal.js?v=34"></script>
</body>
</html>
'''
    open(os.path.join(ROOT, name), 'w', encoding='utf-8').write(out)
    print(name + ':', len(out), 'bytes')
