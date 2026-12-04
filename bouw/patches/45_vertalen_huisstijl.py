"""Dossier vertalen-pagina: tool bovenaan in huisstijl, iframe groeit mee, info eronder."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(B, 'template.html'); s = open(p, encoding='utf-8').read()
def rep(a, b):
    global s
    assert s.count(a) == 1, (a[:80], s.count(a)); s = s.replace(a, b)

rep('''    </section></div>
    ${item.toolFrame?`<div class="panel cut toolframe" id="tool"><div class="tf-kop"><h2>Start de tool</h2><a class="btn btn-o btn-sm" href="${esc(item.toolFrame)}">Open op volledig scherm</a></div>
      <iframe src="${esc(item.toolFrame)}" title="${esc(item.title)}" loading="lazy"></iframe></div>`:""}
    </div>`;''', '''    </section></div></div>`;
  if (item.toolFrame){
    const f = $("#tool iframe"); let ro = null;
    const pas = () => { try { const d = f.contentDocument; if (d && d.body) f.style.height = Math.max(400, Math.ceil(d.body.getBoundingClientRect().height)) + "px"; } catch(e){} };
    f.addEventListener("load", () => { pas(); try { ro = new ResizeObserver(pas); ro.observe(f.contentDocument.body); } catch(e){} });
  }''')
rep('''  app.innerHTML = `<div class="wrap">${DISC_SHORT}<div class="layout">
    <aside class="sticky">
      ${priceBlock}
      ${item.links''',
'''  app.innerHTML = `<div class="wrap">${DISC_SHORT}${item.toolFrame?`<div class="toolframe" id="tool">
      <div class="tf-kop"><span>Werkt volledig in je browser: het rapport wordt nergens naartoe gestuurd.</span><a href="${esc(item.toolFrame)}">Open op volledig scherm ↗</a></div>
      <iframe src="${esc(item.toolFrame)}" title="${esc(item.title)}"></iframe></div>`:""}<div class="layout">
    <aside class="sticky">
      ${priceBlock}
      ${item.links''')
rep('''  .toolframe{margin-top:22px}
  .toolframe .tf-kop{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:12px}
  .toolframe .tf-kop h2{margin:0}
  .toolframe iframe{display:block;width:100%;height:1500px;border:1px solid var(--line);background:#fff}
  @media (max-width:700px){.toolframe iframe{height:1900px}}''',
'''  .toolframe{margin:0 0 26px}
  .toolframe .tf-kop{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between;margin:0 0 10px;font-size:.88rem;color:var(--ink-2);font-weight:600}
  .toolframe .tf-kop span{display:inline-flex;align-items:center;gap:6px}
  .toolframe .tf-kop a{font-weight:800;color:var(--k)}
  .toolframe iframe{display:block;width:100%;height:900px;border:0;background:transparent}''')
open(p, 'w', encoding='utf-8').write(s)
print('patch 45 ok')
