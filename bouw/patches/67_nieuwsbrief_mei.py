p='/home/user/finmarketing/bouw/data/artikelbank.js'; s=open(p,encoding='utf-8').read()
MEI = r'''In onze aprilnieuwsbrief staat een korte vakantiechecklist." } },
    mei: {
    naam:"Mei 2027",
    sel:["oversluiten-rekensom","annuiteit-lineair","familielening","mantelzorg"],
    onderwerp:{ je:"Wat doe jij met je vakantiegeld?", u:"Wat doet u met uw vakantiegeld?" },
    preheader:{ je:"Vijf slimme bestemmingen voor je vakantiegeld, plus: aflossen, oversluiten en zorgen voor je ouders.", u:"Vijf verstandige bestemmingen voor uw vakantiegeld, plus: aflossen, oversluiten en zorgen voor uw ouders." },
    intro:{ je:["Hoi,","Eind mei of in juni staat bij veel mensen het vakantiegeld op de rekening. Leuk om uit te geven, maar ook een mooi moment om even stil te staan bij je geldzaken. In deze nieuwsbrief vind je vijf bestemmingen voor je vakantiegeld. En met Moederdag in het vooruitzicht lees je ook wat je regelt als je voor je ouders zorgt of hen om een lening vraagt."],
            u:["Beste lezer,","Eind mei of in juni staat bij veel mensen het vakantiegeld op de rekening. Leuk om uit te geven, maar ook een goed moment om even stil te staan bij uw geldzaken. In deze nieuwsbrief vindt u vijf bestemmingen voor uw vakantiegeld. En met Moederdag in het vooruitzicht leest u ook wat u regelt als u voor uw ouders zorgt of hen om een lening vraagt."] },
    lijstKop:"Vakantiegeld: vijf bestemmingen",
    lijst:{ je:[
      "**Buffer aanvullen.** Heb je nog geen spaarpot voor onverwachte uitgaven, zoals een kapotte wasmachine of een hoger eigen risico? Begin daar.",
      "**Duurdere schulden aflossen.** Een roodstand, creditcardschuld of persoonlijke lening kost vaak meer rente dan je hypotheek. Los die eerst af.",
      "**Extra aflossen op je hypotheek.** Kijk in je voorwaarden hoeveel je per jaar boetevrij mag aflossen. Let op: je renteaftrek wordt dan lager, en geld dat je aflost, krijg je niet zomaar terug.",
      "**Je huis verduurzamen.** Isolatie of een warmtepomp kan je energierekening verlagen. Laat vooraf uitrekenen wat het oplevert.",
      "**Vooruitkijken.** Zet een deel opzij voor later, bijvoorbeeld als aanvulling op je pensioen. En geniet natuurlijk ook gewoon van een deel!"],
      u:[
      "**Buffer aanvullen.** Heeft u nog geen spaarpot voor onverwachte uitgaven, zoals een kapotte wasmachine of een hoger eigen risico? Begin daar.",
      "**Duurdere schulden aflossen.** Een roodstand, creditcardschuld of persoonlijke lening kost vaak meer rente dan uw hypotheek. Los die eerst af.",
      "**Extra aflossen op uw hypotheek.** Kijk in uw voorwaarden hoeveel u per jaar boetevrij mag aflossen. Let op: uw renteaftrek wordt dan lager, en geld dat u aflost, krijgt u niet zomaar terug.",
      "**Uw huis verduurzamen.** Isolatie of een warmtepomp kan uw energierekening verlagen. Laat vooraf uitrekenen wat het oplevert.",
      "**Vooruitkijken.** Zet een deel opzij voor later, bijvoorbeeld als aanvulling op uw pensioen. En geniet natuurlijk ook gewoon van een deel!"] },
    slot:{ je:"Een fijne Moederdag en een mooie meimaand gewenst!", u:"Wij wensen u een fijne Moederdag en een mooie meimaand." },
    post:{ je:"Vakantiegeld binnen? Buffer aanvullen, dure schulden aflossen of extra aflossen op je hypotheek: in onze meinieuwsbrief zetten we vijf slimme bestemmingen op een rij.",
           u:"Vakantiegeld ontvangen? Buffer aanvullen, dure schulden aflossen of extra aflossen op uw hypotheek: in onze meinieuwsbrief zetten wij vijf verstandige bestemmingen op een rij." } } };'''
R=[('In onze aprilnieuwsbrief staat een korte vakantiechecklist." } } };', MEI),
   ('"nieuwsbrief april",','"nieuwsbrief april","nieuwsbrief mei","meinieuwsbrief","vakantiegeld","extra aflossen",')]
for a,b in R:
    assert s.count(a)==1,(a[:60],s.count(a)); s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s); print('ok')
