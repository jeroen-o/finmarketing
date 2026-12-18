# Voortoets zelfstandig inkomen: eigen tool (tools/voortoets-zelfstandig/), item in de bieb en ingesloten op de itempagina
B='/home/user/finmarketing/'
def patch(fn, reps):
    s=open(B+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:60],s.count(a)); s=s.replace(a,b)
    open(B+fn,'w',encoding='utf-8').write(s)

ITEM = '''ITEMS.push({ id:"voortoets-zelfstandig", cat:"adviseurstools", kind:"item", model:"gratis",
  title:"Voortoets zelfstandig inkomen: is alternatieve financiering kansrijk?", by:"Blinqx V&H", url:"https://marketingbieb.nl/tools/voortoets-zelfstandig/",
  embed:"tools/voortoets-zelfstandig/index.html",
  summary:"Je klant is zelfstandige en de bank stelt (nog) geen bestendig inkomen vast. Check in twee minuten of een alternatieve financier kansrijk is, voordat je kosten maakt voor een inkomensverklaring. Met stoplicht per criterium, concrete verbeterpunten en een uitdraai voor je dossier. De criteria stel je zelf in. Alles draait in je browser; er wordt niets opgeslagen.",
  links:[{label:"Open de voortoets op een eigen pagina", url:"https://marketingbieb.nl/tools/voortoets-zelfstandig/"},{label:"Leennormen hypothecair krediet (Trhk)", url:"https://wetten.overheid.nl/BWBR0032286/"}],
  free:["Toetst LTV, lening ten opzichte van inkomen, buffer eigen middelen, looptijd, eigen kring, tijd tot passeren, maximale lening en BKR","Eindoordeel: kansrijk, kansrijk met aandachtspunt of niet kansrijk","Verbeterpunten met bedragen: tot welke lening, welke buffer, welke looptijd","Instelbare criteria, af te stemmen op de financier die je op het oog hebt","Uitdraai of PDF voor het dossier, met de gebruikte criteria","Geen account, geen opslag: alles blijft in je browser"],
  useCases:["Voordat je een inkomensverklaring of rapport laat maken voor een zelfstandige","Na een afwijzing door de bank: snel zien of een particuliere of onderlinge financier zin heeft","Het gesprek met je klant voeren over buffer, looptijd en een plan om later over te sluiten"],
  channels:["Eigen gebruik","Klantgesprek"], tags:["zelfstandige","zzp","ondernemer","zakelijk inkomen","inkomen ondernemer","inkomensverklaring","ikv","toetsinkomen","alternatieve financiering","particuliere financier","onderlinge hypotheek","netwerkhypotheek","eigen kring","ltv","lti","voortoets","kansrijk","bestendig inkomen","oversluiten","tweede hypotheek"],
  compliance:"Indicatieve voortoets: geen kredietbeoordeling, geen toezegging en geen advies. De criteria stel je zelf in en hoeven niet overeen te komen met die van een specifieke financier. Ook bij een alternatieve of particuliere financier gelden voor hypothecair krediet aan consumenten de leennormen (Tijdelijke regeling hypothecair krediet) en je zorgplicht; een afwijking moet je onderbouwen en vastleggen. Vul geen namen of andere herleidbare gegevens van je klant in." });
'''
patch('bouw/data/extra2.js',[('ITEMS.push({ id:"opnemengesprek",', ITEM+'ITEMS.push({ id:"opnemengesprek",')])

patch('bouw/template.html',[
 ('${item.toolMotor?vertaalTool():""}<div class="layout">',
  '${item.toolMotor?vertaalTool():""}${item.embed?`<div style="margin-bottom:8px"><iframe id="emb" src="${esc(item.embed)}" title="${esc(item.title)}" style="width:100%;height:1400px;border:0;display:block"></iframe></div>`:""}<div class="layout">'),
 ('  if (item.toolMotor) startVertaalTool(item.toolMotor);\n',
  '''  if (item.toolMotor) startVertaalTool(item.toolMotor);
  if (item.embed) { const f = $("#emb"); f.addEventListener("load", () => { try { const d = f.contentDocument, fit = () => { f.style.height = d.documentElement.scrollHeight + "px"; }; fit(); new ResizeObserver(fit).observe(d.body); } catch (e) {} }); }
'''),
])
patch('bouw/seo.js',[('{ loc: SITE + "tools/dossier-vertalen/", pri: "0.6" }]','{ loc: SITE + "tools/dossier-vertalen/", pri: "0.6" }, { loc: SITE + "tools/voortoets-zelfstandig/", pri: "0.6" }]')])
print('ok')
