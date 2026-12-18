# Voortoets zelfstandig inkomen: bruto maandlast wordt berekend uit hypotheek, rente (standaard 6,5%, aanpasbaar) en aflosvorm.
B='/home/user/finmarketing/'
def patch(fn, reps):
    s=open(B+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:70],s.count(a)); s=s.replace(a,b)
    open(B+fn,'w',encoding='utf-8').write(s)
T='tools/voortoets-zelfstandig/index.html'
patch(T,[
 # criteria: rentebandbreedte vervalt; rente staat bij de maandlast
 ('''        <div class="veld"><label for="c_r_min">Rente-indicatie vanaf (%)</label><input id="c_r_min" type="number" step="0.1" min="0" value="6.5"></div>
        <div class="veld"><label for="c_r_max">Rente-indicatie tot (%)</label><input id="c_r_max" type="number" step="0.1" min="0" value="7"></div>
''',''),
 ('''    <div class="rij">
      <div class="veld"><label for="last">Bruto maandlast bij Jens *</label><div class="eur"><input id="last" type="text" inputmode="numeric" data-eur autocomplete="off"></div></div>
      <div class="veld"><label for="ink">''',
  '''    <div class="rij">
      <div class="veld"><label for="rente">Rente bij Jens (% per jaar)</label><input id="rente" type="number" step="0.05" min="0" max="20" value="6.5"><small>Standaard 6,5%. Pas aan als Jens een andere rente noemt.</small></div>
      <div class="veld"><label for="aflos">Aflosvorm</label><select id="aflos"><option value="af">Aflossingsvrij (alleen rente)</option><option value="an">Annuïtair (30 jaar)</option><option value="li">Lineair (30 jaar, eerste maand)</option></select></div>
    </div>
    <div class="maandlast" aria-live="polite"><span>Bruto maandlast bij Jens</span><strong id="last-uit">–</strong><small id="last-uitleg">Vul de gevraagde hypotheek in.</small></div>
    <label class="chk-rij"><input type="checkbox" id="last-zelf"> Bruto maandlast zelf invullen</label>
    <div class="veld hidden" id="last-veld"><label for="last">Bruto maandlast bij Jens (zelf ingevuld) *</label><div class="eur"><input id="last" type="text" inputmode="numeric" data-eur autocomplete="off"></div></div>
    <div class="rij" style="margin-top:14px">
      <div class="veld"><label for="ink">'''),
 ('''      <div class="veld"><label for="ink">Geschat inkomen uit onderneming (per jaar) *</label><div class="eur"><input id="ink" type="text" inputmode="numeric" data-eur autocomplete="off"></div><small>Je eigen inschatting; ondersteunend bij de beoordeling.</small></div>
    </div>
    <div class="veld"><label for="partner">Inkomen partner (per jaar) *</label><div class="eur"><input id="partner" type="text" inputmode="numeric" data-eur autocomplete="off"></div><small>Vul 0 in als er geen partnerinkomen is.</small></div>''',
  '''      <div class="veld"><label for="ink">Geschat inkomen uit onderneming (per jaar) *</label><div class="eur"><input id="ink" type="text" inputmode="numeric" data-eur autocomplete="off"></div><small>Je eigen inschatting; ondersteunend bij de beoordeling.</small></div>
      <div class="veld"><label for="partner">Inkomen partner (per jaar) *</label><div class="eur"><input id="partner" type="text" inputmode="numeric" data-eur autocomplete="off"></div><small>Vul 0 in als er geen partnerinkomen is.</small></div>
    </div>'''),
 ('.chk-rij{display:flex;gap:8px;align-items:center;font-weight:600}',
  '.chk-rij{display:flex;gap:8px;align-items:center;font-weight:600}\n.maandlast{background:var(--soft);padding:12px 14px;margin:0 0 10px;display:grid;grid-template-columns:1fr auto;gap:2px 12px;align-items:baseline}\n.maandlast span{font-weight:700}.maandlast strong{font-size:1.35rem}.maandlast small{grid-column:1/-1;color:var(--muted);font-size:.84rem}'),
 # URL-parameters
 ("'prov','prov_min','dossier','r_min','r_max'].forEach(function(k){", "'prov','prov_min','dossier'].forEach(function(k){"),
 ("vulLooptijd(); $('c_lt_max').addEventListener('change',vulLooptijd);",
  "vulLooptijd(); $('c_lt_max').addEventListener('change',vulLooptijd);\nif(/^[\\d.,]+$/.test(HSX.q.get('rente')||''))$('rente').value=HSX.q.get('rente').replace(',','.');\nif(/^(af|an|li)$/.test(HSX.q.get('aflos')||''))$('aflos').value=HSX.q.get('aflos');"),
 (",rMin:p('c_r_min',6.5)/100,rMax:p('c_r_max',7)/100}}", "}}"),
 # maandlast berekenen
 ("  var lt=+$('looptijd').value||null;\n",
  """  var lt=+$('looptijd').value||null;
  // bruto maandlast: berekend uit hypotheek, rente en aflosvorm, tenzij zelf ingevuld
  var zelf=$('last-zelf').checked; $('last-veld').classList.toggle('hidden',!zelf);
  var rente=num('rente'), rj=(rente==null||isNaN(rente)?6.5:rente)/100, rm=rj/12, H=num('hyp')||0, vorm=$('aflos').value, lastBer=null;
  if(H>0){ lastBer = vorm==='an' ? (rm>0 ? H*rm/(1-Math.pow(1+rm,-360)) : H/360) : vorm==='li' ? H/360+H*rm : H*rm; lastBer=Math.round(lastBer*100)/100; }
  $('last-uit').textContent=zelf?(num('last')?euro(num('last')):'–'):(lastBer?'€\\u00a0'+nf(2).format(lastBer):'–');
  $('last-uitleg').textContent=zelf?'Zelf ingevuld; de berekening hieronder is uitgeschakeld.':H>0?({af:'Aflossingsvrij: ',an:'Annuïtair over 30 jaar: ',li:'Lineair over 30 jaar, eerste maand: '}[vorm])+euro(H)+' tegen '+nf(2).format(rj*100).replace(/,?0+$/,'')+'% rente.':'Vul de gevraagde hypotheek in.';
"""),
 ("    last:num('last'),", "    last:zelf?num('last'):lastBer,rente:rj,aflos:vorm,lastZelf:zelf,"),
 ("'Rente: veelal tussen '+dec(C.rMin*100,1)+'% en '+dec(C.rMax*100,1)+'% (afgelopen 6 maanden)',",
  "'Rente: gerekend met '+nf(2).format(R.I.rente*100).replace(/,?0+$/,'')+'% (aan te passen in de tool)',"),
 ("    rij('Bruto maandlast',euro(I.last))+", "    rij('Rente en aflosvorm',nf(2).format(I.rente*100).replace(/,?0+$/,'')+'%, '+{af:'aflossingsvrij',an:'annuïtair (30 jaar)',li:'lineair (30 jaar)'}[I.aflos])+rij('Bruto maandlast'+(I.lastZelf?' (zelf ingevuld)':' (berekend)'),'€\\u00a0'+nf(2).format(I.last))+"),
 ("  $('looptijd').value='';$('hfgeen').checked=false;", "  $('looptijd').value='';$('hfgeen').checked=false;$('last-zelf').checked=false;"),
])
patch('bouw/data/huisstijl.js',[("Met je logo, kleuren en lettertype. De tool laadt", "Met je logo, kleuren en lettertype. Rekent zelf de maandlast uit (standaard 6,5% rente, aan te passen). De tool laadt")])
print('ok')
