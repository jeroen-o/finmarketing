R='/home/user/finmarketing/bouw/data/'
def patch(fn, reps):
    s=open(R+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:60],s.count(a)); s=s.replace(a,b)
    open(R+fn,'w',encoding='utf-8').write(s)
def ju(je_t,u_t): return je_t,u_t
ART = r''',
{ id:"prinsjesdag", thema:"Advies",
  je:{ t:"Prinsjesdag: wat betekenen de plannen voor jou?",
    intro:"Op Prinsjesdag presenteert het kabinet de plannen voor volgend jaar. De krantenkoppen zijn groot, maar wat verandert er echt voor je portemonnee? En moet je nu al iets doen?",
    body:`## Plannen zijn nog geen regels
Op Prinsjesdag maakt het kabinet voorstellen bekend. De Tweede en Eerste Kamer moeten die nog goedkeuren, en onderweg kan er veel veranderen. De meeste maatregelen gaan in op 1 januari.

## Waar let je op?
- **Wonen:** veranderingen in de hypotheekrenteaftrek, het eigenwoningforfait of de overdrachtsbelasting.
- **Sparen en beleggen:** veranderingen in box 3.
- **Inkomen:** belastingtarieven, heffingskortingen en toeslagen.
- **Pensioen en AOW:** de AOW-leeftijd en regels rond pensioenopbouw.

## Niet overhaast handelen
Neem geen grote beslissingen op basis van alleen de koppen. Wacht tot duidelijk is wat er doorgaat, en reken uit wat het voor jouw situatie betekent.

## Laat het doorrekenen
Een adviseur zet op een rij wat de plannen voor jou kunnen betekenen, en of je iets moet aanpassen.`,
    post:"Prinsjesdag: veel plannen, maar nog geen regels. Het parlement moet ze eerst goedkeuren. Neem geen overhaaste beslissingen, en laat doorrekenen wat het voor jouw situatie betekent." },
  u:{ t:"Prinsjesdag: wat betekenen de plannen voor u?",
    intro:"Op Prinsjesdag presenteert het kabinet de plannen voor volgend jaar. De krantenkoppen zijn groot, maar wat verandert er echt voor uw portemonnee? En moet u nu al iets doen?",
    body:`## Plannen zijn nog geen regels
Op Prinsjesdag maakt het kabinet voorstellen bekend. De Tweede en Eerste Kamer moeten die nog goedkeuren, en onderweg kan er veel veranderen. De meeste maatregelen gaan in op 1 januari.

## Waar let u op?
- **Wonen:** veranderingen in de hypotheekrenteaftrek, het eigenwoningforfait of de overdrachtsbelasting.
- **Sparen en beleggen:** veranderingen in box 3.
- **Inkomen:** belastingtarieven, heffingskortingen en toeslagen.
- **Pensioen en AOW:** de AOW-leeftijd en regels rond pensioenopbouw.

## Niet overhaast handelen
Neem geen grote beslissingen op basis van alleen de koppen. Wacht tot duidelijk is wat er doorgaat, en reken uit wat het voor uw situatie betekent.

## Laat het doorrekenen
Een adviseur zet op een rij wat de plannen voor u kunnen betekenen, en of u iets moet aanpassen.`,
    post:"Prinsjesdag: veel plannen, maar nog geen regels. Het parlement moet ze eerst goedkeuren. Neem geen overhaaste beslissingen, en laat doorrekenen wat het voor uw situatie betekent." } },
{ id:"nieuw-pensioenstelsel", thema:"Pensioen",
  je:{ t:"Je pensioen gaat naar het nieuwe stelsel: waar let je op?",
    intro:"Pensioenfondsen stappen over naar het nieuwe pensioenstelsel. Voor veel mensen gebeurt dat rond deze tijd. Wat betekent het, en wat kun je zelf doen?",
    body:`## Wat verandert er?
In het nieuwe stelsel krijg je een persoonlijker pensioenvermogen. Je pensioen beweegt meer mee met de economie: het kan sneller stijgen, maar ook dalen. Wanneer jouw fonds overstapt, verschilt per fonds.

## Lees de brieven van je fonds
Je pensioenfonds moet je vooraf informeren over de overstap. Lees die brieven en bewaar ze.

## Kijk naar je nabestaanden
In het nieuwe stelsel kan het partnerpensioen anders geregeld zijn. Het is soms gekoppeld aan je dienstverband en kan stoppen als je van baan wisselt of werkloos wordt. Kijk wat er voor jouw partner geregeld is.

## Check je overzicht
Op mijnpensioenoverzicht.nl zie je wat je hebt opgebouwd en wat er bij overlijden geregeld is.

## Laat meekijken
Een adviseur kijkt met je mee of je pensioen en de zorg voor je nabestaanden nog passen bij je wensen.`,
    post:"Je pensioen gaat naar het nieuwe stelsel. Lees de brieven van je fonds, check mijnpensioenoverzicht.nl en kijk wat er voor je partner geregeld is als je overlijdt." },
  u:{ t:"Uw pensioen gaat naar het nieuwe stelsel: waar let u op?",
    intro:"Pensioenfondsen stappen over naar het nieuwe pensioenstelsel. Voor veel mensen gebeurt dat rond deze tijd. Wat betekent het, en wat kunt u zelf doen?",
    body:`## Wat verandert er?
In het nieuwe stelsel krijgt u een persoonlijker pensioenvermogen. Uw pensioen beweegt meer mee met de economie: het kan sneller stijgen, maar ook dalen. Wanneer uw fonds overstapt, verschilt per fonds.

## Lees de brieven van uw fonds
Uw pensioenfonds moet u vooraf informeren over de overstap. Lees die brieven en bewaar ze.

## Kijk naar uw nabestaanden
In het nieuwe stelsel kan het partnerpensioen anders geregeld zijn. Het is soms gekoppeld aan uw dienstverband en kan stoppen als u van baan wisselt of werkloos wordt. Kijk wat er voor uw partner geregeld is.

## Check uw overzicht
Op mijnpensioenoverzicht.nl ziet u wat u hebt opgebouwd en wat er bij overlijden geregeld is.

## Laat meekijken
Een adviseur kijkt met u mee of uw pensioen en de zorg voor uw nabestaanden nog passen bij uw wensen.`,
    post:"Uw pensioen gaat naar het nieuwe stelsel. Lees de brieven van uw fonds, check mijnpensioenoverzicht.nl en kijk wat er voor uw partner geregeld is als u overlijdt." } },
{ id:"stormschade", thema:"Verzekeren",
  je:{ t:"Herfststorm op komst: wat dekt je verzekering?",
    intro:"In de herfst kan het flink waaien. Een omgewaaide boom, losgeraakte dakpannen of een kapotte schutting: wat doet je verzekering, en wat kun je vooraf doen?",
    body:`## Vooraf
- Zet tuinmeubels, trampolines en kliko's vast of zet ze binnen.
- Controleer dakpannen en dakgoten.
- Snoei zwakke of dode takken.

## Wanneer is het storm?
Veel verzekeraars spreken pas van storm bij een bepaalde windkracht, vaak windkracht 7 of meer. Kijk in je polis welke grens geldt.

## Opstal of inboedel?
Schade aan je huis, zoals het dak, valt meestal onder je opstalverzekering. Schade aan spullen in huis valt onder je inboedelverzekering. Een schutting of tuinhuis valt niet altijd onder de dekking.

## Boom van de buren
Waait de boom van de buren op jouw huis, dan zijn de buren niet altijd aansprakelijk. Was de boom gezond, dan meld je de schade meestal bij je eigen verzekeraar.

## Na schade
Beperk verdere schade waar dat veilig kan, maak foto's en meld het zo snel mogelijk.`,
    post:"Storm op komst? Zet losse spullen vast en check je dakgoten. Kijk in je polis vanaf welke windkracht stormschade gedekt is, en meld schade snel met foto's." },
  u:{ t:"Herfststorm op komst: wat dekt uw verzekering?",
    intro:"In de herfst kan het flink waaien. Een omgewaaide boom, losgeraakte dakpannen of een kapotte schutting: wat doet uw verzekering, en wat kunt u vooraf doen?",
    body:`## Vooraf
- Zet tuinmeubels, trampolines en kliko's vast of zet ze binnen.
- Controleer dakpannen en dakgoten.
- Snoei zwakke of dode takken.

## Wanneer is het storm?
Veel verzekeraars spreken pas van storm bij een bepaalde windkracht, vaak windkracht 7 of meer. Kijk in uw polis welke grens geldt.

## Opstal of inboedel?
Schade aan uw huis, zoals het dak, valt meestal onder uw opstalverzekering. Schade aan spullen in huis valt onder uw inboedelverzekering. Een schutting of tuinhuis valt niet altijd onder de dekking.

## Boom van de buren
Waait de boom van de buren op uw huis, dan zijn de buren niet altijd aansprakelijk. Was de boom gezond, dan meldt u de schade meestal bij uw eigen verzekeraar.

## Na schade
Beperk verdere schade waar dat veilig kan, maak foto's en meld het zo snel mogelijk.`,
    post:"Storm op komst? Zet losse spullen vast en check uw dakgoten. Kijk in uw polis vanaf welke windkracht stormschade gedekt is, en meld schade snel met foto's." } }
].forEach(a =>'''

SEP = r'''In onze augustusnieuwsbrief staan vijf checks." } },
    september: {
    naam:"September 2027",
    sel:["prinsjesdag","nieuw-pensioenstelsel","stormschade","overlijden-bank"],
    onderwerp:{ je:"Prinsjesdag, je pensioen en de herfst: vijf checks", u:"Prinsjesdag, uw pensioen en de herfst: vijf checks" },
    preheader:{ je:"Wat de plannen van Prinsjesdag voor jou betekenen, waar je op let bij het nieuwe pensioenstelsel en hoe je je huis stormklaar maakt.", u:"Wat de plannen van Prinsjesdag voor u betekenen, waar u op let bij het nieuwe pensioenstelsel en hoe u uw huis stormklaar maakt." },
    intro:{ je:["Hoi,","September is de maand van Prinsjesdag, en voor veel mensen ook de maand waarin hun pensioen naar het nieuwe stelsel gaat. In deze nieuwsbrief vind je vijf checks voor het najaar, en lees je wat de plannen van het kabinet voor jou kunnen betekenen, waar je op let bij het nieuwe pensioenstelsel, wat je verzekering doet bij stormschade en wat je regelt na een overlijden."],
            u:["Beste lezer,","September is de maand van Prinsjesdag, en voor veel mensen ook de maand waarin hun pensioen naar het nieuwe stelsel gaat. In deze nieuwsbrief vindt u vijf checks voor het najaar, en leest u wat de plannen van het kabinet voor u kunnen betekenen, waar u op let bij het nieuwe pensioenstelsel, wat uw verzekering doet bij stormschade en wat u regelt na een overlijden."] },
    lijstKop:"Vijf checks voor het najaar",
    lijst:{ je:[
      "**Pensioenbrieven.** Lees de brieven van je pensioenfonds over het nieuwe stelsel en bewaar ze.",
      "**Je partner.** Kijk op mijnpensioenoverzicht.nl wat er voor je partner geregeld is als je overlijdt, en of dat nog past.",
      "**Voorlopige aanslag.** Is je inkomen of je hypotheek dit jaar veranderd? Pas je voorlopige aanslag aan, zodat je achteraf niet veel hoeft bij te betalen.",
      "**Stormklaar.** Controleer dakpannen en dakgoten en zet losse tuinspullen vast.",
      "**Polissen.** Kijk of je verzekeringen nog passen bij je situatie, en noteer wanneer ze opzegbaar zijn."],
      u:[
      "**Pensioenbrieven.** Lees de brieven van uw pensioenfonds over het nieuwe stelsel en bewaar ze.",
      "**Uw partner.** Kijk op mijnpensioenoverzicht.nl wat er voor uw partner geregeld is als u overlijdt, en of dat nog past.",
      "**Voorlopige aanslag.** Is uw inkomen of uw hypotheek dit jaar veranderd? Pas uw voorlopige aanslag aan, zodat u achteraf niet veel hoeft bij te betalen.",
      "**Stormklaar.** Controleer dakpannen en dakgoten en zet losse tuinspullen vast.",
      "**Polissen.** Kijk of uw verzekeringen nog passen bij uw situatie, en noteer wanneer ze opzegbaar zijn."] },
    slot:{ je:"Een mooie herfst gewenst!", u:"Wij wensen u een mooie herfst." },
    post:{ je:"Prinsjesdag, het nieuwe pensioenstelsel en de eerste herfststormen. In onze septembernieuwsbrief staan vijf checks voor het najaar.",
           u:"Prinsjesdag, het nieuwe pensioenstelsel en de eerste herfststormen. In onze septembernieuwsbrief staan vijf checks voor het najaar." } } };'''

patch('artikelbank2.js', [('''
].forEach(a =>''', ART)])
patch('artikelbank.js', [('In onze augustusnieuwsbrief staan vijf checks." } } };', SEP),
   ('"nieuwsbrief augustus",','"nieuwsbrief augustus","nieuwsbrief september","septembernieuwsbrief","prinsjesdag","nieuw pensioenstelsel","wtp","storm",')])
print('ok')
