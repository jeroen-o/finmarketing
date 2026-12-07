import re
D='/home/user/finmarketing/bouw/data/'
# id: (kop waarvoor ingevoegd wordt, je-tekst, u-tekst)
X = {
"vve-kosten": ("## Verzekering",
"""## Verplicht sparen
Een VvE moet elk jaar geld opzij zetten voor groot onderhoud. Dat bedrag is gebaseerd op het onderhoudsplan, of op minimaal 0,5% van de herbouwwaarde van het gebouw. Is het reservefonds klein, terwijl er grote klussen aankomen? Dan kan de VvE de bijdrage verhogen of een extra bijdrage vragen.

## Lees de splitsingsakte en het reglement
Daarin staat wat van jou is en wat gezamenlijk, en welke regels gelden. Bijvoorbeeld over huisdieren, verhuur, het leggen van een harde vloer of het plaatsen van zonnepanelen. Zo kom je na de koop niet voor verrassingen te staan.""",
"""## Verplicht sparen
Een VvE moet elk jaar geld opzij zetten voor groot onderhoud. Dat bedrag is gebaseerd op het onderhoudsplan, of op minimaal 0,5% van de herbouwwaarde van het gebouw. Is het reservefonds klein, terwijl er grote klussen aankomen? Dan kan de VvE de bijdrage verhogen of een extra bijdrage vragen.

## Lees de splitsingsakte en het reglement
Daarin staat wat van u is en wat gezamenlijk, en welke regels gelden. Bijvoorbeeld over huisdieren, verhuur, het leggen van een harde vloer of het plaatsen van zonnepanelen. Zo komt u na de koop niet voor verrassingen te staan."""),

"auto-winter": ("## Na schade",
"""## Goed voorbereid de weg op
- Winterbanden zijn in Nederland niet verplicht, maar geven bij kou en sneeuw veel meer grip. In een aantal landen, zoals Duitsland en Oostenrijk, gelden wel regels bij winterse omstandigheden.
- Maak je ruiten helemaal vrij voordat je wegrijdt. Rijden met een klein kijkgaatje is gevaarlijk en kan een boete opleveren.
- Vul je ruitensproeier met antivriesvloeistof.

## Op wintersport met de auto
Kijk of je pechhulp ook in het buitenland geldt, en neem sneeuwkettingen mee als je de bergen in gaat. Zijn ze verplicht en heb je ze niet bij je, dan kan dat bij schade gevolgen hebben.""",
"""## Goed voorbereid de weg op
- Winterbanden zijn in Nederland niet verplicht, maar geven bij kou en sneeuw veel meer grip. In een aantal landen, zoals Duitsland en Oostenrijk, gelden wel regels bij winterse omstandigheden.
- Maak uw ruiten helemaal vrij voordat u wegrijdt. Rijden met een klein kijkgaatje is gevaarlijk en kan een boete opleveren.
- Vul uw ruitensproeier met antivriesvloeistof.

## Op wintersport met de auto
Kijk of uw pechhulp ook in het buitenland geldt, en neem sneeuwkettingen mee als u de bergen in gaat. Zijn ze verplicht en heeft u ze niet bij u, dan kan dat bij schade gevolgen hebben."""),

"onderverzekering": ("## Doe dit nu",
"""## Wat telt allemaal mee?
Meer dan je denkt: meubels, kleding, keukenspullen, boeken, fietsen in de schuur en tuinmeubels. Huur je je woning en heb je zelf een keuken of vloer laten plaatsen? Dan valt dat vaak onder het ‘huurdersbelang’, dat je ook moet meeverzekeren.

## En je opstal?
Heb je een koophuis, controleer dan ook de opstalverzekering. Die gaat uit van de herbouwwaarde, niet van de verkoopwaarde. Na een uitbouw, dakkapel of verduurzaming kan die herbouwwaarde flink hoger zijn. Bouwkosten zijn de laatste jaren bovendien sterk gestegen.""",
"""## Wat telt allemaal mee?
Meer dan u denkt: meubels, kleding, keukenspullen, boeken, fietsen in de schuur en tuinmeubels. Huurt u uw woning en heeft u zelf een keuken of vloer laten plaatsen? Dan valt dat vaak onder het ‘huurdersbelang’, dat u ook moet meeverzekeren.

## En uw opstal?
Heeft u een koophuis, controleer dan ook de opstalverzekering. Die gaat uit van de herbouwwaarde, niet van de verkoopwaarde. Na een uitbouw, dakkapel of verduurzaming kan die herbouwwaarde flink hoger zijn. Bouwkosten zijn de laatste jaren bovendien sterk gestegen."""),

"thuiswerken": ("## Schade aan andermans spullen",
"""## Je thuiswerkplek
Een goede bureaustoel, een extra scherm en een printer: samen al snel een paar duizend euro. Heb je die zelf gekocht, dan horen ze bij je inboedel. Tel ze mee als je de waarde van je inboedel bepaalt. Heeft je werkgever ze betaald, dan blijven ze vaak van de werkgever.

## Gegevens op je laptop
Wordt je laptop gestolen, dan ben je niet alleen het apparaat kwijt. Staan er gegevens van klanten op, dan kan dat een datalek zijn. Werk je als zelfstandige, kijk dan of een cyberverzekering past. Voor iedereen geldt: zet een wachtwoord op je laptop en maak back-ups.""",
"""## Uw thuiswerkplek
Een goede bureaustoel, een extra scherm en een printer: samen al snel een paar duizend euro. Heeft u die zelf gekocht, dan horen ze bij uw inboedel. Tel ze mee als u de waarde van uw inboedel bepaalt. Heeft uw werkgever ze betaald, dan blijven ze vaak van de werkgever.

## Gegevens op uw laptop
Wordt uw laptop gestolen, dan bent u niet alleen het apparaat kwijt. Staan er gegevens van klanten op, dan kan dat een datalek zijn. Werkt u als zelfstandige, kijk dan of een cyberverzekering past. Voor iedereen geldt: zet een wachtwoord op uw laptop en maak back-ups."""),

"inboedel-vastleggen": ("## Elk jaar bijwerken",
"""## Extra aandacht voor waardevolle spullen
- Laat sieraden, kunst en verzamelingen taxeren. Met een taxatierapport is bij schade de waarde duidelijk.
- Noteer het framenummer van je fiets en e-bike, en bewaar de aankoopnota.
- Fotografeer ook wat je niet zo snel mist: gereedschap in de schuur, de inhoud van de zolder, tuinmeubels.

## Handig voor je verzekerde bedrag
Met een overzicht van je spullen kun je ook beter inschatten of je verzekerde bedrag nog klopt. Gebruik het als je de inboedelwaardemeter van je verzekeraar invult.""",
"""## Extra aandacht voor waardevolle spullen
- Laat sieraden, kunst en verzamelingen taxeren. Met een taxatierapport is bij schade de waarde duidelijk.
- Noteer het framenummer van uw fiets en e-bike, en bewaar de aankoopnota.
- Fotografeer ook wat u niet zo snel mist: gereedschap in de schuur, de inhoud van de zolder, tuinmeubels.

## Handig voor uw verzekerde bedrag
Met een overzicht van uw spullen kunt u ook beter inschatten of uw verzekerde bedrag nog klopt. Gebruik het als u de inboedelwaardemeter van uw verzekeraar invult."""),

"deelplatform": ("## Voordat je verhuurt",
"""## Gemeente en belasting
- Veel gemeenten hebben regels voor vakantieverhuur, zoals een registratienummer, een meldplicht of een maximum aantal nachten per jaar. Vaak moet je ook toeristenbelasting afdragen.
- Inkomsten uit verhuur kunnen belast zijn. Hoe, hangt af van wat je verhuurt en hoe vaak. Kijk op de website van de Belastingdienst of vraag je adviseur.

## Als er iets misgaat
Spreek vooraf een borg af en leg de staat van je spullen vast met foto's en een checklist. Meld schade direct bij het platform; daarvoor gelden vaak korte termijnen.""",
"""## Gemeente en belasting
- Veel gemeenten hebben regels voor vakantieverhuur, zoals een registratienummer, een meldplicht of een maximum aantal nachten per jaar. Vaak moet u ook toeristenbelasting afdragen.
- Inkomsten uit verhuur kunnen belast zijn. Hoe, hangt af van wat u verhuurt en hoe vaak. Kijk op de website van de Belastingdienst of vraag uw adviseur.

## Als er iets misgaat
Spreek vooraf een borg af en leg de staat van uw spullen vast met foto's en een checklist. Meld schade direct bij het platform; daarvoor gelden vaak korte termijnen."""),

"reisadvies": ("## Tips",
"""## Kijk ook naar je dekkingsgebied
Een reisverzekering geldt vaak standaard in Europa. Ga je verder weg, dan heb je soms een werelddekking nodig. Controleer dat vóór vertrek, zeker bij een verre reis die je last minute boekt.

## Wintersport en avontuur
Skiën, duiken of een trektocht in de bergen: voor zulke activiteiten is vaak een aanvullende dekking nodig. Zonder die dekking kunnen kosten voor bijvoorbeeld een helikoptertransport of je beschadigde ski's voor eigen rekening komen.

## Doorlopend of per reis?
Ga je meerdere keren per jaar weg, dan is een doorlopende reisverzekering vaak voordeliger. Let op de maximale reisduur per reis; die is vaak 60 of 180 dagen.""",
"""## Kijk ook naar uw dekkingsgebied
Een reisverzekering geldt vaak standaard in Europa. Gaat u verder weg, dan heeft u soms een werelddekking nodig. Controleer dat vóór vertrek, zeker bij een verre reis die u last minute boekt.

## Wintersport en avontuur
Skiën, duiken of een trektocht in de bergen: voor zulke activiteiten is vaak een aanvullende dekking nodig. Zonder die dekking kunnen kosten voor bijvoorbeeld een helikoptertransport of uw beschadigde ski's voor eigen rekening komen.

## Doorlopend of per reis?
Gaat u meerdere keren per jaar weg, dan is een doorlopende reisverzekering vaak voordeliger. Let op de maximale reisduur per reis; die is vaak 60 of 180 dagen."""),

"familielening": ("## Praat erover",
"""## De hypotheekverstrekker kijkt mee
Leen je naast je hypotheek ook van je ouders? Dan telt de geldverstrekker de maandlasten van de familielening meestal mee bij de vraag hoeveel je kunt lenen. Bespreek de familielening dus vooraf met je adviseur.

## Wat als je ouders overlijden?
De lening loopt dan niet zomaar af. Het bedrag dat je nog schuldig bent, hoort bij de nalatenschap. Vaak wordt het verrekend met jouw erfdeel. Hebben je ouders in hun testament iets anders geregeld, dan geldt dat. Een notaris kan helpen om dit vooraf goed vast te leggen.""",
"""## De hypotheekverstrekker kijkt mee
Leent u naast uw hypotheek ook van uw ouders? Dan telt de geldverstrekker de maandlasten van de familielening meestal mee bij de vraag hoeveel u kunt lenen. Bespreek de familielening dus vooraf met uw adviseur.

## Wat als uw ouders overlijden?
De lening loopt dan niet zomaar af. Het bedrag dat u nog schuldig bent, hoort bij de nalatenschap. Vaak wordt het verrekend met uw erfdeel. Hebben uw ouders in hun testament iets anders geregeld, dan geldt dat. Een notaris kan helpen om dit vooraf goed vast te leggen."""),

"administratie": ("## Digitaal of op papier?",
"""## Ondernemer? Zeven jaar
Heb je een eigen bedrijf, dan geldt een wettelijke bewaarplicht van zeven jaar voor je administratie. Voor sommige stukken over onroerend goed is dat zelfs tien jaar.

## Denk aan je naasten
Maak een overzicht van je rekeningen, polissen, pensioenen, abonnementen en de plek waar belangrijke papieren liggen. Vertel iemand die je vertrouwt waar dat overzicht te vinden is. Bij ziekte of overlijden scheelt dat je naasten veel zoekwerk.""",
"""## Ondernemer? Zeven jaar
Heeft u een eigen bedrijf, dan geldt een wettelijke bewaarplicht van zeven jaar voor uw administratie. Voor sommige stukken over onroerend goed is dat zelfs tien jaar.

## Denk aan uw naasten
Maak een overzicht van uw rekeningen, polissen, pensioenen, abonnementen en de plek waar belangrijke papieren liggen. Vertel iemand die u vertrouwt waar dat overzicht te vinden is. Bij ziekte of overlijden scheelt dat uw naasten veel zoekwerk."""),

"mantelzorg": ("## Jouw hypotheek en pensioen",
"""## Verlof van je werk
Werknemers hebben recht op kortdurend zorgverlof: per jaar maximaal twee keer het aantal uren dat je per week werkt, met doorbetaling van 70% van je loon. Voor langere zorg is er langdurend zorgverlof, dat meestal onbetaald is. Bespreek met je werkgever wat mogelijk is.

## Samen wonen of een mantelzorgwoning
Gaat je naaste bij je inwonen, of komt er een mantelzorgwoning in de tuin? Dat kan gevolgen hebben voor uitkeringen en toeslagen, en voor je woonverzekeringen. Een mantelzorgwoning mag vaak zonder vergunning worden geplaatst, maar wel onder voorwaarden. Vraag het na bij je gemeente.""",
"""## Verlof van uw werk
Werknemers hebben recht op kortdurend zorgverlof: per jaar maximaal twee keer het aantal uren dat u per week werkt, met doorbetaling van 70% van uw loon. Voor langere zorg is er langdurend zorgverlof, dat meestal onbetaald is. Bespreek met uw werkgever wat mogelijk is.

## Samen wonen of een mantelzorgwoning
Gaat uw naaste bij u inwonen, of komt er een mantelzorgwoning in de tuin? Dat kan gevolgen hebben voor uitkeringen en toeslagen, en voor uw woonverzekeringen. Een mantelzorgwoning mag vaak zonder vergunning worden geplaatst, maar wel onder voorwaarden. Vraag het na bij uw gemeente."""),

"huisdier": ("## Oppas en uitlaatservice",
"""## Mee op vakantie
Je aansprakelijkheidsverzekering geldt meestal ook in het buitenland. Een dierenziektekostenverzekering niet altijd; kijk in de voorwaarden. Voor reizen naar het buitenland heeft je hond of kat een paspoort, chip en geldige vaccinaties nodig.

## Huren of een appartement
In een huurcontract of het reglement van de VvE kunnen regels staan over huisdieren. Lees die voordat je een dier neemt. Laat het dier schade achter in een huurwoning, dan kan de verhuurder die bij je verhalen.""",
"""## Mee op vakantie
Uw aansprakelijkheidsverzekering geldt meestal ook in het buitenland. Een dierenziektekostenverzekering niet altijd; kijk in de voorwaarden. Voor reizen naar het buitenland heeft uw hond of kat een paspoort, chip en geldige vaccinaties nodig.

## Huren of een appartement
In een huurcontract of het reglement van de VvE kunnen regels staan over huisdieren. Lees die voordat u een dier neemt. Laat het dier schade achter in een huurwoning, dan kan de verhuurder die bij u verhalen."""),
}
def blok(s, start_pat):
    i = s.index(start_pat); m = re.search(r'\n\{ ?id:"|\n"[a-z0-9-]+"\s*:', s[i+len(start_pat):])
    return i, (i+len(start_pat)+m.start()) if m else len(s)
files = {'artikelbank.js': open(D+'artikelbank.js',encoding='utf-8').read(),
         'artikelbank_u.js': open(D+'artikelbank_u.js',encoding='utf-8').read(),
         'artikelbank2.js': open(D+'artikelbank2.js',encoding='utf-8').read()}
def ins(fn, pat, kop, tekst, n=1):
    s = files[fn]; a,b = blok(s, pat); seg = s[a:b]
    assert seg.count(kop)==n, (fn,pat,kop,seg.count(kop))
    files[fn] = s[:a] + seg.replace(kop, tekst+"\n\n"+kop) + s[b:]
for id,(kop,je,u) in X.items():
    if id=="huisdier":
        s=files['artikelbank2.js']; a,b=blok(s,'id:"huisdier"'); seg=s[a:b]
        assert seg.count(kop)==2
        p1=seg.index(kop); seg=seg[:p1]+je+"\n\n"+seg[p1:]
        p2=seg.index(kop, p1+len(je)+2+len(kop)); seg=seg[:p2]+u+"\n\n"+seg[p2:]
        files['artikelbank2.js']=s[:a]+seg+s[b:]; continue
    ins('artikelbank.js', 'id:"%s"'%id, kop, je)
    ukop = kop.replace("Jouw","Uw").replace("je verhuurt","u verhuurt")
    ins('artikelbank_u.js', '"%s"'%id, ukop, u)
for fn,s in files.items(): open(D+fn,'w',encoding='utf-8').write(s)
print('ok')
