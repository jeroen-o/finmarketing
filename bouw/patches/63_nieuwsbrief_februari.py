p='/home/user/finmarketing/bouw/data/artikelbank.js'; s=open(p,encoding='utf-8').read()
FEB = r'''jaar goed te beginnen." } },
    februari: {
    naam:"Februari 2027",
    sel:["samenwonen-erven","rentevaste-periode","bankhelpdeskfraude","reisadvies"],
    onderwerp:{ je:"Klaar voor je belastingaangifte", u:"Klaar voor uw belastingaangifte" },
    preheader:{ je:"Zo heb je alles op tijd klaar voor de aangifte over 2026, plus: verliefd, maar ook goed geregeld?", u:"Zo heeft u alles op tijd klaar voor de aangifte over 2026, plus: verliefd, maar ook goed geregeld?" },
    intro:{ je:["Hoi,","In februari valt de post met jaaroverzichten en de WOZ-beschikking op de mat. Vanaf 1 maart kun je aangifte doen over 2026. Met een beetje voorbereiding ben je zo klaar. En omdat het de maand van de liefde is: woon je samen, dan lees je hieronder wat je goed regelt voor elkaar."],
            u:["Beste lezer,","In februari valt de post met jaaroverzichten en de WOZ-beschikking op de mat. Vanaf 1 maart kunt u aangifte doen over 2026. Met een beetje voorbereiding bent u zo klaar. En omdat het de maand van de liefde is: woont u samen, dan leest u hieronder wat u goed regelt voor elkaar."] },
    lijstKop:"Klaar voor de aangifte",
    lijst:{ je:[
      "**Jaaroverzichten verzamelen.** Van je werkgever of uitkeringsinstantie, je bank, je spaarrekeningen en je hypotheek. Bewaar ze bij elkaar.",
      "**WOZ-beschikking controleren.** Klopt de waarde van je huis? Bezwaar maken kan binnen zes weken na de datum op de beschikking.",
      "**Hypotheek in je aangifte.** Je betaalde rente staat op het jaaroverzicht van je geldverstrekker. Heb je in 2026 een hypotheek afgesloten? Dan zijn de afsluitkosten, zoals advies, taxatie en de notaris voor de hypotheekakte, eenmalig aftrekbaar.",
      "**Vooringevulde aangifte nalopen.** De gegevens zijn vaak al ingevuld, maar niet altijd volledig of juist. Samen? Kijk ook hoe jullie aftrekposten het beste verdelen.",
      "**Meer tijd nodig?** De aangifte moet uiterlijk 1 mei binnen zijn. Lukt dat niet, vraag dan vóór die datum uitstel aan."],
      u:[
      "**Jaaroverzichten verzamelen.** Van uw werkgever of uitkeringsinstantie, uw bank, uw spaarrekeningen en uw hypotheek. Bewaar ze bij elkaar.",
      "**WOZ-beschikking controleren.** Klopt de waarde van uw huis? Bezwaar maken kan binnen zes weken na de datum op de beschikking.",
      "**Hypotheek in uw aangifte.** Uw betaalde rente staat op het jaaroverzicht van uw geldverstrekker. Heeft u in 2026 een hypotheek afgesloten? Dan zijn de afsluitkosten, zoals advies, taxatie en de notaris voor de hypotheekakte, eenmalig aftrekbaar.",
      "**Vooringevulde aangifte nalopen.** De gegevens zijn vaak al ingevuld, maar niet altijd volledig of juist. Heeft u een fiscaal partner? Kijk ook hoe u de aftrekposten het beste verdeelt.",
      "**Meer tijd nodig?** De aangifte moet uiterlijk 1 mei binnen zijn. Lukt dat niet, vraag dan vóór die datum uitstel aan."] },
    slot:{ je:"Succes met je aangifte!", u:"Wij wensen u een vlotte aangifte." },
    post:{ je:"Vanaf 1 maart kun je aangifte doen over 2026. Jaaroverzichten verzamelen, je WOZ-beschikking checken en je hypotheek goed invullen: in onze februarinieuwsbrief staat een korte checklist.",
           u:"Vanaf 1 maart kunt u aangifte doen over 2026. Jaaroverzichten verzamelen, uw WOZ-beschikking controleren en uw hypotheek goed invullen: in onze februarinieuwsbrief staat een korte checklist." } } };'''
R=[('jaar goed te beginnen." } } };', FEB),
   ('"nieuwsbrief januari",','"nieuwsbrief januari","nieuwsbrief februari","februarinieuwsbrief","belastingaangifte","woz-beschikking",')]
for a,b in R:
    assert s.count(a)==1,a[:60]; s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s); print('ok')
