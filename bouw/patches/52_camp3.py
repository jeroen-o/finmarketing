# Campagnes 3 (reviews, starters 2027, expats) en campagnes zonder PortefeuilleSignalen-blok (geenPS).
import pathlib
B = pathlib.Path(__file__).resolve().parents[1]
p = B / 'template.html'; s = p.read_text()
def rep(a, b):
    global s
    assert s.count(a) == 1, a[:60]
    s = s.replace(a, b)
rep('/*__EXTRA2__*/\n', '/*__EXTRA2__*/\n/*__CAMP3__*/\n')
rep('''      <div class="btns"><a class="btn btn-k" href="#/item/portefeuillesignalen">Selectie draaien in PortefeuilleSignalen</a></div></div>`);
  app.innerHTML = `<div class="wrap">${DISC_SHORT}<div class="layout">
    <aside class="sticky">
      <div class="panel cut"><h2>Voor welke doelgroep?</h2><ul class="feat">${c.doelgroep.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
        <p class="hint">In PortefeuilleSignalen''', '''      ${c.geenPS?"":`<div class="btns"><a class="btn btn-k" href="#/item/portefeuillesignalen">Selectie draaien in PortefeuilleSignalen</a></div>`}</div>`);
  app.innerHTML = `<div class="wrap">${DISC_SHORT}<div class="layout">
    <aside class="sticky">
      <div class="panel cut"><h2>Voor welke doelgroep?</h2><ul class="feat">${c.doelgroep.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
        ${c.geenPS?"":`<p class="hint">In PortefeuilleSignalen''')
rep('''(tabblad ‘Voorgestelde campagnes’).</p></div>''', '''(tabblad ‘Voorgestelde campagnes’).</p>`}</div>''')
rep('''      <div class="pricing" style="grid-template-columns:1fr;margin-bottom:18px"><div class="pbox free"><b>Gratis</b><div class="p">Campagne-aanpak en sjablonen</div></div>
        <div class="pbox prem"><b>Met PortefeuilleSignalen</b><div class="p">Op aanvraag</div><ul><li>Selectie automatisch op je portefeuille</li><li>Dagelijks bijgewerkt</li></ul></div></div>''',
'''      <div class="pricing" style="grid-template-columns:1fr;margin-bottom:18px"><div class="pbox free"><b>Gratis</b><div class="p">Campagne-aanpak en sjablonen</div></div>
        ${c.geenPS?"":`<div class="pbox prem"><b>Met PortefeuilleSignalen</b><div class="p">Op aanvraag</div><ul><li>Selectie automatisch op je portefeuille</li><li>Dagelijks bijgewerkt</li></ul></div>`}</div>''')
p.write_text(s)
b = B / 'build.py'; t = b.read_text()
a = "('/*__EXTRA2__*/', 'extra2.js'), "
assert t.count(a) == 1
b.write_text(t.replace(a, a + "('/*__CAMP3__*/', 'campagnes3.js'), "))
print('ok')
