# Voortoets zelfstandig inkomen op de eigen website: insluitcode met huisstijl, automatische hoogte en downloadbare HTML-pagina
# (de pagina laadt de tool live van marketingbieb.nl, dus updates komen automatisch mee). Plus: alleen voor Jens Onderlinge Hypotheken.
B='/home/user/finmarketing/'
def patch(fn, reps):
    s=open(B+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:70],s.count(a)); s=s.replace(a,b)
    open(B+fn,'w',encoding='utf-8').write(s)

JENS_KORT = "Alleen voor aanvragen bij Jens Onderlinge Hypotheken. Dit is geen officiële tool van Jens; Jens beoordeelt de aanvraag zelf."
patch('bouw/data/huisstijl.js',[
 ('''  duurzaamheidsprofiel:{ naam:"Duurzaamheidsprofiel",''',
  '''  "voortoets-zelfstandig":{ naam:"Voortoets zelfstandig inkomen (alleen Jens Onderlinge Hypotheken)", titel:"Voortoets zelfstandig inkomen", hoogte:2100, gegevens:true, hs:true, autoHoogte:true,
    url:o => LIVE_URL + "tools/voortoets-zelfstandig/?embed=1&kop=1" + [["kleur",HS.kleur?HS.kleur.replace("#",""):""],["kleur2",HS.kleur2?HS.kleur2.replace("#",""):""],["font",fontNaamOk(HS.fontEigen)||HS.font],["logo",/^https:\\/\\//i.test(o.logo)?o.logo:""],["kantoor",o.kantoor],["adviseur",o.adviseur]].filter(x=>x[1]).map(([k,v])=>`&${k}=${encodeURIComponent(v)}`).join(""),
    info:"Voor je eigen website of intranet: check of een aanvraag van een zelfstandige kansrijk is. Werkt alleen voor aanvragen bij Jens Onderlinge Hypotheken; het is geen officiële tool van Jens. Met je logo, kleuren en lettertype. De tool laadt live van marketingbieb.nl: verbeteringen komen automatisch op je site, ook in de gedownloade pagina." },
  duurzaamheidsprofiel:{ naam:"Duurzaamheidsprofiel",'''),
 ('$("#in-hs").hidden = !t.eigen;', '$("#in-hs").hidden = !(t.eigen || t.hs); $("#in-dl").hidden = ins.vorm !== "iframe" || !!t.noFrame;'),
 ('''      ? `<!-- ${t.titel}${wie} -->\\n<iframe src="${a(url)}" title="${a(t.titel)}" width="100%" height="${h}" style="border:0;width:100%;max-width:1200px;display:block;margin:0 auto" loading="lazy" allow="clipboard-write; web-share"></iframe>`''',
  '''      ? `<!-- ${t.titel}${wie} -->\\n<iframe ${t.autoHoogte?`id="mb-${t.id}" `:""}src="${a(url)}" title="${a(t.titel)}" width="100%" height="${h}" style="border:0;width:100%;max-width:1200px;display:block;margin:0 auto" loading="lazy" allow="clipboard-write; web-share"></iframe>` + (t.autoHoogte ? `\\n<script>addEventListener("message",function(e){var f=document.getElementById("mb-${t.id}");if(f&&e.origin==="https://marketingbieb.nl"&&e.source===f.contentWindow&&e.data&&e.data.mbHoogte)f.style.height=e.data.mbHoogte+"px"});<\\/script>` : "")'''),
 ('''<a class="btn btn-o btn-sm" id="in-open" target="_blank" rel="noopener">Open los ↗</a></div></div>''',
  '''<a class="btn btn-o btn-sm" id="in-open" target="_blank" rel="noopener">Open los ↗</a><button class="btn btn-o btn-sm" id="in-dl" type="button">${icon("download",16)} Download als HTML-pagina</button></div>
        <p class="hint">Code en gedownloade pagina laden de tool live van marketingbieb.nl. Verbeteringen en updates staan daardoor automatisch ook op jouw website; je hoeft niets opnieuw te plaatsen.</p></div>'''),
 ('''  $("#in-copyurl").onclick =''',
  '''  $("#in-dl").onclick = () => { const t = tools.find(x=>x.id===ins.tool), e = s => esc(s);
    const html = `<!doctype html>\\n<html lang="nl">\\n<head>\\n<meta charset="utf-8">\\n<meta name="viewport" content="width=device-width,initial-scale=1">\\n<title>${e(t.titel)}${HS.kantoor?" | "+e(HS.kantoor):""}</title>\\n<!-- Deze pagina laadt de tool live van marketingbieb.nl: updates komen automatisch mee. Zet dit bestand op je eigen website. -->\\n<style>html,body{margin:0;padding:0;background:#fff}</style>\\n</head>\\n<body>\\n${$("#in-code").value}\\n</body>\\n</html>\\n`;
    download(`${slug(t.titel)}${HS.kantoor?"-"+slug(HS.kantoor):""}.html`, html, "text/html"); toast("Pagina gedownload"); };
  $("#in-copyurl").onclick ='''),
])

patch('bouw/data/extra2.js',[
 ('title:"Voortoets zelfstandig inkomen: is alternatieve financiering kansrijk?"', 'title:"Voortoets zelfstandig inkomen voor Jens Onderlinge Hypotheken"'),
 ('summary:"Je klant is zelfstandige en de bank stelt (nog) geen bestendig inkomen vast. Check in twee minuten of een alternatieve financier kansrijk is,',
  'summary:"Let op: deze tool werkt alleen voor aanvragen bij Jens Onderlinge Hypotheken en is geen officiële tool van Jens. Je klant is zelfstandige en de bank stelt (nog) geen bestendig inkomen vast. Check in twee minuten of een aanvraag bij Jens kansrijk is,'),
 ('links:[{label:"Open de voortoets op een eigen pagina", url:"https://marketingbieb.nl/tools/voortoets-zelfstandig/"},',
  'links:[{label:"Open de voortoets op een eigen pagina", url:"https://marketingbieb.nl/tools/voortoets-zelfstandig/"},{label:"Op je eigen website, in je eigen huisstijl", url:"#/item/insluitcodes?tool=voortoets-zelfstandig"},{label:"Jens Onderlinge Hypotheken", url:"https://jens.nl/"},'),
 ('"oversluiten","tweede hypotheek"],', '"oversluiten","tweede hypotheek","jens","jens onderlinge hypotheken"],'),
 ('compliance:"Indicatieve voortoets: geen kredietbeoordeling, geen toezegging en geen advies. De criteria stel je zelf in en hoeven niet overeen te komen met die van een specifieke financier.',
  'compliance:"Deze tool werkt alleen voor aanvragen bij Jens Onderlinge Hypotheken. Het is geen officiële tool van Jens en de criteria zijn voorbeeldwaarden, geen acceptatiecriteria van Jens; Jens beoordeelt de aanvraag zelf. Indicatieve voortoets: geen kredietbeoordeling, geen toezegging en geen advies.'),
 ('summary:"Zet PandWise, Duurzaamheidsprofiel of een klanttool', 'summary:"Zet PandWise, Duurzaamheidsprofiel, de Voortoets zelfstandig inkomen of een klanttool'),
 ('"dossier vertalen","vertalen"] });', '"dossier vertalen","vertalen","voortoets","zelfstandig inkomen","jens"] });'),
])

# de tool zelf
T='tools/voortoets-zelfstandig/index.html'
patch(T,[
 ('<title>Voortoets zelfstandig inkomen | Marketingbieb.nl</title>', '<title>Voortoets zelfstandig inkomen voor Jens Onderlinge Hypotheken | Marketingbieb.nl</title>'),
 ('<meta name="description" content="Snelle, indicatieve voortoets voor hypotheekadviseurs: is een alternatieve financier kansrijk',
  '<meta name="description" content="Alleen voor aanvragen bij Jens Onderlinge Hypotheken. Snelle, indicatieve voortoets voor hypotheekadviseurs: is Jens kansrijk'),
 ('<p>Je klant is zelfstandige en de bank kan (nog) geen bestendig inkomen vaststellen. Check in twee minuten of een alternatieve financier kansrijk is,',
  '<p class="jens-kop"><strong>Alleen voor aanvragen bij Jens Onderlinge Hypotheken.</strong></p>\n  <p>Je klant is zelfstandige en de bank kan (nog) geen bestendig inkomen vaststellen. Check in twee minuten of een aanvraag bij Jens Onderlinge Hypotheken kansrijk is,'),
 ('<div class="grid">\n<form', '<p class="note jens" role="note"><strong>Let op:</strong> deze voortoets werkt alleen voor aanvragen bij Jens Onderlinge Hypotheken. Het is geen officiële tool van Jens: de criteria zijn voorbeeldwaarden en Jens beoordeelt de aanvraag zelf.</p>\n<div class="grid">\n<form'),
 ('<p class="sub">Voorbeeldwaarden. Stem ze af op de acceptatiecriteria van de financier die je op het oog hebt.', '<p class="sub">Voorbeeldwaarden, geen acceptatiecriteria van Jens Onderlinge Hypotheken.'),
 ('<strong>Let op, AFM/compliance:</strong> indicatieve voortoets,', '<strong>Let op, AFM/compliance:</strong> alleen voor aanvragen bij Jens Onderlinge Hypotheken; geen officiële tool van Jens. Indicatieve voortoets,'),
 ("'<h1>Voortoets zelfstandig inkomen</h1>", "'<h1>Voortoets zelfstandig inkomen</h1><div><strong>Alleen voor aanvragen bij Jens Onderlinge Hypotheken</strong></div>"),
 ("Deze voortoets is indicatief en bedoeld om in te schatten", "Deze voortoets werkt alleen voor aanvragen bij Jens Onderlinge Hypotheken en is geen officiële tool van Jens; Jens beoordeelt de aanvraag zelf. Hij is indicatief en bedoeld om in te schatten"),
 ("De criteria zijn door de adviseur ingesteld en hoeven niet overeen te komen met die van een specifieke financier.", "De criteria zijn voorbeeldwaarden of door de adviseur ingesteld en zijn geen acceptatiecriteria van Jens."),
 ('.note.afm{', '.note.jens{margin:0 0 16px;font-size:.95rem}\n.in-frame:not(.met-kop) .note.jens{display:block}\n.note.afm{'),
])
print('ok')
