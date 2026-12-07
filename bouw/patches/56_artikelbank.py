# Artikelbank: eigen nieuwsartikelen voor website en nieuwsbrief.
import pathlib
B = pathlib.Path(__file__).resolve().parents[1]
p = B / 'template.html'; s = p.read_text()
def rep(a, b):
    global s
    assert s.count(a) == 1, a[:60]
    s = s.replace(a, b)
rep('/*__ACAD__*/\n', '/*__ACAD__*/\n/*__ARTB__*/\n')
rep('utm:viewUtm, academy:viewAcademy}', 'utm:viewUtm, academy:viewAcademy, artikelbank:viewArtikelbank}')
p.write_text(s)
b = B / 'build.py'; t = b.read_text()
a = "('/*__ACAD__*/', 'academy.js'), "
assert t.count(a) == 1
b.write_text(t.replace(a, a + "('/*__ARTB__*/', 'artikelbank.js'), "))
print('ok')
