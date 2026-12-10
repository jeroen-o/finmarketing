import re,json
R='/home/user/finmarketing/bouw/data/'
def patch(fn, reps):
    s=open(R+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:60],s.count(a)); s=s.replace(a,b)
    open(R+fn,'w',encoding='utf-8').write(s)
V=lambda t,i: re.sub(r'«([^|»]*)\|([^»]*)»', lambda m:m.group(1+i), t)
A=[]
def art(id,thema,t,intro,body,post): A.append((id,thema,dict(t=t,intro=intro,body=body,post=post)))
art("zorgverzekering-overstappen","Verzekeren","Zorgverzekering: «vergelijk je|vergelijkt u» vóór 1 januari?",
 "In november maken zorgverzekeraars hun premies voor volgend jaar bekend. Een goed moment om te kijken of «je zorgverzekering|uw zorgverzekering» nog past.",
 """## Wanneer «kun je|kunt u» overstappen?
«Je|U» kunt «je|uw» zorgverzekering elk jaar opzeggen tot en met 31 december. «Sluit je|Sluit u» een nieuwe af, dan regelt de nieuwe verzekeraar vaak de opzegging voor «je|u».

## Waar «let je|let u» op?
- **Basisverzekering:** de inhoud is wettelijk gelijk. Verschillen zitten in de premie en in de keuze van zorgverleners (natura of restitutie).
- **Aanvullende verzekering:** kijk welke zorg «je|u» echt gebruikt, zoals fysiotherapie, tandarts of een bril.
- **Eigen risico:** een hoger vrijwillig eigen risico verlaagt de premie, maar dan «betaal je|betaalt u» meer zelf als «je|u» zorg nodig «hebt|heeft».
- **Collectiviteit:** via «je|uw» werkgever of een vereniging is soms korting mogelijk.

## Nog zorg nodig dit jaar?
Is «je|uw» eigen risico al op? Dan kan het slim zijn een geplande behandeling nog dit jaar te laten doen.""",
 "Zorgpremies voor volgend jaar zijn bekend. Vergelijk «je|uw» basis- en aanvullende verzekering en «kijk|kijk» naar het eigen risico. Overstappen kan door uiterlijk 31 december op te zeggen.")
art("online-shoppen-veilig","Geld & veiligheid","Black Friday en de feestdagen: zo «shop je|shopt u» veilig online",
 "Rond Black Friday en de feestdagen duiken er veel nepwebshops en valse berichten op. Met een paar controles «voorkom je|voorkomt u» dat «je|u» geld kwijt «bent|bent».",
 """## Herken een nepwebshop
- Een prijs die te mooi is om waar te zijn.
- Geen of een onduidelijk adres en KvK-nummer.
- Alleen vooraf betalen via een overboeking, zonder veilige betaalmethode.
- Een webadres dat lijkt op een bekende winkel, met een kleine afwijking.

## Veilig betalen
Gebruik een betaalmethode met kopersbescherming waar dat kan. Klik niet op links in onverwachte berichten over pakketjes of betalingen, en log in via de app of de website van «je|uw» bank zelf.

## Toch opgelicht?
Neem direct contact op met «je|uw» bank, doe aangifte bij de politie en bewaar alle berichten en betaalbewijzen.

## Verzekerd?
Schade door oplichting valt meestal niet onder een inboedelverzekering. Sommige verzekeraars bieden een aparte dekking voor online aankopen of identiteitsfraude. Kijk in «je|uw» polis wat er geldt.""",
 "Black Friday komt eraan, en daarmee ook nepwebshops. Check adres en KvK-nummer, betaal veilig en klik niet op links in onverwachte berichten. Opgelicht? Bel direct «je|uw» bank.")
art("eindejaar-geldzaken","Advies","Vóór 31 december: vijf geldzaken om nu te regelen",
 "Het einde van het jaar komt in zicht. Sommige financiële zaken moeten vóór 31 december geregeld zijn om nog voor dit jaar mee te tellen.",
 """## Lijfrente en jaarruimte
«Bouw je|Bouwt u» niet genoeg pensioen op, dan «kun je|kunt u» misschien extra inleggen in een lijfrente en die inleg aftrekken. Wat «je|u» mag inleggen, hangt af van «je|uw» jaarruimte. De inleg moet vóór het einde van het jaar betaald zijn.

## Schenken
«Wil je|Wilt u» schenken aan «je|uw» kinderen of anderen? De vrijstellingen gelden per kalenderjaar. Leg een schenking vast, bijvoorbeeld in een schenkingsakte of een overboeking met omschrijving.

## Box 3
Voor box 3 is de waarde op 1 januari van belang. Wat dat voor «jou|u» betekent, hangt af van de regels die gelden en van «je|uw» situatie. Laat het doorrekenen voordat «je|u» iets verandert.

## Giften
Giften aan een goed doel (ANBI) kunnen aftrekbaar zijn, binnen bepaalde grenzen. Bewaar de betaalbewijzen.

## Eigen risico zorg
Is «je|uw» eigen risico al op? Plan een behandeling dan eventueel nog dit jaar.

## Laat meekijken
Een adviseur zet met «je|u» op een rij wat er voor 31 december nog geregeld moet worden.""",
 "Vóór 31 december regelen: lijfrente-inleg binnen «je|uw» jaarruimte, schenkingen, giften en «je|uw» eigen risico. Laat doorrekenen wat «je|u» kunt doen voor box 3.")
art("cadeaus-sieraden-verzekerd","Verzekeren","Cadeaus en sieraden: zijn ze goed verzekerd?",
 "Met Sinterklaas en de feestdagen komen er vaak waardevolle spullen bij: een nieuwe telefoon, een laptop of sieraden. Zijn die goed verzekerd?",
 """## Grenzen in «je|uw» inboedelverzekering
Veel inboedelverzekeringen hebben een maximum voor bepaalde spullen, zoals sieraden, audiovisuele apparatuur en computers. Kijk in «je|uw» polis welke bedragen gelden.

## Buitenshuis
Schade of diefstal buitenshuis, bijvoorbeeld van «je|uw» telefoon, is niet altijd standaard gedekt. Soms kan het met een uitbreiding.

## Bewaar bonnen en maak foto's
Bewaar aankoopbonnen en maak foto's van waardevolle spullen. Bij schade «kun je|kunt u» dan laten zien wat «je|u» «had|had» en wat het waard was.

## Kerstboom en kaarsen
Laat brandende kaarsen nooit alleen en zet een kerstboom niet vlak bij een kachel. Schade door brand valt meestal onder «je|uw» inboedel- en opstalverzekering.

## Laat het nalopen
Een adviseur kijkt met «je|u» mee of de verzekerde bedragen nog kloppen.""",
 "Nieuwe telefoon, laptop of sieraden voor de feestdagen? Kijk in «je|uw» inboedelpolis welke maximumbedragen gelden en of schade buitenshuis gedekt is. Bewaar «je|uw» bonnen.")
blok=''
for id,th,d in A:
    q=lambda i: '{ t:'+json.dumps(V(d["t"],i),ensure_ascii=False)+',\n    intro:'+json.dumps(V(d["intro"],i),ensure_ascii=False)+',\n    body:`'+V(d["body"],i)+'`,\n    post:'+json.dumps(V(d["post"],i),ensure_ascii=False)+' }'
    blok+=f',\n{{ id:"{id}", thema:"{th}",\n  je:{q(0)},\n  u:{q(1)} }}'
L=lambda t:[V(t,0),V(t,1)]
lijst=["**Zorgverzekering.** Vergelijk «je|uw» zorgverzekering voor volgend jaar. Overstappen kan door uiterlijk 31 december op te zeggen.",
 "**Eigen risico.** Is «je|uw» eigen risico al op? Plan een behandeling dan eventueel nog dit jaar.",
 "**Lijfrente.** «Bouw je|Bouwt u» te weinig pensioen op? Kijk of «je|u» vóór 31 december nog kunt inleggen binnen «je|uw» jaarruimte.",
 "**Schenken en giften.** Vrijstellingen voor schenkingen gelden per kalenderjaar. Leg schenkingen vast en bewaar betaalbewijzen van giften.",
 "**Waardevolle spullen.** Kijk of nieuwe cadeaus en sieraden binnen de grenzen van «je|uw» inboedelverzekering vallen."]
NOV = '''In onze oktobernieuwsbrief staan vijf checks voor de donkere dagen: van tijdschakelaar tot rookmelder." } },
    november: {
    naam:"November 2027",
    sel:["zorgverzekering-overstappen","eindejaar-geldzaken","online-shoppen-veilig","cadeaus-sieraden-verzekerd"],
    onderwerp:{ je:"Vóór 31 december: vijf dingen om nu te regelen", u:"Vóór 31 december: vijf zaken om nu te regelen" },
    preheader:{ je:'''+json.dumps(V("De zorgpremies zijn bekend, Black Friday komt eraan en het jaar loopt ten einde. Vijf dingen om nu te regelen, plus: veilig online shoppen en «je|uw» cadeaus verzekerd.",0),ensure_ascii=False)+''', u:'''+json.dumps(V("De zorgpremies zijn bekend, Black Friday komt eraan en het jaar loopt ten einde. Vijf zaken om nu te regelen, plus: veilig online shoppen en «je|uw» cadeaus verzekerd.",1),ensure_ascii=False)+''' },
    intro:{ je:["Hoi,",'''+json.dumps(V("November is de maand waarin de zorgpremies voor volgend jaar bekend worden, en de aanloop naar Sinterklaas, Black Friday en de feestdagen. In deze nieuwsbrief «vind je|vindt u» vijf dingen om vóór 31 december te regelen, en «lees je|leest u» waar «je|u» op «let|let» bij «je|uw» zorgverzekering, welke geldzaken vóór het einde van het jaar geregeld moeten zijn, hoe «je|u» veilig online «shopt|shopt» en of «je|uw» cadeaus goed verzekerd zijn.",0),ensure_ascii=False)+'''],
            u:["Beste lezer,",'''+json.dumps(V("November is de maand waarin de zorgpremies voor volgend jaar bekend worden, en de aanloop naar Sinterklaas, Black Friday en de feestdagen. In deze nieuwsbrief «vind je|vindt u» vijf zaken om vóór 31 december te regelen, en «lees je|leest u» waar «je|u» op «let|let» bij «je|uw» zorgverzekering, welke geldzaken vóór het einde van het jaar geregeld moeten zijn, hoe «je|u» veilig online «shopt|shopt» en of «je|uw» cadeaus goed verzekerd zijn.",1),ensure_ascii=False)+'''] },
    lijstKop:"Vijf dingen om vóór 31 december te regelen",
    lijst:{ je:'''+json.dumps([V(x,0) for x in lijst],ensure_ascii=False)+''',
      u:'''+json.dumps([V(x,1) for x in lijst],ensure_ascii=False)+''' },
    slot:{ je:"Een fijne Sinterklaas en een goede aanloop naar de feestdagen gewenst!", u:"Wij wensen u een fijne Sinterklaas en een goede aanloop naar de feestdagen." },
    post:{ je:"De zorgpremies zijn bekend en het jaar loopt ten einde. In onze novembernieuwsbrief staan vijf dingen om vóór 31 december te regelen.",
           u:"De zorgpremies zijn bekend en het jaar loopt ten einde. In onze novembernieuwsbrief staan vijf zaken om vóór 31 december te regelen." } } };'''
patch('artikelbank2.js', [('''
].forEach(a =>''', blok+'''
].forEach(a =>''')])
patch('artikelbank.js', [('In onze oktobernieuwsbrief staan vijf checks voor de donkere dagen: van tijdschakelaar tot rookmelder." } } };', NOV),
   ('"nieuwsbrief oktober",','"nieuwsbrief oktober","nieuwsbrief november","novembernieuwsbrief","zorgverzekering","black friday","jaarruimte","schenken",')])
print('ok')
