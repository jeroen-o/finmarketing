"""Haalt Dossier vertalen op van https://jeroen-o.github.io/vertalen/ en zet hem op
marketingbieb.nl/tools/dossier-vertalen/ (canonical, OG-plaatje, balk terug naar Marketingbieb).
Opnieuw draaien na elke update van de tool:  python3 bouw/sync_vertalen.py && python3 bouw/build.py"""
import os, urllib.request
BRON = 'https://jeroen-o.github.io/vertalen/'
DOEL = 'https://marketingbieb.nl/tools/dossier-vertalen/'
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
uit = os.path.join(B, 'tools', 'dossier-vertalen')
os.makedirs(uit, exist_ok=True)

def haal(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'marketingbieb-sync'}), timeout=60) as r:
        return r.read()

s = haal(BRON).decode('utf-8')
assert '<body>' in s and 'pdfjs-worker' in s, 'onverwachte bron'
try:
    open(os.path.join(uit, 'og-image.png'), 'wb').write(haal(BRON + 'og-image.png'))
except Exception as e:
    print('og-image niet opgehaald:', e)
s = s.replace(BRON + 'og-image.png', DOEL + 'og-image.png').replace(BRON, DOEL)

BALK = '''<style>
.mb-balk{background:#fff;border-bottom:1px solid #dde4ec;font:14px/1.4 "Segoe UI",system-ui,sans-serif}
.mb-balk .mb-in{max-width:1120px;margin:0 auto;padding:8px 16px;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.mb-balk a{color:#00305e;font-weight:600;text-decoration:none}.mb-balk a:hover{text-decoration:underline}
.mb-balk span{color:#5b6b7d;font-size:13px}
html.mb-ingesloten .mb-balk{display:none}
@media print{.mb-balk{display:none}}
</style>
<script>try{if(window.self!==window.top)document.documentElement.classList.add('mb-ingesloten')}catch(e){document.documentElement.classList.add('mb-ingesloten')}</script>
<div class="mb-balk"><div class="mb-in"><a href="/#/item/dossier-vertalen">&larr; Marketingbieb.nl</a><span>Gratis tool van Blinqx V&amp;H &middot; de vertaling is een hulpmiddel, het Nederlandse origineel is leidend</span></div></div>
'''
assert s.count('<body>') == 1
s = s.replace('<body>', '<body>\n' + BALK, 1)
open(os.path.join(uit, 'index.html'), 'w', encoding='utf-8').write(s)
print('tools/dossier-vertalen bijgewerkt,', len(s), 'tekens')
