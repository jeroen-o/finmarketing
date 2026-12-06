# Campagnes 4 (15 campagnes + UTM-linkbouwer) en training SEO/GEO.
import pathlib
B = pathlib.Path(__file__).resolve().parents[1]
p = B / 'template.html'; s = p.read_text()
def rep(a, b):
    global s
    assert s.count(a) == 1, a[:60]
    s = s.replace(a, b)
rep('/*__CAMP3__*/\n', '/*__CAMP3__*/\n/*__CAMP4__*/\n/*__SEO__*/\n')
rep('social:viewSocial, opleiding:viewOpleiding}', 'social:viewSocial, opleiding:viewOpleiding, utm:viewUtm}')
p.write_text(s)
b = B / 'build.py'; t = b.read_text()
a = "('/*__CAMP3__*/', 'campagnes3.js'), "
assert t.count(a) == 1
b.write_text(t.replace(a, a + "('/*__CAMP4__*/', 'campagnes4.js'), ('/*__SEO__*/', 'training_seo.js'), "))
print('ok')
