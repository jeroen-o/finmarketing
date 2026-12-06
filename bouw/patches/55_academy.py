# Blinqx Academy-overzicht (trainingen, webinars, podcastvideo's).
import pathlib
B = pathlib.Path(__file__).resolve().parents[1]
p = B / 'template.html'; s = p.read_text()
def rep(a, b):
    global s
    assert s.count(a) == 1, a[:60]
    s = s.replace(a, b)
rep('/*__SEO__*/\n', '/*__SEO__*/\n/*__ACAD__*/\n')
rep('opleiding:viewOpleiding, utm:viewUtm}', 'opleiding:viewOpleiding, utm:viewUtm, academy:viewAcademy}')
p.write_text(s)
b = B / 'build.py'; t = b.read_text()
a = "('/*__SEO__*/', 'training_seo.js'), "
assert t.count(a) == 1
b.write_text(t.replace(a, a + "('/*__ACAD__*/', 'academy.js'), "))
print('ok')
