"""Dossier vertalen draait direct op de itempagina (iframe naar /tools/dossier-vertalen/, zelfde domein)."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def patch(f, paren):
    p = os.path.join(B, f); s = open(p, encoding='utf-8').read()
    for a, b in paren:
        assert s.count(a) == 1, (f, a[:70], s.count(a)); s = s.replace(a, b)
    open(p, 'w', encoding='utf-8').write(s)

if 'toolFrame' not in open(os.path.join(B,'data/extra2.js'),encoding='utf-8').read(): patch('data/extra2.js', [('''title:"Dossier vertalen: adviesrapport naar het Engels", by:"Blinqx V&H",''',
  '''title:"Dossier vertalen: adviesrapport naar het Engels", by:"Blinqx V&H", toolFrame:"tools/dossier-vertalen/",''')])

patch('template.html', [
 ('''      ${item.compliance?`<div class="note"><strong>Let op, AFM/compliance:</strong> ${esc(item.compliance)} Communiceer uitkomsten als indicatie, niet als advies of toezegging.</div>`:""}
    </section></div></div>`;''',
  '''      ${item.compliance?`<div class="note"><strong>Let op, AFM/compliance:</strong> ${esc(item.compliance)} Communiceer uitkomsten als indicatie, niet als advies of toezegging.</div>`:""}
    </section></div>
    ${item.toolFrame?`<div class="panel cut toolframe" id="tool"><div class="tf-kop"><h2>Start de tool</h2><a class="btn btn-o btn-sm" href="${esc(item.toolFrame)}">Open op volledig scherm</a></div>
      <iframe src="${esc(item.toolFrame)}" title="${esc(item.title)}" loading="lazy"></iframe></div>`:""}
    </div>`;'''),
 ('''  .leeg h3{margin:2px 0 0;font-size:1.35rem;line-height:1.25;overflow-wrap:anywhere}''',
  '''  .leeg h3{margin:2px 0 0;font-size:1.35rem;line-height:1.25;overflow-wrap:anywhere}
  .toolframe{margin-top:22px}
  .toolframe .tf-kop{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:12px}
  .toolframe .tf-kop h2{margin:0}
  .toolframe iframe{display:block;width:100%;height:1500px;border:1px solid var(--line);background:#fff}
  @media (max-width:700px){.toolframe iframe{height:1900px}}'''),
 # hoofdknop springt naar de tool op de pagina
 ('''${mainUrl?(/^https:\\/\\/marketingbieb\\.nl\\/tools\\//.test(mainUrl)?`<a class="btn btn-k" href="${esc(mainUrl)}">Openen →</a>`''',
  '''${mainUrl?(item.toolFrame?`<button type="button" class="btn btn-k" onclick="document.getElementById('tool').scrollIntoView({behavior:'smooth'})">Start de tool ↓</button>`:/^https:\\/\\/marketingbieb\\.nl\\/tools\\//.test(mainUrl)?`<a class="btn btn-k" href="${esc(mainUrl)}">Openen →</a>`'''),
])

patch('seo.js', [('''    const body = waarschuwing + lijst("Wat zit erin?", i.contents)''',
  '''    if (i.toolFrame) extra += `<div class="card" id="tool"><h2>Start de tool</h2><p><a href="/${esc(i.toolFrame)}">Open op volledig scherm</a></p><iframe src="/${esc(i.toolFrame)}" title="${esc(i.title)}" loading="lazy" style="width:100%;height:1500px;border:1px solid #dde4ec;background:#fff"></iframe></div>`;
    const body = waarschuwing + lijst("Wat zit erin?", i.contents)''')])
print('patch 44 ok')
