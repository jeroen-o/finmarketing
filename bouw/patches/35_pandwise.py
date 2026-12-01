"""PandWise-item bijgewerkt naar de huidige pandwise.nl (dossier, buurt, vergunningen, bieden/verkopen, Funda-extensie)."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(B, 'template.html'); s = open(p, encoding='utf-8').read()
def rep(a, b):
    global s
    assert s.count(a) == 1, (a[:70], s.count(a)); s = s.replace(a, b)
rep('''    title:"PandWise.nl", by:"Blinqx", url:"https://pandwise.nl/",
    summary:"Gratis feitencheck van elke woning: fundering, klimaat, geluid en een herleidbare waarde-indicatie op basis van open data. Adres invullen of Funda-link plakken.",
    free:["Woningdossier en woningwaarderapport op basis van open data","Afwijking en prijs per m² ten opzichte van vraagprijs of bod","Adviseursrapport met kantoornaam, naam, logo en eigen toelichting","Insluiten op je website of Google Sites met een stukje code","Geen account, geen cookies, slaat niets op"],
    links:[{label:"Open PandWise", url:"https://pandwise.nl/"},{label:"Uitleg en insluitcode (Blinqx Support)", url:"https://support-eblinqx-connect.nl/sites/pandwise-nl/index.html"}],
    useCases:["Woningzoekers helpen bij het beoordelen van woning en bod","Leadtool op je eigen website","Bijlage bij een aankoopgesprek"],
    channels:["Eigen website (embed)","Google Sites","Eigen e-mail","Social"], tags:["woning","waarde","funda","fundering","klimaat","geluid","embed","aankoop","bod"],''',
'''    title:"PandWise.nl: gratis woningdossier en woningwaarderapport", by:"Blinqx", url:"https://pandwise.nl/",
    summary:"Gratis feitencheck van elke woning op open data: indicatieve waarde met bandbreedte, pand en perceel, fundering, klimaat, buurt, vergunningen in de omgeving en energielabel. Met hulp bij bieden en verkopen. Adres invullen of Funda-link plakken; geen account nodig.",
    free:["Waarde-indicatie met bandbreedte en vijf scenario's naar de staat van de woning (geen taxatie)","Pand en perceel uit BAG en Kadaster, met luchtfoto en afwijkingen ten opzichte van de advertentie","Funderingscijfer met volledige rekentabel","Klimaat en weer: overstroming, hitte, wateroverlast, droogte","Zon en ligging per seizoen en per uur","Buurt: voorzieningen, scholen, leefbaarheid, geluid, criminaliteit en energieverbruik","Vergunningen, aanvragen en meldingen binnen 2,5 km","Energielabel, verduurzamingsregelingen en normbedragen per energielabel","Bieden en verkopen: onderhandelingspunten, voorbehouden, biedbrief en verkoopbrief","Adviseursrapport met kantoornaam, naam, logo en eigen toelichting","Funda-extensie voor Chrome, Edge en Brave: woning checken met één klik","Insluiten op je website of Google Sites; geen account, slaat niets op"],
    links:[{label:"Open PandWise", url:"https://pandwise.nl/"},{label:"Woningwaarderapport in deze bibliotheek", url:"#/item/woningwaarderapport"},{label:"Insluitcode voor je website", url:"#/item/insluitcodes?tool=pandwise"},{label:"Funda-extensie (Chrome, Edge, Brave)", url:"https://pandwise.nl/extensie.html"},{label:"Uitleg en insluitcode (Blinqx Support)", url:"https://support-eblinqx-connect.nl/sites/pandwise-nl/index.html"}],
    useCases:["Woningzoekers helpen bij het beoordelen van woning en bod","Verkopers voorbereiden op de verkoop","Leadtool op je eigen website","Bijlage bij een aankoopgesprek"],
    channels:["Eigen website (embed)","Google Sites","Eigen e-mail","Social"], tags:["pandwise","woning","woningcheck","woningdossier","waarde","woningwaarde","waarde-indicatie","funda","funda-extensie","extensie","fundering","klimaat","geluid","buurt","vergunningen","energielabel","bieden","biedbrief","verkopen","embed","aankoop","bod"],''')
open(p, 'w', encoding='utf-8').write(s); print('patch 35 ok')
