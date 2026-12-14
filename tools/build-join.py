"""Build join.html (the temporary details page opened by "Continue with Google") from index.html, so the two never drift:
the head, header and footer are copied (links to homepage sections become index.html#...), and the invite section is
copied without its login pane, opening on the details form. Run it after any change to the header, footer or invite card:

  python3 -I tools/build-join.py
"""
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()

head = s[:s.index('<body>')].replace(
    '<title>India HR Community · A community for HR leaders</title>', '<title>Join · India HR Community</title>')
header = s[s.index('<header class="head"'):s.index('</header>') + len('</header>')]
inv = s[s.index('<section id="invite"'):]
inv = inv[:inv.index('</section>') + len('</section>')]
footer = s[s.index('<footer class="foot"'):s.index('</footer>') + len('</footer>')]

def links(x):
    x = x.replace('href="#top"', 'href="index.html"')
    return re.sub(r'href="#([a-z][\w-]*)"', r'href="index.html#\1"', x)

header, footer = links(header), links(footer)
# Review 10 Dec: inner pages leave out the homepage-only items Member benefits and Conversations (header and menu).
header = re.sub(r'\n\s*<a[^>]*href="index\.html#(members|record)"[^>]*>[^<]*</a>', '', header)

# invite: drop the login pane and open on the details form
i, j = inv.index('<div class="pane pane--login"'), inv.index('<div class="pane pane--details"')
inv = inv[:i] + inv[j:]
inv = inv.replace('data-step="login"', 'data-step="details"')
inv = inv.replace('<div class="pane pane--details" data-pane="details" hidden>', '<div class="pane pane--details" data-pane="details">')
inv = inv.replace('<h2 class="ic__title ic__title--sm">', '<h2 id="invite-h" class="ic__title ic__title--sm">', 1)
inv = re.sub(r'\n\s*<!-- Right: the join flow.*?-->',
             '\n      <!-- Right: the details form (reached from "Continue with Google" on the homepage), then the confirmation. -->',
             inv, flags=re.S)
inv = inv.replace('<section id="invite" class="invite"', '<section id="invite" class="invite invite--page"')

out = f'''{head}<body class="page-join">
<a class="skip-link" href="#main">Skip to content</a>
<!-- TEMPORARY JOIN PAGE, built from index.html by tools/build-join.py (edit index.html, then rebuild; don't edit this file).
     After "Continue with Google" on the homepage, the details are collected here, on their own page. Same card and form
     as the homepage's invite section (css/sections/invite.css, js/sections/invite.js). Back returns to the homepage's
     join card; Done returns to the homepage. -->

{header}

<main id="main">
{inv}
</main>

{footer}

<script src="assets/vendor/gsap.min.js"></script>
<script src="assets/vendor/ScrollTrigger.min.js"></script>
<script type="module" src="js/join.js?v=27"></script>
</body>
</html>
'''
open(os.path.join(ROOT, 'join.html'), 'w', encoding='utf-8').write(out)
print('join.html:', len(out), 'bytes')
