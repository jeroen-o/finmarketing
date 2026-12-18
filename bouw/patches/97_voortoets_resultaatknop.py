# Voortoets zelfstandig inkomen: knop "Bekijk het resultaat" aan het eind; resultaat verschijnt na de klik (daarna rekent het live mee)
B='/home/user/finmarketing/'
def patch(fn, reps):
    s=open(B+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:70],s.count(a)); s=s.replace(a,b)
    open(B+fn,'w',encoding='utf-8').write(s)
T='tools/voortoets-zelfstandig/index.html'
patch(T,[
 ('<div class="grid">\n<form', '<p class="note zo"><strong>Zo werkt het:</strong> vul de vijf stappen in en klik onderaan op <strong>Bekijk het resultaat</strong>. Je krijgt dan het eindoordeel, alle toetsen, plussen en minnen, verbeterpunten, een kostenindicatie en een uitdraai voor je dossier.</p>\n<div class="grid">\n<form'),
 ('''    <label class="chk-rij"><input type="checkbox" id="hfgeen"> Ik heb geen idee</label>
  </section>
</form>''', '''    <label class="chk-rij"><input type="checkbox" id="hfgeen"> Ik heb geen idee</label>
  </section>

  <section class="card resultaat-stap" aria-labelledby="h6">
    <h2 id="h6"><span class="nr">6</span>Resultaat</h2>
    <p class="sub">Alles ingevuld? Bekijk het eindoordeel. Pas je daarna nog iets aan, dan rekent het resultaat direct mee.</p>
    <button type="button" class="btn y groot" id="bekijk">Bekijk het resultaat →</button>
    <p class="ontbreekt hidden" id="bekijk-mis" role="alert"></p>
  </section>
</form>'''),
 ('<h2 id="uit-h">Uitslag</h2>', '<h2 id="uit-h" tabindex="-1">Resultaat</h2>'),
 ('.chk-rij{display:flex;gap:8px;align-items:center;font-weight:600}',
  '.chk-rij{display:flex;gap:8px;align-items:center;font-weight:600}\n.btn.groot{font-size:1.08rem;padding:14px 24px;width:100%}\n.resultaat-stap{box-shadow:inset 0 0 0 3px var(--y)}\n#bekijk-mis{margin:10px 0 0;color:var(--rood);font-weight:600}\n[aria-invalid=true]{border-color:var(--rood)!important;box-shadow:0 0 0 1px var(--rood)}\nfieldset[aria-invalid=true]{box-shadow:none}fieldset[aria-invalid=true] legend{color:var(--rood)}\n.note.zo{margin:0 0 16px}'),
 # foutmeldingen koppelen aan velden
 ("  var mis=[],eis=function(ok,t){if(!ok)mis.push(t)};", "  var mis=[],eis=function(ok,t){if(!ok)mis.push(t)};\n  R0={};"),
 ("  R.mis=mis; laatste=R;", "  R.mis=mis; laatste=R; markeer(mis);"),
 ("function toon(R){\n  var o=$('oordeel');\n  ['pm-kaart','tips-kaart','kosten-kaart','signaal','lti-noot'].forEach(function(id){$(id).classList.add('hidden')});",
  """function toon(R){
  var o=$('oordeel');
  ['pm-kaart','tips-kaart','kosten-kaart','signaal','lti-noot'].forEach(function(id){$(id).classList.add('hidden')});
  if(!getoond){o.className='oordeel leeg';o.innerHTML='<b>Nog geen resultaat</b><p class="ontbreekt">Vul de vijf stappen in en klik onderaan op <strong>Bekijk het resultaat</strong>.</p>';$('kern').innerHTML='';$('toetsen').innerHTML='';return}"""),
 ("$('f').addEventListener('input',reken);$('f').addEventListener('change',reken);",
  """$('f').addEventListener('input',reken);$('f').addEventListener('change',reken);

// resultaatknop: toont het resultaat, of wijst de ontbrekende velden aan
var VELD={'kantoornaam':'kantoor','naam adviseur':'adviseur','e-mailadres':'email','dossierreferentie':'dossier','soort aanvraag':'type','passeerdatum':'passeer',
  'woning voor eigen gebruik':'eigen','woningwaarde':'waarde','gevraagde hypotheek':'hyp','rangorde':'rang','bedrag 1e hypotheek':'eerste','bruto maandlast':'hyp',
  'inkomen uit onderneming':'ink','inkomen partner':'partner','oordeel draagkracht':'dra','toelichting draagkracht':'dratekst','saldo eigen middelen':'em',
  'bedrag eigen kring':'ek','schulden ja of nee':'sch','BKR ja of nee':'bkr','BKR hersteld ja of nee':'bkrh','looptijd':'looptijd','motivatie herfinanciering':'hftekst',
  'totaal inkomen boven 0':'ink','overige inkomstenbron (regel onvolledig)':'regels','schulden (minimaal één volledige regel)':'schregels'};
function veldEl(t){var id=VELD[t];if(!id)return null;return $(id)||document.querySelector('input[name="'+id+'"]')}
function markeer(mis){
  document.querySelectorAll('[aria-invalid]').forEach(function(e){e.removeAttribute('aria-invalid')});
  if(!getoond){$('bekijk-mis').classList.add('hidden');return}
  mis.forEach(function(t){var e=veldEl(t);if(!e)return;var doel=e.type==='radio'?e.closest('fieldset'):e;if(doel)doel.setAttribute('aria-invalid','true')});
  $('bekijk-mis').textContent=mis.length?'Nog niet alles is ingevuld: '+mis.join(', ')+'.':'';$('bekijk-mis').classList.toggle('hidden',!mis.length);
}
$('bekijk').addEventListener('click',function(){
  getoond=true; reken(); var R=laatste;
  if(R.mis.length){var e=veldEl(R.mis[0]);if(e){(e.closest('.veld,fieldset')||e).scrollIntoView({behavior:'smooth',block:'center'});setTimeout(function(){try{e.focus({preventScroll:true})}catch(x){}},350)}return}
  $('uit-h').closest('section').scrollIntoView({behavior:'smooth',block:'start'}); setTimeout(function(){$('uit-h').focus({preventScroll:true})},350);
});"""),
 ("var laatste=null, LBL=", "var getoond=false, R0=null, laatste=null, LBL="),
 ("  reken();$('kantoor').focus();\n});", "  getoond=false; reken();$('kantoor').focus();\n});"),
])
p=open(B+'bouw/patches/97_voortoets_resultaatknop.py').read()
print('ok')
