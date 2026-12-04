"""Dossier vertalen draait nu op marketingbieb.nl/tools/dossier-vertalen/ en opent in hetzelfde tabblad."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUD, NIEUW = 'https://jeroen-o.github.io/vertalen/', 'https://marketingbieb.nl/tools/dossier-vertalen/'
for f, n in (('data/extra2.js', 2), ('data/huisstijl.js', 1)):
    p = os.path.join(B, f); s = open(p, encoding='utf-8').read()
    assert s.count(OUD) == n, (f, s.count(OUD))
    open(p, 'w', encoding='utf-8').write(s.replace(OUD, NIEUW))
p = os.path.join(B, 'template.html'); s = open(p, encoding='utf-8').read()
def rep(a, b):
    global s
    assert s.count(a) == 1, (a[:80], s.count(a))
    s = s.replace(a, b)
rep('''mainUrl?`<a class="btn btn-k" href="${esc(mainUrl)}" target="_blank" rel="noopener">Openen ↗</a>`''',
    '''mainUrl?(/^https:\\/\\/marketingbieb\\.nl\\/tools\\//.test(mainUrl)?`<a class="btn btn-k" href="${esc(mainUrl)}">Openen →</a>`:`<a class="btn btn-k" href="${esc(mainUrl)}" target="_blank" rel="noopener">Openen ↗</a>`)''')
rep('''<a href="${esc(l.url)}" ${/^(mailto:|#)/.test(l.url)?"":'target="_blank" rel="noopener"'}>''',
    '''<a href="${esc(l.url)}" ${/^(mailto:|#|https:\\/\\/marketingbieb\\.nl\\/tools\\/)/.test(l.url)?"":'target="_blank" rel="noopener"'}>''')
open(p, 'w', encoding='utf-8').write(s)
print('patch 41 ok')

# sitemap: de tool zelf
p = os.path.join(B, 'seo.js'); s = open(p, encoding='utf-8').read()
rep('''  const sitemap = [{ loc: SITE, pri: "1.0" }, { loc: SITE + "kennisbank/", pri: "0.8" }];''',
    '''  const sitemap = [{ loc: SITE, pri: "1.0" }, { loc: SITE + "kennisbank/", pri: "0.8" }, { loc: SITE + "tools/dossier-vertalen/", pri: "0.6" }];''')
open(p, 'w', encoding='utf-8').write(s)
print('patch 41b ok')
