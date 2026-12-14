"""Export the homepage as ONE self-contained HTML file (the daily update attached to Azure).
CSS, fonts, images, pattern data, GSAP and the ES-module scripts are all inlined, so the file opens on any machine
with no internet and no other files. Modules become Blob URLs at runtime, in dependency order.

Usage (from the project folder):
  python3 tools/export-html.py                 -> ~/Downloads/IHRC-Homepage-<today>.html
  python3 tools/export-html.py path/to/out.html
"""
import base64, datetime, json, mimetypes, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser(f"~/Downloads/IHRC-Homepage-{datetime.date.today().isoformat()}.html")
MIME = {'.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.json': 'application/json'}

def read(p): return open(os.path.join(ROOT, p.split('?')[0]), encoding='utf-8').read()
def data_uri(p):
    p = p.split('?')[0]
    ext = os.path.splitext(p)[1].lower()
    b = open(os.path.join(ROOT, p), 'rb').read()
    return f"data:{MIME.get(ext) or mimetypes.guess_type(p)[0]};base64,{base64.b64encode(b).decode()}"

# ---------- CSS: fonts.css + main.css with its @imports expanded, url()s inlined ----------
def css_file(path):
    txt = read(path); base = os.path.dirname(path)
    def imp(m): return css_file(os.path.normpath(os.path.join(base, m.group(1))))
    txt = re.sub(r'@import url\("([^"]+)"\);', imp, txt)
    def url(m):
        u = m.group(1).strip('\'"')
        if u.startswith(('data:', 'http', '#')): return m.group(0)
        return f'url({data_uri(os.path.normpath(os.path.join(base, u)))})'
    return re.sub(r'url\(([^)]+)\)', url, txt)
css = css_file('css/fonts.css') + '\n' + css_file('css/main.css')

# ---------- HTML ----------
html = read('index.html')
html = html.replace('<html lang="en">', '<html lang="en" data-single>', 1)   # one file: no join.html, so the join flow stays in the card
html = re.sub(r'<link rel="preload"[^>]*>\n?', '', html)
html = html.replace('<link rel="stylesheet" href="css/fonts.css">\n', '')
html = re.sub(r'<link rel="stylesheet" href="css/main\.css(\?[^"]*)?">', lambda m: f'<style>\n{css}\n</style>', html)
def attr(m):
    name, val = m.group(1), m.group(2)
    # Images go in the shared table (window.__ASSETS) once and are filled in at load, so a photo used several times
    # (e.g. the repeated photos in the sliding gallery) is only embedded once. Anything else is inlined directly.
    if val.startswith('assets/images/'): return f'data-x-{name}="{val}"'
    if val.startswith('assets/'): return f'{name}="{data_uri(val)}"'
    return m.group(0)
for lib in ('gsap.min.js', 'ScrollTrigger.min.js'):
    html = html.replace(f'<script src="assets/vendor/{lib}"></script>', f'<script>\n{read("assets/vendor/" + lib)}\n</script>')
html = re.sub(r'\b(src|srcset|poster)="([^"]+)"', attr, html)
html = re.sub(r'(<link rel="(?:icon|apple-touch-icon)" )href="([^"]+)"', lambda m: f'{m.group(1)}href="{data_uri(m.group(2))}"', html)   # favicons

# ---------- JS modules ----------
mods, order = {}, []
def load(path):
    if path in mods: return
    src = read(path); deps = []
    def rew(m):
        dep = os.path.normpath(os.path.join(os.path.dirname(path), m.group(2)))
        deps.append(dep); return f"{m.group(1)}'__MOD__{dep}__'"
    src = re.sub(r"""(\bfrom\s+|\bimport\s+)['"](\.[^'"]+)['"]""", rew, src)
    mods[path] = src
    for d in deps: load(d)
    order.append(path)          # post-order: dependencies first
load('js/main.js')

# images that scripts build paths to at runtime -> a lookup table
assets = {}
for d, _, fs in os.walk(os.path.join(ROOT, 'assets/images')):
    for f in fs:
        rel = os.path.relpath(os.path.join(d, f), ROOT)
        if f.endswith(('.jpg', '.svg', '.png', '.webp')): assets[rel] = data_uri(rel)
c = mods['js/data/content.js']
c = c.replace("const IMG = 'assets/images';", "const IMG = 'assets/images';\nconst A = (p) => (window.__ASSETS && window.__ASSETS[p]) || p;")
c = c.replace("({ src: `${IMG}/logos/logo-${file}.svg`, alt, w })", "({ src: A(`${IMG}/logos/logo-${file}.svg`), alt, w })")
c = c.replace("export const speakerSrc = (file) => `${IMG}/gatherings/speakers/${file}`;", "export const speakerSrc = (file) => A(`${IMG}/gatherings/speakers/${file}`);")
c = c.replace("export const gatheringSrc = (file, size) => `${IMG}/gatherings/${size}/${file}`;", "export const gatheringSrc = (file, size) => A(`${IMG}/gatherings/${size}/${file}`);")
c = re.sub(r"img: (`\$\{IMG\}/[^`]+`)", r"img: A(\1)", c)   # member benefit photos
c = re.sub(r"photo: (`\$\{IMG\}/[^`]+`)", r"photo: A(\1)", c)   # upcoming event speaker photos
mods['js/data/content.js'] = c
p = mods['js/sections/pattern.js']
mods['js/sections/pattern.js'] = p.replace("fetch('assets/data/pattern.json').then((r) => r.json())", "Promise.resolve(window.__PATTERN__)")

boot = f"""<script>
window.__ASSETS = {json.dumps(assets)};
window.__PATTERN__ = {read('assets/data/pattern.json')};
document.addEventListener('DOMContentLoaded', function () {{
  ['src', 'srcset'].forEach(function (n) {{
    document.querySelectorAll('[data-x-' + n + ']').forEach(function (el) {{
      var p = el.getAttribute('data-x-' + n); el.setAttribute(n, window.__ASSETS[p] || p); el.removeAttribute('data-x-' + n);
    }});
  }});
}});
(function () {{
  var src = {json.dumps({k: mods[k] for k in order})}, order = {json.dumps(order)}, urls = {{}};
  order.forEach(function (p) {{
    var code = src[p].replace(/__MOD__(.+?)__/g, function (_, d) {{ return urls[d]; }});
    urls[p] = URL.createObjectURL(new Blob([code], {{ type: 'text/javascript' }}));
  }});
  import(urls['js/main.js']);
}})();
</script>"""
html = re.sub(r'<script type="module" src="js/main\.js(\?[^"]*)?"></script>', lambda m: boot, html)
html = html.replace('<head>', '<head>\n<!-- Single-file export of the IHRC homepage prototype (all styles, fonts, images and scripts inlined). -->', 1)
for bad in (r'(?<![-\w])src="assets/', r'(?<![-\w])srcset="assets/', r'href="css/', r'src="js/main\.js'):   # data-x-src is fine
    assert not re.search(bad, html), bad
open(OUT, 'w', encoding='utf-8').write(html)
print(f'{OUT}: {os.path.getsize(OUT)/1e6:.1f} MB, {len(order)} modules, {len(assets)} images')
