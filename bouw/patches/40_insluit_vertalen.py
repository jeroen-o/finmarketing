"""Dossier vertalen in de insluitcodes."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def patch(rel, pairs):
    p = os.path.join(B, rel); s = open(p, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (rel, a[:60], s.count(a)); s = s.replace(a, b)
    open(p, 'w', encoding='utf-8').write(s)
patch('data/huisstijl.js', [('''  duurzaamheidsprofiel:{ naam:"Duurzaamheidsprofiel",''', '''  "dossier-vertalen":{ naam:"Dossier vertalen: adviesrapport naar het Engels", titel:"Adviesrapport vertalen", hoogte:1400,
    url:() => "https://jeroen-o.github.io/vertalen/",
    info:"Een Nederlands adviesrapport (PDF) uploaden en een Engelse versie met dezelfde opmaak downloaden. Alles gebeurt lokaal in de browser van de gebruiker; er wordt niets geüpload. Handig op een intranet of een eigen pagina voor collega's. Het Nederlandse rapport blijft juridisch bindend; controleer de vertaling voordat je hem aan een klant geeft." },
  duurzaamheidsprofiel:{ naam:"Duurzaamheidsprofiel",''')])
patch('data/extra2.js', [('''  links:[{label:"Open Dossier vertalen", url:"https://jeroen-o.github.io/vertalen/"}],''',
  '''  links:[{label:"Open Dossier vertalen", url:"https://jeroen-o.github.io/vertalen/"},{label:"Insluitcode voor je website of intranet", url:"#/item/insluitcodes?tool=dossier-vertalen"}],'''),
 ('''"pandwise","duurzaamheidsprofiel","woningwaarde","code","woningverzilveraar","verzilveren"] });''', '''"pandwise","duurzaamheidsprofiel","woningwaarde","code","woningverzilveraar","verzilveren","dossier vertalen","vertalen"] });''')])
print('patch 40 ok')
