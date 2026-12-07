# Artikelbank: u-versie van de artikelen.
import pathlib
B = pathlib.Path(__file__).resolve().parents[1]
p = B / 'template.html'; s = p.read_text()
a = '/*__ARTB__*/\n'
assert s.count(a) == 1
p.write_text(s.replace(a, a + '/*__ARTBU__*/\n'))
b = B / 'build.py'; t = b.read_text()
a = "('/*__ARTB__*/', 'artikelbank.js'), "
assert t.count(a) == 1
b.write_text(t.replace(a, a + "('/*__ARTBU__*/', 'artikelbank_u.js'), "))
print('ok')
