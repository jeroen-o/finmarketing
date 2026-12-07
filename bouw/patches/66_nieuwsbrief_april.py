p='/home/user/finmarketing/bouw/data/artikelbank.js'; s=open(p,encoding='utf-8').read()
APR = r'''in onze maartnieuwsbrief." } },
    april: {
    naam:"April 2027",
    sel:["deelplatform","extra-verzekering-aankoop","huisdier","kind-auto"],
    onderwerp:{ je:"Zorgeloos op vakantie", u:"Zorgeloos op vakantie" },
    preheader:{ je:"Vijf dingen die je regelt voordat je op vakantie gaat, plus: verhuren via een platform en je kind achter het stuur.", u:"Vijf zaken die u regelt voordat u op vakantie gaat, plus: verhuren via een platform en uw kind achter het stuur." },
    intro:{ je:["Hoi,","De meivakantie komt eraan en de zomer wordt geboekt. Even vooruitdenken scheelt later gedoe. In deze nieuwsbrief vind je een vakantiechecklist, en lees je wat je moet weten als je je huis of camper verhuurt, een extra verzekering aangeboden krijgt, je huisdier meeneemt of je kind met jouw auto op pad gaat."],
            u:["Beste lezer,","De meivakantie komt eraan en de zomer wordt geboekt. Even vooruitdenken scheelt later gedoe. In deze nieuwsbrief vindt u een vakantiechecklist, en leest u wat u moet weten als u uw huis of camper verhuurt, een extra verzekering aangeboden krijgt, uw huisdier meeneemt of uw kind met uw auto op pad gaat."] },
    lijstKop:"Klaar voor de vakantie",
    lijst:{ je:[
      "**Reisverzekering.** Kijk of je dekkingsgebied en de maximale reisduur passen bij je plannen, zeker bij een verre reis of wintersport.",
      "**Annuleringsverzekering.** Sluit die direct na het boeken af. Vaak moet dat binnen een paar dagen na de boeking.",
      "**Paspoort en ID-kaart.** Controleer hoe lang ze nog geldig zijn. In het voorjaar is de wachttijd bij de gemeente soms langer.",
      "**Thuis goed achterlaten.** Laat de post ophalen, gebruik tijdschakelaars en deel vakantiefoto's pas als je weer thuis bent. Sluit ramen en deuren goed af: zonder braaksporen kan de dekking van je inboedelverzekering tegenvallen.",
      "**Aangifte.** De aangifte inkomstenbelasting moet uiterlijk 1 mei binnen zijn. Lukt dat niet, vraag dan vóór die datum uitstel aan."],
      u:[
      "**Reisverzekering.** Kijk of uw dekkingsgebied en de maximale reisduur passen bij uw plannen, zeker bij een verre reis of wintersport.",
      "**Annuleringsverzekering.** Sluit die direct na het boeken af. Vaak moet dat binnen een paar dagen na de boeking.",
      "**Paspoort en ID-kaart.** Controleer hoe lang ze nog geldig zijn. In het voorjaar is de wachttijd bij de gemeente soms langer.",
      "**Thuis goed achterlaten.** Laat de post ophalen, gebruik tijdschakelaars en deel vakantiefoto's pas als u weer thuis bent. Sluit ramen en deuren goed af: zonder braaksporen kan de dekking van uw inboedelverzekering tegenvallen.",
      "**Aangifte.** De aangifte inkomstenbelasting moet uiterlijk 1 mei binnen zijn. Lukt dat niet, vraag dan vóór die datum uitstel aan."] },
    slot:{ je:"Een fijne en zorgeloze vakantie gewenst!", u:"Wij wensen u een fijne en zorgeloze vakantie." },
    post:{ je:"Vakantie geboekt? Check je reis- en annuleringsverzekering, je paspoort en hoe je je huis achterlaat. In onze aprilnieuwsbrief staat een korte vakantiechecklist.",
           u:"Vakantie geboekt? Controleer uw reis- en annuleringsverzekering, uw paspoort en hoe u uw huis achterlaat. In onze aprilnieuwsbrief staat een korte vakantiechecklist." } } };'''
R=[('in onze maartnieuwsbrief." } } };', APR),
   ('"nieuwsbrief maart",','"nieuwsbrief maart","nieuwsbrief april","aprilnieuwsbrief","vakantiechecklist",')]
for a,b in R:
    assert s.count(a)==1,(a[:60],s.count(a)); s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s); print('ok')
