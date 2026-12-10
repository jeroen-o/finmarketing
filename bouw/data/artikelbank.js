/* ============ Artikelbank: eigen nieuwsartikelen voor website en nieuwsbrief. Peildatum december 2026. ============ */
const ARTIKELEN = [
{ id:"oversluiten-rekensom", thema:"Hypotheek", t:"Oversluiten: eerst rekenen, dan beslissen",
  intro:"Een lagere rente bij een andere bank klinkt aantrekkelijk. Maar of oversluiten loont, hangt af van wat je eerst moet betalen om over te stappen.",
  body:`## Drie kostenposten
- **Vergoeding voor vervroegde aflossing** (boeterente) als je rentevaste periode nog loopt. Veel hypotheken hebben een boetevrij deel per jaar.
- **Notaris en taxatie** voor de nieuwe hypotheek.
- **Advies en bemiddeling** voor de nieuwe hypotheek.

## Zo reken je het na
Tel de kosten bij elkaar op en deel ze door wat je per maand bespaart. De uitkomst is het aantal maanden dat het duurt voordat je de kosten hebt terugverdiend. Ligt dat punt ver weg, of ga je binnen die tijd misschien verhuizen, dan levert oversluiten weinig op.

## Alternatieven
- Rentemiddeling bij je huidige bank: de boete wordt in de nieuwe rente verwerkt.
- Een lagere risico-opslag aanvragen als je woning meer waard is geworden of je hebt afgelost.
- Het boetevrije deel gebruiken om extra af te lossen.

Een adviseur zet de varianten naast elkaar, inclusief de fiscale gevolgen.`,
  post:"Lagere rente bij een andere bank? Reken eerst uit hoe lang het duurt voordat je de overstapkosten hebt terugverdiend. Soms is rentemiddeling of een lagere risico-opslag bij je eigen bank slimmer." },

{ id:"annuiteit-lineair", thema:"Hypotheek", t:"Annuïtair of lineair aflossen: het verschil in maandlasten",
  intro:"Bij allebei los je de hele hypotheek af in de looptijd. Het verschil zit in het verloop van je maandlasten.",
  body:`## Annuïtair
Je bruto maandlast blijft gelijk zolang de rente gelijk blijft. In het begin betaal je vooral rente en weinig aflossing; dat draait in de loop van de jaren om. Je netto maandlast stijgt langzaam, omdat je renteaftrek afneemt.

## Lineair
Je lost elke maand hetzelfde bedrag af. Daardoor daalt de rente elke maand. Je begint met hogere maandlasten, maar die worden steeds lager. Je bouwt sneller eigen geld in je huis op en betaalt in totaal minder rente.

## Waar kies je op?
- Wil je in het begin lage lasten, bijvoorbeeld omdat je net begint of kinderen krijgt? Dan past annuïtair vaak beter.
- Kun je de hogere startlasten makkelijk dragen en wil je sneller schuld afbouwen? Dan is lineair interessant.
- Je kunt ook combineren: een deel annuïtair en een deel lineair.

Voor de hypotheekrenteaftrek moet je annuïtair of lineair aflossen. Laat je adviseur beide uitrekenen met jouw cijfers.`,
  post:"Annuïtair of lineair? Allebei los je volledig af, maar het verloop van je maandlasten verschilt flink. Laat beide doorrekenen met jouw inkomen en plannen." },

{ id:"bouwdepot", thema:"Hypotheek", t:"Verbouwen met een bouwdepot: zo werkt het",
  intro:"Ga je bij de aankoop verbouwen of verduurzamen? Dan kun je het geld daarvoor meenemen in je hypotheek. Het staat dan in een bouwdepot.",
  body:`## Wat is een bouwdepot?
Een aparte rekening bij je geldverstrekker. Het geld voor de verbouwing wordt daar bewaard en pas uitbetaald als je facturen of nota's indient.

## Rente over het depot
Over het hele hypotheekbedrag betaal je rente, ook over het geld dat nog in het depot staat. Over het depot krijg je zelf rente vergoed, meestal ongeveer even hoog als je hypotheekrente. Per saldo kost het geld in het depot je dus weinig rente zolang het er staat.

## Let op de looptijd
Een bouwdepot heeft een maximale looptijd, vaak 12 tot 24 maanden. Wat er daarna nog in staat, wordt meestal gebruikt om af te lossen.

## Tips
- Vraag offertes op tijd aan; de taxateur rekent met de waarde na verbouwing.
- Bewaar alle facturen.
- Verbouw je een huis dat je al hebt? Dan kun je je hypotheek verhogen met een bouwdepot.`,
  post:"Verbouwen of verduurzamen bij aankoop? Met een bouwdepot zit het geld in je hypotheek en betaal je het pas uit als de rekeningen binnen zijn. Let wel op de maximale looptijd." },

{ id:"overbrugging", thema:"Hypotheek", t:"Overbruggingskrediet: overwaarde gebruiken vóór de verkoop",
  intro:"Heb je al een nieuwe woning, maar is je huidige huis nog niet verkocht? Een overbruggingskrediet kan dan helpen.",
  body:`## Zo werkt het
Met een overbruggingskrediet leen je tijdelijk de overwaarde van je huidige huis. Zo kun je dat geld al gebruiken voor je nieuwe woning.

## Waar let de geldverstrekker op?
- Meestal moet je huidige huis al verkocht zijn, of er moet een taxatie liggen.
- De looptijd is beperkt, vaak tot twee jaar.
- Je moet de dubbele woonlasten kunnen betalen zolang beide huizen van jou zijn.

## Dubbele lasten
Zolang je oude huis niet verkocht is, betaal je twee hypotheken. De rente op je oude hypotheek blijft onder voorwaarden nog maximaal drie jaar aftrekbaar.

## Alternatieven
Wacht met kopen tot je huis verkocht is, of neem een ontbindende voorwaarde op. Een adviseur rekent uit welk risico past bij jouw situatie.`,
  post:"Nieuw huis, oude nog niet verkocht? Een overbruggingskrediet maakt de overwaarde vrij. Reken wel met dubbele woonlasten." },

{ id:"rente-meenemen", thema:"Hypotheek", t:"Verhuizen en je hypotheekrente: meenemen of opnieuw vastzetten?",
  intro:"Heb je een lage rente die nog jaren vaststaat? Bij veel geldverstrekkers kun je die bij verhuizen onder voorwaarden houden voor het deel dat je opnieuw leent.",
  body:`## Hoe meenemen werkt
Je sluit bij dezelfde geldverstrekker een hypotheek af voor je nieuwe huis. Voor het bedrag van je oude hypotheek houd je de oude rente tot het einde van de rentevaste periode. Leen je meer, dan geldt voor dat extra deel de rente van nu. Je krijgt dus een gemiddelde rente.

## Niet altijd de beste keuze
- Bij een andere geldverstrekker kan de totale rente lager uitkomen, ook al betaal je dan een vergoeding voor vervroegde aflossing.
- Leen je veel extra, dan weegt de oude rente minder zwaar mee.
- Je bent gebonden aan de voorwaarden en termijnen van je huidige geldverstrekker.

## Laat beide uitrekenen
Een adviseur zet meenemen en overstappen naast elkaar, met de maandlasten en de totale kosten over de rentevaste periode.`,
  post:"Verhuizen met een lage rente? Meenemen kan, maar is niet altijd het voordeligst. Laat meenemen en overstappen naast elkaar zetten." },

{ id:"vve-kosten", thema:"Wonen", t:"Appartement kopen: reken de VvE mee",
  intro:"Bij een appartement betaal je naast je hypotheek ook een maandelijkse bijdrage aan de Vereniging van Eigenaars (VvE). Die hoort in je woonlasten.",
  body:`## Waarvoor betaal je?
Onderhoud van dak, gevel, lift en trappenhuis, de opstalverzekering van het gebouw en een spaarpot voor groot onderhoud.

## Kijk verder dan de bijdrage
- Vraag het meerjarenonderhoudsplan (MJOP) op.
- Kijk hoeveel er in het reservefonds zit.
- Lees de notulen van de laatste vergaderingen: staan er grote projecten aan te komen?

## Wat betekent het voor je hypotheek?
Een te lage VvE-bijdrage lijkt gunstig, maar kan later een flinke extra rekening betekenen. Neem de bijdrage mee in je maandlasten en vraag je adviseur hoe je ruimte houdt voor onverwachte kosten.

## Verplicht sparen
Een VvE moet elk jaar geld opzij zetten voor groot onderhoud. Dat bedrag is gebaseerd op het onderhoudsplan, of op minimaal 0,5% van de herbouwwaarde van het gebouw. Is het reservefonds klein, terwijl er grote klussen aankomen? Dan kan de VvE de bijdrage verhogen of een extra bijdrage vragen.

## Lees de splitsingsakte en het reglement
Daarin staat wat van jou is en wat gezamenlijk, en welke regels gelden. Bijvoorbeeld over huisdieren, verhuur, het leggen van een harde vloer of het plaatsen van zonnepanelen. Zo kom je na de koop niet voor verrassingen te staan.

## Verzekering
De opstal is via de VvE verzekerd. Je inboedel en je eigen verbeteringen, zoals een nieuwe keuken, verzeker je zelf.`,
  post:"Appartement op het oog? Vraag het onderhoudsplan en de stand van het reservefonds op. Een lage VvE-bijdrage is niet altijd een voordeel." },

{ id:"zzp-hypotheek", thema:"Hypotheek", t:"Hypotheek als zelfstandige: zo kijkt de bank naar je inkomen",
  intro:"Als zzp'er een huis kopen kan prima. Je moet je inkomen wel goed kunnen laten zien.",
  body:`## Welke stukken?
Meestal vraagt de geldverstrekker de cijfers van de afgelopen drie jaar: jaarcijfers en aangiftes inkomstenbelasting. Soms een inkomensverklaring van een erkende rekenexpert.

## Hoe wordt je inkomen berekend?
Er wordt een gemiddelde over meerdere jaren genomen. Is je winst gestegen, dan telt het hogere jaar meestal niet volledig mee. Is het gedaald, dan kijkt de bank naar het lagere bedrag.

## Korter dan drie jaar zelfstandig?
Dat hoeft geen probleem te zijn. Sommige geldverstrekkers accepteren een korter verleden, bijvoorbeeld met een prognose of als je eerder in hetzelfde vak in loondienst werkte.

## Denk ook aan
- Wat er gebeurt met je woonlasten als je ziek wordt.
- Een buffer voor rustige maanden.
- Pensioen, want dat bouw je niet vanzelf op.`,
  post:"Zzp'er en een huis kopen? Met drie jaar cijfers kom je meestal ver, en soms kan het ook met minder. Laat je inkomen vooraf goed berekenen." },

{ id:"restschuld", thema:"Hypotheek", t:"Huis verkopen met verlies: wat nu?",
  intro:"Levert je huis minder op dan je hypotheek, dan houd je een restschuld over. Dat komt niet vaak voor, maar het kan, bijvoorbeeld bij een snelle verkoop of een daling van de prijzen.",
  body:`## Wat gebeurt er?
De geldverstrekker wil dat het tekort wordt aangevuld. Dat kan met spaargeld, of met een regeling om het tekort in termijnen af te lossen.

## Met NHG
Moet je je huis verkopen door een scheiding, werkloosheid, arbeidsongeschiktheid of overlijden van je partner? Dan kan NHG onder voorwaarden de restschuld overnemen.

## Restschuld meefinancieren
Koop je een nieuw huis, dan kun je een restschuld onder voorwaarden meefinancieren. De rente daarover is nog een beperkte periode aftrekbaar als de restschuld is ontstaan in de periode waarvoor de overgangsregeling geldt. Laat dat goed uitzoeken.

## Vooraf rekenen
Plan je te verkopen? Laat dan vooraf uitrekenen wat je huis ongeveer oplevert, wat je nog moet aflossen en welke kosten erbij komen.`,
  post:"Houd je bij verkoop een restschuld over? Met NHG kan die onder voorwaarden worden overgenomen. Reken vooraf, niet achteraf." },

{ id:"auto-winter", thema:"Verzekeren", t:"Gladheid en je autoverzekering: dit moet je weten",
  intro:"Glij je in de winter van de weg, dan hangt het van je dekking af of de schade aan je eigen auto wordt vergoed.",
  body:`## WA, beperkt casco of allrisk
- **WA** vergoedt schade die je anderen toebrengt, niet je eigen schade.
- **Beperkt casco** dekt onder meer storm, hagel, brand, diefstal en ruitschade. Schade door slippen of zelf ergens tegenaan rijden valt daar niet onder.
- **Allrisk** dekt ook schade die je zelf veroorzaakt, met een eigen risico.

## Vaak niet gedekt
- Een lege accu of bevroren motor.
- Schade door slecht onderhoud, zoals versleten banden.

## Goed voorbereid de weg op
- Winterbanden zijn in Nederland niet verplicht, maar geven bij kou en sneeuw veel meer grip. In een aantal landen, zoals Duitsland en Oostenrijk, gelden wel regels bij winterse omstandigheden.
- Maak je ruiten helemaal vrij voordat je wegrijdt. Rijden met een klein kijkgaatje is gevaarlijk en kan een boete opleveren.
- Vul je ruitensproeier met antivriesvloeistof.

## Op wintersport met de auto
Kijk of je pechhulp ook in het buitenland geldt, en neem sneeuwkettingen mee als je de bergen in gaat. Zijn ze verplicht en heb je ze niet bij je, dan kan dat bij schade gevolgen hebben.

## Na schade
Maak foto's, vul samen met de andere partij een schadeformulier in en meld het op tijd. Bij allrisk: denk na of je de schade claimt of zelf betaalt vanwege je schadevrije jaren.`,
  post:"Van de weg geglibberd? Alleen met allrisk wordt schade aan je eigen auto meestal vergoed. Check je dekking voordat het vriest." },

{ id:"onderverzekering", thema:"Verzekeren", t:"Is je inboedel nog goed verzekerd?",
  intro:"Een nieuwe bank, een verbouwde keuken, dure apparaten: je inboedel is vaak meer waard dan je denkt. Is de verzekerde som te laag, dan krijg je bij schade minder uitgekeerd.",
  body:`## Onderverzekering
Is je inboedel meer waard dan het verzekerde bedrag, dan ben je onderverzekerd. Bij schade krijg je dan naar verhouding minder vergoed, ook bij een kleine schade.

## Garantie tegen onderverzekering
Veel verzekeraars bieden die garantie als je de waarde hebt vastgesteld met hun inboedelwaardemeter. Vul die meter opnieuw in na een verbouwing, verhuizing of grote aankoop.

## Let op limieten
Voor sieraden, kunst, audio- en computerapparatuur gelden vaak maximale bedragen. Heb je meer, kijk dan of je dat apart kunt verzekeren.

## Wat telt allemaal mee?
Meer dan je denkt: meubels, kleding, keukenspullen, boeken, fietsen in de schuur en tuinmeubels. Huur je je woning en heb je zelf een keuken of vloer laten plaatsen? Dan valt dat vaak onder het ‘huurdersbelang’, dat je ook moet meeverzekeren.

## En je opstal?
Heb je een koophuis, controleer dan ook de opstalverzekering. Die gaat uit van de herbouwwaarde, niet van de verkoopwaarde. Na een uitbouw, dakkapel of verduurzaming kan die herbouwwaarde flink hoger zijn. Bouwkosten zijn de laatste jaren bovendien sterk gestegen.

## Doe dit nu
- Vul de inboedelwaardemeter opnieuw in.
- Maak een fotolijst van je spullen en bewaar bonnetjes digitaal.
- Laat je adviseur je dekking checken.`,
  post:"Na de verbouwing of verhuizing de inboedelwaardemeter opnieuw ingevuld? Wie onderverzekerd is, krijgt bij schade minder uitgekeerd." },

{ id:"thuiswerken", thema:"Verzekeren", t:"Thuiswerken: is je laptop verzekerd?",
  intro:"Koffie over je laptop of een gevallen scherm: thuis zijn die ongelukjes snel gebeurd. Of je verzekering betaalt, hangt af van van wie het apparaat is en hoe je verzekerd bent.",
  body:`## Laptop van de zaak
Spullen van je werkgever vallen meestal niet onder je eigen inboedelverzekering. Vraag je werkgever hoe het geregeld is.

## Eigen laptop
Je inboedelverzekering dekt vaak alleen schade door brand, inbraak of water. Een ongelukje, zoals iets laten vallen, is alleen gedekt als je een allriskdekking hebt. Daar zit vaak een maximum aan voor apparatuur.

## Zzp'er
Gebruik je je laptop voor je bedrijf? Dan kan je inboedelverzekering zakelijk gebruik uitsluiten. Kijk naar een zakelijke inventarisverzekering.

## Je thuiswerkplek
Een goede bureaustoel, een extra scherm en een printer: samen al snel een paar duizend euro. Heb je die zelf gekocht, dan horen ze bij je inboedel. Tel ze mee als je de waarde van je inboedel bepaalt. Heeft je werkgever ze betaald, dan blijven ze vaak van de werkgever.

## Gegevens op je laptop
Wordt je laptop gestolen, dan ben je niet alleen het apparaat kwijt. Staan er gegevens van klanten op, dan kan dat een datalek zijn. Werk je als zelfstandige, kijk dan of een cyberverzekering past. Voor iedereen geldt: zet een wachtwoord op je laptop en maak back-ups.

## Schade aan andermans spullen
Laat je koffie omvallen over de laptop van een ander, dan kan je aansprakelijkheidsverzekering helpen. Spullen die je leent, zijn vaak uitgesloten.`,
  post:"Koffie over je laptop? Gewoon ‘thuis verzekerd’ is niet genoeg: alleen met allrisk wordt een ongelukje vaak gedekt. En de laptop van de zaak valt er meestal niet onder." },

{ id:"inboedel-vastleggen", thema:"Verzekeren", t:"In tien minuten je inboedel vastleggen",
  intro:"Na een inbraak of brand moet je laten zien wat je kwijt bent. Met een paar foto's en een map met bonnetjes gaat dat veel sneller.",
  body:`## Zo pak je het aan
- Loop met je telefoon door elke kamer en film rustig alle kasten en hoeken.
- Fotografeer dure spullen apart, met merk en serienummer.
- Scan of fotografeer aankoopbonnen en garantiebewijzen.
- Bewaar alles in de cloud of op een plek buiten je huis.

## Extra aandacht voor waardevolle spullen
- Laat sieraden, kunst en verzamelingen taxeren. Met een taxatierapport is bij schade de waarde duidelijk.
- Noteer het framenummer van je fiets en e-bike, en bewaar de aankoopnota.
- Fotografeer ook wat je niet zo snel mist: gereedschap in de schuur, de inhoud van de zolder, tuinmeubels.

## Handig voor je verzekerde bedrag
Met een overzicht van je spullen kun je ook beter inschatten of je verzekerde bedrag nog klopt. Gebruik het als je de inboedelwaardemeter van je verzekeraar invult.

## Elk jaar bijwerken
Kies een vast moment, bijvoorbeeld na de feestdagen, om nieuwe spullen toe te voegen.

## Na schade
Meld de schade snel, doe bij diefstal aangifte en lever je foto's en bonnetjes aan. Gooi beschadigde spullen niet weg voordat de verzekeraar akkoord geeft.`,
  post:"Tip voor vanavond: loop met je telefoon door je huis en film je spullen. Bij inbraak of brand toon je dan snel aan wat je kwijt bent." },

{ id:"fatbike", thema:"Verzekeren", t:"Fatbike of e-bike voor je kind: denk aan de aansprakelijkheid",
  intro:"Fatbikes zijn populair bij jongeren. Maar niet elke fatbike is een fiets in de zin van de wet, en dat heeft gevolgen voor de verzekering.",
  body:`## Fiets of bromfiets?
Een elektrische fiets met trapondersteuning tot 25 km per uur is een fiets. Is de fatbike opgevoerd, heeft hij een gashendel of gaat hij harder, dan is het wettelijk een bromfiets. Daarvoor zijn een kenteken, rijbewijs, helm en WA-verzekering verplicht.

## Aansprakelijkheid
Voor kinderen jonger dan 14 jaar zijn de ouders aansprakelijk. Bij 14- en 15-jarigen meestal ook. Een aansprakelijkheidsverzekering (AVP) dekt schade met een fiets, maar niet met een bromfiets of een opgevoerde fatbike.

## Wat betekent dat?
Rijdt je kind met een opgevoerde fatbike iemand aan, dan kan de schade voor eigen rekening komen. Dat kan om grote bedragen gaan.

## Wat kun je doen?
- Check of de fatbike origineel is en niet is opgevoerd.
- Lees de voorwaarden van je AVP.
- Bespreek de risico's met je kind.`,
  post:"Opgevoerde fatbike? Dan is het wettelijk een bromfiets en dekt je aansprakelijkheidsverzekering de schade meestal niet. Check het, zeker voor je kind." },

{ id:"deelplatform", thema:"Verzekeren", t:"Deelauto, camper of vakantieverhuur: let op je verzekering",
  intro:"Verhuur je je auto, camper of woning af en toe via een deelplatform? Dan is je eigen verzekering daar vaak niet op ingericht.",
  body:`## Wat de platforms regelen
Veel platforms bieden een eigen verzekering tijdens de verhuur. Lees goed wat die dekt, wat het eigen risico is en wat er niet onder valt.

## Je eigen polis
- Een autoverzekering sluit verhuur aan derden vaak uit.
- Een woonverzekering dekt schade door huurders vaak niet, of alleen beperkt.
- Je hypotheekvoorwaarden en de VvE kunnen verhuur verbieden of beperken.

## Gemeente en belasting
- Veel gemeenten hebben regels voor vakantieverhuur, zoals een registratienummer, een meldplicht of een maximum aantal nachten per jaar. Vaak moet je ook toeristenbelasting afdragen.
- Inkomsten uit verhuur kunnen belast zijn. Hoe, hangt af van wat je verhuurt en hoe vaak. Kijk op de website van de Belastingdienst of vraag je adviseur.

## Als er iets misgaat
Spreek vooraf een borg af en leg de staat van je spullen vast met foto's en een checklist. Meld schade direct bij het platform; daarvoor gelden vaak korte termijnen.

## Voordat je verhuurt
- Lees de voorwaarden van je verzekeraar en geldverstrekker.
- Vraag je adviseur of je een aanvulling nodig hebt.
- Maak foto's van de staat van je auto of huis vóór de verhuur.`,
  post:"Auto, camper of huis verhuren via een platform? Je eigen verzekering sluit dat vaak uit. Check het vooraf." },

{ id:"reisadvies", thema:"Verzekeren", t:"Reizen naar een risicogebied: hoe zit het met je verzekering?",
  intro:"Het reisadvies van Buitenlandse Zaken kan invloed hebben op je reis- en annuleringsverzekering.",
  body:`## Reisadvies en dekking
Reis je naar een gebied met code oranje of rood, dan kan je reisverzekering bepaalde schade uitsluiten. Medische kosten worden vaak wel vergoed via je zorgverzekering, maar niet altijd volledig.

## Annuleren
Verandert het reisadvies na het boeken naar oranje of rood? Dan kun je met een annuleringsverzekering soms annuleren. Kijk in de voorwaarden welke situaties zijn gedekt. Vaak moet de verzekering al zijn afgesloten voordat de situatie ontstond.

## Kijk ook naar je dekkingsgebied
Een reisverzekering geldt vaak standaard in Europa. Ga je verder weg, dan heb je soms een werelddekking nodig. Controleer dat vóór vertrek, zeker bij een verre reis die je last minute boekt.

## Wintersport en avontuur
Skiën, duiken of een trektocht in de bergen: voor zulke activiteiten is vaak een aanvullende dekking nodig. Zonder die dekking kunnen kosten voor bijvoorbeeld een helikoptertransport of je beschadigde ski's voor eigen rekening komen.

## Doorlopend of per reis?
Ga je meerdere keren per jaar weg, dan is een doorlopende reisverzekering vaak voordeliger. Let op de maximale reisduur per reis; die is vaak 60 of 180 dagen.

## Tips
- Download de app Reisadvies of kijk op nederlandwereldwijd.nl voordat je boekt en vlak voor vertrek.
- Sluit een annuleringsverzekering af binnen de termijn die de verzekeraar stelt.
- Bewaar de alarmnummers van je verzekeraar in je telefoon.`,
  post:"Verandert het reisadvies voor je bestemming naar oranje of rood? Dat kan gevolgen hebben voor je dekking. Check het voor vertrek." },

{ id:"samenwonen-erven", thema:"Erven & nalaten", t:"Ongehuwd samenwonen: zo kan je partner in het huis blijven",
  intro:"Ben je niet getrouwd en heb je geen geregistreerd partnerschap? Dan erft je partner volgens de wet niets van jou. Ook niet als jullie samen een huis hebben.",
  body:`## Wat de wet regelt
Zonder testament gaat je erfenis naar je kinderen, of als je die niet hebt naar je ouders, broers en zussen. Een samenwonende partner staat niet in dat rijtje.

## Wat betekent dat voor je huis?
Je partner houdt zijn of haar eigen deel van het huis. Jouw deel gaat naar je erfgenamen. Je partner kan dan moeilijk in het huis blijven wonen.

## Wat kun je regelen?
- Een testament bij de notaris.
- Een notarieel samenlevingscontract, eventueel met een verblijvingsbeding.
- Een overlijdensrisicoverzekering, zodat je partner de hypotheek kan blijven betalen.

## Erfbelasting
Samenwoners kunnen onder voorwaarden dezelfde vrijstelling krijgen als getrouwde partners, bijvoorbeeld met een notarieel samenlevingscontract. Laat je adviseren door een notaris.`,
  post:"Samenwonend en niet getrouwd? Zonder testament erft je partner volgens de wet niets, ook niet van het huis. Regel het op tijd bij de notaris." },

{ id:"overlijden-bank", thema:"Erven & nalaten", t:"Na een overlijden: wat regel je met bank, hypotheek en verzekeringen?",
  intro:"Na het overlijden van een partner of ouder komt er veel op je af. Een paar financiële zaken hebben haast; andere kunnen even wachten.",
  body:`## De eerste weken
- Banken blokkeren rekeningen die alleen op naam van de overledene staan, tot duidelijk is wie de erfgenamen zijn. Vaak is daarvoor een verklaring van erfrecht van de notaris nodig.
- Een gezamenlijke en/of-rekening kan de andere rekeninghouder meestal blijven gebruiken.
- Vaste lasten die van een geblokkeerde rekening komen, moet je mogelijk tijdelijk anders betalen.

## Hypotheek en verzekeringen
De hypotheek loopt door. Is er een overlijdensrisicoverzekering, dan wordt die uitgekeerd. Kijk ook naar nabestaandenpensioen en de woonverzekeringen. Je adviseur helpt bij het melden en kijkt of de woonlasten betaalbaar blijven.

## Vooraf geregeld scheelt veel
Een en/of-rekening voor vaste lasten, een levenstestament met volmacht en een overzicht van rekeningen en polissen maken het voor je naasten een stuk makkelijker.`,
  post:"Na een overlijden staan rekeningen op naam van de overledene vaak tijdelijk vast. Een en/of-rekening en een overzicht van je zaken maken het voor je naasten makkelijker." },

{ id:"bankhelpdeskfraude", thema:"Geld & veiligheid", t:"Belt ‘de bank’? Hang op en bel zelf terug",
  intro:"Oplichters doen zich steeds vaker voor als medewerker van de bank, de politie of een helpdesk. Ze klinken overtuigend en zetten je onder druk.",
  body:`## Zo herken je het
- Er is haast: ‘je rekening wordt nu leeggehaald’.
- Je moet geld overmaken naar een ‘veilige rekening’.
- Er wordt gevraagd om codes, je pincode of om een app te installeren.
- Het nummer lijkt echt, maar is nagebootst.

## Wat doet je bank nooit?
Je bank vraagt nooit om je pincode, inlogcodes of om geld over te maken naar een andere rekening. En ze komen nooit je bankpas ophalen.

## Wat moet je doen?
- Hang op en bel zelf je bank via het nummer op je pas of de website.
- Twijfel je achteraf? Bel direct je bank en doe aangifte.
- Vertel het aan ouders en grootouders: zij zijn vaak doelwit.`,
  post:"Je bank vraagt nooit om je pincode, codes of om geld over te maken naar een ‘veilige rekening’. Twijfel? Hang op en bel zelf terug." },

{ id:"pensioengat", thema:"Pensioen", t:"Hoeveel pensioen krijg je straks? Zoek het in een kwartier uit",
  intro:"Weinig mensen weten hoeveel inkomen ze na hun pensioen hebben. Met drie stappen krijg je snel een beeld.",
  body:`## Stap 1: kijk wat er al is
Op mijnpensioenoverzicht.nl zie je hoeveel AOW en pensioen via werkgevers je ongeveer krijgt. Log in met DigiD. Het overzicht laat ook zien wat er verandert als je partner overlijdt.

## Stap 2: zet het naast je uitgaven
Schat wat je na je pensioen per maand nodig hebt. Vergeet je woonlasten niet: loopt je hypotheek door na je AOW-leeftijd? De nieuwe pensioenwet kan de hoogte van je pensioen meer laten meebewegen met de economie; je fonds informeert je daarover.

## Stap 3: kies hoe je aanvult
Is er een tekort, dan kun je aanvullen met lijfrente, banksparen of eigen vermogen. Voor zelfstandigen is dit extra belangrijk, omdat zij geen pensioen via een werkgever opbouwen. Een adviseur rekent uit wat fiscaal het gunstigst is.`,
  post:"Weet jij hoeveel pensioen je straks krijgt? Kijk op mijnpensioenoverzicht.nl, zet het naast je uitgaven en ontdek of je moet aanvullen." },

{ id:"familielening", thema:"Erven & nalaten", t:"Familiebank: een lening van je ouders goed regelen",
  intro:"Lenen van je ouders voor een huis kan gunstig zijn. Maar zonder goede afspraken kan het ruzie of problemen met de Belastingdienst opleveren.",
  body:`## Wat moet erin staan?
- Het bedrag en de datum.
- De rente, die zakelijk moet zijn (vergelijkbaar met een bank).
- Hoe en wanneer je aflost.
- Wat er gebeurt bij verkoop van de woning, scheiding of overlijden.

## De Belastingdienst
Gebruik je de lening voor je eigen huis? Dan kan de rente aftrekbaar zijn, mits je annuïtair of lineair aflost binnen 30 jaar en de lening in je aangifte opgeeft. Je ouders geven de vordering op in box 3.

## Combineren met schenken
Ouders kunnen elk jaar een deel van de lening of de rente kwijtschelden binnen de schenkvrijstelling. Leg ook dat vast.

## De hypotheekverstrekker kijkt mee
Leen je naast je hypotheek ook van je ouders? Dan telt de geldverstrekker de maandlasten van de familielening meestal mee bij de vraag hoeveel je kunt lenen. Bespreek de familielening dus vooraf met je adviseur.

## Wat als je ouders overlijden?
De lening loopt dan niet zomaar af. Het bedrag dat je nog schuldig bent, hoort bij de nalatenschap. Vaak wordt het verrekend met jouw erfdeel. Hebben je ouders in hun testament iets anders geregeld, dan geldt dat. Een notaris kan helpen om dit vooraf goed vast te leggen.

## Praat erover
Bespreek het met broers en zussen. Duidelijkheid voorkomt later onbegrip.`,
  post:"Lenen van je ouders voor een huis? Leg het schriftelijk vast, met zakelijke rente en een aflosschema. Dan blijft het fiscaal en in de familie goed geregeld." },

{ id:"administratie", thema:"Geld & veiligheid", t:"Welke papieren bewaar je, en hoe lang?",
  intro:"Een goed geordende map scheelt tijd bij je belastingaangifte, een hypotheekaanvraag of een schade.",
  body:`## Altijd bewaren
- Hypotheekakte en hypotheekofferte.
- Koopakte en leveringsakte van je huis.
- Testament en levenstestament.
- Polisbladen van je verzekeringen.

## Minimaal vijf jaar
De Belastingdienst kan tot vijf jaar terug een aanslag aanpassen. Bewaar je aangiftes en de bewijsstukken daarom minstens vijf jaar.

## Handig
- Jaaroverzichten van je hypotheek, bank en pensioen.
- Loonstroken en jaaropgaven.
- Facturen van verbouwingen (voor de waarde en voor je verzekering).

## Ondernemer? Zeven jaar
Heb je een eigen bedrijf, dan geldt een wettelijke bewaarplicht van zeven jaar voor je administratie. Voor sommige stukken over onroerend goed is dat zelfs tien jaar.

## Denk aan je naasten
Maak een overzicht van je rekeningen, polissen, pensioenen, abonnementen en de plek waar belangrijke papieren liggen. Vertel iemand die je vertrouwt waar dat overzicht te vinden is. Bij ziekte of overlijden scheelt dat je naasten veel zoekwerk.

## Digitaal of op papier?
Digitaal mag, als de stukken goed leesbaar zijn. Zet ze in een beveiligde omgeving en maak een back-up.`,
  post:"Hypotheekakte, polisbladen en testament: altijd bewaren. Aangiftes en bewijsstukken: minstens vijf jaar. Tijd om je map op orde te brengen?" },

{ id:"mantelzorg", thema:"Geld & veiligheid", t:"Zorgen voor een naaste: houd ook je eigen geldzaken op orde",
  intro:"Wie mantelzorger wordt, denkt eerst aan de ander. Logisch, maar zorg dat je eigen inkomen, hypotheek en pensioen niet ongemerkt onder druk komen.",
  body:`## Wat het je kan kosten
Reiskosten, boodschappen en minder uren werken tellen op. Minder werken betekent vaak ook minder pensioenopbouw.

## Hulp en regelingen
- Je gemeente kan ondersteuning bieden, zoals respijtzorg en een mantelzorgwaardering.
- Veel werkgevers hebben regelingen, zoals zorgverlof of flexibele uren.
- Een volmacht of levenstestament van degene voor wie je zorgt, maakt het makkelijker om zaken te regelen.

## Verlof van je werk
Werknemers hebben recht op kortdurend zorgverlof: per jaar maximaal twee keer het aantal uren dat je per week werkt, met doorbetaling van 70% van je loon. Voor langere zorg is er langdurend zorgverlof, dat meestal onbetaald is. Bespreek met je werkgever wat mogelijk is.

## Samen wonen of een mantelzorgwoning
Gaat je naaste bij je inwonen, of komt er een mantelzorgwoning in de tuin? Dat kan gevolgen hebben voor uitkeringen en toeslagen, en voor je woonverzekeringen. Een mantelzorgwoning mag vaak zonder vergunning worden geplaatst, maar wel onder voorwaarden. Vraag het na bij je gemeente.

## Jouw hypotheek en pensioen
Ga je minder werken? Laat dan uitrekenen of je hypotheek betaalbaar blijft en wat het betekent voor je pensioen. Dan kun je zorgen zonder je eigen toekomst te vergeten.`,
  post:"Mantelzorger? Zorg ook voor je eigen geldzaken: minder werken raakt je inkomen en pensioen. Vraag je gemeente en werkgever naar regelingen." },

{ id:"ai-of-adviseur", thema:"Advies", t:"Een chatbot vraag je om uitleg, een adviseur om advies",
  intro:"AI-chatbots geven snel antwoord op financiële vragen. Handig om je te oriënteren. Maar bij grote beslissingen mis je iets belangrijks.",
  body:`## Wat AI goed kan
Begrippen uitleggen, een eerste idee geven, vragen helpen voorbereiden.

## Waar het tekortschiet
- AI kent jouw volledige situatie niet: je inkomen, plannen, gezin en risico's.
- Antwoorden kunnen verouderd of onjuist zijn, vooral bij regels en bedragen die elk jaar veranderen.
- Een chatbot is niet verantwoordelijk voor het advies. Een erkende adviseur wel, en die staat onder toezicht van de AFM.

## Wanneer kies je voor een adviseur?
Bij een hypotheek, een scheiding, pensioen, een erfenis of als je ondernemer wordt. Dan wil je iemand die alles samen bekijkt en die je kunt bellen als er iets verandert.

## De beste combinatie
Gebruik AI om je voor te bereiden en je vragen op een rij te zetten. Neem ze mee naar je adviseur.`,
  post:"AI helpt je om je vragen voor te bereiden. Maar bij een hypotheek, pensioen of scheiding wil je advies dat past bij jouw hele situatie, van iemand die er verantwoordelijk voor is." }
];
ITEMS.push({ id:"artikelbank", cat:"content", kind:"artikelbank", model:"gratis",
  title:"Artikelbank: nieuwsartikelen voor je website en nieuwsbrief", by:"Blinqx V&H",
  summary:"Ruim dertig korte, actuele artikelen voor je klanten over hypotheek, wonen, verzekeren, pensioen, erven, veilig bankieren en ondernemen. Gebruik ze zoals ze zijn of als inspiratie voor eigen teksten. In je- of u-vorm, met je kantoornaam en contactgegevens, kopieerbaar als tekst of HTML voor je website. Stel er in één keer een nieuwsbrief mee samen, met social posts voor LinkedIn, Facebook en Instagram.",
  channels:["Eigen website","Nieuwsbrief","Social","Eigen e-mail"],
  tags:["artikelen","nieuws","nieuwsbrief december","nieuwsbrief januari","nieuwsbrief februari","nieuwsbrief maart","nieuwsbrief april","nieuwsbrief mei","nieuwsbrief juni","nieuwsbrief juli","nieuwsbrief augustus","nieuwsbrief september","nieuwsbrief oktober","nieuwsbrief november","nieuwsbrief december 2027","decembernieuwsbrief","vuurwerk","eindejaarsuitkering","dertiende maand","goede voornemens","novembernieuwsbrief","zorgverzekering","black friday","jaarruimte","schenken","oktobernieuwsbrief","donkere dagen","inbraak","verduurzamen","wintersport","septembernieuwsbrief","prinsjesdag","nieuw pensioenstelsel","wtp","storm","augustusnieuwsbrief","schooljaar","op kamers","studieschuld","julinieuwsbrief","zomertips","onweer","hagel","junienieuwsbrief","verhuizen","verhuischecklist","meinieuwsbrief","vakantiegeld","extra aflossen","aprilnieuwsbrief","vakantiechecklist","maartnieuwsbrief","voorjaarscheck","februarinieuwsbrief","belastingaangifte","woz-beschikking","januarinieuwsbrief","nieuwjaar","decembernieuwsbrief","jaareinde","checklist 31 december","social posts","linkedin","instagram","facebook","nieuwsbrief samenstellen","nieuwsartikelen","blog","content","website","nieuwsbrief","artikelbank","oversluiten","annuïtair","lineair","bouwdepot","overbrugging","vve","zzp","restschuld","autoverzekering","winter","inboedel","onderverzekering","thuiswerken","fatbike","reisadvies","testament","samenwonen","familielening","pensioen","phishing","bankhelpdeskfraude","mantelzorg","ai"],
  compliance:"Artikelen zijn algemene informatie, stand van zaken december 2026. Controleer ze voor publicatie op actualiteit; regels en bedragen veranderen. Plaats ze als eigen content van je kantoor, niet als persoonlijk advies." });

function viewArtikelbank(item){
  setNav("content");
  smallHero([`<a href="#/?cat=content">${esc(catOf("content").title)}</a>`, `<b>Artikelbank</b>`],
    `<div class="detail-head"><div>${badge(item.model)} <span class="badge cat">Website &amp; nieuwsbrief</span><h1>${esc(item.title)}</h1><p>${esc(item.summary)}</p></div></div>`);
  const ab = viewArtikelbank.s || (viewArtikelbank.s = {kantoor:"", tel:"", web:"", thema:"Alle", vorm:"je"});
  if(!ab.sel) ab.sel = [];
  const themas = ["Alle", ...new Set(ARTIKELEN.map(a=>a.thema))];
  app.innerHTML = `<div class="wrap">
    <div class="panel cut"><h2>Jouw gegevens onder elk artikel</h2>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0 12px">
        <div><label class="f" for="ab-k">Kantoornaam</label><input class="i" id="ab-k" value="${esc(ab.kantoor)}" placeholder="Jouw kantoor"></div>
        <div><label class="f" for="ab-t">Telefoon</label><input class="i" id="ab-t" value="${esc(ab.tel)}" placeholder="010 123 45 67"></div>
        <div><label class="f" for="ab-w">Website of afspraaklink</label><input class="i" id="ab-w" value="${esc(ab.web)}" placeholder="www.jouwkantoor.nl"></div>
      </div>
      <p class="hint">Gebruik de artikelen zoals ze zijn, of als inspiratie voor een eigen versie. Kopieer als tekst voor je mailprogramma of als HTML voor je website. Pas gerust aan in je eigen woorden; dat is ook beter voor je vindbaarheid (zie de <a href="#/item/training-seo-geo">training SEO en GEO</a>).</p></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:0 0 10px"><b style="font-size:.85rem;margin-right:4px">Aanspreekvorm:</b><button type="button" class="btn btn-sm ${ab.vorm==="je"?"btn-k":"btn-o"}" data-vorm="je">je / jij</button><button type="button" class="btn btn-sm ${ab.vorm==="u"?"btn-k":"btn-o"}" data-vorm="u">u</button></div>
    <div class="ac-f" id="ab-f" style="display:flex;gap:6px;flex-wrap:wrap;margin:0 0 14px">${themas.map(t=>`<button type="button" class="btn btn-sm ${t===ab.thema?"btn-k":"btn-o"}" data-th="${esc(t)}">${esc(t)}</button>`).join("")}</div>
    <div class="panel cut" id="ab-nb"></div>
    <div class="grid" id="ab-grid"></div>
    <div class="note" style="margin-top:18px"><strong>Let op, AFM/compliance:</strong> ${esc(item.compliance)} Vermeld geen rente of bedragen over krediet zonder de verplichte informatie.</div>
  </div>`;
  const V = a => ab.vorm==="u" && ARTIKELEN_U[a.id] ? {...a, ...ARTIKELEN_U[a.id]} : a;
  const cta = () => { const k=ab.kantoor.trim()||"[kantoornaam]", t=ab.tel.trim(), w=ab.web.trim(); return (ab.vorm==="u"?`Vragen over uw eigen situatie? ${k} denkt graag met u mee.`:`Vragen over je eigen situatie? ${k} denkt graag met je mee.`) + `${t?` Bel ${t}`:""}${w?`${t?" of kijk op":" Kijk op"} ${w}`:""}${t||w?".":""}`; };
  const plat = a => `${a.t}\n\n${a.intro}\n\n${a.body.replace(/\*\*/g,"").replace(/^## /gm,"").replace(/^- /gm,"• ")}\n\n${cta()}\n\nAlgemene informatie, stand van zaken december 2026. Geen persoonlijk advies.`;
  const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>");
  const naarHtml = a => { let h=`<h2>${esc(a.t)}</h2>\n<p><strong>${esc(a.intro)}</strong></p>\n`, inLijst=false;
    a.body.split("\n").forEach(r=>{ if(/^- /.test(r)){ if(!inLijst){h+="<ul>\n";inLijst=true;} h+=`<li>${inl(r.slice(2))}</li>\n`; return; } if(inLijst){h+="</ul>\n";inLijst=false;} if(/^## /.test(r)) h+=`<h3>${esc(r.slice(3))}</h3>\n`; else if(r.trim()) h+=`<p>${inl(r)}</p>\n`; });
    if(inLijst) h+="</ul>\n"; return h+`<p>${esc(cta())}</p>\n<p><small>Algemene informatie, stand van zaken december 2026. Geen persoonlijk advies.</small></p>`; };
  const post = a => `${a.post}\n\n${ab.web.trim()?`👉 ${ab.web.trim()}`:"👉 [link naar je website]"}${ab.kantoor.trim()?`\n\n${ab.kantoor.trim()}`:""}`;
  const draw = () => { const lijst = ARTIKELEN.filter(a=>ab.thema==="Alle"||a.thema===ab.thema).map(V);
    $("#ab-grid").innerHTML = lijst.map(a=>`<article class="card cut"><div class="meta"><span class="badge cat">${esc(a.thema)}</span></div>
      <h3>${esc(a.t)}</h3><p style="font-size:.9rem">${esc(a.intro)}</p>
      <details><summary style="cursor:pointer;font-weight:700">Lees het artikel</summary><div style="font-size:.88rem">${naarHtml(a)}</div></details>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:auto"><button class="btn btn-k btn-sm" data-ab="t:${a.id}">Kopieer tekst</button><button class="btn btn-o btn-sm" data-ab="h:${a.id}">Kopieer HTML</button><button class="btn btn-y btn-sm" data-ab="p:${a.id}">Kopieer social post</button></div>
      <label style="display:flex;gap:6px;align-items:center;font-size:.85rem;margin-top:8px;cursor:pointer"><input type="checkbox" data-sel="${a.id}" ${ab.sel.includes(a.id)?"checked":""}> In nieuwsbrief</label></article>`).join("");
    $$("[data-sel]").forEach(c=>c.onchange=()=>{ const id=c.dataset.sel; ab.sel = c.checked ? [...ab.sel.filter(x=>x!==id), id] : ab.sel.filter(x=>x!==id); nb(); });
    nb();
    $$("[data-ab]").forEach(b=>b.onclick=async()=>{ const [s,id]=b.dataset.ab.split(":"), a=V(ARTIKELEN.find(x=>x.id===id)); const tx = s==="t"?plat(a):s==="h"?naarHtml(a):post(a); toast(await copyText(tx)?(s==="p"?"Post gekopieerd":s==="h"?"HTML gekopieerd":"Artikel gekopieerd"):"Kopiëren lukte niet"); }); };
  const TAGS = {"Hypotheek":"#hypotheek #wonen","Wonen":"#wonen #woning","Verzekeren":"#verzekeren #schadeverzekering","Erven & nalaten":"#erven #nalaten","Geld & veiligheid":"#fraude #veiligbankieren","Pensioen":"#pensioen #financieleplanning","Advies":"#financieeladvies","Zakelijk":"#ondernemen #mkb"};
  const link = () => ab.web.trim() || "[link naar artikel]";
  const kn = () => ab.kantoor.trim() || "[kantoornaam]";
  const u = () => ab.vorm==="u";
  const gekozen = () => ab.sel.map(id=>ARTIKELEN.find(x=>x.id===id)).filter(Boolean).map(V);
  const socials = a => {
    const tg = `${TAGS[a.thema]||""} #financieeladvies`.trim();
    return {
      LinkedIn: `${a.t}\n\n${a.intro}\n\n${a.post}\n\n📖 ${u()?"Lees het hele artikel":"Lees het hele artikel"}: ${link()}\n\n${tg}`,
      Facebook: `${a.post}\n\n👉 ${link()}`,
      Instagram: `${a.t}\n\n${a.post}\n\n🔗 Link in bio\n\n${tg} #geldzaken`
    };
  };
  const EDITIES = { december: {
    naam:"December 2026",
    sel:["vorst-huis","babbeltruc","extra-verzekering-aankoop","inboedel-vastleggen"],
    onderwerp:{ je:"Klaar voor de feestdagen, en voor 2027", u:"Klaar voor de feestdagen, en voor 2027" },
    preheader:{ je:"Vijf dingen die je vóór 31 december regelt, plus tips voor een veilige winter.", u:"Vijf zaken die u vóór 31 december regelt, plus tips voor een veilige winter." },
    intro:{ je:["Hoi,","Het jaar zit er bijna op. Tijd voor gezelligheid, maar ook een goed moment om je geldzaken af te ronden. Sommige dingen kunnen namelijk alleen nog dit jaar. In deze nieuwsbrief vind je een korte checklist en tips om de winter veilig door te komen."],
            u:["Beste lezer,","Het jaar zit er bijna op. Tijd voor gezelligheid, maar ook een goed moment om uw geldzaken af te ronden. Sommige zaken kunnen namelijk alleen nog dit jaar. In deze nieuwsbrief vindt u een korte checklist en tips om de winter veilig door te komen."] },
    lijstKop:"Vóór 31 december regelen",
    lijst:{ je:[
      "**Extra aflossen.** Het boetevrije deel van je hypotheek geldt vaak per kalenderjaar. Wat je dit jaar niet gebruikt, vervalt meestal.",
      "**Schenken.** De jaarlijkse schenkvrijstelling geldt per kalenderjaar. Wil je dit jaar nog schenken, regel het dan vóór 1 januari.",
      "**Pensioen aanvullen.** Een lijfrentepremie die je vóór 31 december betaalt, kun je onder voorwaarden nog over dit jaar aftrekken. Laat je jaarruimte berekenen.",
      "**Zorgverzekering.** Wil je overstappen? Zeg uiterlijk 31 december op. Daarna heb je tot 1 februari om een nieuwe af te sluiten.",
      "**Post van je verzekeraar.** Veranderen premies of voorwaarden per 1 januari? Lees de brief en kijk of je dekking nog past."],
      u:[
      "**Extra aflossen.** Het boetevrije deel van uw hypotheek geldt vaak per kalenderjaar. Wat u dit jaar niet gebruikt, vervalt meestal.",
      "**Schenken.** De jaarlijkse schenkvrijstelling geldt per kalenderjaar. Wilt u dit jaar nog schenken, regel het dan vóór 1 januari.",
      "**Pensioen aanvullen.** Een lijfrentepremie die u vóór 31 december betaalt, kunt u onder voorwaarden nog over dit jaar aftrekken. Laat uw jaarruimte berekenen.",
      "**Zorgverzekering.** Wilt u overstappen? Zeg uiterlijk 31 december op. Daarna heeft u tot 1 februari om een nieuwe af te sluiten.",
      "**Post van uw verzekeraar.** Veranderen premies of voorwaarden per 1 januari? Lees de brief en kijk of uw dekking nog past."] },
    slot:{ je:"Fijne feestdagen en een gezond en goed 2027 gewenst!", u:"Wij wensen u fijne feestdagen en een gezond en goed 2027." },
    post:{ je:"Het jaar is bijna om. Extra aflossen, schenken of je pensioen aanvullen? Dat moet vaak vóór 31 december. In onze decembernieuwsbrief staat een korte checklist, plus tips voor een veilige winter.",
           u:"Het jaar is bijna om. Extra aflossen, schenken of uw pensioen aanvullen? Dat moet vaak vóór 31 december. In onze decembernieuwsbrief staat een korte checklist, plus tips voor een veilige winter." } },
    januari: {
    naam:"Januari 2027",
    sel:["administratie","pensioengat","onderverzekering","auto-winter"],
    onderwerp:{ je:"Een goed begin van 2027", u:"Een goed begin van 2027" },
    preheader:{ je:"Vijf kleine dingen waarmee je het jaar goed begint, plus tips bij gladheid.", u:"Vijf kleine zaken waarmee u het jaar goed begint, plus tips bij gladheid." },
    intro:{ je:["Hoi,","De beste wensen voor 2027! Een nieuw jaar is een mooi moment om je geldzaken op een rij te zetten. Geen grote voornemens, wel een paar kleine dingen die je nu regelt en waar je de rest van het jaar plezier van hebt."],
            u:["Beste lezer,","De beste wensen voor 2027! Een nieuw jaar is een mooi moment om uw geldzaken op een rij te zetten. Geen grote voornemens, wel een paar kleine zaken die u nu regelt en waar u de rest van het jaar plezier van heeft."] },
    lijstKop:"Goed beginnen aan 2027",
    lijst:{ je:[
      "**Jaaroverzichten.** In januari en februari komen de jaaroverzichten van je bank, hypotheek en pensioen binnen. Bewaar ze: je hebt ze nodig voor je belastingaangifte.",
      "**Voorlopige aanslag.** Krijg je elke maand geld terug van de Belastingdienst, of betaal je bij? Kijk of de voorlopige aanslag voor 2027 nog past bij je inkomen en hypotheek.",
      "**Je budget.** Per 1 januari veranderen vaak belastingen, toeslagen en premies. Kijk of je maandbudget nog klopt.",
      "**Buffer.** Laat elke maand na je salaris automatisch een vast bedrag naar je spaarrekening gaan. Dan spaar je zonder erover na te denken.",
      "**Veranderingen doorgeven.** Ander werk, een verbouwing, gezinsuitbreiding of een nieuwe auto? Geef het door, zodat je verzekeringen en je hypotheek blijven passen."],
      u:[
      "**Jaaroverzichten.** In januari en februari komen de jaaroverzichten van uw bank, hypotheek en pensioen binnen. Bewaar ze: u heeft ze nodig voor uw belastingaangifte.",
      "**Voorlopige aanslag.** Krijgt u elke maand geld terug van de Belastingdienst, of betaalt u bij? Kijk of de voorlopige aanslag voor 2027 nog past bij uw inkomen en hypotheek.",
      "**Uw budget.** Per 1 januari veranderen vaak belastingen, toeslagen en premies. Kijk of uw maandbudget nog klopt.",
      "**Buffer.** Laat elke maand na uw salaris automatisch een vast bedrag naar uw spaarrekening gaan. Dan spaart u zonder erover na te denken.",
      "**Veranderingen doorgeven.** Ander werk, een verbouwing, gezinsuitbreiding of een nieuwe auto? Geef het door, zodat uw verzekeringen en uw hypotheek blijven passen."] },
    slot:{ je:"Een goed en gezond 2027 gewenst!", u:"Wij wensen u een goed en gezond 2027." },
    post:{ je:"Nieuw jaar, frisse start. Jaaroverzichten bewaren, je voorlopige aanslag checken en automatisch sparen: in onze januarinieuwsbrief staan vijf kleine dingen om het jaar goed te beginnen.",
           u:"Nieuw jaar, frisse start. Jaaroverzichten bewaren, uw voorlopige aanslag controleren en automatisch sparen: in onze januarinieuwsbrief staan vijf kleine zaken om het jaar goed te beginnen." } },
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
           u:"Vanaf 1 maart kunt u aangifte doen over 2026. Jaaroverzichten verzamelen, uw WOZ-beschikking controleren en uw hypotheek goed invullen: in onze februarinieuwsbrief staat een korte checklist." } },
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
           u:"Zin om te klussen, te verbouwen of te verhuizen? Doe eerst de voorjaarscheck: aangifte, verbouwplannen, verzekering, dak en fiets. U vindt hem in onze maartnieuwsbrief." } },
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
           u:"Vakantie geboekt? Controleer uw reis- en annuleringsverzekering, uw paspoort en hoe u uw huis achterlaat. In onze aprilnieuwsbrief staat een korte vakantiechecklist." } },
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
           u:"Vakantiegeld ontvangen? Buffer aanvullen, dure schulden aflossen of extra aflossen op uw hypotheek: in onze meinieuwsbrief zetten wij vijf verstandige bestemmingen op een rij." } },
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
           u:"Verhuist u deze zomer? Denk naast de dozen ook aan uw hypotheekrente, dubbele lasten, verzekeringen en adreswijziging. In onze junienieuwsbrief staat een korte verhuischecklist." } },
    juli: {
    naam:"Juli 2027",
    sel:["thuiswerken","stroomuitval-bedrijf","zzp-hypotheek","ai-of-adviseur"],
    onderwerp:{ je:"Zomerklaar: zo voorkom je schade bij onweer, hagel en hitte", u:"Zomerklaar: zo voorkomt u schade bij onweer, hagel en hitte" },
    preheader:{ je:"Vijf zomertips tegen schade, plus: je laptop verzekerd, stroomuitval in je bedrijf en een hypotheek als zelfstandige.", u:"Vijf zomertips tegen schade, plus: uw laptop verzekerd, stroomuitval in uw bedrijf en een hypotheek als zelfstandige." },
    intro:{ je:["Hoi,","De zomer brengt mooie dagen, maar ook onweer, hagelbuien en hitte. Met een paar eenvoudige maatregelen voorkom je veel schade. In deze nieuwsbrief vind je vijf zomertips, en lees je of je laptop verzekerd is, wat stroomuitval betekent voor je bedrijf, hoe de bank naar je inkomen als zelfstandige kijkt en wat een adviseur toevoegt aan een chatbot."],
            u:["Beste lezer,","De zomer brengt mooie dagen, maar ook onweer, hagelbuien en hitte. Met een paar eenvoudige maatregelen voorkomt u veel schade. In deze nieuwsbrief vindt u vijf zomertips, en leest u of uw laptop verzekerd is, wat stroomuitval betekent voor uw bedrijf, hoe de bank naar uw inkomen als zelfstandige kijkt en wat een adviseur toevoegt aan een chatbot."] },
    lijstKop:"Zomerklaar",
    lijst:{ je:[
      "**Onweer.** Haal bij onweer de stekker uit dure apparatuur zoals je tv en computer. Schade door overspanning na een blikseminslag valt niet bij elke inboedelverzekering onder de dekking; kijk het na in je polis.",
      "**Hagel en zware buien.** Maak dakgoten en afvoeren schoon en zet tuinmeubels en parasols vast. Zet je auto bij een hagelwaarschuwing zo mogelijk binnen: hagelschade aan je auto is meestal alleen gedekt met een (beperkt) cascoverzekering.",
      "**Barbecue en vuurkorf.** Laat ze nooit onbeheerd achter, houd afstand van schuttingen en heggen, en let bij droogte op een stookverbod van je gemeente.",
      "**Fiets en e-bike.** Gebruik het slot dat je verzekeraar voorschrijft en bewaar je sleutels en aankoopbon. Zonder goedgekeurd slot kan een diefstalclaim worden afgewezen.",
      "**Toch schade?** Beperk verdere schade waar dat veilig kan, maak foto's en meld het zo snel mogelijk. Gooi beschadigde spullen niet weg voordat je verzekeraar dat goed vindt."],
      u:[
      "**Onweer.** Haal bij onweer de stekker uit dure apparatuur zoals uw tv en computer. Schade door overspanning na een blikseminslag valt niet bij elke inboedelverzekering onder de dekking; kijk het na in uw polis.",
      "**Hagel en zware buien.** Maak dakgoten en afvoeren schoon en zet tuinmeubels en parasols vast. Zet uw auto bij een hagelwaarschuwing zo mogelijk binnen: hagelschade aan uw auto is meestal alleen gedekt met een (beperkt) cascoverzekering.",
      "**Barbecue en vuurkorf.** Laat ze nooit onbeheerd achter, houd afstand van schuttingen en heggen, en let bij droogte op een stookverbod van uw gemeente.",
      "**Fiets en e-bike.** Gebruik het slot dat uw verzekeraar voorschrijft en bewaar uw sleutels en aankoopbon. Zonder goedgekeurd slot kan een diefstalclaim worden afgewezen.",
      "**Toch schade?** Beperk verdere schade waar dat veilig kan, maak foto's en meld het zo snel mogelijk. Gooi beschadigde spullen niet weg voordat uw verzekeraar daarmee instemt."] },
    slot:{ je:"Een fijne en zorgeloze zomer gewenst!", u:"Wij wensen u een fijne en zorgeloze zomer." },
    post:{ je:"Onweer, hagel of hitte op komst? Met een paar eenvoudige maatregelen voorkom je veel schade. In onze julinieuwsbrief staan vijf zomertips.",
           u:"Onweer, hagel of hitte op komst? Met een paar eenvoudige maatregelen voorkomt u veel schade. In onze julinieuwsbrief staan vijf zomertips." } },
    augustus: {
    naam:"Augustus 2027",
    sel:["kind-op-kamers","studieschuld-hypotheek","woning-voor-kind","schade-na-vakantie"],
    onderwerp:{ je:"Terug naar school: is alles goed geregeld?", u:"Terug naar school: is alles goed geregeld?" },
    preheader:{ je:"Vijf checks voor het nieuwe schooljaar, plus: je kind op kamers, studieschuld en een hypotheek, en schade na de vakantie.", u:"Vijf checks voor het nieuwe schooljaar, plus: uw kind op kamers, studieschuld en een hypotheek, en schade na de vakantie." },
    intro:{ je:["Hoi,","De vakantie loopt ten einde en het nieuwe schooljaar komt eraan. Een goed moment om te kijken of alles nog klopt. In deze nieuwsbrief vind je vijf checks voor na de zomer, en lees je wat je regelt als je kind op kamers gaat, hoe een studieschuld meetelt bij een hypotheek, waar je op let als je een woning voor je kind wilt kopen en wat je doet als je na de vakantie schade ontdekt."],
            u:["Beste lezer,","De vakantie loopt ten einde en het nieuwe schooljaar komt eraan. Een goed moment om te kijken of alles nog klopt. In deze nieuwsbrief vindt u vijf checks voor na de zomer, en leest u wat u regelt als uw kind op kamers gaat, hoe een studieschuld meetelt bij een hypotheek, waar u op let als u een woning voor uw kind wilt kopen en wat u doet als u na de vakantie schade ontdekt."] },
    lijstKop:"Vijf checks voor het nieuwe schooljaar",
    lijst:{ je:[
      "**Laptop en telefoon.** Neemt je kind dure spullen mee naar school of studie? Kijk of je inboedelverzekering schade en diefstal buitenshuis dekt.",
      "**Fiets, e-bike en scooter.** Controleer de dekking en gebruik het slot dat de verzekeraar voorschrijft.",
      "**Kind wordt 18.** Vanaf 18 jaar betaalt je kind een eigen zorgpremie en geldt een eigen risico. Kijk of zorgtoeslag mogelijk is.",
      "**Op kamers.** Kijk tot welk bedrag de spullen van je kind via jouw inboedelverzekering meeverzekerd zijn, en of de aansprakelijkheidsverzekering doorloopt.",
      "**Je eigen financiën.** Loop na de zomer je vaste lasten en abonnementen na, en vul zo nodig je buffer aan."],
      u:[
      "**Laptop en telefoon.** Neemt uw kind dure spullen mee naar school of studie? Kijk of uw inboedelverzekering schade en diefstal buitenshuis dekt.",
      "**Fiets, e-bike en scooter.** Controleer de dekking en gebruik het slot dat de verzekeraar voorschrijft.",
      "**Kind wordt 18.** Vanaf 18 jaar betaalt uw kind een eigen zorgpremie en geldt een eigen risico. Kijk of zorgtoeslag mogelijk is.",
      "**Op kamers.** Kijk tot welk bedrag de spullen van uw kind via uw inboedelverzekering meeverzekerd zijn, en of de aansprakelijkheidsverzekering doorloopt.",
      "**Uw eigen financiën.** Loop na de zomer uw vaste lasten en abonnementen na, en vul zo nodig uw buffer aan."] },
    slot:{ je:"Een goede start van het nieuwe schooljaar gewenst!", u:"Wij wensen u en uw gezin een goede start van het nieuwe schooljaar." },
    post:{ je:"Het nieuwe schooljaar begint. Is de laptop van je kind verzekerd, en wat regel je als je kind op kamers gaat? In onze augustusnieuwsbrief staan vijf checks.",
           u:"Het nieuwe schooljaar begint. Is de laptop van uw kind verzekerd, en wat regelt u als uw kind op kamers gaat? In onze augustusnieuwsbrief staan vijf checks." } },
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
           u:"Prinsjesdag, het nieuwe pensioenstelsel en de eerste herfststormen. In onze septembernieuwsbrief staan vijf checks voor het najaar." } },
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
           u:"De klok gaat terug, de dagen worden korter. In onze oktobernieuwsbrief staan vijf checks voor de donkere dagen: van tijdschakelaar tot rookmelder." } },
    november: {
    naam:"November 2027",
    sel:["zorgverzekering-overstappen","eindejaar-geldzaken","online-shoppen-veilig","cadeaus-sieraden-verzekerd"],
    onderwerp:{ je:"Vóór 31 december: vijf dingen om nu te regelen", u:"Vóór 31 december: vijf zaken om nu te regelen" },
    preheader:{ je:"De zorgpremies zijn bekend, Black Friday komt eraan en het jaar loopt ten einde. Vijf dingen om nu te regelen, plus: veilig online shoppen en je cadeaus verzekerd.", u:"De zorgpremies zijn bekend, Black Friday komt eraan en het jaar loopt ten einde. Vijf zaken om nu te regelen, plus: veilig online shoppen en uw cadeaus verzekerd." },
    intro:{ je:["Hoi,","November is de maand waarin de zorgpremies voor volgend jaar bekend worden, en de aanloop naar Sinterklaas, Black Friday en de feestdagen. In deze nieuwsbrief vind je vijf dingen om vóór 31 december te regelen, en lees je waar je op let bij je zorgverzekering, welke geldzaken vóór het einde van het jaar geregeld moeten zijn, hoe je veilig online shopt en of je cadeaus goed verzekerd zijn."],
            u:["Beste lezer,","November is de maand waarin de zorgpremies voor volgend jaar bekend worden, en de aanloop naar Sinterklaas, Black Friday en de feestdagen. In deze nieuwsbrief vindt u vijf zaken om vóór 31 december te regelen, en leest u waar u op let bij uw zorgverzekering, welke geldzaken vóór het einde van het jaar geregeld moeten zijn, hoe u veilig online shopt en of uw cadeaus goed verzekerd zijn."] },
    lijstKop:"Vijf dingen om vóór 31 december te regelen",
    lijst:{ je:["**Zorgverzekering.** Vergelijk je zorgverzekering voor volgend jaar. Overstappen kan door uiterlijk 31 december op te zeggen.", "**Eigen risico.** Is je eigen risico al op? Plan een behandeling dan eventueel nog dit jaar.", "**Lijfrente.** Bouw je te weinig pensioen op? Kijk of je vóór 31 december nog kunt inleggen binnen je jaarruimte.", "**Schenken en giften.** Vrijstellingen voor schenkingen gelden per kalenderjaar. Leg schenkingen vast en bewaar betaalbewijzen van giften.", "**Waardevolle spullen.** Kijk of nieuwe cadeaus en sieraden binnen de grenzen van je inboedelverzekering vallen."],
      u:["**Zorgverzekering.** Vergelijk uw zorgverzekering voor volgend jaar. Overstappen kan door uiterlijk 31 december op te zeggen.", "**Eigen risico.** Is uw eigen risico al op? Plan een behandeling dan eventueel nog dit jaar.", "**Lijfrente.** Bouwt u te weinig pensioen op? Kijk of u vóór 31 december nog kunt inleggen binnen uw jaarruimte.", "**Schenken en giften.** Vrijstellingen voor schenkingen gelden per kalenderjaar. Leg schenkingen vast en bewaar betaalbewijzen van giften.", "**Waardevolle spullen.** Kijk of nieuwe cadeaus en sieraden binnen de grenzen van uw inboedelverzekering vallen."] },
    slot:{ je:"Een fijne Sinterklaas en een goede aanloop naar de feestdagen gewenst!", u:"Wij wensen u een fijne Sinterklaas en een goede aanloop naar de feestdagen." },
    post:{ je:"De zorgpremies zijn bekend en het jaar loopt ten einde. In onze novembernieuwsbrief staan vijf dingen om vóór 31 december te regelen.",
           u:"De zorgpremies zijn bekend en het jaar loopt ten einde. In onze novembernieuwsbrief staan vijf zaken om vóór 31 december te regelen." } },
    december2027: {
    naam:"December 2027",
    sel:["vuurwerkschade","eindejaarsuitkering","per-1-januari","voornemens-geld"],
    onderwerp:{ je:"Een goede start van 2028", u:"Een goede start van 2028" },
    preheader:{ je:"Wie betaalt vuurwerkschade, wat doe je met je eindejaarsuitkering en wat verandert er per 1 januari? Plus vijf dingen voor een goede start van 2028.", u:"Wie betaalt vuurwerkschade, wat doet u met uw eindejaarsuitkering en wat verandert er per 1 januari? Plus vijf dingen voor een goede start van 2028." },
    intro:{ je:["Hoi,","December: de maand van gezelligheid, de eindejaarsuitkering en de jaarwisseling. In deze nieuwsbrief vind je vijf dingen voor een goede start van 2028, en lees je wie vuurwerkschade betaalt, wat je slim met een eindejaarsuitkering doet, wat er per 1 januari verandert en hoe je goede voornemens voor je geldzaken volhoudt."],
            u:["Beste lezer,","December: de maand van gezelligheid, de eindejaarsuitkering en de jaarwisseling. In deze nieuwsbrief vindt u vijf dingen voor een goede start van 2028, en leest u wie vuurwerkschade betaalt, wat u slim met een eindejaarsuitkering doet, wat er per 1 januari verandert en hoe u goede voornemens voor uw geldzaken volhoudt."] },
    lijstKop:"Vijf dingen voor een goede start van 2028",
    lijst:{ je:["**Vuurwerk.** Zet je auto zo mogelijk binnen en plak de brievenbus dicht. Kijk of je autoverzekering vuurwerkschade dekt.", "**Nieuwe zorgpolis.** Ben je overgestapt? Controleer je nieuwe polis en zorgpas zodra die binnenkomen.", "**Toeslagen.** Verandert je inkomen of je gezinssituatie? Geef het op tijd door aan Dienst Toeslagen.", "**Voorlopige aanslag.** Controleer je voorlopige aanslag voor het nieuwe jaar, bijvoorbeeld voor je hypotheekrenteaftrek.", "**Jaaroverzicht.** Zet je vaste lasten, verzekeringen en spaardoelen op een rij en plan een vast moment om ze door te lopen."],
      u:["**Vuurwerk.** Zet uw auto zo mogelijk binnen en plak de brievenbus dicht. Kijk of uw autoverzekering vuurwerkschade dekt.", "**Nieuwe zorgpolis.** Bent u overgestapt? Controleer uw nieuwe polis en zorgpas zodra die binnenkomen.", "**Toeslagen.** Verandert uw inkomen of uw gezinssituatie? Geef het op tijd door aan Dienst Toeslagen.", "**Voorlopige aanslag.** Controleer uw voorlopige aanslag voor het nieuwe jaar, bijvoorbeeld voor uw hypotheekrenteaftrek.", "**Jaaroverzicht.** Zet uw vaste lasten, verzekeringen en spaardoelen op een rij en plan een vast moment om ze door te lopen."] },
    slot:{ je:"Fijne feestdagen en een gezond en voorspoedig 2028 gewenst!", u:"Wij wensen u fijne feestdagen en een gezond en voorspoedig 2028." },
    post:{ je:"Het jaar zit erop. In onze decembernieuwsbrief: wie vuurwerkschade betaalt, wat je met je eindejaarsuitkering doet en vijf dingen voor een goede start van 2028.",
           u:"Het jaar zit erop. In onze decembernieuwsbrief: wie vuurwerkschade betaalt, wat u met uw eindejaarsuitkering doet en vijf zaken voor een goede start van 2028." } } };
  const ed = () => EDITIES[ab.editie] || null;
  const vk = () => u() ? "u" : "je";
  const md = t => esc(t).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>");
  const aankondiging = l => { const e=ed(); let lijst = l.map(a=>`• ${a.t}`).join("\n");
    if(e) return `${e.post[vk()]}\n\nOok in deze editie:\n${lijst}\n\n${u()?"Nog geen abonnee? Meld u aan via":"Nog niet aangemeld? Dat kan via"} ${link()}.\n\n${kn()}`;
    return u()
      ? `Onze nieuwe nieuwsbrief is verschenen. Dit keer onder meer:\n\n${lijst}\n\nNog geen abonnee? Meld u aan via ${link()}.\n\n${kn()}`
      : `Onze nieuwe nieuwsbrief staat klaar. Dit keer onder andere:\n\n${lijst}\n\nNog niet aangemeld? Dat kan via ${link()}.\n\n${kn()}`; };
  const nbTekst = l => { const e=ed(); return (e ? `${e.intro[vk()].join("\n\n")}\n\n${e.lijstKop.toUpperCase()}\n${e.lijst[vk()].map(x=>"• "+x.replace(/\*\*/g,"")).join("\n")}\n\n` : `${u()?"Beste lezer,":"Hoi,"}\n\n${u()?"In deze nieuwsbrief leest u":"In deze nieuwsbrief lees je"} meer over:\n\n`) + l.map(a=>`${a.t.toUpperCase()}\n${a.intro}\n${u()?"Lees verder":"Lees verder"}: ${link()}`).join("\n\n") + `\n\n${e?e.slot[vk()]+"\n\n":""}${cta()}\n\nAlgemene informatie, stand van zaken december 2026. Geen persoonlijk advies.`; };
  const nbHtml = l => { const e=ed(); return `${e?`<div style="display:none;max-height:0;overflow:hidden">${esc(e.preheader[vk()])}</div>`:""}<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4"><tr><td align="center" style="padding:20px 10px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#222222">
<tr><td style="padding:24px 28px 8px;font-size:20px;font-weight:bold">${esc(kn())}</td></tr>
${e ? `<tr><td style="padding:0 28px 8px;font-size:15px;line-height:1.5">${e.intro[vk()].map(x=>`<p style="margin:0 0 10px">${esc(x)}</p>`).join("")}</td></tr>
<tr><td style="padding:4px 28px 16px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f3ea"><tr><td style="padding:16px 18px">
<h2 style="margin:0 0 8px;font-size:18px;line-height:1.3">${esc(e.lijstKop)}</h2>
<ul style="margin:0;padding-left:20px;font-size:15px;line-height:1.5">${e.lijst[vk()].map(x=>`<li style="margin:0 0 6px">${md(x)}</li>`).join("")}</ul></td></tr></table></td></tr>` : `<tr><td style="padding:0 28px 8px;font-size:15px;line-height:1.5">${u()?"Beste lezer, in deze nieuwsbrief leest u meer over de volgende onderwerpen.":"Hoi, in deze nieuwsbrief lees je meer over de volgende onderwerpen."}</td></tr>`}
` + l.map(a=>`<tr><td style="padding:16px 28px;border-top:1px solid #e5e5e5">
<p style="margin:0 0 4px;font-size:12px;text-transform:uppercase;color:#777777">${esc(a.thema)}</p>
<h2 style="margin:0 0 8px;font-size:18px;line-height:1.3">${esc(a.t)}</h2>
<p style="margin:0 0 10px;font-size:15px;line-height:1.5">${esc(a.intro)}</p>
<a href="${esc(link())}" style="font-size:15px;font-weight:bold;color:#0b5cad">Lees verder &rarr;</a></td></tr>`).join("\n") + `
<tr><td style="padding:18px 28px;border-top:1px solid #e5e5e5;font-size:15px;line-height:1.5">${e?`<p style="margin:0 0 10px;font-weight:bold">${esc(e.slot[vk()])}</p>`:""}${esc(cta())}</td></tr>
<tr><td style="padding:0 28px 24px;font-size:12px;color:#777777">Algemene informatie, stand van zaken december 2026. Geen persoonlijk advies.</td></tr>
</table></td></tr></table>`; };
  const edKnoppen = huidig => Object.entries(EDITIES).filter(([k])=>k!==huidig).map(([k,e])=>`<button class="btn btn-y btn-sm" data-ed="${k}">Kant-en-klaar: ${esc(e.naam.toLowerCase())}</button>`).join("");
  const kies = k => { ab.editie=k; ab.sel=[...EDITIES[k].sel]; ab.thema="Alle"; $$("#ab-f [data-th]").forEach(x=>{x.classList.toggle("btn-k",x.dataset.th==="Alle");x.classList.toggle("btn-o",x.dataset.th!=="Alle");}); draw(); $("#ab-nb").scrollIntoView({behavior:"smooth"}); };
  const nb = () => { const l = gekozen(), el = $("#ab-nb");
    if(!l.length){ el.innerHTML = `<h2>Nieuwsbrief en social posts</h2><p class="hint" style="margin:0">Vink bij de artikelen hieronder <b>In nieuwsbrief</b> aan (3 tot 5 werkt goed). Dan maak je hier in één keer de nieuwsbrief, een aankondigingspost en social posts per kanaal.</p><div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">${edKnoppen(null)}</div>`; $$("[data-ed]",el).forEach(b=>b.onclick=()=>kies(b.dataset.ed)); return; }
    const blok = (titel, key, tekst) => `<div style="border:1px solid var(--line,#ddd);padding:10px 12px;margin:8px 0"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap"><b style="font-size:.9rem">${esc(titel)}</b><button class="btn btn-o btn-sm" data-nb="${key}">Kopieer</button></div><pre style="white-space:pre-wrap;font:inherit;font-size:.85rem;margin:8px 0 0;max-height:220px;overflow:auto" tabindex="0" aria-label="${titel}">${esc(tekst)}</pre></div>`;
    const T = {}; let socialHtml = ""; const e = ed();
    if(e){ T.ond = e.onderwerp[vk()]; T.pre = e.preheader[vk()]; }
    T.html = nbHtml(l); T.txt = nbTekst(l); T.aank = aankondiging(l);
    l.forEach((a,i)=>{ const sp = socials(a); socialHtml += `<details ${i===0?"open":""} style="margin:6px 0"><summary style="cursor:pointer;font-weight:700">${esc(a.t)}</summary>` + Object.entries(sp).map(([k,v])=>{ T[`${k}-${i}`]=v; return blok(k, `${k}-${i}`, v); }).join("") + `</details>`; });
    el.innerHTML = `<h2>Nieuwsbrief en social posts <span class="badge cat">${l.length} artikel${l.length>1?"en":""}</span>${e?` <span class="badge cat">Editie ${esc(e.naam)}</span>`:""}</h2>
      ${e?`<p class="hint">Kant-en-klare editie met intro, checklist ‘${esc(e.lijstKop)}’ en een selectie passende artikelen. Vink gerust artikelen aan of uit.</p>${blok("Onderwerpregel","ond",T.ond)}${blok("Preheader (voorbeeldtekst in de inbox)","pre",T.pre)}`:""}
      <p class="hint">Volgorde = volgorde van aanvinken. Vul hierboven je website in; vervang daarna <b>[link naar artikel]</b> door de link naar het artikel op je eigen site.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 10px"><button class="btn btn-k btn-sm" data-nb="html">Kopieer nieuwsbrief (HTML)</button><button class="btn btn-o btn-sm" data-nb="txt">Kopieer nieuwsbrief (tekst)</button><button class="btn btn-o btn-sm" id="ab-nb-voorbeeld">Voorbeeld</button><button class="btn btn-o btn-sm" id="ab-nb-leeg">Selectie wissen</button>${edKnoppen(ab.editie)}</div>
      ${blok("Aankondigingspost: nieuwe nieuwsbrief (LinkedIn/Facebook)", "aank", T.aank)}
      <h3 style="margin:14px 0 4px">Social posts per artikel</h3>${socialHtml}
      <p class="hint" style="margin-top:8px">Instagram toont geen klikbare links in posts; zet de link in je bio. Plaats posts gespreid, bijvoorbeeld één per werkdag na verzending van de nieuwsbrief.</p>`;
    $$("[data-nb]",el).forEach(b=>b.onclick=async()=>toast(await copyText(T[b.dataset.nb])?"Gekopieerd":"Kopiëren lukte niet"));
    $("#ab-nb-leeg").onclick=()=>{ ab.sel=[]; ab.editie=null; draw(); };
    $$("[data-ed]",el).forEach(b=>b.onclick=()=>kies(b.dataset.ed));
    $("#ab-nb-voorbeeld").onclick=()=>{ const w=window.open("","_blank"); if(!w){ toast("Pop-up geblokkeerd"); return; } w.document.write(`<!doctype html><meta charset="utf-8"><title>Voorbeeld nieuwsbrief</title><body style="margin:0">${T.html}</body>`); w.document.close(); };
  };
  [["ab-k","kantoor"],["ab-t","tel"],["ab-w","web"]].forEach(([id,k])=>$("#"+id).addEventListener("input",e=>{ ab[k]=e.target.value; draw(); }));
  $("#ab-f").addEventListener("click", e=>{ const b=e.target.closest("[data-th]"); if(!b) return; ab.thema=b.dataset.th; $$("#ab-f [data-th]").forEach(x=>{x.classList.toggle("btn-k",x===b);x.classList.toggle("btn-o",x!==b);}); draw(); });
  $$("[data-vorm]").forEach(b=>b.onclick=()=>{ ab.vorm=b.dataset.vorm; $$("[data-vorm]").forEach(x=>{x.classList.toggle("btn-k",x===b);x.classList.toggle("btn-o",x!==b);}); draw(); });
  draw();
}
