"""Actiefbeheer.nl (Blinqx) als item: alles over actief klantbeheer en nazorg."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def patch(rel, pairs):
    p = os.path.join(B, rel); s = open(p, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (rel, a[:60], s.count(a)); s = s.replace(a, b)
    open(p, 'w', encoding='utf-8').write(s)
AB = "https://actiefbeheer.nl/"
patch('data/extra2.js', [('''ITEMS.push({ id:"werkgeversverklaring",''', '''ITEMS.push({ id:"actiefbeheer", cat:"kantoor", kind:"item", model:"gratis",
  title:"Actiefbeheer.nl: alles over actief klantbeheer en nazorg", by:"Blinqx V&H", url:"''' + AB + '''index.html",
  summary:"Bestaande klanten zijn het meest waardevolle bezit van je kantoor. Actiefbeheer.nl bundelt alle toepassingen om nazorg en actief beheer van je portefeuille in te richten: wat de AFM verwacht, scans, signalering, content, uitbesteding, klantportaal en modeldocumenten. Met een voorbeeldwebsite die laat zien hoe je nazorg eerlijk uitlegt.",
  links:[{label:"Actiefbeheer.nl", url:"''' + AB + '''index.html"},{label:"Wat zegt de AFM over nazorg en actief beheer?", url:"''' + AB + '''wat-zegt-de-afm-over-nazorg-en-actiefbeheer.html"},{label:"Daarom actief beheer", url:"''' + AB + '''daarom-actief-beheer.html"},{label:"Actiefbeheerscan", url:"''' + AB + '''actiefbeheerscan.html"},{label:"Voorbeeld: nazorg bij Demo Hypotheek kantoor", url:"https://demo-hypotheek-kantoor.nl/nazorg.html"},{label:"Modeldocumenten Financieel Rust (bestellen bij DFO)", url:"https://www2.dfobv.nl/diensten/onze-abonnementen/"},{label:"Informatie voor consumenten", url:"''' + AB + '''consumenten.html"},{label:"Contact", url:"''' + AB + '''contact.html"}],
  free:["Uitleg: wat zegt de AFM over nazorg?","Overzicht van alle toepassingen voor actief beheer","Voorbeeld van een eerlijke nazorgpagina","Veelgestelde vragen over nazorg en zorgplicht"],
  contents:["Regelgeving: AFM over onderhoud en nazorg","Actiefbeheerscan","PortefeuilleSignalen en het Verantwoord Hypotheekrapport","Financieel Advies Nieuws (content voor je website)","DFO-nieuwsbrieven","Blinqx rekentools voor je website","Helder Beheerd Support en ActievBeheer (uitbesteding)","Leergang actief klantbeheer","Onlineklantportaal","DFO Nazorg en Financieel Rust-modeldocumenten (opdracht, dienstverleningsovereenkomst, wettelijke nazorg, abonnementen Basis/Plus/Pro, machtiging)"],
  premium:["Toepassingen zoals scans, signalering en uitbesteding: prijs op aanvraag"],
  channels:["Kantoor","Kennis"], tags:["actief beheer","actiefbeheer","actief klantbeheer","klantbeheer","nazorg","zorgplicht","afm","onderhoud","portefeuille","bestaande klanten","abonnement","financieel rust","modeldocumenten","dfo","actievbeheer","helder beheerd","klantportaal","leergang","dienstverlening"] });
ITEMS.push({ id:"werkgeversverklaring",''')])
patch('template.html', [('''"werkgeversverklaring":["wgv"],''', '''"werkgeversverklaring":["wgv"], "klantbeheer":["actief beheer","nazorg"], "nazorg":["actief beheer"],''')])
print('patch 31 ok')
