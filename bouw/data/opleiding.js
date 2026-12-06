/* Opleiding Basis Hypotheekmarkt. Cijfers gecontroleerd per december 2026; bronnen staan in de modules. */
const OPL_BHM_MODULES = [
{ id:"inhoud", titel:"Welkom: zo werkt deze opleiding", min:5,
  html:`<p>Deze opleiding geeft je in ongeveer vier uur een stevige basis in de Nederlandse hypotheekmarkt. Je leert hoe het hypotheekrecht werkt, wie de spelers zijn, welke regels en toezichthouders de markt sturen en wat er bij een geldverstrekker gebeurt van eerste gesprek tot en met bijzonder beheer. Daarna gaan we in op de producten en op de risico's die een geldverstrekker moet beheersen.</p>
<h3>Voor wie</h3>
<p>Nieuwe collega's in de binnendienst, mid- en backoffice, en iedereen in marketing, sales of IT die met hypotheken te maken heeft. Voorkennis is niet nodig.</p>
<h3>Zo werkt het</h3>
<ul><li>Elke module begint met leerdoelen en eindigt met de belangrijkste begrippen en een toetsvraag.</li>
<li>Je kunt in elke volgorde werken; links zie je welke modules je al hebt bekeken.</li>
<li>Rond af met de kennistoets. Bij 70% of meer goed print je een bewijs van deelname.</li>
<li>Er wordt niets opgeslagen: sluit je de pagina, dan begin je opnieuw.</li></ul>
<h3>De vijf blokken</h3>
<div class="opl-grid">
<div><b>A. Fundament</b>Juridische basis, de hypotheekketen, de ECB en het bankentoezicht</div>
<div><b>B. Het product</b>Bouwstenen, aflosvormen, kopen vóór verkopen en eerder aflossen</div>
<div><b>C. Zekerheid</b>Nationale Hypotheek Garantie en kredietregistratie</div>
<div><b>D. Het proces</b>Van eerste gesprek tot beheer, en hulp als betalen niet meer lukt</div>
<div><b>E. Risico</b>Risico’s van een geldverstrekker, leennormen, krediet- en renterisico</div>
</div>
<div class="afm"><b>Let op:</b> dit is algemene kennis, geen Wft-diploma en geen erkende PE-activiteit. Wie adviseert of bemiddelt in hypothecair krediet, moet zelf voldoen aan de vakbekwaamheidseisen van de Wft.</div>` },

{ id:"hypotheekrecht", titel:"Wat is een hypotheek juridisch?", min:12,
  doelen:["uitleggen wat een hypotheekrecht juridisch is","het verschil tussen de lening en het zekerheidsrecht benoemen","beschrijven hoe een hypotheek wordt gevestigd en wat parate executie inhoudt"],
  html:`<p>In de praktijk zeggen we “hypotheek” als we de lening bedoelen. Juridisch zijn het twee dingen: de <b>geldlening</b> (een overeenkomst tussen klant en geldverstrekker) en het <b>hypotheekrecht</b>, een zekerheidsrecht op de woning. Het hypotheekrecht geeft de geldverstrekker het recht om de woning te laten verkopen als de klant niet meer betaalt, en om zich met voorrang uit de opbrengst te laten betalen.</p>
<h3>Wettelijke basis</h3>
<p>Het hypotheekrecht staat in Boek 3 van het Burgerlijk Wetboek. Artikel 3:227 BW omschrijft pand en hypotheek als beperkte rechten die strekken om een vordering bij voorrang te verhalen. Hypotheek wordt gevestigd op <b>registergoederen</b>, zoals een woning of een appartementsrecht (art. 3:260 BW).</p>
<h3>Rollen</h3>
<ul><li><b>Hypotheekgever:</b> de eigenaar van de woning, die het recht verleent (de klant).</li>
<li><b>Hypotheeknemer:</b> de geldverstrekker, die het recht krijgt.</li></ul>
<h3>Vestiging</h3>
<p>Een hypotheekrecht ontstaat pas met een <b>notariële akte</b> die wordt ingeschreven in de openbare registers van het <b>Kadaster</b>. Daarom gaat een klant bij aankoop meestal twee keer langs de notaris op hetzelfde moment: voor de leveringsakte (eigendom) en voor de hypotheekakte.</p>
<h3>Kenmerken</h3>
<ul><li><b>Afhankelijk en accessoir:</b> het hypotheekrecht bestaat alleen zolang er een vordering is. Is de lening volledig afgelost, dan vervalt het recht; de doorhaling in het Kadaster volgt via de notaris.</li>
<li><b>Zaaksgevolg:</b> het recht blijft op de woning rusten, ook als de woning wordt verkocht zonder de lening af te lossen.</li>
<li><b>Voorrang:</b> de hypotheeknemer gaat voor op gewone schuldeisers. Er kunnen meerdere hypotheken op één woning rusten; de eerste in rang wordt eerst betaald.</li>
<li><b>Bankhypotheek:</b> de meeste geldverstrekkers laten een hypotheek vestigen voor “alles wat de klant nu of later verschuldigd is”. Een latere verhoging kan dan soms zonder nieuwe akte, mits binnen het ingeschreven bedrag.</li></ul>
<h3>Parate executie</h3>
<p>Betaalt de klant niet, dan mag de eerste hypotheeknemer de woning laten verkopen zonder eerst naar de rechter te gaan: het <b>recht van parate executie</b> (art. 3:268 BW). Dat gebeurt via een openbare veiling bij de notaris. Een <b>onderhandse verkoop</b> kan ook, maar alleen met toestemming van de voorzieningenrechter (art. 3:268 lid 2 BW). In de praktijk is executie het laatste redmiddel; geldverstrekkers proberen eerst samen met de klant tot een oplossing of vrijwillige verkoop te komen (zie module Als betalen niet meer lukt).</p>
<div class="vb"><b>Voorbeeld:</b> Sanne koopt een appartement van € 360.000 en leent € 340.000. Bij de notaris worden de leveringsakte en de hypotheekakte getekend. De hypotheekakte vermeldt een inschrijving van € 400.000, zodat een latere verhoging voor verduurzaming eenvoudiger is.</div>` ,
  begrippen:[["Hypotheekrecht","Zekerheidsrecht op een registergoed waarmee de geldverstrekker zich bij voorrang kan verhalen."],["Hypotheekakte","Notariële akte waarmee het hypotheekrecht wordt gevestigd; ingeschreven in het Kadaster."],["Parate executie","Recht van de eerste hypotheeknemer om het onderpand zonder rechterlijk vonnis te laten verkopen (art. 3:268 BW)."],["Bankhypotheek","Hypotheek als zekerheid voor alle huidige en toekomstige schulden aan dezelfde geldverstrekker."],["Inschrijving","Het bedrag waarvoor het hypotheekrecht in het Kadaster staat; kan hoger zijn dan de lening."]],
  check:{ v:"Wanneer ontstaat een hypotheekrecht?", o:["Bij het tekenen van de offerte","Bij inschrijving van de notariële hypotheekakte in de openbare registers","Bij de eerste maandbetaling","Bij goedkeuring door de mid office"], g:1, u:"Het hypotheekrecht ontstaat door een notariële akte die wordt ingeschreven in de openbare registers van het Kadaster." } },

{ id:"ketenpartijen", titel:"Partijen in de hypotheekketen: wie doet wat", min:12,
  doelen:["de belangrijkste partijen in de hypotheekketen benoemen","per partij de rol in het proces uitleggen","het verschil tussen geldverstrekker, servicer en adviseur beschrijven"],
  html:`<p>Een hypotheek komt tot stand in een keten van partijen. Wie die keten kent, begrijpt waar vertraging, kosten en risico's ontstaan.</p>
<h3>Klant en adviseur</h3>
<ul><li><b>Consument:</b> koper, oversluiter of eigenaar die zijn woning wil verduurzamen of verbouwen.</li>
<li><b>Hypotheekadviseur of bemiddelaar:</b> adviseert en bemiddelt; heeft een Wft-vergunning van de AFM of werkt onder de vergunning van een organisatie. Kan onafhankelijk zijn, gebonden aan één of enkele geldverstrekkers, of in loondienst van een bank. Veel adviseurs werken via een <b>serviceprovider</b> of franchiseformule die toegang geeft tot geldverstrekkers en software.</li>
<li><b>Execution only:</b> de klant sluit zonder advies af. Dat mag, maar de geldverstrekker of bemiddelaar moet de klant wel waarschuwen voor de risico's en een kennis- en ervaringstoets afnemen.</li></ul>
<h3>Geldverstrekkers</h3>
<div class="opl-grid">
<div><b>Banken</b>De grootbanken en kleinere banken; financieren vooral met spaargeld en obligaties.</div>
<div><b>Verzekeraars</b>Beleggen premiegeld van verzekerden langdurig, vaak in hypotheken met lange rentevaste periodes.</div>
<div><b>Pensioenfondsen en hypotheekfondsen</b>Beleggen via een fonds of label in Nederlandse hypotheken; laten de uitvoering vaak doen door een regiepartij.</div>
<div><b>Regiepartijen en labels</b>Merknaam richting de markt; het geld komt van beleggers op de achtergrond.</div></div>
<h3>Uitvoerders en ondersteuners</h3>
<ul><li><b>Servicers (volmachtpartijen):</b> voeren acceptatie en beheer uit voor geldverstrekkers die dat niet zelf doen, met name voor fondsen en verzekeraars.</li>
<li><b>Notaris:</b> stelt de leverings- en hypotheekakte op, beheert het geld op de kwaliteitsrekening en zorgt voor inschrijving in het Kadaster.</li>
<li><b>Taxateur:</b> stelt de marktwaarde vast. Taxateurs staan ingeschreven in een register (zoals het NRVT) en het rapport wordt gevalideerd door een validatie-instituut voordat de geldverstrekker het accepteert.</li>
<li><b>Kadaster:</b> houdt de openbare registers bij met eigendom en hypotheken.</li>
<li><b>BKR:</b> registreert kredieten en betalingsachterstanden (module Kredietregistratie).</li>
<li><b>NHG:</b> de Stichting Waarborgfonds Eigen Woningen staat borg voor hypotheken met Nationale Hypotheek Garantie (module Zekerheid met NHG).</li>
<li><b>HDN:</b> het standaard berichtenverkeer tussen adviseurs en geldverstrekkers (aanvragen, offertes, statussen).</li></ul>
<h3>Regelgevers en toezichthouders</h3>
<ul><li><b>Wetgever:</b> de Wet op het financieel toezicht (Wft) en de Regeling hypothecair krediet, met de jaarlijkse leennormen op advies van het Nibud.</li>
<li><b>AFM:</b> toezicht op gedrag: zorgvuldige advisering, informatie aan de klant, provisieverbod, verantwoorde kredietverlening.</li>
<li><b>DNB:</b> toezicht op de soliditeit van kleinere banken, verzekeraars en pensioenfondsen; macroprudentieel beleid voor de hele sector.</li>
<li><b>ECB:</b> monetair beleid en, via het SSM, direct toezicht op de grote banken (modules Rol van de ECB en Toezicht op banken).</li>
<li><b>Kifid:</b> behandelt klachten van consumenten over financiële dienstverleners.</li></ul>
<div class="afm"><b>Provisieverbod:</b> sinds 2013 mag een adviseur geen provisie van de geldverstrekker ontvangen voor hypotheekadvies. De klant betaalt de adviseur rechtstreeks (fee). Zo blijft het advies onafhankelijk van de beloning.</div>`,
  begrippen:[["Geldverstrekker","Partij die het geld leent en hypotheeknemer wordt."],["Servicer","Uitvoerder van acceptatie en beheer namens een geldverstrekker."],["Serviceprovider","Organisatie die adviseurs toegang geeft tot geldverstrekkers, software en ondersteuning."],["Execution only","Afsluiten zonder advies; met waarschuwing en kennis- en ervaringstoets."],["Kwaliteitsrekening","Derdengeldrekening van de notaris waarop het geld bij de overdracht staat."]],
  check:{ v:"Welke partij voert namens een pensioenfonds de acceptatie en het beheer van hypotheken uit?", o:["De AFM","Een servicer of volmachtpartij","Het Kadaster","Het BKR"], g:1, u:"Fondsen en verzekeraars besteden de uitvoering vaak uit aan een servicer die acceptatie en beheer doet." } },

{ id:"ecb", titel:"Van rentebesluit tot maandlast: de rol van de ECB", min:12,
  doelen:["uitleggen hoe het ECB-rentebeleid doorwerkt in de hypotheekrente","het verschil tussen korte en lange rente benoemen","de rol van de ECB als toezichthouder kort beschrijven"],
  html:`<p>De Europese Centrale Bank (ECB) bepaalt het monetaire beleid voor de eurozone. Haar doel is prijsstabiliteit: een inflatie van 2% op middellange termijn. De rentebesluiten van de ECB werken via de geld- en kapitaalmarkt door in de hypotheekrente in Nederland.</p>
<h3>De beleidsrentes</h3>
<div class="tabel"><table><tr><th>Rente</th><th>Stand na besluit 29 oktober 2026</th></tr>
<tr><td>Depositorente</td><td>2,50%</td></tr><tr><td>Basisherfinancieringsrente</td><td>2,65%</td></tr><tr><td>Marginale beleningsrente</td><td>2,90%</td></tr></table></div>
<p>De ECB verhoogde de rente in september 2026 met 0,25 procentpunt en hield haar in oktober gelijk. De depositorente is in de praktijk het sturende tarief.</p>
<h3>Van ECB-rente naar hypotheekrente</h3>
<ol class="flow"><li>ECB-besluit</li><li>Geldmarkt (€STR, Euribor)</li><li>Swaprentes per looptijd</li><li>Financieringskosten geldverstrekker</li><li>Hypotheekrente</li></ol>
<ul><li><b>Variabele en korte rentes</b> volgen de beleidsrente vrij direct.</li>
<li><b>Lange rentevaste periodes</b> volgen vooral de <b>swaprente</b> voor die looptijd. Daarin zitten verwachtingen over toekomstige ECB-besluiten en inflatie. Daarom kan de 10-jaarsrente al stijgen of dalen voordat de ECB iets doet.</li>
<li>De geldverstrekker telt daar een <b>opslag</b> bij op voor financiering, risico, kosten, kapitaal en marge. Concurrentie tussen aanbieders bepaalt hoeveel van een renteverandering de klant terugziet.</li></ul>
<h3>Andere kanalen</h3>
<ul><li><b>Opkoopprogramma's:</b> door obligaties te kopen of af te bouwen beïnvloedt de ECB de lange rente en de prijs van covered bonds.</li>
<li><b>Bankentoezicht:</b> de ECB houdt via het SSM direct toezicht op de grote Nederlandse banken (module Toezicht op banken). Strengere eisen aan kapitaal of kredietverlening werken door in prijs en acceptatie.</li></ul>
<div class="vb"><b>Praktijk:</b> het Nibud ging in zijn advies voor 2027 uit van een hypotheekrente die in 2026 ongeveer 0,5 procentpunt is gestegen. Een hogere rente betekent bij gelijk inkomen minder leenruimte, omdat de financieringslastpercentages oplopen met de rente.</div>
<p class="bron">Bron: ECB, persberichten monetair beleid 10 september en 29 oktober 2026.</p>`,
  begrippen:[["Depositorente","Rente die banken krijgen op geld dat ze bij de ECB stallen; het belangrijkste beleidsinstrument."],["Swaprente","Marktrente voor een vaste looptijd; basis voor de prijs van rentevaste hypotheken."],["Opslag","Deel van de hypotheekrente bovenop de financieringskosten: risico, kosten, kapitaal en marge."],["Monetaire transmissie","De manier waarop rentebesluiten doorwerken in de economie."]],
  check:{ v:"Welke rente bepaalt vooral de prijs van een hypotheek met 10 jaar rentevast?", o:["De depositorente van vandaag","De 10-jaars swaprente en de financieringskosten van de geldverstrekker","De spaarrente","De wettelijke rente"], g:1, u:"Lange rentevaste periodes volgen vooral de lange marktrente (swaprente), die verwachtingen over toekomstig ECB-beleid en inflatie bevat." } },

{ id:"srep", titel:"Toezicht op banken: SSM, SREP en EBA", min:14,
  doelen:["de afkortingen SSM, SREP en EBA uitleggen","beschrijven hoe SREP leidt tot kapitaaleisen","de link leggen tussen toezicht en het hypotheekbeleid van een bank"],
  html:`<p>Sinds november 2014 is er Europees bankentoezicht. Het <b>Single Supervisory Mechanism (SSM)</b> is de samenwerking tussen de ECB en de nationale toezichthouders, zoals DNB.</p>
<h3>Wie houdt toezicht op wie</h3>
<ul><li><b>Significante banken</b> staan onder direct toezicht van de ECB, uitgevoerd door gezamenlijke teams (JST's) van ECB en DNB. In Nederland zijn dat ABN AMRO (inclusief NIBC), ASN Bank (voorheen de Volksbank), BNG Bank, ING, NWB Bank, Rabobank en RBS Holdings.</li>
<li><b>Minder significante banken</b> staan onder toezicht van DNB, volgens de Europese methodiek.</li>
<li>Verzekeraars en pensioenfondsen vallen onder DNB. Gedragstoezicht ligt altijd bij de AFM.</li></ul>
<h3>SREP</h3>
<p>Het <b>Supervisory Review and Evaluation Process</b> is de jaarlijkse beoordeling van iedere bank. De toezichthouder kijkt naar vier elementen:</p>
<div class="opl-grid"><div><b>Bedrijfsmodel</b>Is het verdienmodel houdbaar?</div><div><b>Governance en risicobeheer</b>Zijn bestuur, controles en risicocultuur op orde?</div><div><b>Kapitaalrisico's</b>Krediet-, markt-, operationeel en renterisico.</div><div><b>Liquiditeit en funding</b>Kan de bank aan haar verplichtingen voldoen?</div></div>
<p>De uitkomst is een score plus maatregelen. De belangrijkste is de <b>pijler 2-vereiste (P2R)</b>: bindend extra kapitaal bovenop het wettelijke minimum (pijler 1). Daarnaast geeft de toezichthouder een <b>pijler 2-richtsnoer (P2G)</b>: een verwachting voor een extra buffer voor stressscenario's.</p>
<h3>EBA</h3>
<p>De <b>European Banking Authority</b> maakt gezamenlijke regels en richtsnoeren voor alle Europese banken. Voor hypotheken zijn de <b>Guidelines on loan origination and monitoring</b> (EBA/GL/2020/06) belangrijk. Ze gelden sinds 30 juni 2021 en vragen onder meer om:</p>
<ul><li>een gedegen beoordeling van de kredietwaardigheid, op basis van geverifieerde gegevens;</li>
<li>een onafhankelijke, deskundige waardering van het onderpand;</li>
<li>aandacht voor ESG- en klimaatrisico's;</li>
<li>een prijsstelling die alle kosten en risico's dekt;</li>
<li>doorlopende monitoring van de leningen en het onderpand.</li></ul>
<h3>Toezichtsprioriteiten</h3>
<p>Elk jaar publiceert ECB-Bankentoezicht de prioriteiten voor de komende drie jaar, gebaseerd op de risicobeoordeling en de SREP-uitkomsten. Voor 2027-2029 (gepubliceerd op 19 november 2026) zijn dat er twee:</p>
<ol><li><b>Financiële weerbaarheid tegen geopolitieke risico's en macrofinanciële schokken:</b> verantwoorde risico's en gezonde kredietnormen (met gerichte reviews van de kredietwaardigheidstoets bij woninghypotheken en van blootstellingen aan niet-bancaire financiële instellingen), voldoende kapitaal en een consistente invoering van CRR III, en beheersing van klimaat- en natuurrisico's, met meer nadruk op fysieke risico's zoals water.</li>
<li><b>Operationele weerbaarheid en sterke ICT:</b> weerbaarheid tegen technologierisico's (ICT-beveiliging, derde partijen en cloud, DORA, AI-strategie en -governance, voorbereiding op quantumcomputers) en betrouwbare risicorapportage en informatiesystemen.</li></ol>
<p>De ECB stelt dat hypotheekportefeuilles weerbaar zijn gebleken, maar kijkt wel scherp naar acceptatie, prijsstelling en onderpandwaardering.</p>
<p class="bron">Bronnen: ECB-lijst van significante instellingen (1 september 2026), EBA/GL/2020/06, ECB-Bankentoezicht, Toezichtsprioriteiten 2026-2028 en 2027-2029.</p>`,
  begrippen:[["SSM","Single Supervisory Mechanism: Europees bankentoezicht door ECB en nationale toezichthouders."],["SREP","Supervisory Review and Evaluation Process: jaarlijkse beoordeling van een bank."],["P2R / P2G","Pijler 2-vereiste (bindend) en pijler 2-richtsnoer (verwachting) bovenop de minimumkapitaaleis."],["EBA","European Banking Authority: maakt Europese regels en richtsnoeren voor banken."],["LOM","EBA-richtsnoeren voor kredietverlening en -monitoring (Loan Origination and Monitoring)."]],
  check:{ v:"Wat is het directe gevolg van een zwakke SREP-score voor een bank?", o:["Een lagere hypotheekrente","Een hogere pijler 2-kapitaaleis of extra maatregelen","Geen toezicht meer door DNB","Automatische NHG op alle leningen"], g:1, u:"De SREP-uitkomst bepaalt onder meer de pijler 2-kapitaaleis. Een zwakke score betekent meer kapitaal of maatregelen, wat ook de prijs en het beleid voor hypotheken kan raken." } },

{ id:"producten", titel:"De bouwstenen van een hypotheek", min:10,
  doelen:["de bouwstenen van een hypotheekproduct benoemen","rentevormen en rentevaste periodes uitleggen","de belangrijkste productvoorwaarden herkennen"],
  html:`<p>Een hypotheekproduct bestaat uit een aantal bouwstenen. Wie die kent, kan elk product van elke geldverstrekker plaatsen.</p>
<h3>Bouwstenen</h3>
<div class="opl-grid">
<div><b>Hoofdsom</b>Het geleende bedrag, vaak verdeeld over leningdelen.</div>
<div><b>Aflosvorm</b>Annuïteit, lineair, aflossingsvrij of een oudere vorm (module Aflosvormen en fiscale regels).</div>
<div><b>Looptijd</b>Meestal 30 jaar; voor fiscale aftrek maximaal 360 maanden.</div>
<div><b>Rente</b>Variabel of vast voor een periode.</div>
<div><b>Risicoklasse</b>Rente-opslag afhankelijk van de verhouding lening/woningwaarde (LTV) of NHG.</div>
<div><b>Voorwaarden</b>Boetevrij aflossen, meeneemregeling, verhuisregeling, rentebedenktijd, bouwdepot.</div></div>
<h3>Rente</h3>
<ul><li><b>Variabele rente:</b> kan maandelijks wijzigen; lager instaprisico, maar onzekere lasten.</li>
<li><b>Rentevaste periode:</b> van 1 tot 30 jaar vast. Hoe langer vast, hoe meer zekerheid en meestal hoe hoger de rente.</li>
<li><b>Rentebedenktijd:</b> zakt de rente tijdens de bouw- of aankoopperiode, dan krijgt de klant onder voorwaarden de lagere rente.</li>
<li><b>Rentemiddeling:</b> tussentijds een nieuwe rente afspreken waarbij de vergoeding voor vervroegde aflossing wordt verwerkt in de nieuwe rente.</li>
<li><b>Duurzaamheidskorting:</b> sommige geldverstrekkers geven korting bij een goed energielabel.</li></ul>
<h3>Andere producten</h3>
<ul><li><b>Overbruggingshypotheek</b> en <b>bankgarantie</b> (module Kopen vóór verkopen).</li>
<li><b>Starterslening:</b> aanvullende lening via een gemeente of provincie (SVn).</li>
<li><b>Verzilverhypotheek:</b> voor senioren, om overwaarde te gebruiken zonder te verhuizen.</li>
<li><b>Verhuurhypotheek:</b> voor een woning die wordt verhuurd; valt niet onder de regels voor de eigen woning.</li></ul>`,
  begrippen:[["Leningdeel","Deel van de hypotheek met eigen aflosvorm en rente."],["LTV","Loan to value: lening gedeeld door marktwaarde."],["Risico-opslag","Renteverhoging die afhangt van de LTV."],["Rentemiddeling","Boeterente verwerken in een nieuwe, gemiddelde rente."],["Meeneemregeling","Bestaande lening en rente meenemen naar een nieuwe woning."]],
  check:{ v:"Wat gebeurt er meestal met de rente als de verhouding lening/woningwaarde (LTV) daalt?", o:["De rente stijgt","De rente kan dalen omdat het risico voor de geldverstrekker lager is","De rente blijft altijd gelijk","De hypotheek moet worden afgelost"], g:1, u:"Een lagere LTV betekent een lagere risicoklasse en dus vaak een lagere rente." } },

{ id:"hypotheekvormen", titel:"Aflosvormen en fiscale regels", min:14,
  doelen:["annuïteit, lineair en aflossingsvrij vergelijken","de fiscale aflossingseis sinds 2013 uitleggen","de oudere kapitaalverzekeringsvormen herkennen"],
  html:`<p>De hypotheekvorm bepaalt hoe de lening wordt afgelost. Sinds 2013 hangt de fiscale aftrek van de rente direct samen met de vorm.</p>
<h3>De huidige vormen</h3>
<div class="tabel"><table><tr><th>Vorm</th><th>Aflossing</th><th>Bruto maandlast</th><th>Renteaftrek nieuwe lening</th></tr>
<tr><td>Annuïteit</td><td>Laag in het begin, stijgt elke maand</td><td>Gelijk gedurende de rentevaste periode</td><td>Ja, max. 30 jaar</td></tr>
<tr><td>Lineair</td><td>Elke maand hetzelfde bedrag</td><td>Hoog in het begin, daalt</td><td>Ja, max. 30 jaar</td></tr>
<tr><td>Aflossingsvrij</td><td>Geen; hele schuld aan het eind</td><td>Alleen rente</td><td>Nee (behalve overgangsrecht)</td></tr></table></div>
<div class="vb"><b>Rekenvoorbeeld</b> (€ 300.000, 30 jaar, 4% rente): annuïteit ongeveer € 1.432 bruto per maand, gelijk gedurende de rentevaste periode. Lineair begint op € 1.833 (€ 833 aflossing + € 1.000 rente) en daalt elke maand. Over de hele looptijd betaal je bij lineair ongeveer € 180.500 rente, bij annuïteit ongeveer € 215.600.</div>
<h3>Fiscaal kader</h3>
<ul><li><b>Aflossingseis:</b> voor leningen vanaf 1 januari 2013 is de rente alleen aftrekbaar als de lening in maximaal 30 jaar minimaal annuïtair wordt afgelost.</li>
<li><b>Overgangsrecht:</b> leningen die op 31 december 2012 al bestonden, behouden onder voorwaarden de aftrek, ook als ze aflossingsvrij zijn.</li>
<li><b>Aftrektarief:</b> de rente is aftrekbaar tegen maximaal 37,56% in 2026; voor 2027 is 38,16% voorgesteld in het Belastingplan 2027 (nog niet aangenomen).</li>
<li><b>Eigenwoningforfait:</b> 0,35% van de WOZ-waarde (2026, tot € 1.350.000). Is de rente lager dan het forfait, dan zorgt de Wet Hillen ervoor dat je minder bijtelt.</li>
<li>Een schuld die niet aan de eisen voldoet, valt in box 3.</li></ul>
<h3>Aflossingsvrij en de leennormen</h3>
<p>Volgens de wettelijke leennormen mag maximaal 50% van de marktwaarde aflossingsvrij zijn. Bij de toetsing wordt bovendien gerekend alsof de hele lening annuïtair wordt afgelost.</p>
<h3>Oudere vormen</h3>
<ul><li><b>Spaarhypotheek:</b> geen aflossing; de klant spaart in een verzekering die aan het eind de lening aflost. Spaarrente is gelijk aan de hypotheekrente.</li>
<li><b>Bankspaarhypotheek:</b> idem, maar met een geblokkeerde bankrekening.</li>
<li><b>Beleggingshypotheek</b> en <b>levenhypotheek:</b> opbouw via beleggingen; het eindkapitaal is onzeker.</li></ul>
<p>Deze vormen worden niet meer nieuw verkocht voor de eigen woning, maar zitten nog veel in bestaande portefeuilles. Ze vragen goede nazorg, onder meer vanwege de beleggingsverzekeringen-problematiek.</p>
<div class="afm"><b>Let op:</b> fiscale cijfers wijzigen jaarlijks. Het aftrektarief 2027 is een voorstel; controleer de actuele cijfers op belastingdienst.nl voordat je ze aan klanten noemt.</div>
<p class="bron">Bronnen: Belastingdienst, rijksoverheid.nl (Belastingplan 2027), Regeling hypothecair krediet.</p>`,
  begrippen:[["Annuïteitenhypotheek","Gelijke bruto maandlast; rente daalt en aflossing stijgt."],["Lineaire hypotheek","Gelijke aflossing per maand; lasten dalen."],["Aflossingsvrij","Geen aflossing tijdens de looptijd; aan het einde volledige schuld."],["Aflossingseis","Fiscale voorwaarde: minstens annuïtair aflossen in 30 jaar."],["Overgangsrecht","Oude leningen van vóór 2013 houden onder voorwaarden renteaftrek."]],
  check:{ v:"Welke hypotheekvorm heeft de laagste totale rentekosten bij gelijke rente en looptijd?", o:["Aflossingsvrij","Annuïteit","Lineair","Ze zijn allemaal gelijk"], g:2, u:"Bij lineair los je vanaf het begin het meeste af, waardoor de schuld en dus de rente sneller daalt." } },

{ id:"bankgarantie", titel:"Kopen vóór verkopen: bankgarantie en overbrugging", min:10,
  doelen:["uitleggen waarom een bankgarantie nodig is bij aankoop","beschrijven hoe een overbruggingshypotheek werkt","de risico's van dubbele lasten benoemen"],
  html:`<h3>Bankgarantie</h3>
<p>Na het tekenen van de koopovereenkomst vraagt de verkoper zekerheid dat de koper zijn verplichtingen nakomt. In de standaardkoopakte is dat meestal een <b>waarborgsom van 10% van de koopsom</b>, te storten bij de notaris. De meeste kopers hebben dat geld niet liquide en kiezen voor een <b>bankgarantie</b>: een geldverstrekker garandeert dat het bedrag wordt betaald als de koper in gebreke blijft.</p>
<ul><li>De bankgarantie wordt meestal afgegeven door de geldverstrekker van de nieuwe hypotheek, of door een gespecialiseerde partij.</li>
<li>De klant betaalt een eenmalige vergoeding, vaak een percentage van het garantiebedrag.</li>
<li>Gaat de koop niet door om een reden die in de ontbindende voorwaarden staat (bijvoorbeeld geen financiering), dan hoeft de koper niets te betalen.</li>
<li>Ontbindt de koper zonder geldige reden, dan kan de verkoper de 10% opeisen. De bank betaalt en verhaalt het op de koper.</li></ul>
<h3>Overbruggingshypotheek</h3>
<p>Wie een nieuwe woning koopt voordat de oude is verkocht, heeft de overwaarde van de oude woning nog niet. Een <b>overbruggingshypotheek</b> leent die overwaarde tijdelijk voor.</p>
<div class="vb"><b>Voorbeeld:</b> oude woning getaxeerd op € 450.000, resterende hypotheek € 200.000. Bij een maximum van 90% van de verkoopwaarde: 90% × € 450.000 = € 405.000, min € 200.000 = <b>€ 205.000 overbrugging</b>. Na verkoop wordt de overbrugging in één keer afgelost uit de opbrengst.</div>
<ul><li>Gebruikelijk is maximaal 80 tot 90% van de (getaxeerde) verkoopwaarde min de bestaande hypotheek.</li>
<li>De looptijd is meestal maximaal 24 maanden, bij nieuwbouw soms 36.</li>
<li>Bij de toetsing mogen de lasten van een nog niet verkochte woning onder voorwaarden buiten beschouwing blijven.</li>
<li>De klant betaalt tijdelijk <b>dubbele lasten</b>: de hypotheek op de oude en de nieuwe woning plus de rente over de overbrugging.</li></ul>
<h3>Risico's</h3>
<p>Wordt de oude woning later of voor minder verkocht dan gedacht, dan lopen de dubbele lasten op of blijft er een tekort over. Een goed advies rekent daarom een scenario door met een lagere verkoopprijs en een langere verkooptijd.</p>
<div class="afm"><b>Zorgplicht:</b> leg het risico van dubbele lasten en een lagere verkoopopbrengst uit en leg vast hoe de klant dat kan opvangen.</div>
<p class="bron">Percentages en termijnen verschillen per geldverstrekker; controleer altijd het acceptatiebeleid.</p>`,
  begrippen:[["Waarborgsom","Zekerheid voor de verkoper, meestal 10% van de koopsom."],["Bankgarantie","Garantie van een geldverstrekker in plaats van een waarborgsom in contanten."],["Overbruggingshypotheek","Tijdelijke lening op de overwaarde van de oude woning."],["Dubbele lasten","Periode waarin de klant voor twee woningen betaalt."]],
  check:{ v:"Waarvoor dient een overbruggingshypotheek?", o:["Om een verbouwing te betalen","Om de overwaarde van de oude, nog niet verkochte woning tijdelijk te gebruiken voor de nieuwe woning","Om de boeterente te betalen","Om een restschuld af te lossen"], g:1, u:"De overbrugging maakt de overwaarde van de oude woning beschikbaar tot die is verkocht." } },

{ id:"boeterente", titel:"Eerder aflossen: de vergoeding (boeterente)", min:12,
  doelen:["uitleggen waarom een geldverstrekker een vergoeding mag vragen","de rekenmethode in grote lijnen beschrijven","de situaties noemen waarin geen vergoeding geldt"],
  html:`<p>Een klant die een rentevaste lening eerder aflost dan afgesproken, kan een <b>vergoeding voor vervroegde aflossing</b> moeten betalen: in de volksmond <b>boeterente</b>. De geldverstrekker heeft het geld voor de hele rentevaste periode tegen een vaste rente gefinancierd. Is de marktrente intussen gedaald, dan lijdt hij verlies als hij het geld opnieuw moet uitlenen.</p>
<h3>Wettelijke regels</h3>
<ul><li><b>Art. 81c Besluit Gedragstoezicht financiële ondernemingen (Bgfo),</b> in werking sinds 14 juli 2016 en ook geldig voor oude contracten: de vergoeding mag <b>niet hoger zijn dan het financiële nadeel</b> van de geldverstrekker.</li>
<li>De geldverstrekker moet de berekening en de gebruikte aannames aan de klant geven.</li></ul>
<h3>Hoe wordt het berekend</h3>
<p>Volgens de AFM-leidraad (2017) is het nadeel de <b>contante waarde van het renteverschil</b> tussen de contractrente en de vergelijkingsrente, over het af te lossen bedrag en de resterende rentevaste periode.</p>
<ol><li>Bepaal het bedrag boven de boetevrije ruimte.</li>
<li>Neem het verschil tussen de contractrente en de actuele rente voor de resterende rentevaste periode. Opslagen en kortingen moeten consistent worden toegepast.</li>
<li>Bereken het renteverlies per jaar en zet het om naar de waarde van nu (contante waarde).</li></ol>
<p>Sinds een AFM-brief uit 2023 geldt de vergelijkingsrente op de aflosdatum, of hooguit vijf werkdagen ervoor als de aflossing via de notaris loopt.</p>
<div class="vb"><b>Voorbeeld:</b> € 100.000 boven het boetevrije deel, contractrente 4,0%, actuele vergelijkbare rente 3,0%, nog 5 jaar rentevast. Renteverschil 1% × € 100.000 = € 1.000 per jaar. Over 5 jaar, contant gemaakt, is de vergoeding ongeveer € 4.600.</div>
<h3>Wanneer niet</h3>
<p>Op grond van de meeste contracten (geen wettelijke regel, maar marktpraktijk) geldt geen vergoeding bij:</p>
<ul><li>aflossing binnen de boetevrije ruimte, vaak 10 tot 20% van de oorspronkelijke hoofdsom per jaar;</li>
<li>verkoop van de woning bij verhuizing;</li>
<li>overlijden van de klant;</li>
<li>aflossing aan het einde van de rentevaste periode.</li></ul>
<p>Is de actuele rente gelijk aan of hoger dan de contractrente, dan is er geen nadeel en dus geen vergoeding.</p>
<h3>Rentemiddeling</h3>
<p>In plaats van de vergoeding in één keer te betalen, kan de klant soms kiezen voor rentemiddeling: de vergoeding wordt verwerkt in een nieuwe, gemiddelde rente.</p>
<div class="afm"><b>AFM-aandacht:</b> uit onderzoek van de AFM (2018) bleek dat in 21% van de dossiers een te hoge vergoeding werd berekend. Controleer daarom altijd de berekening en de vergelijkingsrente.</div>
<p class="bron">Bronnen: art. 81c Bgfo, AFM-leidraad vergoeding vervroegde aflossing (2017), AFM-sectorbrief (18 april 2023).</p>`,
  begrippen:[["Vergoeding vervroegde aflossing","Compensatie voor het renteverlies van de geldverstrekker; in de volksmond boeterente."],["Boetevrij aflossen","Deel dat jaarlijks zonder vergoeding mag worden afgelost."],["Contante waarde","Huidige waarde van toekomstige bedragen."],["Vergelijkingsrente","Rente waarmee het renteverschil wordt berekend."]],
  check:{ v:"Een klant heeft 4,5% rente vast en de actuele vergelijkbare rente is 5,0%. Hij lost vervroegd af. Wat geldt voor de vergoeding?", o:["Hij betaalt een hoge vergoeding","Er is geen financieel nadeel voor de geldverstrekker, dus geen vergoeding","Hij betaalt altijd 1%","Hij betaalt de rente voor de hele looptijd"], g:1, u:"De vergoeding mag niet hoger zijn dan het financiële nadeel. Is de actuele rente hoger dan de contractrente, dan is er geen nadeel." } },

{ id:"nhg", titel:"Zekerheid met Nationale Hypotheek Garantie", min:12,
  doelen:["uitleggen wat Nationale Hypotheek Garantie is en hoe de borgstelling werkt","de belangrijkste voorwaarden en de kostengrens noemen","beschrijven wat er gebeurt bij een restschuld"],
  html:`<p>Nationale Hypotheek Garantie (NHG) is een borgstelling voor hypotheken op de eigen woning. Kan een klant door een oorzaak buiten zijn schuld (werkloosheid, scheiding, arbeidsongeschiktheid, overlijden partner) zijn woning niet houden en blijft er na verkoop een restschuld over, dan betaalt NHG die onder voorwaarden aan de geldverstrekker. Voor de geldverstrekker is het risico daardoor kleiner, en dat ziet de klant meestal terug in een lagere rente.</p>
<h3>Wie zit erachter</h3>
<p>NHG wordt uitgevoerd door de <b>Stichting Waarborgfonds Eigen Woningen (WEW)</b>, in 1993 opgericht door het Rijk en de gemeenten. Rijk en gemeenten staan als <b>achtervang</b> garant als het fonds onvoldoende vermogen zou hebben. Eind 2025 stond er voor € 231 miljard aan hypotheken onder garantie en had het fonds een garantievermogen van ruim € 1,8 miljard. In 2025 werden 145.021 nieuwe garanties afgegeven en kwamen er 26 verliesdeclaraties binnen.</p>
<h3>Kostengrens en kosten</h3>
<div class="tabel"><table><tr><th></th><th>2026</th><th>2027</th></tr>
<tr><td>Kostengrens</td><td>€ 470.000</td><td>€ 500.000</td></tr>
<tr><td>Met energiebesparende voorzieningen</td><td>€ 498.200</td><td>€ 530.000</td></tr>
<tr><td>Borgtochtprovisie (eenmalig)</td><td>0,4% van de lening</td><td>0,4% van de lening</td></tr></table></div>
<p>De kostengrens beweegt mee met de gemiddelde woningprijs. Wie oversluit zonder verhoging, betaalt geen borgtochtprovisie. Nieuw in 2027: bij grondgebonden woningen met energielabel E, F of G rekent NHG standaard met € 20.000 extra voor verduurzaming, tenzij de klant daarvan afziet. Er komt ook een toetskader voor funderingsrisico's.</p>
<h3>Belangrijkste voorwaarden</h3>
<ul><li>De woning is bestemd voor eigen bewoning als hoofdverblijf, met een permanente woonbestemming; niet verhuurd.</li>
<li>De lening wordt in maximaal 30 jaar minimaal annuïtair of lineair afgelost. Een aflossingsvrij deel kan alleen voor een bestaande eigenwoningschuld en tot maximaal 50% van de marktwaarde.</li>
<li>De woonlasten passen bij het inkomen volgens de wettelijke leennormen, met aanvullende NHG-regels.</li></ul>
<h3>Restschuld en kwijtschelding</h3>
<p>Na een gedwongen verkoop betaalt NHG het verlies aan de geldverstrekker en krijgt zelf een vordering op de klant. Die vordering wordt kwijtgescholden als de klant te goeder trouw is en volledig heeft meegewerkt aan een zo hoog mogelijke opbrengst. Heeft de klant inkomen of vermogen, dan betaalt hij mee. De dekking van NHG daalt in 30 jaar mee met een annuïtaire aflossing.</p>
<h3>Marktaandeel</h3>
<p>Binnen de kostengrens kreeg 85,8% van de particuliere aankopen van bestaande woningen in 2025 NHG. Volgens NHG's eigen klantonderzoek is de rentekorting de belangrijkste reden om voor NHG te kiezen.</p>
<p class="bron">Bronnen: NHG Voorwaarden &amp; Normen 2026, NHG Jaarverslag 2025, Kamerbrief NHG 2027 (1 oktober 2026).</p>`,
  begrippen:[["NHG","Nationale Hypotheek Garantie: borgstelling door de Stichting WEW."],["Stichting WEW","Stichting Waarborgfonds Eigen Woningen, uitvoerder van NHG."],["Kostengrens","Maximaal bedrag van de hypotheek waarvoor NHG mogelijk is."],["Borgtochtprovisie","Eenmalige vergoeding voor NHG, als percentage van de lening."],["Achtervang","Rijk en gemeenten springen bij als het fonds tekort zou schieten."]],
  check:{ v:"Wat betekent NHG voor de geldverstrekker?", o:["Een hogere rente","Zekerheid dat een eventueel verlies bij gedwongen verkoop (onder voorwaarden) wordt vergoed","Geen toetsing van het inkomen","Vrijstelling van het BKR"], g:1, u:"NHG staat borg richting de geldverstrekker. Daardoor is het risico lager en is de rente meestal lager." } },

{ id:"bkr", titel:"Kredietregistratie: wat het BKR vastlegt", min:10,
  doelen:["uitleggen wat het BKR registreert en waarom","de betekenis van een achterstandscodering kennen","het belang van BKR-toetsing in de acceptatie beschrijven"],
  html:`<p>Het <b>BKR</b> (Stichting Bureau Krediet Registratie, Tiel) beheert het <b>Centraal Krediet Informatiesysteem (CKI)</b>. Kredietgevers melden daarin leningen en betalingsproblemen, en raadplegen het voordat ze krediet verlenen. Doel: overkreditering voorkomen en consumenten beschermen.</p>
<h3>Wat staat erin over hypotheken</h3>
<ul><li><b>Hypotheek op de eigen woning (code HY):</b> wordt <b>niet</b> geregistreerd zolang alles goed gaat. Pas bij een achterstand of andere bijzonderheid volgt een melding, zonder bedrag.</li>
<li><b>Hypotheek op overige onroerende zaken (HO),</b> zoals een tweede woning of verhuurde woning: wordt wel gewoon gemeld, vanaf € 250.</li>
<li><b>Restschuld na verkoop:</b> wordt geregistreerd met een eigen code (RH, of RN bij NHG).</li></ul>
<h3>Achterstanden en bijzonderheden</h3>
<p>Bij een hypotheek op de eigen woning volgt een achterstandsmelding na drie volledige maandtermijnen achterstand. Bijzonderheidscodes geven aan wat er speelt:</p>
<div class="tabel"><table><tr><th>Code</th><th>Betekenis</th></tr>
<tr><td>1</td><td>Aflossingsregeling getroffen</td></tr>
<tr><td>2</td><td>Lening opgeëist</td></tr>
<tr><td>3</td><td>Bedrag van € 250 of meer afgeboekt</td></tr>
<tr><td>4</td><td>Klant onbereikbaar</td></tr>
<tr><td>5</td><td>Preventieve betalingsregeling bij een hypotheek</td></tr>
<tr><td>H</td><td>Achterstand hersteld</td></tr></table></div>
<p>Een registratie blijft vijf jaar zichtbaar na de einddatum van het krediet of na het herstel. Een preventieve regeling (code 5) bij een hypotheek op de eigen woning wordt na afloop verwijderd als er verder niets is gemeld. Dat moet klanten aanmoedigen om bij problemen vroeg aan de bel te trekken.</p>
<h3>In de acceptatie</h3>
<p>Lopende kredieten (persoonlijke lening, doorlopend krediet, private lease) tellen als maandlast mee en verlagen de maximale hypotheek. Een achterstandscodering betekent niet automatisch een afwijzing, maar vraagt om uitleg; veel geldverstrekkers wijzen bij een niet-herstelde achterstand wel af.</p>
<div class="afm"><b>Let op:</b> consumenten kunnen hun eigen gegevens gratis inzien via het BKR. De Wet stelsel kredietregistratie, die het BKR op termijn vervangt door een wettelijk register, is nog niet in werking.</div>
<p class="bron">Bron: BKR, Algemeen Reglement CKI (in werking per 20 november 2026).</p>`,
  begrippen:[["BKR","Stichting Bureau Krediet Registratie in Tiel."],["CKI","Centraal Krediet Informatiesysteem met krediet- en achterstandsregistraties."],["Bijzonderheidscodering","Registratie van een betalingsachterstand of probleem bij een krediet."],["Toetsing","Raadpleging van het CKI door een kredietgever voordat hij krediet verleent."]],
  check:{ v:"Waarom toetst een geldverstrekker bij het BKR?", o:["Om de waarde van de woning te bepalen","Om lopende kredieten en betalingsachterstanden mee te nemen in de beoordeling","Om de rente vast te stellen","Om de notaris te kiezen"], g:1, u:"Lopende kredieten verlagen de leencapaciteit en achterstanden zeggen iets over het betaalgedrag; beide horen bij verantwoorde kredietverlening." } },

{ id:"klantreis", titel:"Van eerste gesprek tot sleuteloverdracht", min:12,
  doelen:["de stappen van oriëntatie tot passeren benoemen","per stap aangeven welke documenten en partijen een rol spelen","de wettelijke informatiemomenten voor de klant kennen"],
  html:`<p>De klantreis loopt van de eerste oriëntatie tot jaren na het passeren. Iedere stap kent eigen documenten, partijen en wettelijke eisen.</p>
<ol class="flow"><li>Oriëntatie</li><li>Kennismaking</li><li>Inventarisatie</li><li>Advies</li><li>Aanvraag en offerte</li><li>Acceptatie</li><li>Notaris en passeren</li><li>Nazorg</li></ol>
<h3>1. Oriëntatie</h3>
<p>De klant kijkt online wat hij kan lenen, bezoekt woningen en vergelijkt adviseurs. Rekentools geven een indicatie; meer niet.</p>
<h3>2. Kennismaking</h3>
<p>De adviseur legt uit wat hij doet, voor wie hij werkt, welke geldverstrekkers hij kan aanbieden en wat het kost. Die informatie moet de klant vooraf krijgen, zodat hij weet waar hij aan toe is.</p>
<h3>3. Inventarisatie (klantprofiel)</h3>
<p>De adviseur brengt de financiële situatie, wensen, doelen, kennis en ervaring en risicobereidheid in kaart. Ook scenario's tellen mee: pensioen, overlijden, arbeidsongeschiktheid, werkloosheid en relatiebeëindiging.</p>
<h3>4. Advies</h3>
<p>Op basis van het klantprofiel volgt een passend advies, schriftelijk vastgelegd in een adviesrapport: hoeveel lenen, welke vorm, welke rentevaste periode, welke geldverstrekker en welke verzekeringen.</p>
<h3>5. Aanvraag en offerte</h3>
<p>Via HDN gaat de aanvraag naar de geldverstrekker. Die geeft een renteaanbod en daarna een <b>bindend aanbod</b> met het <b>ESIS</b> (Europees Standaard Informatieblad). De klant krijgt bij een bindend aanbod ten minste 14 dagen bedenktijd.</p>
<h3>6. Acceptatie</h3>
<p>De klant levert stukken aan: identiteitsbewijs, werkgeversverklaring of inkomensgegevens, taxatierapport, koopovereenkomst. De mid office beoordeelt en geeft een passeerakkoord (module Beoordelen en accepteren).</p>
<h3>7. Notaris en passeren</h3>
<p>De notaris ontvangt de opdracht, maakt de akten op en vraagt het geld op bij de geldverstrekker. Bij het passeren worden eigendom en hypotheek ingeschreven in het Kadaster.</p>
<h3>8. Nazorg</h3>
<p>Na het passeren begint het beheer: maandbetalingen, renteherziening, levensgebeurtenissen en periodieke updates. Goede nazorg voorkomt problemen en houdt de klant passend gefinancierd.</p>
<div class="afm"><b>AFM:</b> de zorgplicht stopt niet bij het passeren. Adviseurs en geldverstrekkers moeten klanten met risico's (bijvoorbeeld aflossingsvrij of een dreigende achterstand) tijdig benaderen.</div>`,
  begrippen:[["Klantprofiel","Vastlegging van situatie, doelen, kennis, ervaring en risicobereidheid."],["ESIS","Europees Standaard Informatieblad bij een hypotheekaanbod."],["Bindend aanbod","Offerte waaraan de geldverstrekker gebonden is; de klant heeft bedenktijd."],["Passeren","Het tekenen van de akten bij de notaris."],["HDN","Standaard voor berichtenverkeer tussen adviseur en geldverstrekker."]],
  check:{ v:"Welk document krijgt de klant bij een bindend hypotheekaanbod volgens Europese regels?", o:["Een BKR-uittreksel","Het ESIS (Europees Standaard Informatieblad)","Een energielabel","Een taxatierapport"], g:1, u:"Het ESIS maakt hypotheekaanbiedingen vergelijkbaar en is verplicht onder de Europese hypotheekrichtlijn." } },

{ id:"midoffice", titel:"Beoordelen en accepteren (mid office)", min:12,
  doelen:["de taken van de mid office benoemen","uitleggen hoe acceptatie en dossiervorming verlopen","fraudesignalen en controles herkennen"],
  html:`<p>De mid office zit tussen de klant (of adviseur) en het beheer. Zij beoordeelt aanvragen, vormt het dossier en zorgt dat alles klopt voordat de notaris kan passeren.</p>
<h3>Hoofdtaken</h3>
<ol class="flow"><li>Aanvraag ontvangen</li><li>Renteaanbod / offerte</li><li>Stukken controleren</li><li>Beoordelen en accepteren</li><li>Passeerakkoord</li><li>Notarisopdracht</li></ol>
<h3>Stukken controleren</h3>
<ul><li><b>Identiteit:</b> geldig identiteitsbewijs; controle tegen fraude en sanctielijsten (cliëntenonderzoek, Wwft).</li>
<li><b>Inkomen:</b> werkgeversverklaring met recente loonstrook, of een inkomensbepaling via UWV-gegevens. Ondernemers via een inkomensverklaring van een rekenexpert of jaarcijfers.</li>
<li><b>Onderpand:</b> taxatierapport met validatie, koopovereenkomst, eventueel bouwkundige keuring, erfpachtvoorwaarden of VvE-stukken.</li>
<li><b>Verplichtingen:</b> BKR-toets, studieschuld, alimentatie, lopende leningen.</li>
<li><b>Eigen middelen:</b> bankafschriften voor de inbreng.</li></ul>
<h3>Beoordelen</h3>
<p>De acceptant toetst aan de wettelijke leennormen en het eigen acceptatiebeleid: past de lening bij inkomen en woningwaarde, klopt het verhaal, zijn er afwijkingen die uitleg vragen? Een aanvraag kan worden geaccepteerd, aangehouden (aanvullende stukken) of afgewezen. Bij twijfel volgt escalatie naar een hogere bevoegdheid (vier-ogenprincipe, kredietcommissie).</p>
<h3>Fraude</h3>
<p>Signalen zijn bijvoorbeeld een loonstrook die niet past bij de werkgeversverklaring, een opvallend hoge koopsom, recente doorverkoop van het pand of afwijkende rekeningafschriften. Geldverstrekkers delen fraudesignalen via de incidentenregisters en het Externe Verwijzingsregister van de financiële sector.</p>
<h3>Passeerakkoord en notaris</h3>
<p>Zijn alle voorwaarden vervuld, dan volgt het passeerakkoord en gaat de opdracht naar de notaris. De mid office bewaakt de termijnen: geldigheid van de offerte, ontbindende voorwaarden in de koopovereenkomst en de passeerdatum.</p>
<div class="vb"><b>Doorlooptijd:</b> een snelle mid office is een concurrentievoordeel. Ontbrekende stukken zijn de grootste vertragers; een complete aanvraag bespaart dagen.</div>`,
  begrippen:[["Acceptant","Medewerker die de aanvraag beoordeelt en een besluit neemt."],["Passeerakkoord","Akkoord van de geldverstrekker om de akte te laten passeren."],["Validatie","Controle van het taxatierapport door een validatie-instituut."],["Wwft","Wet ter voorkoming van witwassen en financieren van terrorisme."],["Vier-ogenprincipe","Beslissing door twee personen om fouten en fraude te voorkomen."]],
  check:{ v:"Wat is GEEN taak van de mid office?", o:["Stukken controleren","Een passeerakkoord geven","De akte inschrijven in het Kadaster","Fraudesignalen onderzoeken"], g:2, u:"Inschrijving in het Kadaster doet de notaris. De mid office controleert, beoordeelt en geeft het passeerakkoord." } },

{ id:"backoffice", titel:"De lening in beheer (back office)", min:10,
  doelen:["de taken van de back office na het passeren benoemen","uitleggen wat er gebeurt bij renteherziening en wijzigingen","de rol van de back office in klantcontact en signalering beschrijven"],
  html:`<p>Na het passeren begint het beheer. De back office administreert de lening gedurende de hele looptijd, vaak dertig jaar.</p>
<h3>Vaste processen</h3>
<div class="opl-grid">
<div><b>Incasso</b>Maandelijkse betaling van rente en aflossing.</div>
<div><b>Bouwdepot</b>Uitbetalen van facturen voor verbouwing of nieuwbouw.</div>
<div><b>Renteherziening</b>Tijdig een renteaanbod doen aan het einde van de rentevaste periode.</div>
<div><b>Jaaropgave</b>Gegevens voor de aangifte; renseignering aan de Belastingdienst.</div>
<div><b>Aflossingen</b>Extra aflossen verwerken, inclusief eventuele vergoeding.</div>
<div><b>Wijzigingen</b>Verhogen, splitsen, omzetten, ontslag hoofdelijke aansprakelijkheid, meenemen naar een nieuwe woning.</div></div>
<h3>Wijzigingen bij levensgebeurtenissen</h3>
<p>Bij scheiding, overlijden of verhuizing komen verzoeken binnen om een partner te ontslaan uit de hoofdelijke aansprakelijkheid, de lening over te nemen of mee te verhuizen. Dat is opnieuw een kredietbeoordeling: kan de achterblijvende partner de lening alleen dragen?</p>
<h3>Signaleren</h3>
<p>De back office ziet als eerste dat een betaling mislukt of dat een aflossingsvrije lening de einddatum nadert. Goede signalering en tijdig contact voorkomen dat een klant in bijzonder beheer belandt.</p>
<div class="afm"><b>AFM:</b> geldverstrekkers moeten klanten met een aflossingsvrije hypotheek actief informeren en benaderen, zodat zij tijdig een oplossing vinden voor de aflossing aan het einde van de looptijd.</div>`,
  begrippen:[["Renteherziening","Nieuwe rente aan het einde van de rentevaste periode."],["Bouwdepot","Deel van de lening dat wordt vastgehouden voor verbouwing of nieuwbouw."],["Hoofdelijke aansprakelijkheid","Elke schuldenaar is voor het hele bedrag aansprakelijk."],["Renseignering","Verplichte gegevensverstrekking aan de Belastingdienst."]],
  check:{ v:"Een klant wil na een scheiding de hypotheek alleen voortzetten. Wat moet de geldverstrekker doen?", o:["Direct akkoord geven","Opnieuw beoordelen of de klant de lening alleen kan dragen","De lening opzeggen","Niets, het is een notariszaak"], g:1, u:"Ontslag uit hoofdelijke aansprakelijkheid is een nieuwe kredietbeslissing: de achterblijvende partner moet de lening zelf kunnen dragen." } },

{ id:"bijzonderbeheer", titel:"Als betalen niet meer lukt", min:12,
  doelen:["uitleggen wanneer een klant in bijzonder beheer komt","de stappen van vroegsignalering tot executie beschrijven","de rol van NHG en schuldhulp bij betalingsproblemen benoemen"],
  html:`<p>Bijzonder beheer is de afdeling die klanten met (dreigende) betalingsproblemen begeleidt. Het doel is de klant in de woning te houden als dat verantwoord kan, en de schade te beperken als het niet kan.</p>
<ol class="flow"><li>Vroegsignalering</li><li>Contact en analyse</li><li>Betalingsregeling of oplossing</li><li>Vrijwillige verkoop</li><li>Executie</li><li>Restschuld</li></ol>
<h3>Vroegsignalering</h3>
<p>Signalen zijn een gemiste betaling, een melding van werkloosheid, scheiding of ziekte, of een negatieve saldo-ontwikkeling. Hoe eerder het contact, hoe meer oplossingen er zijn. Banken werken ook samen met gemeenten via vroegsignalering van schulden.</p>
<h3>Oplossingen</h3>
<ul><li>Tijdelijke betalingsregeling of uitstel.</li>
<li>Omzetten naar een andere rentevaste periode of aflossingsvorm.</li>
<li>Gebruik van verzekeringen (arbeidsongeschiktheid, werkloosheid, overlijden).</li>
<li>Verwijzing naar schuldhulpverlening of budgetcoaching.</li></ul>
<h3>Verkoop en executie</h3>
<p>Lukt het niet, dan volgt bij voorkeur een <b>onderhandse (vrijwillige) verkoop</b>: die levert meestal meer op dan een veiling. Executie via de notaris (parate executie) is het laatste middel.</p>
<h3>Restschuld</h3>
<p>Is de opbrengst lager dan de lening, dan blijft een restschuld over. Bij een hypotheek met NHG kan het fonds het verlies aan de geldverstrekker vergoeden; de klant kan onder voorwaarden kwijtschelding krijgen als hem niets te verwijten valt. Zonder NHG blijft de restschuld bestaan en volgt een betalingsregeling.</p>
<h3>BKR</h3>
<p>Een betalingsachterstand op een hypotheek kan leiden tot een bijzonderheidscodering bij het BKR (zie module Kredietregistratie). Dat heeft gevolgen voor toekomstige kredieten.</p>
<div class="afm"><b>Zorgvuldigheid:</b> geldverstrekkers moeten klanten met betalingsachterstanden zorgvuldig behandelen: tijdig contact, maatwerk en passende oplossingen. De NVB heeft hiervoor ook afspraken gemaakt in de Gedragscode Hypothecaire Financieringen.</div>`,
  begrippen:[["Bijzonder beheer","Afdeling voor klanten met betalingsproblemen."],["Betalingsregeling","Afspraak om een achterstand in termijnen in te lopen."],["Onderhandse verkoop","Vrijwillige verkoop op de vrije markt, met medewerking van de geldverstrekker."],["Executie","Gedwongen verkoop via de notaris."],["Restschuld","Bedrag dat overblijft als de opbrengst lager is dan de lening."]],
  check:{ v:"Waarom kiest bijzonder beheer bij voorkeur voor onderhandse verkoop in plaats van een veiling?", o:["Omdat een veiling verboden is","Omdat onderhandse verkoop meestal een hogere opbrengst en dus een lagere restschuld geeft","Omdat de klant dan geen hypotheek meer heeft","Omdat NHG dat verplicht stelt"], g:1, u:"Op de vrije markt is de opbrengst doorgaans hoger, waardoor de restschuld en het verlies voor alle partijen kleiner zijn." } },

{ id:"risico", titel:"Welke risico’s loopt een geldverstrekker?", min:12,
  doelen:["de belangrijkste risico's van een hypotheekverstrekker benoemen","het three lines-model uitleggen","het verband tussen risico, kapitaal en prijs beschrijven"],
  html:`<p>Een geldverstrekker leent voor dertig jaar geld uit aan particulieren. Daar horen risico's bij die zorgvuldig moeten worden beheerst, omdat het om veel geld en om de woning van mensen gaat.</p>
<h3>Risicosoorten</h3>
<div class="opl-grid">
<div><b>Kredietrisico</b>De klant betaalt niet terug en de woning dekt de schuld niet.</div>
<div><b>Renterisico</b>Verschil tussen de rente die de verstrekker ontvangt en betaalt.</div>
<div><b>Vervroegde-aflossingsrisico</b>Klanten lossen eerder af dan verwacht.</div>
<div><b>Liquiditeits- en financieringsrisico</b>Lang uitlenen, korter lenen: kan de verstrekker zijn financiering blijven rondkrijgen?</div>
<div><b>Operationeel risico</b>Fouten, fraude, IT-storingen, uitbesteding.</div>
<div><b>Klimaat- en milieurisico</b>Overstroming, funderingsproblemen en de waarde van woningen met een slecht energielabel.</div>
<div><b>Compliance- en gedragsrisico</b>Niet voldoen aan de Wft, zorgplicht, privacy- en witwasregels.</div>
<div><b>Modelrisico</b>Fouten in modellen voor acceptatie, prijs en kapitaal.</div></div>
<h3>Three lines-model</h3>
<ol><li><b>Eerste lijn:</b> de business (acceptatie, beheer) neemt en beheerst het risico in het dagelijkse werk.</li>
<li><b>Tweede lijn:</b> risicomanagement en compliance stellen kaders, houden toezicht en rapporteren.</li>
<li><b>Derde lijn:</b> interne audit toetst onafhankelijk of het geheel werkt.</li></ol>
<h3>Risicobereidheid</h3>
<p>Het bestuur legt in een <b>risk appetite statement</b> vast hoeveel risico de organisatie wil lopen, bijvoorbeeld een maximum aan leningen met een hoge LTV of een maximaal verlies onder stress. Daaruit volgen limieten, acceptatiebeleid en prijzen.</p>
<h3>Risico, kapitaal en prijs</h3>
<p>Een bank moet eigen vermogen aanhouden voor haar risico's. Hoe riskanter de lening, hoe meer kapitaal nodig is en hoe hoger de prijs. Daarom zijn hypotheken met NHG of een lage LTV goedkoper.</p>`,
  begrippen:[["Three lines-model","Verdeling van risicoverantwoordelijkheid over business, risk/compliance en audit."],["Risk appetite","Hoeveel risico de organisatie bewust wil lopen."],["Stresstest","Doorrekening van een ongunstig scenario om de weerbaarheid te meten."],["Kapitaalbeslag","Eigen vermogen dat een bank voor een lening moet aanhouden."]],
  check:{ v:"Welke afdeling hoort bij de tweede lijn?", o:["Acceptatie","Interne audit","Risicomanagement en compliance","Verkoop"], g:2, u:"De tweede lijn stelt kaders en houdt toezicht: risicomanagement en compliance." } },

{ id:"acceptatie", titel:"Wie mag hoeveel lenen: normen en acceptatiebeleid", min:12,
  doelen:["de wettelijke leennormen kennen","uitleggen waarom geldverstrekkers strenger of soepeler mogen zijn","onderpand- en klantrisico's in acceptatie herkennen"],
  html:`<p>Acceptatiebeleid bepaalt welke klanten en woningen een geldverstrekker financiert en onder welke voorwaarden. Het bestaat uit twee lagen: de <b>wettelijke leennormen</b> die voor iedereen gelden, en het <b>eigen beleid</b> van de geldverstrekker daarbovenop.</p>
<h3>Wettelijke leennormen</h3>
<p>De Regeling hypothecair krediet (gebaseerd op art. 115 Bgfo) wordt elk jaar aangepast op advies van het Nibud.</p>
<ul><li><b>Inkomen (LTI):</b> het financieringslastpercentage hangt af van toetsinkomen en toetsrente en bepaalt welk deel van het bruto-inkomen naar woonlasten mag. Het tweede inkomen telt sinds 2023 volledig mee.</li>
<li><b>Woningwaarde (LTV):</b> maximaal 100% van de marktwaarde, en tot 106% voor energiebesparende voorzieningen.</li>
<li><b>Toetsrente:</b> bij een rentevaste periode korter dan 10 jaar wordt getoetst met ten minste 5%.</li>
<li><b>Studieschuld:</b> de werkelijke maandlast bij DUO telt mee, gebruteerd met een factor die afhangt van de toetsrente.</li></ul>
<h3>Wat verandert in 2027</h3>
<div class="tabel"><table><tr><th>Onderwerp</th><th>2027</th></tr>
<tr><td>Laagste toetsinkomen in de tabellen</td><td>€ 31.000 (één grens voor AOW en niet-AOW)</td></tr>
<tr><td>Extra leenruimte alleenstaanden</td><td>€ 18.000 (was € 17.000)</td></tr>
<tr><td>Financieringslastpercentages</td><td>Iets hoger; vaak tot ongeveer € 10.000 meer leenruimte bij gelijk inkomen</td></tr>
<tr><td>Extra leenruimte energielabel</td><td>Ongewijzigd: van € 0 (E/F/G) tot € 40.000 (A++++ met garantie)</td></tr></table></div>
<h3>Ruimte om af te wijken</h3>
<p>De regeling kent <b>explain-mogelijkheden</b>: in bepaalde situaties mag gemotiveerd worden afgeweken, bijvoorbeeld bij oversluiten zonder verhoging of als de klant aantoonbaar een stijgend inkomen heeft. De geldverstrekker legt de motivering vast.</p>
<h3>Eigen beleid van de geldverstrekker</h3>
<ul><li><b>Inkomen:</b> welke inkomens zijn toegestaan (flexibel contract, ondernemer, buitenlands inkomen).</li>
<li><b>Onderpand:</b> eisen aan taxatie, bouwjaar, fundering, erfpacht, woonboten, recreatiewoningen.</li>
<li><b>Klant:</b> BKR-coderingen, leeftijd en pensioen, verblijfsstatus.</li>
<li><b>Product:</b> maximaal aflossingsvrij deel, maximale looptijd van een overbrugging.</li></ul>
<h3>Risico's in acceptatie</h3>
<ul><li><b>Te ruim:</b> hoger kredietrisico, verliezen en kritiek van de toezichthouder.</li>
<li><b>Te streng:</b> geen productie en klanten die buiten de boot vallen.</li>
<li><b>Fraude:</b> valse loonstroken of opgeblazen taxaties.</li>
<li><b>Klimaat en fundering:</b> woningen in risicogebieden kunnen in waarde dalen.</li></ul>
<div class="afm"><b>Verantwoorde kredietverlening:</b> de geldverstrekker moet de kredietwaardigheid onderzoeken en mag geen krediet verlenen dat niet verantwoord is (overkreditering). Afwijken van de leennormen moet goed gemotiveerd en vastgelegd worden.</div>
<p class="bron">Bronnen: Wijzigingsregeling hypothecair krediet 2027 (Stcrt. 2026, 38415), Nibud Advies hypotheeknormen 2027, AFM.</p>`,
  begrippen:[["Leennormen","Wettelijke maximale lening op basis van inkomen en woningwaarde."],["Financieringslastpercentage","Deel van het bruto-inkomen dat aan woonlasten mag worden besteed."],["Toetsrente","Rente waarmee wordt gerekend als de rentevaste periode kort is."],["Explain","Gemotiveerd afwijken van de normen in specifieke situaties."]],
  check:{ v:"Wat is de maximale LTV voor een nieuwe hypotheek volgens de wettelijke regels (zonder extra's voor energiebesparing)?", o:["80%","90%","100% van de marktwaarde","106%"], g:2, u:"De lening mag maximaal 100% van de marktwaarde zijn; voor energiebesparende maatregelen geldt een aanvullende ruimte." } },

{ id:"kredietrisico", titel:"Kredietrisico: als de klant niet terugbetaalt", min:12,
  doelen:["de componenten PD, LGD en EAD uitleggen","beschrijven hoe kredietrisico wordt gemeten en beheerst","de rol van LTV en NHG in het verlies bij wanbetaling uitleggen"],
  html:`<p>Kredietrisico is het risico dat een klant zijn verplichtingen niet nakomt en de geldverstrekker daardoor verlies lijdt. Bij hypotheken is dat risico historisch laag in Nederland, omdat Nederlanders hun hypotheek zelden niet betalen en de woning als onderpand dient.</p>
<h3>Verwacht verlies</h3>
<p>Banken rekenen met: <b>verwacht verlies = PD × LGD × EAD</b>.</p>
<ul><li><b>PD (probability of default):</b> kans dat de klant binnen een jaar in default raakt, bijvoorbeeld 90 dagen achterstand.</li>
<li><b>LGD (loss given default):</b> welk deel van de schuld verloren gaat na verkoop van de woning en kosten.</li>
<li><b>EAD (exposure at default):</b> de openstaande schuld op het moment van default.</li></ul>
<div class="vb"><b>Rekenvoorbeeld:</b> PD 0,5%, LGD 10%, EAD € 300.000 → verwacht verlies € 150 per jaar. Bij een LTV van 100% en dalende huizenprijzen stijgt de LGD sterk; bij NHG vergoedt het fonds het verlies onder voorwaarden, waardoor de LGD voor de geldverstrekker laag is.</div>
<h3>Wat bepaalt het risico</h3>
<ul><li><b>Betaalcapaciteit:</b> inkomen, vaste lasten, stabiliteit van het inkomen.</li>
<li><b>Betaalgedrag:</b> BKR, eerdere achterstanden.</li>
<li><b>Onderpand:</b> LTV, courantheid, staat, funderings- en klimaatrisico.</li>
<li><b>Product:</b> aflossingsvrij geeft een hoger risico aan het einde van de looptijd.</li></ul>
<h3>Beheersen</h3>
<ul><li>Acceptatiebeleid en leennormen aan de voorkant.</li>
<li>Monitoring van de portefeuille: achterstanden, LTV-ontwikkeling, aflossingsvrije leningen.</li>
<li>Vroegsignalering en bijzonder beheer.</li>
<li>Voorzieningen voor verwachte verliezen (IFRS 9) en kapitaal voor onverwachte verliezen.</li></ul>
<h3>Kapitaal</h3>
<p>Grote banken berekenen hun kapitaalbeslag met interne modellen (IRB), kleinere met vaste standaardwegingen. Toezichthouders kunnen ondergrenzen opleggen zodat modellen het risico niet te laag inschatten. DNB had van januari 2022 tot 30 november 2026 een minimale risicoweging voor hypotheken; die maatregel is niet verlengd. Vanaf 2025 geldt daarnaast de output floor uit CRR III: interne modellen mogen het kapitaal niet onder een stijgend percentage van de standaardbenadering laten uitkomen.</p>`,
  begrippen:[["PD","Kans op wanbetaling (probability of default)."],["LGD","Verliespercentage bij wanbetaling (loss given default)."],["EAD","Openstaande schuld bij wanbetaling (exposure at default)."],["IFRS 9","Verslaggevingsstandaard voor voorzieningen op verwachte kredietverliezen."],["IRB","Interne modellen voor kapitaalberekening (internal ratings based)."]],
  check:{ v:"Welke factor verlaagt vooral de LGD voor de geldverstrekker?", o:["Een hogere rente","Een lage LTV of NHG","Een langere looptijd","Een variabele rente"], g:1, u:"Bij een lage LTV dekt de woning de schuld ruim, en bij NHG vergoedt het fonds het verlies onder voorwaarden." } },

{ id:"renterisico", titel:"Renterisico: als de markt beweegt", min:12,
  doelen:["uitleggen waar renterisico ontstaat","de rol van swaps en pijplijnrisico beschrijven","het verband met vervroegde aflossing en boeterente leggen"],
  html:`<p>Een geldverstrekker leent uit met een vaste rente voor bijvoorbeeld tien of twintig jaar, maar financiert zich met geld dat korter of anders rentedragend is. Verandert de marktrente, dan verandert de marge. Dat is <b>renterisico</b>.</p>
<h3>Bronnen van renterisico</h3>
<ul><li><b>Looptijdverschil:</b> lange rentevaste hypotheken tegenover kortere spaartegoeden en obligaties.</li>
<li><b>Pijplijnrisico:</b> een renteaanbod of offerte staat maanden vast, terwijl de markt beweegt. Bij nieuwbouw en rentebedenktijd kan de klant ook nog kiezen voor een lagere rente.</li>
<li><b>Vervroegde aflossing:</b> klanten lossen eerder af als de rente daalt (oversluiten, verhuizen). De geldverstrekker moet het geld dan tegen een lagere rente opnieuw uitlenen.</li>
<li><b>Basisrisico:</b> rentes die normaal samen bewegen, doen dat even niet (bijvoorbeeld spaarrente tegenover swaprente).</li></ul>
<h3>Meten</h3>
<p>Banken meten de gevoeligheid van hun winst (netto rente-inkomen, NII) en van de economische waarde van hun balans (EVE) voor renteschokken. Toezichthouders schrijven standaardscenario's voor, zoals een parallelle stijging of daling van de rentecurve.</p>
<h3>Beheersen</h3>
<ul><li><b>Renteswaps:</b> de verstrekker ruilt vaste rente tegen variabele rente om de looptijden op elkaar af te stemmen.</li>
<li><b>Matchende financiering:</b> covered bonds of RMBS met een vergelijkbare looptijd.</li>
<li><b>Prijsbeleid:</b> opslag voor rentebedenktijd en lange offertetermijnen.</li>
<li><b>Vergoeding vervroegde aflossing:</b> compenseert het renteverlies als een klant boven het boetevrije deel aflost.</li></ul>
<div class="vb"><b>Voorbeeld:</b> een verstrekker heeft € 1 miljard aan hypotheken met 20 jaar rentevast tegen 4%. De rente daalt naar 3%. Klanten met ruimte gaan oversluiten. Zonder vergoeding voor vervroegde aflossing zou de verstrekker de swap die hij voor deze leningen afsloot verliesgevend moeten afbouwen.</div>`,
  begrippen:[["Renteswap","Contract om vaste en variabele rente te ruilen."],["Pijplijnrisico","Renterisico tussen aanbod en passeren."],["NII","Netto rente-inkomen: rente-inkomsten min rentekosten."],["EVE","Economische waarde van het eigen vermogen bij een renteschok."],["Covered bond","Obligatie met hypotheken als onderpand."]],
  check:{ v:"Waarom vraagt een geldverstrekker een opslag voor een lange offertetermijn of rentebedenktijd?", o:["Om de notaris te betalen","Omdat hij renterisico loopt in de periode tot het passeren","Omdat de AFM dat verplicht","Om de BKR-registratie te betalen"], g:1, u:"Tussen aanbod en passeren beweegt de markt. Dat pijplijnrisico kost geld om af te dekken." } },

{ id:"kennistoets", titel:"Kennistoets", min:20, quiz:true,
  html:`<p>Toets je kennis met 20 vragen over alle modules. Bij 70% of meer goed heb je de opleiding gehaald en kun je een bewijs van deelname printen. Na het nakijken zie je per vraag de uitleg.</p>` }
];

const OPL_BHM_QUIZ = [
 { v:"Wat is juridisch het verschil tussen de hypothecaire lening en het hypotheekrecht?", o:["Er is geen verschil","De lening is de schuld, het hypotheekrecht is het zekerheidsrecht op de woning","Het hypotheekrecht is de rente","De lening staat in het Kadaster, het hypotheekrecht niet"], g:1, u:"De lening is een overeenkomst; het hypotheekrecht is het zekerheidsrecht dat de geldverstrekker voorrang geeft bij verkoop." },
 { v:"Wat houdt het recht van parate executie in?", o:["De klant mag de woning zelf verkopen","De eerste hypotheeknemer mag de woning zonder vonnis laten veilen","De rechter verkoopt de woning","De notaris mag de rente verhogen"], g:1, u:"Art. 3:268 BW geeft de eerste hypotheeknemer het recht om het onderpand zonder rechterlijk vonnis te laten verkopen." },
 { v:"Welke partij beheert het geld op de kwaliteitsrekening bij de overdracht?", o:["De makelaar","De geldverstrekker","De notaris","Het Kadaster"], g:2, u:"De notaris ontvangt en verdeelt het geld via zijn kwaliteitsrekening (derdengeldrekening)." },
 { v:"Waarom mag een hypotheekadviseur geen provisie van de geldverstrekker ontvangen?", o:["Omdat het belastingtechnisch niet kan","Vanwege het provisieverbod, om de onafhankelijkheid van het advies te waarborgen","Omdat de notaris dat regelt","Dat mag wel"], g:1, u:"Sinds 2013 geldt een provisieverbod voor hypotheekadvies; de klant betaalt de adviseur rechtstreeks." },
 { v:"Wie voert NHG uit?", o:["De AFM","De Stichting Waarborgfonds Eigen Woningen","De Nederlandsche Bank","Het BKR"], g:1, u:"NHG wordt uitgevoerd door de Stichting Waarborgfonds Eigen Woningen (WEW)." },
 { v:"Wat is de NHG-kostengrens in 2027?", o:["€ 470.000","€ 500.000","€ 530.000 voor iedere woning","Er is geen grens"], g:1, u:"De NHG-kostengrens is in 2027 € 500.000, en € 530.000 met energiebesparende voorzieningen (2026: € 470.000)." },
 { v:"Wat is het doel van BKR-registratie?", o:["Woningwaarde bepalen","Overkreditering voorkomen en kredietgevers inzicht geven in lopende kredieten en betalingsproblemen","Klanten belonen voor goed betaalgedrag","Rentes vergelijken"], g:1, u:"Het BKR helpt overkreditering te voorkomen door kredieten en achterstanden te registreren." },
 { v:"Via welke route werkt een ECB-renteverhoging vooral door in de hypotheekrente?", o:["Via de notaris","Via hogere marktrentes (swaprente) en financieringskosten van geldverstrekkers","Via het BKR","Via de leennormen"], g:1, u:"ECB-besluiten en verwachtingen daarover bewegen de marktrente, die de basis vormt van de hypotheekrente." },
 { v:"Wat is SREP?", o:["Een hypotheekvorm","De jaarlijkse beoordeling van een bank door de toezichthouder","Een Europese leennorm","Een BKR-code"], g:1, u:"Het Supervisory Review and Evaluation Process is de jaarlijkse toezichtsbeoordeling die onder meer de pijler 2-kapitaaleis bepaalt." },
 { v:"Welke Europese instantie stelt richtsnoeren op voor kredietverlening en -monitoring (LOM)?", o:["De EBA","De AFM","Het Nibud","De ECB-raad"], g:0, u:"De European Banking Authority publiceerde de Guidelines on loan origination and monitoring (EBA/GL/2020/06)." },
 { v:"Hoeveel bedenktijd heeft een consument minimaal bij een bindend hypotheekaanbod?", o:["3 dagen","7 dagen","14 dagen","30 dagen"], g:2, u:"Bij een bindend aanbod krijgt de consument ten minste 14 dagen bedenktijd." },
 { v:"Wat doet de mid office NIET?", o:["Stukken controleren","Passeerakkoord geven","Fraudesignalen beoordelen","Maandelijkse incasso uitvoeren"], g:3, u:"Incasso gebeurt in het beheer door de back office." },
 { v:"Wat is een taak van de back office?", o:["Het adviesrapport schrijven","Renteherziening aan het einde van de rentevaste periode","De taxatie uitvoeren","De koopovereenkomst opstellen"], g:1, u:"De back office doet tijdig een renteaanbod aan het einde van de rentevaste periode." },
 { v:"Wat is meestal de eerste stap in bijzonder beheer?", o:["Executieveiling","Vroegsignalering en contact met de klant","BKR-registratie","Opzegging van de lening"], g:1, u:"Hoe eerder contact, hoe meer oplossingen. Executie is het laatste middel." },
 { v:"Wat is sinds 2013 de voorwaarde voor renteaftrek bij een nieuwe hypotheek?", o:["Aflossingsvrij tot 50%","Minimaal annuïtair aflossen in maximaal 30 jaar","Een spaarverzekering koppelen","NHG afsluiten"], g:1, u:"Sinds 1 januari 2013 is de rente op een nieuwe lening alleen aftrekbaar bij minimaal annuïtaire aflossing in maximaal 360 maanden." },
 { v:"Bij welke hypotheekvorm daalt de bruto maandlast vanaf het begin?", o:["Annuïteit","Lineair","Aflossingsvrij","Bij geen enkele"], g:1, u:"Bij lineair is de aflossing gelijk en daalt de rente, dus daalt de bruto maandlast." },
 { v:"Waarom vraagt een verkoper vaak een bankgarantie?", o:["Als zekerheid dat de koper aan de koopovereenkomst voldoet, meestal 10% van de koopsom","Om de notaris te betalen","Als vervanging van de hypotheek","Om de overdrachtsbelasting te betalen"], g:0, u:"De bankgarantie vervangt de waarborgsom van meestal 10% van de koopsom." },
 { v:"Wanneer mag een geldverstrekker GEEN vergoeding voor vervroegde aflossing vragen?", o:["Bij aflossing binnen het boetevrije deel","Als de actuele rente lager is dan de contractrente","Bij aflossing met eigen spaargeld boven het boetevrije deel","Bij oversluiten naar een andere geldverstrekker"], g:0, u:"Binnen het boetevrije deel en in situaties zoals verkoop van de woning of overlijden geldt geen vergoeding. Is de actuele rente lager dan de contractrente, dan is er juist wel financieel nadeel." },
 { v:"Waar staat LGD voor?", o:["Loan Guarantee Deposit","Loss Given Default: verliespercentage bij wanbetaling","Lending Gross Debt","Long Grace Duration"], g:1, u:"LGD is het deel van de schuld dat verloren gaat na wanbetaling en verkoop van het onderpand." },
 { v:"Hoe dekken geldverstrekkers renterisico vaak af?", o:["Met renteswaps en passende financiering","Met een BKR-toets","Met een hogere taxatie","Met een bankgarantie"], g:0, u:"Renteswaps en financiering met een vergelijkbare looptijd (covered bonds, RMBS) beperken het renterisico." }
];

ITEMS.push({ id:"opleiding-basis-hypotheekmarkt", cat:"kantoor", kind:"opleiding", model:"gratis",
  title:"Opleiding Basis Hypotheekmarkt", by:"Blinqx V&H",
  summary:"Gratis online opleiding over hoe de Nederlandse hypotheekmarkt werkt: van hypotheekrecht, NHG, BKR en ECB-toezicht tot klantreis, mid- en backoffice, bijzonder beheer, hypotheekvormen en risicomanagement. 20 modules met toetsvragen en een afsluitende kennistoets.",
  free:["20 modules, samen ongeveer 4 uur","Per module leerdoelen, begrippen en een toetsvraag","Afsluitende kennistoets met uitleg per vraag","Certificaat (bewijs van deelname) om te printen","Geen account, er wordt niets opgeslagen"],
  useCases:["Inwerken van nieuwe collega's op kantoor, in de mid- of backoffice","Opfrissen van de basis voor binnendienst en assistenten","Achtergrond voor marketing, sales en IT-collega's die met hypotheken werken"],
  channels:["Eigen gebruik","Inwerkprogramma","Teamoverleg"],
  tags:["opleiding","cursus","training","e-learning","basis","hypotheekmarkt","hypotheekrecht","nhg","bkr","ecb","srep","eba","ssm","klantreis","mid office","back office","bijzonder beheer","hypotheekvormen","bankgarantie","overbruggingshypotheek","boeterente","vergoeding vervroegde aflossing","risicomanagement","acceptatiebeleid","kredietrisico","renterisico","kennistoets","toets","inwerken"],
  compliance:"Deze opleiding is algemene kennis en geen Wft-diploma of erkende PE-activiteit. Cijfers en regels veranderen jaarlijks: controleer altijd de actuele bron (Wft, Regeling hypothecair krediet, NHG-voorwaarden, acceptatiebeleid van de geldverstrekker) voordat je ze in advies of klantcommunicatie gebruikt.",
  opl:{ compliance:"Deze opleiding geeft algemene kennis en is geen Wft-diploma of erkende PE-activiteit. Bedragen, percentages en regels gelden voor de genoemde jaren; controleer voor advies altijd de actuele bron en het acceptatiebeleid van de geldverstrekker.",
    modules:OPL_BHM_MODULES, quiz:OPL_BHM_QUIZ }
});
