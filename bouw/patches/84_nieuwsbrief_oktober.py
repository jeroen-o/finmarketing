R='/home/user/finmarketing/bouw/data/'
def patch(fn, reps):
    s=open(R+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:60],s.count(a)); s=s.replace(a,b)
    open(R+fn,'w',encoding='utf-8').write(s)
def ju(s):  # je-tekst -> u-tekst
    import re
    rep=[("Heb je","Heeft u"),("heb je","heeft u"),("Ben je","Bent u"),("ben je","bent u"),("Ga je","Gaat u"),("ga je","gaat u"),("Kun je","Kunt u"),("kun je","kunt u"),
         ("Wil je","Wilt u"),("wil je","wilt u"),("Woon je","Woont u"),("Boek je","Boekt u"),("boek je","boekt u"),("Werk je","Werkt u"),("werk je","werkt u"),("Neem je","Neemt u"),("neem je","neemt u"),
         ("Laat je","Laat u"),("laat je","laat u"),("Kijk je","Kijkt u"),("Weet je","Weet u"),("zie je","ziet u"),("vind je","vindt u"),("betaal je","betaalt u"),("krijg je","krijgt u"),("leen je","leent u"),
         ("jouw","uw"),("Jouw","Uw"),("je ","u "),("Je ","U "),("je.","u."),("je,","u,"),("je:","u:"),("je?","u?"),("jij","u")]
    for a,b in rep: s=s.replace(a,b)
    return s
A=[]
def art(id,thema,t,intro,body,post):
    A.append((id,thema,dict(t=t,intro=intro,body=body,post=post)))
art("donkere-dagen-inbraak","Verzekeren","Donkere dagen: zo maak je het inbrekers lastig",
 "Eind oktober gaat de klok terug en wordt het vroeg donker. Inbrekers maken daar graag gebruik van. Met een paar maatregelen maak je het ze een stuk lastiger.",
 """## Maak je huis bewoond
- Gebruik een tijdschakelaar voor lampen als je 's avonds weg bent.
- Laat geen ladders of kliko's staan waarmee iemand naar boven kan klimmen.
- Zet buitenverlichting met een bewegingsmelder bij de achterdeur.

## Sloten en ramen
Sluit ramen en deuren, ook als je maar even weg bent. Veel inboedelverzekeringen keren bij inbraak alleen uit als er sporen van braak zijn. Sommige verzekeraars stellen eisen aan je sloten. Kijk in je polis wat er geldt.

## Waardevolle spullen
Leg dure spullen niet in het zicht. Maak foto's van je waardevolle spullen en bewaar de aankoopbonnen, zodat je bij schade kunt laten zien wat je had.

## Toch ingebroken?
Raak zo min mogelijk aan, doe aangifte bij de politie en meld het snel bij je verzekeraar.""",
 "Het wordt weer vroeg donker. Gebruik een tijdschakelaar, sluit ramen en deuren en leg waardevolle spullen uit het zicht. Kijk in je polis welke eisen je verzekeraar aan je sloten stelt.")
art("verduurzamen-financieren","Hypotheek","Je huis verduurzamen: hoe betaal je het?",
 "Isoleren, zonnepanelen of een warmtepomp: met de winter in aantocht denken veel mensen aan verduurzamen. Maar hoe betaal je het, en wat levert het op?",
 """## Eerst de basis
Begin bij isolatie van dak, vloer, gevel en ramen. Dat verlaagt je energieverbruik, en een warmtepomp werkt beter in een goed geïsoleerd huis.

## Manieren om het te betalen
- **Spaargeld:** de eenvoudigste route, maar houd een buffer over.
- **Je hypotheek verhogen:** geldverstrekkers laten je onder voorwaarden extra lenen voor energiebesparende maatregelen. Hoeveel, hangt af van de regels en je situatie.
- **Een energiebespaarlening:** bijvoorbeeld via het Warmtefonds. De voorwaarden verschillen.
- **Subsidie:** voor sommige maatregelen bestaat subsidie. Kijk wat er op dit moment geldt.

## Kijk naar het geheel
Reken niet alleen met de besparing op je energierekening, maar ook met de rente, de looptijd en de onderhoudskosten.

## Laat het doorrekenen
Een adviseur zet de mogelijkheden naast elkaar en rekent uit wat het voor je maandlasten betekent.""",
 "Wil je je huis verduurzamen? Begin bij isolatie. Betalen kan met spaargeld, extra hypotheek, een energiebespaarlening of subsidie. Laat doorrekenen wat voor jou het beste past.")
art("wintersport-verzekerd","Verzekeren","Op wintersport: ben je goed verzekerd?",
 "Veel mensen boeken in het najaar hun wintersport. Een goed moment om te kijken of je reisverzekering wintersport dekt, en wat er geregeld is als er iets misgaat op de piste.",
 """## Wintersport is niet altijd standaard gedekt
Bij veel reisverzekeringen moet je wintersport apart meeverzekeren. Kijk in je polis of dat bij jou zo is.

## Waar let je op?
- **Medische kosten en vervoer:** een afdaling per helikopter of een ziekenhuisopname in het buitenland kan duur zijn.
- **Ski's en snowboard:** eigen en gehuurde spullen zijn niet altijd gedekt.
- **Aansprakelijkheid:** botst je tegen iemand op de piste, dan kan je aansprakelijkheidsverzekering helpen.
- **Buiten de piste:** skiën buiten de pistes valt vaak niet onder de dekking.

## Annuleren
Een annuleringsverzekering sluit je meestal binnen een paar dagen na de boeking af.

## Laat het nalopen
Je adviseur kijkt met je mee of je goed verzekerd op reis gaat.""",
 "Wintersport geboekt? Bij veel reisverzekeringen moet je wintersport apart meeverzekeren. Check ook je ski's, aansprakelijkheid en een annuleringsverzekering.")
art("zzp-arbeidsongeschikt","Zakelijk","Arbeidsongeschikt als zelfstandige: wat dan?",
 "Als zelfstandige heb je geen werkgever die doorbetaalt als je ziek wordt. Hoe lang kun je rondkomen zonder inkomen, en welke mogelijkheden zijn er?",
 """## Geen vangnet vanzelf
Een zelfstandige valt niet onder de regels voor werknemers. Word je langdurig ziek, dan valt je inkomen weg terwijl je vaste lasten doorlopen, zoals je hypotheek.

## Mogelijkheden
- **Een arbeidsongeschiktheidsverzekering (AOV):** keert uit als je door ziekte of een ongeval niet kunt werken. Premie en dekking verschillen sterk.
- **Een broodfonds:** zelfstandigen steunen elkaar met schenkingen bij ziekte, meestal voor een beperkte periode.
- **Een buffer:** spaargeld waarmee je een periode overbrugt.
- **Combinaties:** bijvoorbeeld een buffer voor de eerste maanden en een verzekering voor langer.

## Wat speelt er?
Het kabinet werkt aan een verplichte basisverzekering voor zelfstandigen. Kijk wat de actuele stand is voordat je een beslissing neemt.

## Laat het doorrekenen
Een adviseur brengt in kaart wat er gebeurt als je niet kunt werken, en welke oplossing past bij je inkomen en je lasten.""",
 "Zelfstandig en ziek? Dan valt je inkomen weg, maar je lasten niet. Een AOV, een broodfonds of een buffer kan helpen. Laat uitrekenen wat bij jou past.")
blok=''
for id,th,j in A:
    u={k:ju(v) for k,v in j.items()}
    q=lambda d: f'''{{ t:{d["t"]!r}, intro:{d["intro"]!r},
    body:`{d["body"]}`,
    post:{d["post"]!r} }}'''.replace("{'","{\"")
    import json
    q=lambda d: '{ t:'+json.dumps(d["t"],ensure_ascii=False)+',\n    intro:'+json.dumps(d["intro"],ensure_ascii=False)+',\n    body:`'+d["body"]+'`,\n    post:'+json.dumps(d["post"],ensure_ascii=False)+' }'
    blok+=f',\n{{ id:"{id}", thema:"{th}",\n  je:{q(j)},\n  u:{q(u)} }}'
open('/tmp/claude-0/-home-user/cdf28b67-b17e-513c-a709-b79d20c0afc4/scratchpad/okt_art.js','w').write(blok)

OKT = r'''In onze septembernieuwsbrief staan vijf checks voor het najaar." } },
    oktober: {
    naam:"Oktober 2027",
    sel:["donkere-dagen-inbraak","verduurzamen-financieren","wintersport-verzekerd","zzp-arbeidsongeschikt"],
    onderwerp:{ je:"Klaar voor de donkere dagen?", u:"Klaar voor de donkere dagen?" },
    preheader:{ je:"Vijf checks voor de donkere dagen, plus: inbraak voorkomen, verduurzamen betalen, wintersport verzekeren en ziek als zelfstandige.", u:"Vijf checks voor de donkere dagen, plus: inbraak voorkomen, verduurzamen betalen, wintersport verzekeren en ziek als zelfstandige." },
    intro:{ je:["Hoi,","Eind oktober gaat de klok een uur terug en worden de dagen korter. Een goed moment om je huis en je verzekeringen klaar te maken voor de winter. In deze nieuwsbrief vind je vijf checks voor de donkere dagen, en lees je hoe je inbrekers buiten houdt, hoe je verduurzamen betaalt, of je goed verzekerd op wintersport gaat en wat er gebeurt als je als zelfstandige ziek wordt."],
            u:["Beste lezer,","Eind oktober gaat de klok een uur terug en worden de dagen korter. Een goed moment om uw huis en uw verzekeringen klaar te maken voor de winter. In deze nieuwsbrief vindt u vijf checks voor de donkere dagen, en leest u hoe u inbrekers buiten houdt, hoe u verduurzamen betaalt, of u goed verzekerd op wintersport gaat en wat er gebeurt als u als zelfstandige ziek wordt."] },
    lijstKop:"Vijf checks voor de donkere dagen",
    lijst:{ je:[
      "**Verlichting.** Zet een tijdschakelaar op een paar lampen en buitenverlichting met een bewegingsmelder bij de achterdeur.",
      "**Rookmelders.** Test je rookmelders en vervang lege batterijen. Op elke verdieping van je woning hoort een rookmelder te hangen.",
      "**Cv-ketel en schoorsteen.** Laat je cv-ketel onderhouden en de schoorsteen vegen als je een open haard of houtkachel gebruikt. Bij brand kan je verzekeraar vragen of dat gebeurd is.",
      "**Vorst.** Sluit de buitenkraan af en laat hem leeglopen voordat het gaat vriezen.",
      "**Wintersport.** Boek je een wintersport? Kijk of je reisverzekering wintersport dekt, en sluit een eventuele annuleringsverzekering op tijd af."],
      u:[
      "**Verlichting.** Zet een tijdschakelaar op een paar lampen en buitenverlichting met een bewegingsmelder bij de achterdeur.",
      "**Rookmelders.** Test uw rookmelders en vervang lege batterijen. Op elke verdieping van uw woning hoort een rookmelder te hangen.",
      "**Cv-ketel en schoorsteen.** Laat uw cv-ketel onderhouden en de schoorsteen vegen als u een open haard of houtkachel gebruikt. Bij brand kan uw verzekeraar vragen of dat gebeurd is.",
      "**Vorst.** Sluit de buitenkraan af en laat hem leeglopen voordat het gaat vriezen.",
      "**Wintersport.** Boekt u een wintersport? Kijk of uw reisverzekering wintersport dekt, en sluit een eventuele annuleringsverzekering op tijd af."] },
    slot:{ je:"Warme en veilige herfstdagen gewenst!", u:"Wij wensen u warme en veilige herfstdagen." },
    post:{ je:"De klok gaat terug, de dagen worden korter. In onze oktobernieuwsbrief staan vijf checks voor de donkere dagen: van tijdschakelaar tot rookmelder.",
           u:"De klok gaat terug, de dagen worden korter. In onze oktobernieuwsbrief staan vijf checks voor de donkere dagen: van tijdschakelaar tot rookmelder." } } };'''
patch('artikelbank2.js', [('''
].forEach(a =>''', blok+'''
].forEach(a =>''')])
patch('artikelbank.js', [('In onze septembernieuwsbrief staan vijf checks voor het najaar." } } };', OKT),
   ('"nieuwsbrief september",','"nieuwsbrief september","nieuwsbrief oktober","oktobernieuwsbrief","donkere dagen","inbraak","verduurzamen","wintersport",')])
print('ok')
