"""Bouwt Dossier vertalen uit de broncode in bouw/vertalen/ en zet hem op
marketingbieb.nl/tools/dossier-vertalen/ (met balk terug naar Marketingbieb).
Na een wijziging in bouw/vertalen/src:  python3 bouw/vertalen_bouw.py && python3 bouw/build.py
Eerste keer installeert dit pdf.js en pdf-lib (npm) in bouw/vertalen/node_modules."""
import os, shutil, subprocess, sys
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.path.join(B, 'bouw', 'vertalen')
uit = os.path.join(B, 'tools', 'dossier-vertalen')
if not os.path.isdir(os.path.join(V, 'node_modules')):
    subprocess.run(['npm', 'install', '--no-audit', '--no-fund'], cwd=V, check=True)
subprocess.run([sys.executable, os.path.join(V, 'src', 'build.py')], check=True)
s = open(os.path.join(V, 'index.html'), encoding='utf-8').read()
assert s.count('<body>') == 1 and 'pdfjs-worker' in s
os.makedirs(uit, exist_ok=True)
shutil.copyfile(os.path.join(V, 'og-image.png'), os.path.join(uit, 'og-image.png'))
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
s = s.replace('<body>', '<body>\n' + BALK, 1)
open(os.path.join(uit, 'index.html'), 'w', encoding='utf-8').write(s)
print('tools/dossier-vertalen gebouwd,', len(s), 'tekens')
