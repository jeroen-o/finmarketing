# Voortoets zelfstandig inkomen: standaardcriteria gelijk aan de testversie van de Jens-voortoets (jens.nl, december 2026)
B='/home/user/finmarketing/'
def patch(fn, reps):
    s=open(B+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:70],s.count(a)); s=s.replace(a,b)
    open(B+fn,'w',encoding='utf-8').write(s)
T='tools/voortoets-zelfstandig/index.html'
patch(T,[
 ('Het is geen officiële tool van Jens: de criteria zijn voorbeeldwaarden en Jens beoordeelt de aanvraag zelf.',
  'Het is geen officiële tool van Jens: de criteria volgen de testversie van de voortoets op jens.nl (december 2026) en kunnen wijzigen. Jens beoordeelt de aanvraag zelf.'),
 ('<p class="sub">Voorbeeldwaarden, geen acceptatiecriteria van Jens Onderlinge Hypotheken. Wijzigingen gelden direct.</p>',
  '<p class="sub">Standaard ingesteld op de criteria uit de testversie van de voortoets op jens.nl (december 2026). Jens kan ze wijzigen; controleer ze bij twijfel. Wijzigingen hier gelden direct.</p>'),
 ('id="c_ltv_o" type="number" step="1" min="0" value="75"', 'id="c_ltv_o" type="number" step="1" min="0" value="80"'),
 ('id="c_lti_o" type="number" step="0.1" min="0" value="5.5"', 'id="c_lti_o" type="number" step="0.1" min="0" value="5"'),
 ('id="c_max" type="text" inputmode="numeric" data-eur value="1.500.000"', 'id="c_max" type="text" inputmode="numeric" data-eur value="2.000.000"'),
 ("ltvO:p('c_ltv_o',75)/100", "ltvO:p('c_ltv_o',80)/100"),
 ("ltiO:p('c_lti_o',5.5)", "ltiO:p('c_lti_o',5)"),
 ("max:p('c_max',1500000)", "max:p('c_max',2000000)"),
 # tweede hypotheek: gecombineerde LTV boven de groengrens is rood (zoals in de Jens-voortoets)
 ("ltv<=C.ltvG?'groen':ltv<=C.ltvO?'oranje':'rood',", "ltv<=C.ltvG?'groen':(!tweede&&ltv<=C.ltvO)?'oranje':'rood',"),
 ("':': hoog ten opzichte van de woningwaarde.'));", "':tweede?': bij een tweede hypotheek mag het totaal maximaal '+pct(C.ltvG)+' van de woningwaarde zijn.':': hoog ten opzichte van de woningwaarde.'));"),
 ("De criteria zijn voorbeeldwaarden of door de adviseur ingesteld en zijn geen acceptatiecriteria van Jens.",
  "De criteria volgen de testversie van de voortoets op jens.nl (december 2026) of zijn door de adviseur aangepast; Jens kan ze wijzigen."),
])
patch('bouw/data/extra2.js',[
 ('Het is geen officiële tool van Jens en de criteria zijn voorbeeldwaarden, geen acceptatiecriteria van Jens; Jens beoordeelt de aanvraag zelf.',
  'Het is geen officiële tool van Jens. De standaardcriteria volgen de testversie van de voortoets op jens.nl (december 2026) en kunnen wijzigen; Jens beoordeelt de aanvraag zelf.'),
 ('De criteria stel je zelf in.', 'De criteria staan standaard op die van de Jens-voortoets en zijn aan te passen.'),
])
print('ok')
patch(T,[
 ("ruime overwaarde.':ltv<=C.ltvO?': gemiddeld;", "ruime overwaarde.':(!tweede&&ltv<=C.ltvO)?': gemiddeld;"),
 ("var doel=(x.st==='rood'?C.ltvO:C.ltvG)*I.waarde-(I.eerste||0);", "var lim=(x.st==='rood'&&!tweede)?C.ltvO:C.ltvG, doel=lim*I.waarde-(I.eerste||0);"),
 ("' voor een LTV van '+pct(x.st==='rood'?C.ltvO:C.ltvG)+'", "' voor een LTV van '+pct(lim)+'"),
])
print('ok2')
