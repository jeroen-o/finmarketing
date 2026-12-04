"""Item 'Dossier vertalen': adviesrapport (PDF) lokaal naar het Engels vertalen met behoud van opmaak."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(B, 'data/extra2.js'); s = open(p, encoding='utf-8').read()
a = 'ITEMS.push({ id:"opnemengesprek",'
assert s.count(a) == 1
s = s.replace(a, '''ITEMS.push({ id:"dossier-vertalen", cat:"adviseurstools", kind:"item", model:"gratis",
  title:"Dossier vertalen: adviesrapport naar het Engels", by:"Blinqx V&H", url:"https://jeroen-o.github.io/vertalen/",
  summary:"Upload je Nederlandse hypotheekadviesrapport (PDF) en download direct een Engelse versie met dezelfde opmaak. Bedragen, data en namen blijven ongewijzigd. Alles gebeurt lokaal in je browser: er wordt niets geüpload. Afgestemd op Blinqx-adviesrapporten.",
  links:[{label:"Open Dossier vertalen", url:"https://jeroen-o.github.io/vertalen/"}],
  free:["Nederlands → Engels met behoud van opmaak: dezelfde PDF, Engelse tekst","Bedragen, data en namen blijven ongewijzigd; namen die niet vertaald mogen worden stel je zelf in","Pagina's overslaan, bijvoorbeeld bijlagen van derden","Voorvertoning origineel en vertaling naast elkaar","Overzicht van zinnen die niet automatisch vertaald zijn, om zelf aan te vullen","Eigen vertalingen exporteren en importeren (JSON)","Vermelding op pagina 1: de Nederlandse versie is juridisch bindend","100% lokaal in je browser, zonder upload en zonder API"],
  useCases:["Expats en internationale klanten het adviesrapport in het Engels geven","Partner of familie die beter Engels leest laten meelezen","Toelichting bij een adviesgesprek in het Engels"],
  channels:["Eigen gebruik","Klantgesprek","E-mail aan klant"], tags:["vertalen","vertaling","dossier vertalen","engels","english","translation","translate","adviesrapport","rapport","pdf","expat","expats","internationale klant","anderstalig","blinqx","eblinqx"],
  compliance:"De vertaling is een hulpmiddel. Het Nederlandstalige adviesrapport blijft het juridisch geldende document; die vermelding komt op pagina 1. Controleer de Engelse versie voordat je hem aan een klant geeft, vooral bedragen, voorwaarden en risico's. Zorg dat de klant het advies begrijpt (zorgplicht) en leg vast welke versie hij heeft ontvangen." });
ITEMS.push({ id:"opnemengesprek",''')
open(p, 'w', encoding='utf-8').write(s); print('patch 39 ok')
