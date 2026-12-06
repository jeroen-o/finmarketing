"""Bouwt Dossier vertalen uit de broncode in bouw/vertalen/ en zet hem op
marketingbieb.nl/tools/dossier-vertalen/ (met balk terug naar Marketingbieb).
Na een wijziging in bouw/vertalen/src:  python3 bouw/vertalen_bouw.py && python3 bouw/build.py
Eerste keer installeert dit pdf.js en pdf-lib (npm) in bouw/vertalen/node_modules."""
import os, shutil, subprocess, sys
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.path.join(B, 'bouw', 'vertalen')
uit = os.path.join(B, 'tools', 'dossier-vertalen')
if not os.path.isdir(os.path.join(V, 'node_modules', '@pdf-lib', 'fontkit')):
    subprocess.run(['npm', 'install', '--no-audit', '--no-fund'], cwd=V, check=True)
subprocess.run([sys.executable, os.path.join(V, 'src', 'build.py')], check=True)
s = open(os.path.join(V, 'index.html'), encoding='utf-8').read()
assert s.count('<body>') == 1 and 'pdfjs-worker' in s
os.makedirs(uit, exist_ok=True)
shutil.copyfile(os.path.join(V, 'og-image.png'), os.path.join(uit, 'og-image.png'))
SKIN = '''<script>(function(){var h=document.documentElement,m='mb-los';
if(window.self!==window.top){m='';try{if(window.parent.location.host===location.host)m='mb-in'}catch(e){}}
if(m)h.classList.add('mb-skin',m)})();</script>
<style>
html.mb-skin{--navy:#000;--navy2:#222;--orange:#FFCD00;--bg:#E4EAF1;--ink:#001023;--muted:#56677c;--line:#CAD5E3;--warn:#7a6000}
.mb-skin body{font:16px/1.55 "Metropolis","Montserrat","Segoe UI",Helvetica,Arial,sans-serif;background:var(--bg)}
.mb-skin header{background:#FFCD00;color:#000}
.mb-skin .logo{background:#000;color:#FFCD00;border-radius:0}.mb-skin .logo b{color:#fff}
.mb-skin .top span,.mb-skin .hero p{opacity:1;color:#26364a}
.mb-skin .hero h2{font-weight:800;letter-spacing:-.01em}
.mb-skin .pill{background:#fff;border:0;border-radius:0;color:#000;font-weight:700}
.mb-skin .card{border:0;border-radius:0;box-shadow:none;padding:24px;clip-path:polygon(20px 0,100% 0,100% 100%,0 100%,0 20px)}
.mb-skin .card h3{color:#000;font-weight:800;font-size:18px}
.mb-skin .drop{border:2px dashed #000;border-radius:0;background:#F4F7F9}
.mb-skin .drop:hover,.mb-skin .drop.over,.mb-skin .drop:focus{border-color:#000;background:#FFF0B3}
.mb-skin .drop strong{color:#000;font-weight:800}
.mb-skin label.lbl{color:#000;font-weight:700}
.mb-skin textarea,.mb-skin input[type=text],.mb-skin select{border-radius:0;border-color:#CAD5E3}
.mb-skin .steps h4{color:#000}
.mb-skin textarea:focus,.mb-skin input:focus{outline:2px solid #FFCD00;border-color:#000}
.mb-skin .btn{border-radius:0;font-weight:800;background:#000;color:#fff}
.mb-skin .btn:hover{background:#222}
.mb-skin .btn.primary{background:#FFCD00;color:#000}.mb-skin .btn.primary:hover{background:#FFD633}
.mb-skin .btn.ghost{background:#fff;color:#000;border:0;box-shadow:inset 0 0 0 2px #000}.mb-skin .btn.ghost:hover{background:#F4F7F9}
.mb-skin #bar{background:#FFCD00}
.mb-skin .stat{border:0;border-radius:0;background:#F4F7F9}.mb-skin .stat b{color:#000}
.mb-skin .pv .cw{border-radius:0}
.mb-skin .mpg{background:#FFF0B3;color:#7a6000;border-radius:0}
.mb-skin .note{border-left:4px solid #FFCD00;background:#FFF0B3;border-radius:0;color:#001023}
.mb-skin .err{border-radius:0}
.mb-skin input[type=checkbox]{accent-color:#000}
/* binnen de itempagina van Marketingbieb: kop en voet staan al op de pagina */
.mb-in body{background:transparent}
.mb-in header,.mb-in footer,.mb-in .mb-balk{display:none}
.mb-in main.wrap{max-width:none;padding:0}
.mb-in main>.note{margin-bottom:0}
/* losse pagina */
.mb-balk{display:none}
.mb-los .mb-balk{display:block;background:#000;color:#fff;font:14px/1.4 "Metropolis","Montserrat","Segoe UI",Helvetica,Arial,sans-serif}
.mb-balk .mb-in2{max-width:1120px;margin:0 auto;padding:10px 16px;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.mb-balk a{color:#FFCD00;font-weight:800;text-decoration:none}.mb-balk a:hover{text-decoration:underline}
.mb-balk span{color:#dbe3ec;font-size:13px}
@media print{.mb-balk{display:none!important}}
</style>
'''
BALK = '''<div class="mb-balk"><div class="mb-in2"><a href="/#/item/dossier-vertalen">&larr; Marketingbieb.nl</a><span>Gratis tool van Blinqx V&amp;H &middot; de vertaling is een hulpmiddel, het Nederlandse origineel is leidend</span></div></div>
'''
assert s.count('</head>') == 1
s = s.replace('</head>', SKIN + '</head>', 1)
s = s.replace('<body>', '<body>\n' + BALK, 1)
open(os.path.join(uit, 'index.html'), 'w', encoding='utf-8').write(s)
print('tools/dossier-vertalen gebouwd,', len(s), 'tekens')

import hashlib, re
p = os.path.join(B, 'bouw', 'data', 'extra2.js')

# ---------- motor.js: de rekenkern voor de ingebouwde versie op de itempagina (#/item/dossier-vertalen) ----------
import json, base64, glob
nm = os.path.join(V, 'node_modules')
# zelfde lettertypen en vertaalgeheugen-aanvullingen als src/build.py
fonts = {k: base64.b64encode(open(os.path.join(V, 'src', 'fonts', 'OpenSans-%s.ttf' % f), 'rb').read()).decode()
         for k, f in [('r', '400Regular'), ('sb', '600SemiBold'), ('b', '700Bold'), ('xb', '800ExtraBold')]}
extra = {}
for f in sorted(glob.glob(os.path.join(V, 'src', 'tm-aanvullingen', '*.json'))):
    o = json.load(open(f, encoding='utf-8'))
    extra.update(o.get('tm', o) if isinstance(o, dict) else {})
extra = {k: v for k, v in extra.items() if isinstance(v, str) and v.strip()}
lees = lambda f: open(f, encoding='utf-8').read().replace('//# sourceMappingURL=', '// ')
app = lees(os.path.join(V, 'src', 'app.js'))
a1 = "const workerSrc = document.getElementById('pdfjs-worker').textContent;"
a2 = "window.addEventListener('resize', () => { if (state.outDoc)"
assert app.count(a1) == 1 and app.count(a2) == 1
app = app.replace(a1, "const workerSrc = window.VERTAAL_WORKER;")
app = app.replace(a2, "const gen = window.__vtGen = (window.__vtGen || 0) + 1;\n  window.addEventListener('resize', () => { if (window.__vtGen !== gen || !document.getElementById('cvSrc')) return; if (state.outDoc)")
motor = ('/* Dossier vertalen – rekenkern (pdf.js, pdf-lib, vertaalgeheugen). Gebouwd uit bouw/vertalen. */\n'
    + 'window.VERTAAL_WORKER=' + json.dumps(lees(os.path.join(nm, 'pdfjs-dist/build/pdf.worker.min.js'))) + ';\n'
    + lees(os.path.join(nm, 'pdfjs-dist/build/pdf.min.js')) + '\n;\n'
    + lees(os.path.join(nm, 'pdf-lib/dist/pdf-lib.min.js')) + '\n;\n'
    + lees(os.path.join(nm, '@pdf-lib/fontkit/dist/fontkit.umd.min.js')) + '\n;\n'
    + 'window.VFONTS=' + json.dumps(fonts) + ';\n'
    + lees(os.path.join(V, 'src', 'core.js')) + '\n;\n'
    + lees(os.path.join(V, 'src', 'tm.js')) + '\n;\n'
    + 'VERTAAL_TM = VERTAAL_TM.concat(' + json.dumps(list(extra.items()), ensure_ascii=False) + ');\n'
    + 'window.VertaalStart=function(){\n' + app + '\n};\n')
open(os.path.join(uit, 'motor.js'), 'w', encoding='utf-8').write(motor)
mv = hashlib.sha1(motor.encode('utf-8')).hexdigest()[:8]
d = open(p, encoding='utf-8').read()
# versie in het adres, zodat browsers na een update niet de oude (gecachte) motor gebruiken
d2 = re.sub(r'toolMotor:"[^"]*"', 'toolMotor:"tools/dossier-vertalen/motor.js?v=' + mv + '"', d)
assert d2.count('toolMotor:"tools/dossier-vertalen/motor.js?v=' + mv + '"') == 1
open(p, 'w', encoding='utf-8').write(d2)
print('motor.js', len(motor), 'tekens, versie', mv)
