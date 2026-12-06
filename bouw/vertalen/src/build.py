"""Bouwt index.html (één bestand) uit src/ + pdf.js + pdf-lib + fontkit + Open Sans.
Gebruik: npm install && python3 src/build.py

Aanvullingen op het vertaalgeheugen: zet geëxporteerde bestanden (knop 'Exporteer vertaalgeheugen')
in src/tm-aanvullingen/*.json; ze worden bij het bouwen meegenomen."""
import base64, glob, json, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = lambda f: os.path.join(root, 'src', f)
nm = os.path.join(root, 'node_modules')
t = open(src('template.html'), encoding='utf-8').read()

fonts = {k: base64.b64encode(open(src('fonts/OpenSans-%s.ttf' % f), 'rb').read()).decode()
         for k, f in [('r', '400Regular'), ('sb', '600SemiBold'), ('b', '700Bold'), ('xb', '800ExtraBold')]}
extra = {}
for f in sorted(glob.glob(src('tm-aanvullingen/*.json'))):
    o = json.load(open(f, encoding='utf-8'))
    extra.update(o.get('tm', o) if isinstance(o, dict) else {})
extra = {k: v for k, v in extra.items() if isinstance(v, str) and v.strip()}

inline = {
    '/*PDFJS_WORKER*/': open(os.path.join(nm, 'pdfjs-dist/build/pdf.worker.min.js'), encoding='utf-8').read(),
    '/*PDFJS*/': open(os.path.join(nm, 'pdfjs-dist/build/pdf.min.js'), encoding='utf-8').read(),
    '/*PDFLIB*/': open(os.path.join(nm, 'pdf-lib/dist/pdf-lib.min.js'), encoding='utf-8').read(),
    '/*FONTKIT*/': open(os.path.join(nm, '@pdf-lib/fontkit/dist/fontkit.umd.min.js'), encoding='utf-8').read(),
    '/*FONTS*/': 'window.VFONTS=' + json.dumps(fonts) + ';',
    '/*CORE*/': open(src('core.js'), encoding='utf-8').read(),
    '/*TM*/': open(src('tm.js'), encoding='utf-8').read(),
    '/*TMEXTRA*/': 'VERTAAL_TM = VERTAAL_TM.concat(' + json.dumps(list(extra.items()), ensure_ascii=False) + ');',
    '/*APP*/': open(src('app.js'), encoding='utf-8').read(),
}
for k, code in inline.items():
    code = code.replace('</script', '<\\/script').replace('//# sourceMappingURL=', '// ')
    assert k in t, k
    t = t.replace(k, code, 1)
open(os.path.join(root, 'index.html'), 'w', encoding='utf-8').write(t)
print('index.html', len(t), 'bytes,', len(extra), 'aanvullingen')
