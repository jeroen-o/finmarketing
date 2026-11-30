"""Wit Blinqx V&H-logo (assets/blinqx-vh-wit.png) in de footer, ook op de statische SEO-pagina's."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def patch(rel, pairs):
    p = os.path.join(B, rel); s = open(p, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (rel, a[:60], s.count(a)); s = s.replace(a, b)
    open(p, 'w', encoding='utf-8').write(s)
patch('template.html', [('''        <i class="logo inv" aria-hidden="true" style="margin-bottom:12px"></i>''',
  '''        <a href="https://verzekeringhypotheek.blinqx.tech/" target="_blank" rel="noopener" class="flogo"><img src="assets/blinqx-vh-wit.png" width="900" height="155" alt="Blinqx Verzekering &amp; Hypotheek"></a>'''),
 ('  footer.site{background:var(--k);', '  footer.site .flogo{display:block;margin-bottom:14px}footer.site .flogo img{display:block;width:220px;max-width:100%;height:auto}\n  footer.site{background:var(--k);')])
patch('seo.js', [('''<footer><div class="w"><p><b>Marketingbieb.nl</b>''', '''<footer><div class="w"><p><img src="/assets/blinqx-vh-wit.png" width="900" height="155" alt="Blinqx Verzekering &amp; Hypotheek" style="display:block;width:200px;height:auto;margin-bottom:12px"></p><p><b>Marketingbieb.nl</b>''')])
print('patch 33 ok')
