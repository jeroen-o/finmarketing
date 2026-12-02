"""Acception: directe links naar de tabbladen, keuzehulp en klantprofiel."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(B, 'template.html'); s = open(p, encoding='utf-8').read()
A = "https://acception.nl/#t="
old = '''    title:"Acception.nl", by:"Acception", url:"https://acception.nl/",
    summary:"Acceptatievoorwaarden, hypotheekvoorwaarden en rentes van 37 geldverstrekkers naast elkaar. Elk antwoord met bron: document, versie, pagina en letterlijk citaat.",
    free:["Vergelijken per doelgroep: starters, doorstromers, senioren, ondernemers, box 3, nieuwbouw, woonboten","Veelgezocht: PGB-inkomen, erfpacht, studieschuld, zzp, aflossingsvrij, BKR","Rentes per doelgroep, ORV & AOV, marktcijfers","Zoeken in bronnen, met citaat en vindplaats"],'''
new = '''    title:"Acception.nl: acceptatievoorwaarden van geldverstrekkers vergelijken", by:"Acception", url:"https://acception.nl/",
    summary:"Acceptatievoorwaarden, hypotheekvoorwaarden en rentes van 37 geldverstrekkers naast elkaar. Elk antwoord met bron: document, versie, pagina en letterlijk citaat. Met keuzehulp, klantprofiel en zoeken in alle bronnen.",
    free:["Vergelijken per doelgroep: starters, doorstromers, verzilveren, senioren, ondernemers, box 3, nieuwbouw, woonboten","Keuzehulp en klantprofiel: welke geldverstrekkers passen bij deze klant?","Veelgezocht: PGB-inkomen, erfpacht, studieschuld, zzp, aflossingsvrij, BKR","Rentes, rentes per doelgroep, woonboot-rentes, ORV & AOV en marktcijfers","Zoeken in bronnen, met citaat en vindplaats","Per geldverstrekker de voorwaarden, documenten en het adviseursportaal"],
    links:[{label:"Open Acception", url:"https://acception.nl/"},{label:"Vergelijken", url:"''' + A + '''vergelijk"},{label:"Keuzehulp", url:"''' + A + '''keuzehulp"},{label:"Klantprofiel", url:"''' + A + '''profiel"},{label:"Geldverstrekkers", url:"''' + A + '''verstrekkers"},{label:"Zoeken in bronnen", url:"''' + A + '''zoeken"},{label:"Rentes per doelgroep", url:"''' + A + '''rentedg"},{label:"ORV & AOV, marktcijfers en bronnenlijst", url:"''' + A + '''markt"}],'''
assert s.count(old) == 1; s = s.replace(old, new)
old = 'tags:["acceptatie","voorwaarden","geldverstrekkers","rente","vergelijken","bron","senioren","zzp","erfpacht","studieschuld","bkr","verzilveren"],'
assert s.count(old) == 1
s = s.replace(old, 'tags:["acception","acceptatie","acceptatievoorwaarden","acceptatiecriteria","voorwaarden","geldverstrekkers","rente","vergelijken","keuzehulp","klantprofiel","bron","senioren","zzp","ondernemer","erfpacht","studieschuld","bkr","verzilveren","woonboot","nieuwbouw","box 3"],')
open(p, 'w', encoding='utf-8').write(s); print('patch 36 ok')
