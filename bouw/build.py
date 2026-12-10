"""Bouwt index.html en brochure.html uit bouw/template.html + bouw/data/*.
Gebruik: python3 bouw/build.py  (vanuit de repo-root of vanuit bouw/)"""
import json, os
B = os.path.dirname(os.path.abspath(__file__))
R = os.path.dirname(B)
rd = lambda p: open(os.path.join(B, p), encoding='utf-8').read()
logo = rd('data/logo.b64').strip()
icons_js = rd('data/icons.js')

t = rd('template.html')
t = t.replace('__LOGO__', logo).replace('__CONTACT__', 'jeroen.oversteegen@blinqx.tech')
trhk = json.loads(rd('data/trhk2027.json')); trhk.update({'alleenGrens': 31000, 'alleenBedrag': 18000})
t = t.replace('/*__TRHK__*/', 'const TRHK = ' + json.dumps(trhk, separators=(',', ':')) + ';')
for ph, f in [('/*__CAMP__*/', 'camp.js'), ('/*__SCHADE__*/', 'schade.js'), ('/*__FORMS__*/', 'formulieren.js'), ('/*__EXTRA__*/', 'extra.js'), ('/*__EXTRA2__*/', 'extra2.js'), ('/*__CAMP3__*/', 'campagnes3.js'), ('/*__CAMP4__*/', 'campagnes4.js'), ('/*__SEO__*/', 'training_seo.js'), ('/*__ACAD__*/', 'academy.js'), ('/*__ARTB__*/', 'artikelbank.js'), ('/*__ARTBU__*/', 'artikelbank_u.js'), ('/*__ARTB2__*/', 'artikelbank2.js'), ('/*__OAG__*/', 'opleidingsagenda.js'), ('/*__OPL__*/', 'opleiding.js'), ('/*__HS__*/', 'huisstijl.js'), ('/*__EXPORT__*/', 'export_woontoekomst.js'), ('/*__EXPORT2__*/', 'export_checks.js'), ('/*__PARTNERS__*/', 'partners.js'), ('/*__NB__*/', 'nb.js'), ('/*__ICONS__*/', 'icons.js'), ('/*__CARDS__*/', 'cards.js'), ('/*__KB__*/', 'kb.js')]:
    t = t.replace(ph, rd('data/' + f))
open(os.path.join(R, 'index.html'), 'w', encoding='utf-8').write(t)

ic = json.loads(icons_js.split('const ICONS = ', 1)[1].split(';\n', 1)[0])
def svg(n, s=22):
    v, i = ic[n]
    return f'<svg width="{s}" height="{s}" viewBox="{v}" aria-hidden="true">{i}</svg>'
bt = rd('brochure.tpl.html').replace('__LOGO__', logo)
for k, n in {'↻': 'repeat', '⌂': 'moving', '↓': 'percentage', '✓': 'check mark', '€': 'euro', '♡': 'handshake', '☏': 'contact'}.items():
    bt = bt.replace('<span class="ic hex">' + k + '</span>', '<span class="ic hex">' + svg(n) + '</span>')
open(os.path.join(R, 'brochure.html'), 'w', encoding='utf-8').write(bt)
print('gebouwd: index.html', len(t), '| brochure.html', len(bt))
import subprocess, shutil
if shutil.which('node'):
    subprocess.run(['node', os.path.join(B, 'seo.js')], check=True)
else:
    print('let op: node ontbreekt, SEO-pagina\'s niet bijgewerkt')
# Oude adressen die zijn hernoemd: doorverwijspagina's
for oud, nieuw in [('opleiding-basis-hypotheekmarkt', 'training-basis-hypotheekmarkt'), ('masterclass-hypotheekindustrie', 'masterclass-hypotheekbranche')]:
    d = os.path.join(R, 'item', oud); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(
        '<!doctype html><html lang="nl"><head><meta charset="utf-8"><title>Doorverwijzing</title>'
        '<link rel="canonical" href="https://marketingbieb.nl/item/%s/"><meta name="robots" content="noindex">'
        '<meta http-equiv="refresh" content="0;url=/item/%s/"><script>location.replace("/#/item/%s"+(location.hash.match(/\\?.*/)||[""])[0])</script></head>'
        '<body><a href="/item/%s/">Ga naar de nieuwe pagina</a></body></html>' % (nieuw, nieuw, nieuw, nieuw))
