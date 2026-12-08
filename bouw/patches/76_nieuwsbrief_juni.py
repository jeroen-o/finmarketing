p='/home/user/finmarketing/bouw/data/artikelbank.js'; s=open(p,encoding='utf-8').read()
JUN = r'''in onze meinieuwsbrief zetten wij vijf verstandige bestemmingen op een rij." } },
    juni: {
    naam:"Juni 2027",
    sel:["rente-meenemen","overbrugging","vve-kosten","restschuld"],
    onderwerp:{ je:"Verhuizen deze zomer? Regel je geldzaken", u:"Verhuist u deze zomer? Regel uw geldzaken" },
    preheader:{ je:"Een verhuischecklist voor je hypotheek, verzekeringen en adres, plus: rente meenemen, overbruggen en een appartement kopen.", u:"Een verhuischecklist voor uw hypotheek, verzekeringen en adres, plus: rente meenemen, overbruggen en een appartement kopen." },
    intro:{ je:["Hoi,","De zomer is voor veel mensen hét moment om te verhuizen. Tussen het inpakken door gaat er makkelijk iets mis met je hypotheek, verzekeringen of adres. In deze nieuwsbrief vind je een korte verhuischecklist en lees je meer over je rente meenemen, overbruggen, de kosten van een VvE en wat je doet als je huis minder oplevert dan je hypotheek."],
            u:["Beste lezer,","De zomer is voor veel mensen hét moment om te verhuizen. Tussen het inpakken door gaat er makkelijk iets mis met uw hypotheek, verzekeringen of adres. In deze nieuwsbrief vindt u een korte verhuischecklist en leest u meer over uw rente meenemen, overbruggen, de kosten van een VvE en wat u doet als uw huis minder oplevert dan uw hypotheek."] },
    lijstKop:"Verhuischecklist",
    lijst:{ je:[
      "**Hypotheek en rente.** Kijk of je je huidige rente mag meenemen naar je nieuwe huis, en binnen welke termijn. Vergelijk dat met de rente die je nu krijgt.",
      "**Dubbele woonlasten.** Heb je een tijd twee huizen? Reken uit of je dat kunt dragen en of een overbruggingskrediet nodig is.",
      "**Verzekeringen.** Verzeker je nieuwe huis vanaf de dag van de overdracht bij de notaris en zeg de opstalverzekering van je oude huis pas op na de overdracht daarvan. Geef je verhuisdatum door aan je inboedelverzekeraar en kijk of schade tijdens de verhuizing gedekt is; dat verschilt per polis.",
      "**Adreswijziging.** Geef je nieuwe adres binnen vijf dagen na je verhuizing door aan de gemeente. Je kunt dat al vier weken van tevoren doen.",
      "**Meterstanden en abonnementen.** Noteer de meterstanden op de dag van de overdracht en zet energie, internet en water op tijd over."],
      u:[
      "**Hypotheek en rente.** Kijk of u uw huidige rente mag meenemen naar uw nieuwe huis, en binnen welke termijn. Vergelijk dat met de rente die u nu krijgt.",
      "**Dubbele woonlasten.** Heeft u een tijd twee huizen? Reken uit of u dat kunt dragen en of een overbruggingskrediet nodig is.",
      "**Verzekeringen.** Verzeker uw nieuwe huis vanaf de dag van de overdracht bij de notaris en zeg de opstalverzekering van uw oude huis pas op na de overdracht daarvan. Geef uw verhuisdatum door aan uw inboedelverzekeraar en kijk of schade tijdens de verhuizing gedekt is; dat verschilt per polis.",
      "**Adreswijziging.** Geef uw nieuwe adres binnen vijf dagen na uw verhuizing door aan de gemeente. U kunt dat al vier weken van tevoren doen.",
      "**Meterstanden en abonnementen.** Noteer de meterstanden op de dag van de overdracht en zet energie, internet en water op tijd over."] },
    slot:{ je:"Veel succes met de verhuizing en een fijne zomer!", u:"Wij wensen u een goede verhuizing en een fijne zomer." },
    post:{ je:"Verhuizen deze zomer? Denk naast de dozen ook aan je hypotheekrente, dubbele lasten, verzekeringen en adreswijziging. In onze junienieuwsbrief staat een korte verhuischecklist.",
           u:"Verhuist u deze zomer? Denk naast de dozen ook aan uw hypotheekrente, dubbele lasten, verzekeringen en adreswijziging. In onze junienieuwsbrief staat een korte verhuischecklist." } } };'''
R=[('in onze meinieuwsbrief zetten wij vijf verstandige bestemmingen op een rij." } } };', JUN),
   ('"nieuwsbrief mei",','"nieuwsbrief mei","nieuwsbrief juni","junienieuwsbrief","verhuizen","verhuischecklist",')]
for a,b in R:
    assert s.count(a)==1,(a[:60],s.count(a)); s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s); print('ok')
