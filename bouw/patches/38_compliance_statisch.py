"""AFM/compliance-waarschuwing van een item ook op de losse (statische) pagina, bovenaan."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(B, 'seo.js'); s = open(p, encoding='utf-8').read()
a = '    const body = lijst("Wat zit erin?", i.contents)'
assert s.count(a) == 1
s = s.replace(a, '''    const waarschuwing = i.compliance && !(camp && camp.compliance === i.compliance) ? `<p class="note"><b>Let op, AFM/compliance:</b> ${esc(i.compliance)}</p>` : "";
    const body = waarschuwing + lijst("Wat zit erin?", i.contents)''')
open(p, 'w', encoding='utf-8').write(s); print('patch 38 ok')
