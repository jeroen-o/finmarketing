p='/home/user/finmarketing/bouw/data/artikelbank.js'; s=open(p,encoding='utf-8').read()
MRT = r'''staat een korte checklist." } },
    maart: {
    naam:"Maart 2027",
    sel:["bouwdepot","overwaarde-doorstromen","fatbike","elektrische-auto"],
    onderwerp:{ je:"Voorjaarscheck voor je huis en geldzaken", u:"Voorjaarscheck voor uw huis en geldzaken" },
    preheader:{ je:"Vijf dingen om je huis en geldzaken voorjaarsklaar te maken, plus: verbouwen, doorstromen en veilig op de fatbike.", u:"Vijf zaken om uw huis en geldzaken voorjaarsklaar te maken, plus: verbouwen, doorstromen en veilig op de fatbike." },
    intro:{ je:["Hoi,","De dagen worden langer en veel mensen krijgen zin om te klussen, te verbouwen of zelfs te verhuizen. Een mooi moment voor een voorjaarscheck van je huis en je geldzaken. In deze nieuwsbrief vind je een korte checklist en artikelen over verbouwen, doorstromen en de fatbike van je kind."],
            u:["Beste lezer,","De dagen worden langer en veel mensen krijgen zin om te klussen, te verbouwen of zelfs te verhuizen. Een mooi moment voor een voorjaarscheck van uw huis en uw geldzaken. In deze nieuwsbrief vindt u een korte checklist en artikelen over verbouwen, doorstromen en de fatbike van uw kind."] },
    lijstKop:"Voorjaarscheck",
    lijst:{ je:[
      "**Aangifte.** Nog niet gedaan? Je hebt tot 1 mei. Lukt dat niet, vraag dan vóór die datum uitstel aan.",
      "**Verbouwen of verduurzamen?** Laat vooraf uitrekenen of je het betaalt uit spaargeld of met een verhoging van je hypotheek. Vraag offertes op tijd aan: in het voorjaar hebben aannemers en installateurs vaak een wachtlijst.",
      "**Verzekering na een verbouwing.** Een uitbouw, nieuwe keuken of zonnepanelen? Geef het door, zodat je opstal- en inboedelverzekering blijven kloppen.",
      "**Dak en tuin na de winter.** Kijk je dak, dakgoten en schutting na. Herstel kleine schade op tijd: schade door achterstallig onderhoud vergoedt de verzekeraar vaak niet.",
      "**Fiets uit de schuur.** Check verlichting, banden en slot, en kijk of je fietsverzekering nog loopt."],
      u:[
      "**Aangifte.** Nog niet gedaan? U heeft tot 1 mei. Lukt dat niet, vraag dan vóór die datum uitstel aan.",
      "**Verbouwen of verduurzamen?** Laat vooraf uitrekenen of u het betaalt uit spaargeld of met een verhoging van uw hypotheek. Vraag offertes op tijd aan: in het voorjaar hebben aannemers en installateurs vaak een wachtlijst.",
      "**Verzekering na een verbouwing.** Een uitbouw, nieuwe keuken of zonnepanelen? Geef het door, zodat uw opstal- en inboedelverzekering blijven kloppen.",
      "**Dak en tuin na de winter.** Kijk uw dak, dakgoten en schutting na. Herstel kleine schade op tijd: schade door achterstallig onderhoud vergoedt de verzekeraar vaak niet.",
      "**Fiets uit de schuur.** Controleer verlichting, banden en slot, en kijk of uw fietsverzekering nog loopt."] },
    slot:{ je:"Een fijn voorjaar gewenst!", u:"Wij wensen u een fijn voorjaar." },
    post:{ je:"Zin om te klussen, te verbouwen of te verhuizen? Doe eerst de voorjaarscheck: aangifte, verbouwplannen, verzekering, dak en fiets. Je vindt hem in onze maartnieuwsbrief.",
           u:"Zin om te klussen, te verbouwen of te verhuizen? Doe eerst de voorjaarscheck: aangifte, verbouwplannen, verzekering, dak en fiets. U vindt hem in onze maartnieuwsbrief." } } };'''
R=[('staat een korte checklist." } } };', MRT),
   ('"nieuwsbrief februari",','"nieuwsbrief februari","nieuwsbrief maart","maartnieuwsbrief","voorjaarscheck",')]
for a,b in R:
    assert s.count(a)==1,(a[:60],s.count(a)); s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s); print('ok')
