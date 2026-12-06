/* Training Basis Hypotheekmarkt. Cijfers gecontroleerd per december 2026; bronnen staan in de modules. */
const OPL_BHM_MODULES = [
{ id:"inhoud", titel:"Welkom: zo werkt deze training", min:15,
  html:`<p>Deze training geeft je in ongeveer acht uur een stevige basis in de Nederlandse hypotheekmarkt. Je leert hoe het hypotheekrecht werkt, wie de spelers zijn, welke regels en toezichthouders de markt sturen en wat er bij een geldverstrekker gebeurt van eerste gesprek tot en met bijzonder beheer. Daarna gaan we in op de producten en op de risico's die een geldverstrekker moet beheersen.</p>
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
<div><b>E. Risico</b>Risico’s van een geldverstrekker, leennormen, de rol van het Nibud, studieschuld, krediet- en renterisico</div>
</div>
<div class="afm"><b>Let op:</b> dit is algemene kennis, geen Wft-diploma en geen erkende PE-activiteit. Wie adviseert of bemiddelt in hypothecair krediet, moet zelf voldoen aan de vakbekwaamheidseisen van de Wft.</div>
<h3>Zo haal je er het meeste uit</h3>
<p>Elke module is opgebouwd uit dezelfde onderdelen: de <b>basis</b> (wat moet je weten), een <b>verdieping</b> (hoe werkt het echt), een <b>voorbeeld uit de praktijk</b> met getallen, de <b>veelgemaakte fouten</b> en <b>vragen voor je eigen werk</b>. Die laatste zijn bedoeld om met je leidinggevende of een collega te bespreken: hoe gaat het bij ons?</p>
<div class="tabel"><table><tr><th>Jouw rol</th><th>Begin met</th><th>Daarna</th></tr>
<tr><td>Binnendienst of klantenservice</td><td>Blok B (product) en D (proces)</td><td>NHG, BKR, studieschuld en het Nibud</td></tr>
<tr><td>Mid office (acceptatie)</td><td>Blok D en de module over leennormen</td><td>BKR, studieschuld, kredietrisico</td></tr>
<tr><td>Back office en bijzonder beheer</td><td>De lening in beheer en Als betalen niet meer lukt</td><td>Boeterente, NHG, BKR</td></tr>
<tr><td>Marketing, sales, IT</td><td>Blok A (fundament) en de klantreis</td><td>Het product en de leennormen</td></tr></table></div>
<p>Reken voor de hele training op ongeveer acht uur. Je hoeft het niet in één keer te doen: werk per blok en doe de kennistoets aan het einde.</p>` },

{ id:"hypotheekrecht", titel:"Wat is een hypotheek juridisch?", min:22,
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
<div class="vb"><b>Voorbeeld:</b> Sanne koopt een appartement van € 360.000 en leent € 340.000. Bij de notaris worden de leveringsakte en de hypotheekakte getekend. De hypotheekakte vermeldt een inschrijving van € 400.000, zodat een latere verhoging voor verduurzaming eenvoudiger is.</div>
<h3>Verdieping: rangorde en extra bedingen</h3>
<ul><li><b>Rangorde:</b> een woning kan met meer dan één hypotheekrecht zijn belast. De volgorde van inschrijving in het Kadaster bepaalt wie het eerst uit de opbrengst wordt betaald. Een eerste hypotheek gaat voor een tweede.</li>
<li><b>Huurbeding (art. 3:264 BW):</b> de klant mag de woning niet zonder toestemming verhuren. Zo voorkomt de geldverstrekker dat een huurder de verkoop bij executie bemoeilijkt.</li>
<li><b>Ontruimingsbeding (art. 3:267 BW):</b> bij executie moet de woning leeg worden opgeleverd.</li>
<li><b>Doorhalen (royement):</b> is de lening volledig afgelost, dan laat de geldverstrekker de hypotheek bij het Kadaster doorhalen. Bij een bankhypotheek gebeurt dat alleen op verzoek, omdat de hypotheek ook voor toekomstige schulden kan dienen.</li></ul>
<h3>Voorbeeld uit de praktijk</h3>
<div class="vb"><b>Casus:</b> Mark en Lisa kopen een woning van € 400.000 met een hypotheek van € 380.000. Bij de notaris tekenen ze twee akten: de leveringsakte (de woning wordt van hen) en de hypotheekakte (de bank krijgt het hypotheekrecht). Beide worden ingeschreven in het Kadaster. Vijf jaar later willen ze € 30.000 extra lenen voor een verbouwing. Omdat de bank een bankhypotheek heeft met een inschrijving van € 420.000, kan dat binnen die inschrijving zonder nieuwe akte (mits de bank de verhoging accepteert).</div>
<h3>Veelgemaakte fouten</h3>
<ul><li>Hypotheek en lening door elkaar halen: de lening is de schuld, de hypotheek is het zekerheidsrecht.</li>
<li>Denken dat de bank eigenaar is van de woning. De klant is eigenaar; de bank heeft een recht op de woning als zekerheid.</li>
<li>Vergeten dat beide partners de akte moeten tekenen als de woning van beiden is.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Werken wij met een bankhypotheek of met een vaste inschrijving per lening?</li>
<li>Wat doen wij als een klant vraagt om de hypotheek na volledige aflossing door te halen?</li></ol>` ,
  begrippen:[["Hypotheekrecht","Zekerheidsrecht op een registergoed waarmee de geldverstrekker zich bij voorrang kan verhalen.","https://wetten.overheid.nl/BWBR0005291"],["Hypotheekakte","Notariële akte waarmee het hypotheekrecht wordt gevestigd; ingeschreven in het Kadaster.","https://www.kadaster.nl/"],["Parate executie","Recht van de eerste hypotheeknemer om het onderpand zonder rechterlijk vonnis te laten verkopen (art. 3:268 BW).","https://wetten.overheid.nl/BWBR0005291"],["Bankhypotheek","Hypotheek als zekerheid voor alle huidige en toekomstige schulden aan dezelfde geldverstrekker."],["Inschrijving","Het bedrag waarvoor het hypotheekrecht in het Kadaster staat; kan hoger zijn dan de lening."]],
  bronnen:[["AFM: hypotheken (sector)", "https://www.afm.nl/nl-nl/sector/themas/hypotheken"], ["DNB", "https://www.dnb.nl/"], ["ECB-Bankentoezicht (SSM)", "https://www.bankingsupervision.europa.eu/about/thessm/html/index.en.html"]],
  bronnen:[["Burgerlijk Wetboek Boek 3 (hypotheekrecht, art. 3:227 e.v.)", "https://wetten.overheid.nl/BWBR0005291"], ["Kadaster", "https://www.kadaster.nl/"]],
  check:{ v:"Wanneer ontstaat een hypotheekrecht?", o:["Bij het tekenen van de offerte","Bij inschrijving van de notariële hypotheekakte in de openbare registers","Bij de eerste maandbetaling","Bij goedkeuring door de mid office"], g:1, u:"Het hypotheekrecht ontstaat door een notariële akte die wordt ingeschreven in de openbare registers van het Kadaster." } },

{ id:"ketenpartijen", titel:"Partijen in de hypotheekketen: wie doet wat", min:22,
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
<div class="afm"><b>Provisieverbod:</b> sinds 2013 mag een adviseur geen provisie van de geldverstrekker ontvangen voor hypotheekadvies. De klant betaalt de adviseur rechtstreeks (fee). Zo blijft het advies onafhankelijk van de beloning.</div>
<h3>Voorbeeld uit de praktijk: wie doet wat bij één aankoop</h3>
<div class="tabel"><table><tr><th>Moment</th><th>Partij</th><th>Wat gebeurt er</th></tr>
<tr><td>Bod en koopovereenkomst</td><td>Makelaar(s), verkoper, koper</td><td>Koopovereenkomst met financieringsvoorbehoud</td></tr>
<tr><td>Advies</td><td>Hypotheekadviseur</td><td>Klantprofiel, berekening, advies, aanvraag via HDN</td></tr>
<tr><td>Taxatie</td><td>Taxateur en validatie-instituut</td><td>Marktwaarde vaststellen en controleren</td></tr>
<tr><td>Toets</td><td>Geldverstrekker (of servicer)</td><td>BKR, inkomen, onderpand, leennormen, eventueel NHG</td></tr>
<tr><td>Aanbod</td><td>Geldverstrekker</td><td>Bindend aanbod met ESIS</td></tr>
<tr><td>Akten</td><td>Notaris, Kadaster</td><td>Levering en hypotheek tekenen en inschrijven</td></tr>
<tr><td>Beheer</td><td>Geldverstrekker of servicer</td><td>Incasso, wijzigingen, renteherziening</td></tr></table></div>
<h3>Verdieping: wie heeft welke vergunning</h3>
<ul><li>Een adviseur of bemiddelaar heeft een vergunning van de AFM nodig, of werkt onder de vergunning van een ander (verbonden bemiddelaar). Het AFM-register laat zien wie een vergunning heeft.</li>
<li>Adviseurs die adviseren over hypotheken moeten vakbekwaam zijn (Wft-diploma's en permanente educatie).</li>
<li>Geldverstrekkers hebben een vergunning als bank of als aanbieder van krediet; verzekeraars en fondsen werken via een eigen vergunning of via een vergunninghoudende partij.</li>
<li>Klachten die niet worden opgelost, kan de klant voorleggen aan het Kifid.</li></ul>
<h3>Veelgemaakte fouten</h3>
<ul><li>Aannemen dat de partij op de brief ook de geldverstrekker is: bij een regiepartij is de servicer vaak het aanspreekpunt.</li>
<li>Vergeten dat een makelaar die adviseert over een hypotheek ook een Wft-vergunning nodig heeft.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Welke partijen in de keten spreek jij in je werk, en welke ken je alleen van naam?</li>
<li>Waar kan een klant terecht met een klacht, en hoe snel moet die worden behandeld?</li></ol>`,
  begrippen:[["Geldverstrekker","Partij die het geld leent en hypotheeknemer wordt."],["Servicer","Uitvoerder van acceptatie en beheer namens een geldverstrekker."],["Serviceprovider","Organisatie die adviseurs toegang geeft tot geldverstrekkers, software en ondersteuning."],["Execution only","Afsluiten zonder advies; met waarschuwing en kennis- en ervaringstoets.","https://www.afm.nl/nl-nl/sector/themas/hypotheken"],["Kwaliteitsrekening","Derdengeldrekening van de notaris waarop het geld bij de overdracht staat."]],
  bronnen:[["AFM: hypotheken (sector)", "https://www.afm.nl/nl-nl/sector/themas/hypotheken"], ["NHG", "https://www.nhg.nl/"], ["BKR", "https://www.bkr.nl/"], ["HDN", "https://www.hdn.nl/"], ["Kadaster", "https://www.kadaster.nl/"], ["Kifid", "https://www.kifid.nl/"], ["Nibud: hogere hypotheek in 2027", "https://www.nibud.nl/nieuws/hogere-hypotheek-in-2027-maar-daarmee-koopwoning-nog-niet-dichterbij/"]],
  check:{ v:"Welke partij voert namens een pensioenfonds de acceptatie en het beheer van hypotheken uit?", o:["De AFM","Een servicer of volmachtpartij","Het Kadaster","Het BKR"], g:1, u:"Fondsen en verzekeraars besteden de uitvoering vaak uit aan een servicer die acceptatie en beheer doet." } },

{ id:"ecb", titel:"Van rentebesluit tot maandlast: de rol van de ECB", min:22,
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
<h3>Voorbeeld uit de praktijk: wat een halve procent doet</h3>
<div class="tabel"><table><tr><th>Hypotheek € 300.000, annuïteit 30 jaar</th><th>Bruto maandlast</th></tr>
<tr><td>Rente 3,5%</td><td>€ 1.347</td></tr>
<tr><td>Rente 4,0%</td><td>€ 1.432</td></tr>
<tr><td>Verschil</td><td>€ 85 per maand, ruim € 1.000 per jaar</td></tr></table></div>
<p class="hint">Eigen berekening, bruto, zonder hypotheekrenteaftrek.</p>
<h3>Verdieping: waarom de hypotheekrente niet direct meebeweegt</h3>
<ul><li><b>Verwachtingen:</b> de markt prijst verwachte rentebesluiten vooraf in. Een verlaging die al werd verwacht, verandert de swaprente nauwelijks.</li>
<li><b>Looptijd:</b> de ECB-rente is een korte rente. De rente voor 10 of 20 jaar vast hangt meer af van verwachtingen over inflatie en groei op lange termijn.</li>
<li><b>Opslagen:</b> concurrentie, fundingkosten en risico bepalen het deel boven de swaprente. Die kunnen bewegen terwijl de ECB-rente gelijk blijft.</li>
<li><b>Variabele rente:</b> reageert wel sneller op ECB-besluiten, omdat die op korte rentes is gebaseerd.</li></ul>
<h3>Veelgemaakte fouten</h3>
<ul><li>Klanten vertellen dat de hypotheekrente “dus” daalt na een renteverlaging. Dat is niet zeker; zeg liever dat de rente afhangt van de markt.</li>
<li>De depositorente en de hypotheekrente door elkaar halen in communicatie.</li></ul>
<div class="afm"><b>Let op (communicatie):</b> voorspel geen rentes in klantcommunicatie. Noem je een rente in een advertentie, dan gelden extra informatieverplichtingen.</div>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Hoe snel past onze organisatie de tarieven aan na een beweging in de markt?</li>
<li>Wat zeg je tegen een klant die vraagt of hij beter kan wachten met vastzetten?</li></ol>
<p class="bron">Bron: ECB, persberichten monetair beleid 10 september en 29 oktober 2026.</p>`,
  begrippen:[["Depositorente","Rente die banken krijgen op geld dat ze bij de ECB stallen; het belangrijkste beleidsinstrument.","https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html"],["Swaprente","Marktrente voor een vaste looptijd; basis voor de prijs van rentevaste hypotheken."],["Opslag","Deel van de hypotheekrente bovenop de financieringskosten: risico, kosten, kapitaal en marge."],["Monetaire transmissie","De manier waarop rentebesluiten doorwerken in de economie.","https://www.ecb.europa.eu/ecb/tasks/monpol/html/index.en.html"]],
  bronnen:[["ECB: besluiten monetair beleid", "https://www.ecb.europa.eu/press/govcdec/mopo/html/index.en.html"], ["ECB: officiële rentetarieven", "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html"], ["ECB: hoe monetair beleid werkt", "https://www.ecb.europa.eu/ecb/tasks/monpol/html/index.en.html"], ["DNB", "https://www.dnb.nl/"]],
  check:{ v:"Welke rente bepaalt vooral de prijs van een hypotheek met 10 jaar rentevast?", o:["De depositorente van vandaag","De 10-jaars swaprente en de financieringskosten van de geldverstrekker","De spaarrente","De wettelijke rente"], g:1, u:"Lange rentevaste periodes volgen vooral de lange marktrente (swaprente), die verwachtingen over toekomstig ECB-beleid en inflatie bevat." } },

{ id:"srep", titel:"Toezicht op banken: SSM, SREP en EBA", min:24,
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
<h3>Verdieping: wat toezicht op de bank betekent voor jouw werk</h3>
<p>Het bankentoezicht klinkt ver weg, maar het komt terug in het dagelijkse werk:</p>
<ul><li><b>Dossierkwaliteit:</b> toezichthouders trekken steekproeven van dossiers. Een ontbrekend document of een onduidelijke afwijking van het beleid wordt een bevinding.</li>
<li><b>Data:</b> rapportages aan de toezichthouder komen uit dezelfde systemen waarin jij gegevens vastlegt. Een verkeerd ingevoerd inkomen of energielabel werkt door tot in de kapitaalberekening.</li>
<li><b>Beleid en uitzonderingen:</b> elke afwijking van het acceptatiebeleid moet worden onderbouwd en door de juiste persoon worden goedgekeurd.</li>
<li><b>Uitbesteding:</b> werkt jouw organisatie voor een bank (bijvoorbeeld als servicer), dan gelden de eisen van de toezichthouder via het contract ook voor jou.</li></ul>
<h3>Voorbeeld uit de praktijk</h3>
<div class="vb"><b>Casus:</b> bij een thematisch onderzoek naar kredietacceptatie vraagt de toezichthouder 100 recente dossiers op. In 12 dossiers is het inkomen niet volgens het eigen beleid gecontroleerd, en in 5 dossiers is een afwijking zonder onderbouwing goedgekeurd. De bank krijgt een bevinding en moet binnen een termijn een herstelplan uitvoeren. Dat betekent extra controles, opleiding en vaak een tijdelijke vertraging in de acceptatie.</div>
<h3>Veelgemaakte fouten</h3>
<ul><li>Denken dat toezicht alleen voor het bestuur en de risk-afdeling is.</li>
<li>Afwijkingen mondeling afstemmen zonder vastlegging in het dossier.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Hoe leg jij vast waarom een dossier is goedgekeurd als het afwijkt van het beleid?</li>
<li>Welke gegevens die jij invoert, gaan naar rapportages voor de toezichthouder?</li></ol>
<p class="bron">Bronnen: ECB-lijst van significante instellingen (1 september 2026), EBA/GL/2020/06, ECB-Bankentoezicht, Toezichtsprioriteiten 2026-2028 en 2027-2029.</p>`,
  begrippen:[["SSM","Single Supervisory Mechanism: Europees bankentoezicht door ECB en nationale toezichthouders.","https://www.bankingsupervision.europa.eu/about/thessm/html/index.en.html"],["SREP","Supervisory Review and Evaluation Process: jaarlijkse beoordeling van een bank.","https://www.bankingsupervision.europa.eu/banking/srep/html/index.en.html"],["P2R / P2G","Pijler 2-vereiste (bindend) en pijler 2-richtsnoer (verwachting) bovenop de minimumkapitaaleis.","https://www.bankingsupervision.europa.eu/banking/srep/html/index.en.html"],["EBA","European Banking Authority: maakt Europese regels en richtsnoeren voor banken.","https://www.eba.europa.eu/"],["LOM","EBA-richtsnoeren voor kredietverlening en -monitoring (Loan Origination and Monitoring).","https://www.eba.europa.eu/activities/single-rulebook/regulatory-activities/credit-risk/guidelines-loan-origination-and-monitoring"]],
  bronnen:[["ECB: wat is het SSM", "https://www.bankingsupervision.europa.eu/about/thessm/html/index.en.html"], ["ECB: SREP", "https://www.bankingsupervision.europa.eu/banking/srep/html/index.en.html"], ["ECB: toezichtsprioriteiten", "https://www.bankingsupervision.europa.eu/banking/priorities/html/index.en.html"], ["ECB: lijst onder toezicht staande banken", "https://www.bankingsupervision.europa.eu/banking/list/html/index.en.html"], ["EBA: richtsnoeren kredietverlening en monitoring (LOM)", "https://www.eba.europa.eu/activities/single-rulebook/regulatory-activities/credit-risk/guidelines-loan-origination-and-monitoring"], ["DNB: toezicht", "https://www.dnb.nl/"]],
  check:{ v:"Wat is het directe gevolg van een zwakke SREP-score voor een bank?", o:["Een lagere hypotheekrente","Een hogere pijler 2-kapitaaleis of extra maatregelen","Geen toezicht meer door DNB","Automatische NHG op alle leningen"], g:1, u:"De SREP-uitkomst bepaalt onder meer de pijler 2-kapitaaleis. Een zwakke score betekent meer kapitaal of maatregelen, wat ook de prijs en het beleid voor hypotheken kan raken." } },

{ id:"producten", titel:"De bouwstenen van een hypotheek", min:20,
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
<li><b>Verhuurhypotheek:</b> voor een woning die wordt verhuurd; valt niet onder de regels voor de eigen woning.</li></ul>
<h3>Voorbeeld uit de praktijk: een hypotheek in leningdelen</h3>
<div class="vb"><b>Casus:</b> Fatima koopt een woning van € 400.000 en leent € 360.000. De LTV is 360.000 / 400.000 = 90%. Ze kiest:
<ul><li>leningdeel 1: € 300.000 annuïtair, 20 jaar rentevast;</li>
<li>leningdeel 2: € 60.000 lineair, 10 jaar rentevast.</li></ul>
Beide delen moeten fiscaal aan de aflossingseis voldoen. De rente-opslag hangt af van de LTV: als ze na een paar jaar door aflossing en waardestijging onder de 80% komt, kan ze bij veel geldverstrekkers een lagere opslag krijgen (risicoklasse-aanpassing).</div>
<h3>Annuïtair of lineair: het verschil in de eerste maand</h3>
<div class="tabel"><table><tr><th>€ 300.000, 30 jaar, 4,0%</th><th>Eerste bruto maandlast</th><th>Daarna</th></tr>
<tr><td>Annuïtair</td><td>€ 1.432</td><td>Gelijk (bruto)</td></tr>
<tr><td>Lineair</td><td>€ 1.833</td><td>Dalend</td></tr></table></div>
<p class="hint">Eigen berekening, bruto, zonder hypotheekrenteaftrek. Lineair is in het begin duurder, maar over de hele looptijd betaal je minder rente.</p>
<h3>Verdieping: rentevormen</h3>
<ul><li><b>Vaste rente:</b> zekerheid voor de gekozen periode; bij langere periodes meestal een hogere rente.</li>
<li><b>Variabele rente:</b> beweegt mee met de markt; vaak lager, maar met risico op stijging.</li>
<li><b>Rentebedenktijd:</b> na afloop van de periode kan de klant kiezen, of de rente daalt mee in de offerteperiode. Voorwaarden verschillen per geldverstrekker.</li></ul>
<h3>Veelgemaakte fouten</h3>
<ul><li>Vergeten dat de rente-opslag verandert als de LTV daalt; klanten hoeven dat soms zelf aan te vragen.</li>
<li>Annuïtair en lineair verwarren in de bruto/netto-uitleg aan de klant.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Past onze organisatie de risico-opslag automatisch aan, of moet de klant het aanvragen?</li>
<li>Welke rentevaste periodes worden bij ons het meest gekozen, en waarom?</li></ol>`,
  begrippen:[["Leningdeel","Deel van de hypotheek met eigen aflosvorm en rente."],["LTV","Loan to value: lening gedeeld door marktwaarde."],["Risico-opslag","Renteverhoging die afhangt van de LTV."],["Rentemiddeling","Boeterente verwerken in een nieuwe, gemiddelde rente."],["Meeneemregeling","Bestaande lening en rente meenemen naar een nieuwe woning."]],
  bronnen:[["AFM: hypotheek (consumenten)", "https://www.afm.nl/nl-nl/consumenten/themas/producten/hypotheek"], ["Tijdelijke regeling hypothecair krediet", "https://wetten.overheid.nl/BWBR0032503"]],
  check:{ v:"Wat gebeurt er meestal met de rente als de verhouding lening/woningwaarde (LTV) daalt?", o:["De rente stijgt","De rente kan dalen omdat het risico voor de geldverstrekker lager is","De rente blijft altijd gelijk","De hypotheek moet worden afgelost"], g:1, u:"Een lagere LTV betekent een lagere risicoklasse en dus vaak een lagere rente." } },

{ id:"hypotheekvormen", titel:"Aflosvormen en fiscale regels", min:24,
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
<h3>Voorbeeld uit de praktijk: bruto en netto</h3>
<div class="tabel"><table><tr><th>Annuïteit € 300.000, 30 jaar, 4,0%, WOZ € 400.000</th><th>Jaar 1</th></tr>
<tr><td>Betaalde rente</td><td>circa € 11.900</td></tr>
<tr><td>Eigenwoningforfait (0,35% van de WOZ)</td><td>€ 1.400</td></tr>
<tr><td>Aftrekbaar saldo</td><td>circa € 10.500</td></tr>
<tr><td>Belastingvoordeel tegen 37,56% (2026)</td><td>circa € 3.945 per jaar, € 329 per maand</td></tr>
<tr><td>Bruto maandlast</td><td>€ 1.432</td></tr>
<tr><td>Netto maandlast (indicatief)</td><td>circa € 1.103</td></tr></table></div>
<p class="hint">Eigen, vereenvoudigde berekening. Het voordeel daalt elk jaar, omdat het rentedeel van de annuïteit daalt. Het percentage voor 2027 is nog een voorstel uit het Belastingplan.</p>
<h3>Verdieping: wanneer is de rente aftrekbaar</h3>
<ul><li>De lening is gebruikt voor aankoop, verbouwing of onderhoud van de eigen woning (eigenwoningschuld).</li>
<li>De lening wordt minimaal annuïtair in 30 jaar afgelost (voor leningen vanaf 2013).</li>
<li>De aftrek geldt maximaal 30 jaar.</li>
<li>Bij overwaarde die wordt meegenomen naar een nieuwe woning (bijleenregeling) is alleen het deel boven de meegenomen overwaarde aftrekbaar.</li></ul>
<h3>Veelgemaakte fouten</h3>
<ul><li>De bijleenregeling vergeten bij een verhuizing: de klant denkt dat de hele nieuwe lening aftrekbaar is.</li>
<li>Bruto en netto door elkaar gebruiken in klantcommunicatie.</li>
<li>Bij oversluiten een oude aflossingsvrije lening verhogen zonder te checken of het overgangsrecht blijft gelden.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Hoe leggen wij de netto maandlast uit aan klanten, en met welk tarief rekenen we?</li>
<li>Hoe controleren we bij verhuizing of de bijleenregeling goed is toegepast?</li></ol>
<p class="bron">Bronnen: Belastingdienst, rijksoverheid.nl (Belastingplan 2027), Regeling hypothecair krediet.</p>`,
  begrippen:[["Annuïteitenhypotheek","Gelijke bruto maandlast; rente daalt en aflossing stijgt."],["Lineaire hypotheek","Gelijke aflossing per maand; lasten dalen."],["Aflossingsvrij","Geen aflossing tijdens de looptijd; aan het einde volledige schuld."],["Aflossingseis","Fiscale voorwaarde: minstens annuïtair aflossen in 30 jaar.","https://www.belastingdienst.nl/wps/wcm/connect/nl/koopwoning/koopwoning"],["Overgangsrecht","Oude leningen van vóór 2013 houden onder voorwaarden renteaftrek.","https://www.belastingdienst.nl/wps/wcm/connect/nl/koopwoning/koopwoning"]],
  bronnen:[["Belastingdienst: koopwoning", "https://www.belastingdienst.nl/wps/wcm/connect/nl/koopwoning/koopwoning"], ["AFM: hypotheek (consumenten)", "https://www.afm.nl/nl-nl/consumenten/themas/producten/hypotheek"]],
  check:{ v:"Welke hypotheekvorm heeft de laagste totale rentekosten bij gelijke rente en looptijd?", o:["Aflossingsvrij","Annuïteit","Lineair","Ze zijn allemaal gelijk"], g:2, u:"Bij lineair los je vanaf het begin het meeste af, waardoor de schuld en dus de rente sneller daalt." } },

{ id:"bankgarantie", titel:"Kopen vóór verkopen: bankgarantie en overbrugging", min:20,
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
<h3>Voorbeeld uit de praktijk</h3>
<div class="vb"><b>Casus:</b> Ahmed en Eva kopen een woning van € 450.000 en hebben hun oude woning nog niet verkocht. De waarborgsom is 10%: € 45.000. Ze kiezen een bankgarantie in plaats van contant geld; de kosten zijn eenmalig en verschillen per aanbieder (op aanvraag). Hun oude woning is € 400.000 waard en heeft nog € 200.000 hypotheek. De overwaarde is € 200.000. Als de geldverstrekker 90% van de overwaarde wil overbruggen (marktpraktijk, verschilt per verstrekker), is dat maximaal € 180.000. Zolang de oude woning niet is verkocht, betalen ze rente over de oude hypotheek, de overbrugging en de nieuwe hypotheek.</div>
<h3>Verdieping: de lasten tijdens de overbrugging</h3>
<ul><li>Bij de beoordeling kijkt de geldverstrekker of de klant de dubbele lasten een bepaalde tijd kan dragen, vaak met hulp van eigen geld of een buffer.</li>
<li>Verkoopt de oude woning lager dan verwacht, dan blijft er minder over om de overbrugging af te lossen. Soms moet de klant dat aanvullen met eigen geld.</li>
<li>Een getekende verkoopovereenkomst van de oude woning zonder voorbehouden geeft meer zekerheid dan een taxatie alleen.</li></ul>
<h3>Veelgemaakte fouten</h3>
<ul><li>Een te optimistische verkoopprijs van de oude woning aannemen.</li>
<li>De looptijd van de overbrugging te kort kiezen.</li>
<li>Vergeten dat de bankgarantie op tijd bij de notaris moet zijn (de termijn staat in de koopovereenkomst).</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Hoe toetsen wij of een klant dubbele lasten kan dragen?</li>
<li>Wat gebeurt er bij ons als de oude woning na de looptijd van de overbrugging nog niet is verkocht?</li></ol>
<p class="bron">Percentages en termijnen verschillen per geldverstrekker; controleer altijd het acceptatiebeleid.</p>`,
  begrippen:[["Waarborgsom","Zekerheid voor de verkoper, meestal 10% van de koopsom."],["Bankgarantie","Garantie van een geldverstrekker in plaats van een waarborgsom in contanten."],["Overbruggingshypotheek","Tijdelijke lening op de overwaarde van de oude woning."],["Dubbele lasten","Periode waarin de klant voor twee woningen betaalt."]],
  check:{ v:"Waarvoor dient een overbruggingshypotheek?", o:["Om een verbouwing te betalen","Om de overwaarde van de oude, nog niet verkochte woning tijdelijk te gebruiken voor de nieuwe woning","Om de boeterente te betalen","Om een restschuld af te lossen"], g:1, u:"De overbrugging maakt de overwaarde van de oude woning beschikbaar tot die is verkocht." } },

{ id:"boeterente", titel:"Eerder aflossen: de vergoeding (boeterente)", min:22,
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
<h3>Voorbeeld uit de praktijk</h3>
<div class="vb"><b>Casus (vereenvoudigd):</b> Joost heeft € 300.000 tegen 4,0% met nog 8 jaar rentevast. Hij wil oversluiten. De vergelijkingsrente voor de resterende periode is 3,0%. Hij mag 10% per jaar boetevrij aflossen, dus de vergoeding wordt berekend over € 270.000. Het renteverschil is 1% × € 270.000 = € 2.700 per jaar. Contant gemaakt over 8 jaar tegen 3% is dat ongeveer € 19.000. Elke geldverstrekker heeft eigen rekenregels binnen art. 81c Bgfo; de uitkomst kan daarom per verstrekker verschillen.</div>
<h3>Verdieping: wat een klant kan doen</h3>
<ul><li><b>Eerst boetevrij aflossen:</b> gebruik de boetevrije ruimte (vaak per kalenderjaar) voordat je de rest aflost.</li>
<li><b>Wachten tot de renteherziening:</b> op de renteherzieningsdatum is aflossen vrijwel altijd zonder vergoeding.</li>
<li><b>Rentemiddeling:</b> de vergoeding wordt verwerkt in een nieuwe, gemiddelde rente. Dat voelt goedkoper, maar kan over de looptijd duurder uitvallen.</li>
<li><b>Verhuizen:</b> bij verkoop van de woning is aflossen bij veel verstrekkers zonder vergoeding.</li></ul>
<h3>Veelgemaakte fouten</h3>
<ul><li>Een vergoeding noemen als “boete”: juridisch is het een vergoeding voor het financiële nadeel van de verstrekker.</li>
<li>De klant niet wijzen op de boetevrije ruimte of de herzieningsdatum.</li>
<li>Een indicatie geven zonder vermelding dat de definitieve berekening van de verstrekker komt.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Hoe geven wij klanten een indicatie van de vergoeding, en hoe lang is die geldig?</li>
<li>Hoe leggen we rentemiddeling uit zonder het mooier voor te stellen dan het is?</li></ol>
<p class="bron">Bronnen: art. 81c Bgfo, AFM-leidraad vergoeding vervroegde aflossing (2017), AFM-sectorbrief (18 april 2023).</p>`,
  begrippen:[["Vergoeding vervroegde aflossing","Compensatie voor het renteverlies van de geldverstrekker; in de volksmond boeterente.","https://wetten.overheid.nl/BWBR0020421"],["Boetevrij aflossen","Deel dat jaarlijks zonder vergoeding mag worden afgelost."],["Contante waarde","Huidige waarde van toekomstige bedragen."],["Vergelijkingsrente","Rente waarmee het renteverschil wordt berekend."]],
  bronnen:[["Bgfo (art. 81c, vergoeding vervroegde aflossing)", "https://wetten.overheid.nl/BWBR0020421"], ["AFM: hypotheken (sector)", "https://www.afm.nl/nl-nl/sector/themas/hypotheken"]],
  check:{ v:"Een klant heeft 4,5% rente vast en de actuele vergelijkbare rente is 5,0%. Hij lost vervroegd af. Wat geldt voor de vergoeding?", o:["Hij betaalt een hoge vergoeding","Er is geen financieel nadeel voor de geldverstrekker, dus geen vergoeding","Hij betaalt altijd 1%","Hij betaalt de rente voor de hele looptijd"], g:1, u:"De vergoeding mag niet hoger zijn dan het financiële nadeel. Is de actuele rente hoger dan de contractrente, dan is er geen nadeel." } },

{ id:"nhg", titel:"Zekerheid met Nationale Hypotheek Garantie", min:22,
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
<h3>Voorbeeld uit de praktijk</h3>
<div class="vb"><b>Casus:</b> Sophie (29) koopt in 2027 een woning van € 420.000 en leent € 400.000 met NHG. De borgtochtprovisie is 0,4% van € 400.000 = € 1.600, eenmalig. Die kosten zijn fiscaal aftrekbaar als financieringskosten. Met NHG krijgt ze bij de meeste geldverstrekkers een lagere rente dan zonder. Als ze later door werkloosheid of scheiding haar woning met verlies moet verkopen, kan NHG de restschuld onder voorwaarden overnemen.</div>
<h3>Verdieping: wanneer NHG niet uitkeert</h3>
<ul><li>Als de klant niet aan de voorwaarden heeft voldaan, bijvoorbeeld onjuiste informatie bij de aanvraag.</li>
<li>Als de geldverstrekker zich niet aan de normen heeft gehouden, kan NHG het verlies (gedeeltelijk) weigeren.</li>
<li>Als de restschuld is ontstaan door verwijtbaar handelen van de klant.</li>
<li>Bij het buiten de NHG-normen verhogen van de lening.</li></ul>
<p>Daarom is het voor iedereen in de keten belangrijk om de NHG-normen precies te volgen: een kleine fout bij de aanvraag kan jaren later het verschil maken tussen kwijtschelding en een restschuld voor de klant.</p>
<h3>Veelgemaakte fouten</h3>
<ul><li>Vergeten dat de kostengrens de hele hypotheek betreft, inclusief eventuele energiebesparende maatregelen tot de hogere grens.</li>
<li>Een BKR-codering niet toetsen aan de NHG-normen (zie de module over het BKR).</li>
<li>Klanten beloven dat NHG “altijd” de restschuld overneemt.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Hoe controleren wij of een aanvraag aan alle NHG-normen voldoet?</li>
<li>Wat is ons rentevoordeel voor NHG, en hoe leggen we dat uit aan de klant?</li></ol>
<p class="bron">Bronnen: NHG Voorwaarden &amp; Normen 2026, NHG Jaarverslag 2025, Kamerbrief NHG 2027 (1 oktober 2026).</p>`,
  begrippen:[["NHG","Nationale Hypotheek Garantie: borgstelling door de Stichting WEW.","https://www.nhg.nl/"],["Stichting WEW","Stichting Waarborgfonds Eigen Woningen, uitvoerder van NHG.","https://www.nhg.nl/"],["Kostengrens","Maximaal bedrag van de hypotheek waarvoor NHG mogelijk is.","https://www.nhg.nl/voorwaarden-normen/"],["Borgtochtprovisie","Eenmalige vergoeding voor NHG, als percentage van de lening.","https://www.nhg.nl/voorwaarden-normen/"],["Achtervang","Rijk en gemeenten springen bij als het fonds tekort zou schieten."]],
  bronnen:[["NHG", "https://www.nhg.nl/"], ["NHG: voorwaarden en normen", "https://www.nhg.nl/voorwaarden-normen/"]],
  check:{ v:"Wat betekent NHG voor de geldverstrekker?", o:["Een hogere rente","Zekerheid dat een eventueel verlies bij gedwongen verkoop (onder voorwaarden) wordt vergoed","Geen toetsing van het inkomen","Vrijstelling van het BKR"], g:1, u:"NHG staat borg richting de geldverstrekker. Daardoor is het risico lager en is de rente meestal lager." } },

{ id:"bkr", titel:"Kredietregistratie: wat het BKR vastlegt", min:24,
  doelen:["uitleggen wat het BKR registreert en waarom","de contractsoorten en coderingen A, H en 1 tot en met 5 lezen","de invloed van een codering op de verstrekking (met en zonder NHG) inschatten"],
  html:`<p>Het <b>BKR</b> (Stichting Bureau Krediet Registratie, Tiel) beheert het <b>Centraal Krediet Informatiesysteem (CKI)</b>. Kredietgevers melden daarin leningen en betalingsproblemen, en raadplegen het voordat ze krediet verlenen. Doel: overkreditering voorkomen en consumenten beschermen.</p>
<h3>Wat staat erin over hypotheken</h3>
<ul><li><b>Hypotheek op de eigen woning (code HY):</b> wordt <b>niet</b> geregistreerd zolang alles goed gaat. Pas bij een achterstand of andere bijzonderheid volgt een melding, zonder bedrag.</li>
<li><b>Hypotheek op overige onroerende zaken (HO),</b> zoals een tweede woning of verhuurde woning: wordt wel gewoon gemeld, vanaf € 250.</li>
<li><b>Restschuld na verkoop:</b> wordt geregistreerd met een eigen code (RH, of RN bij NHG).</li></ul>
<h3>Welke contracten staan erin (contractsoorten)</h3>
<div class="tabel"><table><tr><th>Code</th><th>Contractsoort</th><th>Wanneer gemeld</th></tr>
<tr><td>AK</td><td>Aflopend krediet, zoals een persoonlijke lening</td><td>Altijd, vanaf € 250</td></tr>
<tr><td>RK</td><td>Revolverend (doorlopend) krediet, ook roodstand en creditcard met kredietlimiet</td><td>Altijd, vanaf € 250</td></tr>
<tr><td>OA</td><td>Operational autolease (private lease)</td><td>Altijd, vanaf € 250</td></tr>
<tr><td>HY</td><td>Hypotheek op de eigen woning</td><td>Alleen bij een achterstand of bijzonderheid</td></tr>
<tr><td>HO</td><td>Hypotheek op overige onroerende zaken (tweede woning, verhuur)</td><td>Altijd</td></tr>
<tr><td>RH / RN</td><td>Restschuld na verkoop van de woning, zonder / met NHG</td><td>Altijd</td></tr>
<tr><td>SK / SH</td><td>Saneringskrediet / schuldhulpverlening</td><td>Altijd</td></tr>
<tr><td>RO</td><td>Overige financiële verplichtingen, zoals een betalingsregeling bij een niet-kredietverstrekker</td><td>Alleen bij een achterstand (4 maanden en meer dan € 250)</td></tr>
<tr><td>ZK / ZO</td><td>Zakelijk krediet / zakelijke overige verplichtingen</td><td>ZK vanaf € 1.000; ZO alleen bij achterstand</td></tr></table></div>
<p>Een DUO-studieschuld staat <b>niet</b> in het BKR, maar telt wel mee in de hypotheektoets (zie de module over studieschuld).</p>
<h3>De coderingen</h3>
<div class="tabel"><table><tr><th>Codering</th><th>Betekenis</th></tr>
<tr><td><b>A</b></td><td>Achterstandsmelding. Bij HY na 3 volledige maandtermijnen achterstand; bij AK, SK en OA na 2 maanden; bij RK en restschuld na 3 maanden.</td></tr>
<tr><td><b>H</b></td><td>Herstelmelding: de achterstand is ingelopen en het contract loopt gewoon door.</td></tr>
<tr><td><b>1</b></td><td>Na een achterstand is een aflossingsregeling getroffen.</td></tr>
<tr><td><b>2</b></td><td>De kredietgever heeft de vordering opgeëist (het hele bedrag ineens).</td></tr>
<tr><td><b>3</b></td><td>De kredietgever heeft € 250 of meer afgeboekt: dat bedrag is niet terugbetaald.</td></tr>
<tr><td><b>4</b></td><td>De consument is (of was) onbereikbaar voor de kredietgever.</td></tr>
<tr><td><b>5</b></td><td>Schriftelijke preventieve betalingsregeling van minimaal 4 maanden bij een hypotheek, om een achterstand te voorkomen.</td></tr></table></div>
<p>Je ziet ze vaak samen, zoals <b>A1</b> (achterstand, daarna regeling), <b>A2</b> (achterstand, daarna opgeëist) of <b>A3</b> (achterstand en afboeking). Een <b>H</b> erachter betekent dat de achterstand is hersteld.</p>
<h3>Bewaartermijn</h3>
<ul><li>Een contract blijft 5 jaar zichtbaar na de werkelijke einddatum.</li>
<li>Na herstel blijft de codering 5 jaar zichtbaar vanaf de datum van de herstelmelding.</li>
<li>Staat er na 5 jaar nog een A-codering zonder herstel op een lopend contract, dan legt het BKR dat aan de kredietgever voor ter beoordeling.</li>
<li>Een preventieve regeling (code 5) bij een hypotheek op de eigen woning wordt na afloop verwijderd als er verder niets is gemeld. Zo worden klanten aangemoedigd om vroeg aan de bel te trekken.</li></ul>
<h3>Invloed op de verstrekking</h3>
<p><b>Lopende kredieten</b> (AK, RK, OA) verlagen altijd de leenruimte: ze tellen als maandlast mee. Bij een doorlopend krediet rekent men met een vast percentage van de kredietlimiet, ook als die niet is opgenomen. <b>Coderingen</b> zeggen iets over het betaalgedrag. Voor een hypotheek met NHG zijn de regels vastgelegd:</p>
<div class="tabel"><table><tr><th>Situatie</th><th>NHG mogelijk?</th></tr>
<tr><td>Geen coderingen, alleen lopende kredieten</td><td>Ja; de kredieten verlagen de maximale lening</td></tr>
<tr><td>A of A1 mét herstel (H), of de lening is aantoonbaar afgelost zonder herfinanciering</td><td>Ja, onder voorwaarden</td></tr>
<tr><td>A of A1 zonder herstel en niet afgelost</td><td>Nee</td></tr>
<tr><td>Bijzonderheidscode 2, 3, 4 of 5 (op een ander contract dan hieronder)</td><td>Nee</td></tr>
<tr><td>HY met code 2 of 3, of HY A t/m A3, na een eerdere gedwongen verkoop met finale kwijting door NHG</td><td>In bepaalde gevallen ja (NHG-regels voor een nieuwe start)</td></tr>
<tr><td>RN3 (restschuld met NHG afgeboekt), als de afboekingsdatum gelijk is aan de laatste aflosdatum</td><td>In bepaalde gevallen ja</td></tr>
<tr><td>Lopende SK- of SH-registratie, loonbeslag of looncessie</td><td>Nee</td></tr>
<tr><td>Afgeronde Wsnp met schone lei, minimaal 1 jaar na het vonnis</td><td>Ja, onder voorwaarden</td></tr>
<tr><td>Registratie verwijderd door verloop van de bewaartermijn</td><td>Ja</td></tr></table></div>
<p><b>Zonder NHG</b> bepaalt elke geldverstrekker zijn eigen beleid. In de praktijk vragen ze bij elke codering om een verklaring en bewijsstukken. Een herstelde achterstand (AH) is vaak bespreekbaar; een niet-herstelde achterstand of een opeising of afboeking (2, 3) leidt meestal tot afwijzing. Zo'n beleid is niet openbaar en verschilt per verstrekker: controleer het altijd in het actuele acceptatiebeleid.</p>
<div class="afm"><b>Let op:</b> consumenten kunnen hun eigen gegevens gratis inzien via het BKR. De Wet stelsel kredietregistratie, die het BKR op termijn vervangt door een wettelijk register, is nog niet in werking.</div>
<h3>Voorbeeld uit de praktijk</h3>
<div class="vb"><b>Casus:</b> bij de toets van Daan staat een doorlopend krediet (RK) met een limiet van € 5.000 en een A-codering uit 2023 met een H erachter. Wat betekent dit?
<ul><li>Het doorlopend krediet telt mee als maandlast, ook als Daan het niet gebruikt. Wordt het afgelost én opgezegd vóór het passeren, dan kan het buiten de toets blijven (afhankelijk van het beleid).</li>
<li>De A met H betekent: er was een achterstand, die is hersteld. Bij NHG is dat onder voorwaarden toegestaan. Zonder NHG vraagt de geldverstrekker meestal een verklaring en bewijs.</li></ul></div>
<h3>Veelgemaakte fouten</h3>
<ul><li>Een klant vragen naar BKR-registraties zonder uit te leggen waarom; klanten schrikken van het woord.</li>
<li>Een vervallen registratie (na 5 jaar) toch meewegen.</li>
<li>Denken dat een DUO-schuld in het BKR staat.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Welke uitleg geven wij aan een klant met een codering?</li>
<li>Wat doen we als een klant zegt dat een registratie onterecht is? (Tip: de klant kan dat zelf bij de kredietgever en het BKR aankaarten.)</li></ol>
<p class="bron">Bronnen: BKR, Algemeen Reglement CKI (in werking per 20 november 2026, art. 12-15); NHG Voorwaarden &amp; Normen 2026-1 (C.3.4).</p>`,
  begrippen:[["BKR","Stichting Bureau Krediet Registratie in Tiel.","https://www.bkr.nl/"],["CKI","Centraal Krediet Informatiesysteem met krediet- en achterstandsregistraties.","https://www.bkr.nl/"],["Bijzonderheidscodering","Registratie van een betalingsachterstand of probleem bij een krediet."],["Toetsing","Raadpleging van het CKI door een kredietgever voordat hij krediet verleent."],["A-codering","Achterstandsmelding; bij een hypotheek op de eigen woning na 3 volledige maandtermijnen.","https://www.bkr.nl/"],["H-codering","Herstelmelding: de achterstand is ingelopen."],["Finale kwijting","NHG scheldt een restschuld kwijt na gedwongen verkoop, waardoor een nieuwe start mogelijk wordt.","https://www.nhg.nl/voorwaarden-normen/"]],
  bronnen:[["BKR", "https://www.bkr.nl/"], ["BKR: Algemeen Reglement CKI per 20 november 2026 (pdf)", "https://www.bkr.nl/media/sq5frrla/bkr_algemeen-reglement-cki-per-20-november-2026.pdf"], ["NHG: Voorwaarden & Normen 2026 (pdf, C.3.4)", "https://www.nhg.nl/media/gtaickpv/vn-nhg-2026.pdf"], ["NHG: voorwaarden en normen (BKR-registraties)", "https://www.nhg.nl/voorwaarden-normen/"], ["AFM: hypotheken (sector)", "https://www.afm.nl/nl-nl/sector/themas/hypotheken"]],
  check:{ v:"Waarom toetst een geldverstrekker bij het BKR?", o:["Om de waarde van de woning te bepalen","Om lopende kredieten en betalingsachterstanden mee te nemen in de beoordeling","Om de rente vast te stellen","Om de notaris te kiezen"], g:1, u:"Lopende kredieten verlagen de leencapaciteit en achterstanden zeggen iets over het betaalgedrag; beide horen bij verantwoorde kredietverlening." } },

{ id:"klantreis", titel:"Van eerste gesprek tot sleuteloverdracht", min:22,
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
<div class="afm"><b>AFM:</b> de zorgplicht stopt niet bij het passeren. Adviseurs en geldverstrekkers moeten klanten met risico's (bijvoorbeeld aflossingsvrij of een dreigende achterstand) tijdig benaderen.</div>
<h3>Voorbeeld uit de praktijk: een aankoop in de tijd</h3>
<div class="tabel"><table><tr><th>Week</th><th>Wat gebeurt er</th><th>Let op</th></tr>
<tr><td>0</td><td>Bod geaccepteerd, koopovereenkomst getekend</td><td>Koper heeft 3 dagen wettelijke bedenktijd</td></tr>
<tr><td>0–1</td><td>Adviesgesprek, aanvraag renteaanbod, taxatie</td><td>Datum financieringsvoorbehoud in de agenda</td></tr>
<tr><td>1–3</td><td>Aanvraag compleet, toets door de geldverstrekker</td><td>Ontbrekende stukken vertragen alles</td></tr>
<tr><td>3–4</td><td>Bindend aanbod</td><td>De klant heeft minimaal 14 dagen bedenktijd</td></tr>
<tr><td>vóór de voorbehouddatum</td><td>Financieringsvoorbehoud vervalt</td><td>Daarna is de koper gebonden, ook zonder financiering</td></tr>
<tr><td>8–12</td><td>Passeren bij de notaris</td><td>Passeerakkoord en geld op tijd bij de notaris</td></tr></table></div>
<p class="hint">Indicatieve doorlooptijden; elke aankoop is anders.</p>
<h3>Verdieping: wat moet de klant weten, wanneer</h3>
<ul><li>Vóór het advies: dienstverleningsdocument en kosten van het advies.</li>
<li>Bij het advies: onderbouwing, risico's en alternatieven, vastgelegd in een adviesrapport.</li>
<li>Bij het aanbod: het ESIS (Europees Standaard Informatieblad) met alle kosten en voorwaarden.</li>
<li>Na het passeren: jaaroverzicht, informatie over de renteherziening, en nazorg als de situatie verandert.</li></ul>
<h3>Veelgemaakte fouten</h3>
<ul><li>De datum van het financieringsvoorbehoud niet bewaken.</li>
<li>Pas na het advies naar studieschuld of lopende kredieten vragen.</li>
<li>Nazorg zien als verkoopmoment in plaats van als zorgplicht.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Op welk moment in de klantreis ontstaan bij ons de meeste vertragingen?</li>
<li>Hoe bewaken wij de voorbehouddatum en de passeerdatum?</li></ol>`,
  begrippen:[["Klantprofiel","Vastlegging van situatie, doelen, kennis, ervaring en risicobereidheid."],["ESIS","Europees Standaard Informatieblad bij een hypotheekaanbod.","https://www.afm.nl/nl-nl/consumenten/themas/producten/hypotheek"],["Bindend aanbod","Offerte waaraan de geldverstrekker gebonden is; de klant heeft bedenktijd."],["Passeren","Het tekenen van de akten bij de notaris."],["HDN","Standaard voor berichtenverkeer tussen adviseur en geldverstrekker.","https://www.hdn.nl/"]],
  bronnen:[["AFM: hypotheek (consumenten)", "https://www.afm.nl/nl-nl/consumenten/themas/producten/hypotheek"], ["HDN", "https://www.hdn.nl/"], ["Kadaster", "https://www.kadaster.nl/"]],
  check:{ v:"Welk document krijgt de klant bij een bindend hypotheekaanbod volgens Europese regels?", o:["Een BKR-uittreksel","Het ESIS (Europees Standaard Informatieblad)","Een energielabel","Een taxatierapport"], g:1, u:"Het ESIS maakt hypotheekaanbiedingen vergelijkbaar en is verplicht onder de Europese hypotheekrichtlijn." } },

{ id:"midoffice", titel:"Beoordelen en accepteren (mid office)", min:22,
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
<div class="vb"><b>Doorlooptijd:</b> een snelle mid office is een concurrentievoordeel. Ontbrekende stukken zijn de grootste vertragers; een complete aanvraag bespaart dagen.</div>
<h3>Verdieping: stukken per inkomenssituatie</h3>
<div class="tabel"><table><tr><th>Situatie</th><th>Gebruikelijke stukken</th></tr>
<tr><td>Loondienst, vast contract</td><td>Werkgeversverklaring of inkomen via digitale bronnen (zoals het UWV-verzekeringsbericht), salarisstrook</td></tr>
<tr><td>Flexibel inkomen</td><td>Perspectiefverklaring of inkomen over meerdere jaren</td></tr>
<tr><td>Ondernemer</td><td>Jaarcijfers, aangiften en aanslagen, of een inkomensverklaring van een erkende rekenexpert</td></tr>
<tr><td>Pensioen</td><td>Pensioenoverzicht, AOW-gegevens</td></tr>
<tr><td>Altijd</td><td>Identiteitsbewijs, taxatierapport, BKR-toets, bankafschrift voor eigen geld</td></tr></table></div>
<p class="hint">Het exacte beleid verschilt per geldverstrekker; volg altijd het actuele acceptatiebeleid.</p>
<h3>Fraudesignalen</h3>
<ul><li>Lettertypes, uitlijning of bedragen op een salarisstrook die niet kloppen.</li>
<li>Een werkgever die niet in het handelsregister staat of geen loonheffing afdraagt.</li>
<li>Bankafschriften waarvan de saldi niet aansluiten.</li>
<li>Een taxatiewaarde die ver boven vergelijkbare verkopen ligt.</li>
<li>Haast en druk van de aanvrager om snel akkoord te geven.</li></ul>
<p>Twijfel je? Volg de interne procedure en meld het. Bij een ongebruikelijke transactie geldt de meldplicht uit de Wwft.</p>
<h3>Veelgemaakte fouten</h3>
<ul><li>Afwijkingen goedkeuren zonder vastlegging waarom.</li>
<li>Op basis van gewoonte beoordelen in plaats van op het actuele beleid.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Welk deel van onze dossiers is eerste keer goed, en welke stukken ontbreken het vaakst?</li>
<li>Wie mag bij ons afwijken van het beleid, en tot welk bedrag?</li></ol>`,
  begrippen:[["Acceptant","Medewerker die de aanvraag beoordeelt en een besluit neemt."],["Passeerakkoord","Akkoord van de geldverstrekker om de akte te laten passeren."],["Validatie","Controle van het taxatierapport door een validatie-instituut."],["Wwft","Wet ter voorkoming van witwassen en financieren van terrorisme.","https://wetten.overheid.nl/BWBR0024282"],["Vier-ogenprincipe","Beslissing door twee personen om fouten en fraude te voorkomen."]],
  bronnen:[["Wwft", "https://wetten.overheid.nl/BWBR0024282"], ["EBA: richtsnoeren LOM", "https://www.eba.europa.eu/activities/single-rulebook/regulatory-activities/credit-risk/guidelines-loan-origination-and-monitoring"], ["Tijdelijke regeling hypothecair krediet", "https://wetten.overheid.nl/BWBR0032503"]],
  check:{ v:"Wat is GEEN taak van de mid office?", o:["Stukken controleren","Een passeerakkoord geven","De akte inschrijven in het Kadaster","Fraudesignalen onderzoeken"], g:2, u:"Inschrijving in het Kadaster doet de notaris. De mid office controleert, beoordeelt en geeft het passeerakkoord." } },

{ id:"backoffice", titel:"De lening in beheer (back office)", min:20,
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
<div class="afm"><b>AFM:</b> geldverstrekkers moeten klanten met een aflossingsvrije hypotheek actief informeren en benaderen, zodat zij tijdig een oplossing vinden voor de aflossing aan het einde van de looptijd.</div>
<h3>Voorbeeld uit de praktijk: de renteherziening</h3>
<div class="vb"><b>Casus:</b> de rentevaste periode van Linda loopt over vier maanden af. De geldverstrekker stuurt een voorstel met de nieuwe rentes per periode. Linda heeft een paar weken om te kiezen. Doet ze niets, dan gaat de lening vaak over op een standaardkeuze (bijvoorbeeld variabel of een vaste periode, afhankelijk van de voorwaarden). Haar maandlast stijgt van € 1.100 naar € 1.350. De backoffice verwerkt de keuze, stuurt een bevestiging en past de incasso aan.</div>
<h3>Verdieping: wat de backoffice nog meer doet</h3>
<ul><li><b>Bouwdepot:</b> facturen controleren en uitbetalen, rente over het depot vergoeden, het depot na de looptijd afsluiten.</li>
<li><b>Ontslag hoofdelijke aansprakelijkheid:</b> bij een scheiding wil de vertrekkende partner van de lening af. De geldverstrekker toetst of de achterblijvende partner de lening alleen kan dragen.</li>
<li><b>Verhuizen met meeneemregeling:</b> de bestaande lening en rente meenemen naar een nieuwe woning.</li>
<li><b>Jaaroverzicht en renseignering:</b> gegevens over schuld en betaalde rente doorgeven aan de Belastingdienst voor de vooraf ingevulde aangifte.</li></ul>
<h3>Veelgemaakte fouten</h3>
<ul><li>De klant te laat informeren over de renteherziening.</li>
<li>Bij een ontslag uit de hoofdelijke aansprakelijkheid alleen naar het inkomen kijken en niet naar de betaalbaarheid op langere termijn.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Hoeveel maanden van tevoren informeren wij klanten over de renteherziening?</li>
<li>Welke wijzigingen kosten ons de meeste tijd, en waarom?</li></ol>`,
  begrippen:[["Renteherziening","Nieuwe rente aan het einde van de rentevaste periode."],["Bouwdepot","Deel van de lening dat wordt vastgehouden voor verbouwing of nieuwbouw."],["Hoofdelijke aansprakelijkheid","Elke schuldenaar is voor het hele bedrag aansprakelijk."],["Renseignering","Verplichte gegevensverstrekking aan de Belastingdienst."]],
  check:{ v:"Een klant wil na een scheiding de hypotheek alleen voortzetten. Wat moet de geldverstrekker doen?", o:["Direct akkoord geven","Opnieuw beoordelen of de klant de lening alleen kan dragen","De lening opzeggen","Niets, het is een notariszaak"], g:1, u:"Ontslag uit hoofdelijke aansprakelijkheid is een nieuwe kredietbeslissing: de achterblijvende partner moet de lening zelf kunnen dragen." } },

{ id:"bijzonderbeheer", titel:"Als betalen niet meer lukt", min:22,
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
<div class="afm"><b>Zorgvuldigheid:</b> geldverstrekkers moeten klanten met betalingsachterstanden zorgvuldig behandelen: tijdig contact, maatwerk en passende oplossingen. De NVB heeft hiervoor ook afspraken gemaakt in de Gedragscode Hypothecaire Financieringen.</div>
<h3>Voorbeeld uit de praktijk: een tijdlijn</h3>
<div class="tabel"><table><tr><th>Moment</th><th>Wat gebeurt er</th></tr>
<tr><td>Eerste gemiste termijn</td><td>Herinnering en zo snel mogelijk persoonlijk contact</td></tr>
<tr><td>Tweede termijn</td><td>Gesprek over de oorzaak: tijdelijk of structureel? Budgetcoach of schuldhulp aanbieden</td></tr>
<tr><td>Derde volledige termijn</td><td>BKR-melding (A) bij een hypotheek op de eigen woning, tenzij er een preventieve regeling (code 5) is</td></tr>
<tr><td>Geen oplossing</td><td>Afspraken over vrijwillige verkoop; bij NHG overleg met het Waarborgfonds</td></tr>
<tr><td>Laatste stap</td><td>Opeising en eventueel executieveiling via de notaris</td></tr></table></div>
<h3>Rekenvoorbeeld: restschuld</h3>
<div class="vb"><b>Illustratief:</b> hypotheek € 320.000, verkoopopbrengst € 300.000, verkoopkosten € 6.000. De restschuld is 320.000 − (300.000 − 6.000) = € 26.000. Met NHG en als aan de voorwaarden is voldaan, kan NHG die restschuld overnemen; zonder NHG blijft de klant de schuld verschuldigd en maakt hij een afbetalingsregeling.</div>
<h3>Verdieping: het gesprek met een klant met betalingsproblemen</h3>
<ul><li>Luister eerst: wat is er aan de hand, en wat kan de klant zelf?</li>
<li>Maak een overzicht van inkomen en uitgaven, eventueel met een budgetcoach.</li>
<li>Zoek een passende oplossing en leg afspraken schriftelijk vast.</li>
<li>Wijs op hulp: gemeentelijke schuldhulp, het Nibud, en bij NHG de mogelijkheden van het Waarborgfonds.</li></ul>
<h3>Veelgemaakte fouten</h3>
<ul><li>Te lang wachten met contact.</li>
<li>Een regeling afspreken die de klant niet kan volhouden.</li>
<li>Bij NHG vergeten om tijdig toestemming te vragen voordat er verkocht wordt.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Hoe snel na een gemiste termijn nemen wij persoonlijk contact op?</li>
<li>Welke hulp kunnen we klanten aanbieden voordat het tot een BKR-melding komt?</li></ol>`,
  begrippen:[["Bijzonder beheer","Afdeling voor klanten met betalingsproblemen."],["Betalingsregeling","Afspraak om een achterstand in termijnen in te lopen."],["Onderhandse verkoop","Vrijwillige verkoop op de vrije markt, met medewerking van de geldverstrekker."],["Executie","Gedwongen verkoop via de notaris."],["Restschuld","Bedrag dat overblijft als de opbrengst lager is dan de lening."]],
  bronnen:[["BKR", "https://www.bkr.nl/"], ["NHG", "https://www.nhg.nl/"], ["AFM: hypotheken (sector)", "https://www.afm.nl/nl-nl/sector/themas/hypotheken"]],
  check:{ v:"Waarom kiest bijzonder beheer bij voorkeur voor onderhandse verkoop in plaats van een veiling?", o:["Omdat een veiling verboden is","Omdat onderhandse verkoop meestal een hogere opbrengst en dus een lagere restschuld geeft","Omdat de klant dan geen hypotheek meer heeft","Omdat NHG dat verplicht stelt"], g:1, u:"Op de vrije markt is de opbrengst doorgaans hoger, waardoor de restschuld en het verlies voor alle partijen kleiner zijn." } },

{ id:"risico", titel:"Welke risico’s loopt een geldverstrekker?", min:22,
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
<p>Een bank moet eigen vermogen aanhouden voor haar risico's. Hoe riskanter de lening, hoe meer kapitaal nodig is en hoe hoger de prijs. Daarom zijn hypotheken met NHG of een lage LTV goedkoper.</p>
<h3>Voorbeelden per risicosoort</h3>
<div class="tabel"><table><tr><th>Risico</th><th>Voorbeeld</th><th>Wie merkt het</th></tr>
<tr><td>Kredietrisico</td><td>Een klant raakt zijn baan kwijt en kan niet meer betalen</td><td>Bijzonder beheer, risk</td></tr>
<tr><td>Renterisico</td><td>De rente stijgt snel terwijl er veel offertes uitstaan</td><td>Treasury, prijsstelling</td></tr>
<tr><td>Liquiditeitsrisico</td><td>Spaarders halen massaal geld weg</td><td>Treasury, bestuur</td></tr>
<tr><td>Operationeel risico</td><td>Een IT-storing legt de acceptatie twee dagen stil</td><td>Iedereen</td></tr>
<tr><td>Compliancerisico</td><td>Dossiers voldoen niet aan de leennormen</td><td>Compliance, AFM</td></tr>
<tr><td>Reputatierisico</td><td>Klachten over een slechte renteherziening gaan viraal</td><td>Communicatie, bestuur</td></tr>
<tr><td>Klimaatrisico</td><td>Overstroming of funderingsschade verlaagt de woningwaarde</td><td>Risk, acceptatie</td></tr></table></div>
<h3>Verdieping: jij bent de eerste lijn</h3>
<p>In het three lines-model hoort bijna iedereen in de organisatie bij de eerste lijn. Dat betekent: jij signaleert risico's in je eigen werk, volgt de procedures en meldt incidenten. De tweede lijn (risk en compliance) stelt kaders en controleert, maar kan alleen ingrijpen als ze weet wat er gebeurt.</p>
<h3>Veelgemaakte fouten</h3>
<ul><li>Incidenten niet melden omdat ze “toch al zijn opgelost”.</li>
<li>Risico zien als iets van de risk-afdeling.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Welke drie risico's kom jij het vaakst tegen in je werk?</li>
<li>Hoe meld je bij ons een incident, en wat gebeurt er daarna?</li></ol>`,
  begrippen:[["Three lines-model","Verdeling van risicoverantwoordelijkheid over business, risk/compliance en audit."],["Risk appetite","Hoeveel risico de organisatie bewust wil lopen."],["Stresstest","Doorrekening van een ongunstig scenario om de weerbaarheid te meten."],["Kapitaalbeslag","Eigen vermogen dat een bank voor een lening moet aanhouden."]],
  bronnen:[["EBA", "https://www.eba.europa.eu/"], ["ECB: SREP", "https://www.bankingsupervision.europa.eu/banking/srep/html/index.en.html"], ["DNB", "https://www.dnb.nl/"]],
  check:{ v:"Welke afdeling hoort bij de tweede lijn?", o:["Acceptatie","Interne audit","Risicomanagement en compliance","Verkoop"], g:2, u:"De tweede lijn stelt kaders en houdt toezicht: risicomanagement en compliance." } },

{ id:"acceptatie", titel:"Wie mag hoeveel lenen: normen en acceptatiebeleid", min:22,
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
<h3>Rekenvoorbeeld: van inkomen naar maximale hypotheek</h3>
<div class="vb"><b>Illustratief en vereenvoudigd:</b> een alleenstaande met een toetsinkomen van € 60.000. Stel dat de tabel een financieringslastpercentage (woonquote) van 25% geeft. Dan mag € 15.000 per jaar, € 1.250 per maand, naar rente en aflossing. Bij een toetsrente van 5,0% en een annuïteit van 30 jaar hoort daar een maximale hypotheek van ongeveer € 233.000 bij. Een studieschuld of lopend krediet gaat eerst van die € 1.250 af. Daarnaast geldt dat de lening niet hoger mag zijn dan 100% van de woningwaarde (met uitzonderingen voor energiebesparende maatregelen).</div>
<p class="hint">De echte woonquote hangt af van het inkomen, de toetsrente en de huishoudsituatie (Tijdelijke regeling hypothecair krediet). Gebruik altijd de actuele tabellen of een rekenprogramma.</p>
<h3>Verdieping: wat telt als inkomen</h3>
<ul><li>Vast inkomen uit loondienst, inclusief vaste toeslagen.</li>
<li>Flexibel inkomen via een perspectiefverklaring of gemiddeld over meerdere jaren.</li>
<li>Ondernemersinkomen over meerdere jaren.</li>
<li>Bij twee aanvragers: beide inkomens volgens de regels voor tweeverdieners.</li>
<li>Pensioen en AOW, en bij een leeftijdsgrens het inkomen na pensionering.</li></ul>
<h3>Veelgemaakte fouten</h3>
<ul><li>Een maandlast van een lopend krediet of studieschuld vergeten.</li>
<li>Met de werkelijke rente rekenen bij een korte rentevaste periode, waar de toetsrente geldt.</li>
<li>De energielabelruimte toepassen zonder de voorwaarden te controleren.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Hoe vaak wijken wij af van de leennormen (explain), en hoe leggen we dat vast?</li>
<li>Welke rekenprogramma's gebruiken we, en wie controleert de uitkomsten?</li></ol>
<p class="bron">Bronnen: Wijzigingsregeling hypothecair krediet 2027 (Stcrt. 2026, 38415), Nibud Advies hypotheeknormen 2027, AFM.</p>`,
  begrippen:[["Leennormen","Wettelijke maximale lening op basis van inkomen en woningwaarde.","https://wetten.overheid.nl/BWBR0032503"],["Financieringslastpercentage","Deel van het bruto-inkomen dat aan woonlasten mag worden besteed.","https://wetten.overheid.nl/BWBR0032503"],["Toetsrente","Rente waarmee wordt gerekend als de rentevaste periode kort is.","https://wetten.overheid.nl/BWBR0032503"],["Explain","Gemotiveerd afwijken van de normen in specifieke situaties."]],
  bronnen:[["Tijdelijke regeling hypothecair krediet", "https://wetten.overheid.nl/BWBR0032503"], ["Nibud: hogere hypotheek in 2027", "https://www.nibud.nl/nieuws/hogere-hypotheek-in-2027-maar-daarmee-koopwoning-nog-niet-dichterbij/"], ["AFM: hypotheken (sector)", "https://www.afm.nl/nl-nl/sector/themas/hypotheken"]],
  check:{ v:"Wat is de maximale LTV voor een nieuwe hypotheek volgens de wettelijke regels (zonder extra's voor energiebesparing)?", o:["80%","90%","100% van de marktwaarde","106%"], g:2, u:"De lening mag maximaal 100% van de marktwaarde zijn; voor energiebesparende maatregelen geldt een aanvullende ruimte." } },

{ id:"nibud", titel:"Het Nibud: rekenmeester achter de leennormen", min:20,
  doelen:["de rol van het Nibud in de hypotheekketen uitleggen","beschrijven hoe het Nibud-advies doorwerkt in de maximale hypotheek","de uitkomsten van het advies voor 2027 duiden"],
  html:`<p>Het <b>Nibud</b> (Nationaal Instituut voor Budgetvoorlichting) is een onafhankelijke stichting die onderzoek doet naar de huishoudportemonnee. In de hypotheekketen heeft het Nibud een bijzondere rol: het verstrekt zelf geen geld en adviseert geen klanten, maar het rekent jaarlijks voor <b>hoeveel woonlasten een huishouden verantwoord kan dragen</b>.</p>
<h3>Plaats in de keten</h3>
<ol class="flow"><li>Nibud rekent</li><li>Advies aan minister van Financiën</li><li>Tijdelijke regeling hypothecair krediet</li><li>Geldverstrekker toetst</li><li>Adviseur rekent maximale hypotheek</li></ol>
<ul><li><b>Advies aan de minister:</b> voordat de minister van Financiën de leennormen jaarlijks herziet, wordt het Nibud om advies gevraagd.</li>
<li><b>Financieringslastpercentages (woonquotes):</b> het advies bepaalt welk deel van het bruto-inkomen naar hypotheeklasten mag, afhankelijk van inkomen en toetsrente. Die tabellen komen in de Tijdelijke regeling hypothecair krediet.</li>
<li><b>Uitgangspunt:</b> na de woonlasten moet er genoeg budget overblijven voor andere noodzakelijke uitgaven, ook op langere termijn. De normen bewaken dus de <b>betaalbaarheid</b>, niet de toegankelijkheid van de woningmarkt.</li>
<li><b>Methode:</b> het Nibud rekent met gegevens over vier jaar, zodat één uitschieter het beeld niet bepaalt. Voor 2027 valt het relatief dure jaar 2022 weg en komt 2026 erbij.</li></ul>
<h3>Het advies voor 2027</h3>
<div class="tabel"><table><tr><th>Uitkomst</th><th>Waarde</th></tr>
<tr><td>Extra leenruimte bij gelijk inkomen en gelijke rente</td><td>tot circa € 10.000</td></tr>
<tr><td>Extra leenruimte bij een loonstijging van 3,7%</td><td>circa € 10.000 tot € 35.000</td></tr>
<tr><td>Effect van een halve procentpunt hogere rente (inkomen € 70.000)</td><td>circa € 7.000 minder leenruimte</td></tr>
<tr><td>Verwachte koopkrachtontwikkeling 2027</td><td>−0,1%</td></tr></table></div>
<p>De conclusie van het Nibud: bijna alle huishoudens kunnen in 2027 meer lenen, maar een koopwoning komt daarmee niet vanzelf dichterbij. Als de huizenprijzen harder stijgen dan de leenruimte en de rente oploopt, wordt kopen niet makkelijker. Vooral starters zonder eigen geld hebben het moeilijk. De nieuwe normen gelden voor aanbiedingen vanaf 1 januari 2027.</p>
<h3>Waarom dit ertoe doet</h3>
<ul><li><b>Voor de adviseur:</b> de woonquote is de basis van elke maximale-hypotheekberekening; de Nibud-cijfers verklaren waarom die elk jaar verschuift.</li>
<li><b>Voor de klant:</b> het Nibud adviseert consumenten daarnaast om niet automatisch het maximum te lenen, maar te kijken naar het eigen uitgavenpatroon.</li>
<li><b>Voor de geldverstrekker:</b> wie afwijkt van de normen (explain), moet kunnen onderbouwen dat de lasten verantwoord blijven.</li></ul>
<div class="afm"><b>Let op (compliance):</b> “meer lenen” is geen argument om meer te lenen. Communiceer extra leenruimte nooit als voordeel zonder de betaalbaarheid te benoemen; de AFM toetst reclame en advies op zorgplicht.</div>
<h3>Voorbeeld uit de praktijk</h3>
<div class="vb"><b>Casus:</b> een stel met twee inkomens kan volgens de normen € 420.000 lenen. Hun uitgavenpatroon is hoog (twee auto's, kinderopvang). De adviseur rekent met een Nibud-begroting door wat ze per maand overhouden bij een lening van € 420.000 en bij € 370.000, en bespreekt het verschil. Het stel kiest voor € 370.000 en een buffer. Dat gesprek en die keuze worden vastgelegd in het adviesdossier.</div>
<h3>Veelgemaakte fouten</h3>
<ul><li>De maximale hypotheek presenteren als advies.</li>
<li>De Nibud-normen als “streng” afdoen: ze zijn gebaseerd op wat huishoudens echt uitgeven.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Gebruiken wij een begroting in het adviesgesprek, en wanneer?</li>
<li>Hoe vertellen we klanten dat de leenruimte in 2027 iets hoger is, zonder dat het een reden wordt om meer te lenen?</li></ol>
<p class="bron">Bronnen: Nibud, nieuwsbericht “Hogere hypotheek in 2027, maar daarmee koopwoning nog niet dichterbij”; InFinance (2 november 2026, secundair); Tijdelijke regeling hypothecair krediet.</p>`,
  begrippen:[["Nibud","Nationaal Instituut voor Budgetvoorlichting: onafhankelijke stichting voor onderzoek en voorlichting over huishoudfinanciën.","https://www.nibud.nl/"],["Woonquote","Ander woord voor financieringslastpercentage: deel van het bruto-inkomen dat aan hypotheeklasten mag worden besteed.","https://wetten.overheid.nl/BWBR0032503"],["Toetsinkomen","Inkomen waarmee de maximale hypotheek wordt berekend."],["Betaalbaarheid","Of een huishouden na de woonlasten genoeg overhoudt voor andere noodzakelijke uitgaven."]],
  bronnen:[["Nibud: hogere hypotheek in 2027, maar daarmee koopwoning nog niet dichterbij","https://www.nibud.nl/nieuws/hogere-hypotheek-in-2027-maar-daarmee-koopwoning-nog-niet-dichterbij/"],["Tijdelijke regeling hypothecair krediet","https://wetten.overheid.nl/BWBR0032503"],["AFM: hypotheken (sector)","https://www.afm.nl/nl-nl/sector/themas/hypotheken"]],
  check:{ v:"Wat is de rol van het Nibud bij de leennormen?", o:["Het Nibud verstrekt hypotheken","Het Nibud adviseert de minister van Financiën jaarlijks over de financieringslastpercentages","Het Nibud houdt toezicht op adviseurs","Het Nibud stelt de hypotheekrente vast"], g:1, u:"Het Nibud rekent uit welk deel van het inkomen verantwoord naar woonlasten kan en adviseert de minister; die tabellen komen in de Tijdelijke regeling hypothecair krediet." } },

{ id:"studieschuld", titel:"Studieschuld: DUO en overige leningen", min:22,
  doelen:["uitleggen hoe een DUO-studieschuld meetelt in de maximale hypotheek","het verschil kennen tussen DUO-schuld en andere studieleningen","de klant helpen met de juiste gegevens en verwachtingen"],
  html:`<p>Veel starters hebben een studieschuld. Die schuld staat niet in het BKR, maar telt wel mee in de hypotheektoets. De klant moet hem dus zelf opgeven, en de adviseur moet hem controleren met een overzicht uit Mijn DUO.</p>
<h3>Zo telt een DUO-schuld mee</h3>
<ol class="flow"><li>Maandbedrag DUO</li><li>× bruteringsfactor</li><li>Gaat af van de woonlastruimte</li><li>Lagere maximale hypotheek</li></ol>
<ul><li><b>Basis:</b> het maandbedrag voor rente en aflossing dat de klant aan DUO verschuldigd is (art. 3a Tijdelijke regeling hypothecair krediet). Dat geldt sinds 1 januari 2024; daarvoor telde een percentage van de oorspronkelijke schuld.</li>
<li><b>Bruteren:</b> omdat hypotheekrente aftrekbaar is en studierente niet, wordt het maandbedrag verhoogd met een factor die afhangt van de toetsrente.</li>
<li><b>Geen of verlaagd maandbedrag:</b> zit de klant nog in de aanloopfase, in een aflosvrije periode, of betaalt hij minder door de draagkrachtregeling, dan rekent de geldverstrekker met het bedrag dat hij <b>zonder</b> die verlaging zou betalen, op basis van de actuele schuld, rente en resterende looptijd.</li></ul>
<div class="tabel"><table><tr><th>Toetsrente</th><th>Factor</th><th>Toetsrente</th><th>Factor</th></tr>
<tr><td>t/m 2,000%</td><td>1,05</td><td>4,001 – 4,500%</td><td>1,25</td></tr>
<tr><td>2,001 – 2,500%</td><td>1,10</td><td>4,501 – 5,000%</td><td>1,30</td></tr>
<tr><td>2,501 – 3,000%</td><td>1,15</td><td>5,001 – 5,500%</td><td>1,30</td></tr>
<tr><td>3,001 – 3,500%</td><td>1,20</td><td>5,501 – 6,000%</td><td>1,35</td></tr>
<tr><td>3,501 – 4,000%</td><td>1,20</td><td>vanaf 6,001%</td><td>1,40</td></tr></table></div>
<h3>DUO in 2027</h3>
<ul><li>Rente 2027 (bekendgemaakt 7 oktober 2026): <b>2,70%</b> voor wie in 35 jaar terugbetaalt (SF35) en <b>3,28%</b> voor wie in 15 jaar terugbetaalt (SF15). In 2026 was dat 2,33% en 2,29%.</li>
<li>De rente staat telkens 5 jaar vast. Het nieuwe tarief geldt voor wie in 2026 voor het laatst studiefinanciering had, of van wie de vaste periode eind 2026 afloopt.</li>
<li><b>SF35:</b> terugbetalen in maximaal 35 jaar, vanaf 2 jaar na de studie; draagkracht maximaal 4% van het inkomen boven de draagkrachtvrije voet.</li>
<li><b>SF15:</b> terugbetalen in 15 jaar; draagkracht maximaal 12% van het inkomen boven de voet.</li>
<li>Een klant kan maximaal 60 maanden aflosvrij kiezen. Voor de hypotheektoets helpt dat niet: dan telt het normale maandbedrag.</li>
<li>Voor de leennormen 2027 verandert de rekenregel niet; wel worden maandbedragen hoger door de hogere DUO-rente.</li></ul>
<div class="vb"><b>Rekenvoorbeeld (illustratief):</b> studieschuld € 25.000, SF35, rente 2,70%, 35 jaar: maandbedrag circa € 92. Bij een toetsrente van 4,0% (factor 1,20) telt € 110 per maand mee. Dat kost ongeveer € 23.000 leenruimte, uitgaande van een annuïteit van 30 jaar tegen 4,0%. De werkelijke uitkomst hangt af van inkomen, rente en het rekenmodel van de geldverstrekker.</div>
<h3>Overige studieleningen</h3>
<div class="tabel"><table><tr><th>Soort lening</th><th>BKR</th><th>Hoe telt het mee</th></tr>
<tr><td>DUO-studieschuld</td><td>Nee</td><td>Volgens art. 3a: maandbedrag × factor</td></tr>
<tr><td>Private studielening bij een bank of kredietverstrekker</td><td>Ja, meestal als AK (aflopend krediet)</td><td>Als gewoon consumptief krediet; dat weegt doorgaans zwaarder dan een DUO-schuld</td></tr>
<tr><td>Lening uit het buitenland of via een studiefonds</td><td>Meestal niet</td><td>Moet worden opgegeven; beleid per geldverstrekker</td></tr>
<tr><td>Lening van ouders of familie</td><td>Nee</td><td>Moet worden opgegeven als er een terugbetaalverplichting is; beleid per geldverstrekker</td></tr></table></div>
<h3>Tips voor de adviseur</h3>
<ul><li>Vraag altijd een actueel overzicht uit Mijn DUO, met schuld, rente en maandbedrag.</li>
<li>Extra aflossen bij DUO kan de leenruimte vergroten, maar alleen als DUO daarna het maandbedrag opnieuw vaststelt.</li>
<li>Een studieschuld kan niet in de hypotheek worden meegefinancierd.</li></ul>
<div class="afm"><b>Let op (compliance):</b> een studieschuld verzwijgen is geen optie: de klant moet hem opgeven en de adviseur moet ernaar vragen. Adviseer een klant ook niet om een aflosvrije periode te kiezen “voor de hypotheek”: die verandert de toets niet. De regels voor andere dan DUO-leningen verschillen per geldverstrekker; controleer altijd het actuele acceptatiebeleid.</div>
<h3>Veelgemaakte fouten</h3>
<ul><li>Met het lagere draagkrachtbedrag rekenen in plaats van het normale maandbedrag.</li>
<li>De bruteringsfactor bij de verkeerde toetsrente kiezen.</li>
<li>Een buitenlandse of private studielening niet uitvragen omdat die niet in het BKR staat.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Vragen wij altijd een actueel overzicht uit Mijn DUO op?</li>
<li>Hoe leggen we een klant uit dat extra aflossen bij DUO pas helpt na herberekening van het maandbedrag?</li></ol>
<p class="bron">Bronnen: Tijdelijke regeling hypothecair krediet, art. 3a; Staatscourant 2024, 35962 (factortabel); DUO (rente 2027, terugbetalingsregels); Rijksoverheid.</p>`,
  begrippen:[["Studieschuld","Lening bij DUO voor studiefinanciering; staat niet in het BKR.","https://duo.nl/particulier/studieschuld-terugbetalen/"],["SF35 / SF15","Terugbetaalregels: in 35 jaar of in 15 jaar.","https://duo.nl/particulier/studieschuld-terugbetalen/terugbetalingsregels.jsp"],["Bruteringsfactor","Factor waarmee het DUO-maandbedrag wordt verhoogd omdat studierente niet aftrekbaar is.","https://zoek.officielebekendmakingen.nl/stcrt-2024-35962.html"],["Draagkrachtregeling","Lager maandbedrag bij een laag inkomen; telt niet mee in de hypotheektoets."],["Aflosvrije periode","Maximaal 60 maanden niet aflossen bij DUO; de rente loopt door.","https://duo.nl/particulier/minder-of-niets-aflossen/aflosvrije-periode.jsp"]],
  bronnen:[["Rijksoverheid: hoe zwaar telt mijn studieschuld mee voor mijn hypotheek?","https://www.rijksoverheid.nl/onderwerpen/huis-kopen/vraag-en-antwoord/hoe-zwaar-telt-mijn-studieschuld-mee-voor-mijn-hypotheek"],["DUO: rentepercentages studiefinanciering 2027","https://duo.nl/organisatie/pers/rentepercentages-studiefinanciering-voor-2027-zijn-bekend.jsp"],["DUO: terugbetalingsregels","https://duo.nl/particulier/studieschuld-terugbetalen/terugbetalingsregels.jsp"],["Staatscourant 2024, 35962 (factortabel)","https://zoek.officielebekendmakingen.nl/stcrt-2024-35962.html"],["Tijdelijke regeling hypothecair krediet","https://wetten.overheid.nl/BWBR0032503"],["BKR","https://www.bkr.nl/"]],
  check:{ v:"Een klant met een DUO-schuld zit in een aflosvrije periode en betaalt nu € 0. Waarmee rekent de geldverstrekker?", o:["Met € 0","Met het maandbedrag dat de klant zonder aflosvrije periode zou betalen, gebruteerd met de factor","Met 0,75% van de oorspronkelijke schuld","De schuld telt niet mee"], g:1, u:"Bij een aflosvrije periode, aanloopfase of draagkrachtkorting rekent de verstrekker met het normale maandbedrag op basis van actuele schuld, rente en resterende looptijd, verhoogd met de bruteringsfactor." } },

{ id:"kredietrisico", titel:"Kredietrisico: als de klant niet terugbetaalt", min:22,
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
<p>Grote banken berekenen hun kapitaalbeslag met interne modellen (IRB), kleinere met vaste standaardwegingen. Toezichthouders kunnen ondergrenzen opleggen zodat modellen het risico niet te laag inschatten. DNB had van januari 2022 tot 30 november 2026 een minimale risicoweging voor hypotheken; die maatregel is niet verlengd. Vanaf 2025 geldt daarnaast de output floor uit CRR III: interne modellen mogen het kapitaal niet onder een stijgend percentage van de standaardbenadering laten uitkomen.</p>
<h3>Rekenvoorbeeld</h3>
<div class="vb"><b>Illustratief:</b> een lening van € 300.000 (EAD) met een kans op wanbetaling van 0,5% per jaar (PD) en een verlies bij wanbetaling van 10% (LGD) heeft een verwacht verlies van 0,005 × 0,10 × € 300.000 = € 150 per jaar. Dat lijkt weinig, maar bij een portefeuille van 10.000 leningen is dat € 1,5 mln per jaar. En in een crisis kunnen PD en LGD allebei tegelijk stijgen.</div>
<h3>Verdieping: wat de kans op problemen vergroot</h3>
<ul><li>Een hoge lening ten opzichte van inkomen en woningwaarde.</li>
<li>Een flexibel of onzeker inkomen.</li>
<li>Een renteherziening met een grote stijging.</li>
<li>Levensgebeurtenissen zoals scheiding, ziekte of pensionering.</li>
<li>Een aflossingsvrije lening die afloopt zonder plan voor de aflossing.</li></ul>
<h3>Veelgemaakte fouten</h3>
<ul><li>Alleen naar het verleden kijken: weinig verlies in goede jaren zegt weinig over slechte jaren.</li>
<li>De waarde van het onderpand te optimistisch inschatten.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Welke signalen van betalingsproblemen zie jij als eerste?</li>
<li>Hoe benaderen wij klanten met een aflossingsvrije lening die de komende jaren afloopt?</li></ol>`,
  begrippen:[["PD","Kans op wanbetaling (probability of default)."],["LGD","Verliespercentage bij wanbetaling (loss given default)."],["EAD","Openstaande schuld bij wanbetaling (exposure at default)."],["IFRS 9","Verslaggevingsstandaard voor voorzieningen op verwachte kredietverliezen."],["IRB","Interne modellen voor kapitaalberekening (internal ratings based).","https://eur-lex.europa.eu/eli/reg/2013/575/oj"]],
  bronnen:[["EBA: richtsnoeren LOM", "https://www.eba.europa.eu/activities/single-rulebook/regulatory-activities/credit-risk/guidelines-loan-origination-and-monitoring"], ["CRR (kapitaalvereisten)", "https://eur-lex.europa.eu/eli/reg/2013/575/oj"], ["NHG", "https://www.nhg.nl/"]],
  check:{ v:"Welke factor verlaagt vooral de LGD voor de geldverstrekker?", o:["Een hogere rente","Een lage LTV of NHG","Een langere looptijd","Een variabele rente"], g:1, u:"Bij een lage LTV dekt de woning de schuld ruim, en bij NHG vergoedt het fonds het verlies onder voorwaarden." } },

{ id:"renterisico", titel:"Renterisico: als de markt beweegt", min:22,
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
<div class="vb"><b>Voorbeeld:</b> een verstrekker heeft € 1 miljard aan hypotheken met 20 jaar rentevast tegen 4%. De rente daalt naar 3%. Klanten met ruimte gaan oversluiten. Zonder vergoeding voor vervroegde aflossing zou de verstrekker de swap die hij voor deze leningen afsloot verliesgevend moeten afbouwen.</div>
<h3>Voorbeeld uit de praktijk: offertes in een stijgende markt</h3>
<div class="vb"><b>Illustratief:</b> een geldverstrekker heeft € 500 mln aan uitgebrachte offertes tegen gemiddeld 3,8%. De marktrente stijgt in een maand met 0,5 procentpunt. Klanten passeren tegen de afgesproken 3,8%, terwijl de financiering nu duurder is. Zonder afdekking kost dat de verstrekker over de looptijd miljoenen. Daalt de rente juist, dan kiezen klanten met een rentedaling-in-offerte de lagere rente; ook dat kost geld.</div>
<h3>Verdieping: waarom jouw werk invloed heeft op renterisico</h3>
<ul><li>Hoe snel offertes worden verwerkt, bepaalt hoeveel er tegelijk uitstaan.</li>
<li>Juiste gegevens over aflossingen en rentevaste periodes zijn de basis voor de renterisicomodellen.</li>
<li>Bij een renteherziening bepaalt de keuze van de klant hoe de portefeuille verandert.</li></ul>
<h3>Veelgemaakte fouten</h3>
<ul><li>Denken dat renterisico alleen bij de treasury-afdeling speelt.</li>
<li>Offertes verlengen zonder te kijken naar de voorwaarden en kosten daarvan.</li></ul>
<h3>Vragen voor je eigen werk</h3>
<ol><li>Hoe lang is een offerte bij ons geldig, en wat gebeurt er als de rente daalt in die periode?</li>
<li>Waar in jouw werk worden gegevens vastgelegd die belangrijk zijn voor het renterisico?</li></ol>`,
  begrippen:[["Renteswap","Contract om vaste en variabele rente te ruilen."],["Pijplijnrisico","Renterisico tussen aanbod en passeren."],["NII","Netto rente-inkomen: rente-inkomsten min rentekosten."],["EVE","Economische waarde van het eigen vermogen bij een renteschok."],["Covered bond","Obligatie met hypotheken als onderpand."]],
  bronnen:[["ECB: officiële rentetarieven", "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html"], ["EBA", "https://www.eba.europa.eu/"], ["DNB", "https://www.dnb.nl/"]],
  check:{ v:"Waarom vraagt een geldverstrekker een opslag voor een lange offertetermijn of rentebedenktijd?", o:["Om de notaris te betalen","Omdat hij renterisico loopt in de periode tot het passeren","Omdat de AFM dat verplicht","Om de BKR-registratie te betalen"], g:1, u:"Tussen aanbod en passeren beweegt de markt. Dat pijplijnrisico kost geld om af te dekken." } },

{ id:"kennistoets", titel:"Kennistoets", min:20, quiz:true,
  html:`<p>Toets je kennis met 30 vragen over alle modules. Bij 70% of meer goed heb je de training gehaald en kun je een bewijs van deelname printen. Na het nakijken zie je per vraag de uitleg.</p>` }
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
 ,{ v:"Wie adviseert de minister van Financiën jaarlijks over de financieringslastpercentages?", o:["De AFM","Het Nibud","DNB","Het BKR"], g:1, u:"Het Nibud rekent uit welk deel van het inkomen verantwoord naar woonlasten kan; dat advies komt in de Tijdelijke regeling hypothecair krediet." }
 ,{ v:"Hoe telt een DUO-studieschuld sinds 2024 mee in de hypotheektoets?", o:["Als percentage van de oorspronkelijke schuld","Als het werkelijke maandbedrag, verhoogd met een bruteringsfactor die afhangt van de toetsrente","Helemaal niet, want het staat niet in het BKR","Alleen bij SF15"], g:1, u:"Art. 3a Tijdelijke regeling hypothecair krediet: maandbedrag × factor (1,05 tot 1,40)." }
 ,{ v:"Wat betekent de BKR-codering A3?", o:["Drie maanden achterstand","Achterstand, waarna € 250 of meer is afgeboekt","Achterstand die is hersteld","Preventieve regeling bij een hypotheek"], g:1, u:"A is de achterstandsmelding; bijzonderheidscode 3 betekent een afboeking van € 250 of meer. Met NHG is dan in principe geen hypotheek mogelijk." }
 ,{ v:"Wat regelt het huurbeding in een hypotheekakte?", o:["De hoogte van de rente","Dat de klant de woning niet zonder toestemming mag verhuren","Dat de bank de woning mag verhuren","De duur van de hypotheek"], g:1, u:"Het huurbeding (art. 3:264 BW) voorkomt dat verhuur de verkoop bij executie bemoeilijkt." }
 ,{ v:"Hoeveel dagen wettelijke bedenktijd heeft een particuliere koper na het tekenen van de koopovereenkomst?", o:["1 dag","3 dagen","14 dagen","Geen"], g:1, u:"Bij de koop van een woning door een consument geldt 3 dagen bedenktijd." }
 ,{ v:"Wat is de LTV bij een lening van € 360.000 op een woning van € 400.000?", o:["80%","90%","100%","111%"], g:1, u:"360.000 / 400.000 = 90%." }
 ,{ v:"Wat is de belangrijkste reden dat de netto maandlast lager is dan de bruto maandlast?", o:["NHG-korting","Hypotheekrenteaftrek, verminderd met het eigenwoningforfait","Lagere rente","Boetevrij aflossen"], g:1, u:"De betaalde rente minus het eigenwoningforfait is aftrekbaar en verlaagt de belasting." }
 ,{ v:"Waarom kan een kleine fout bij een NHG-aanvraag later grote gevolgen hebben?", o:["Omdat de rente dan stijgt","Omdat NHG bij verlies kan weigeren uit te keren als niet aan de normen is voldaan","Omdat de klant dan een boete krijgt","Het heeft geen gevolgen"], g:1, u:"NHG keert alleen uit als klant en geldverstrekker zich aan de voorwaarden en normen hebben gehouden." }
 ,{ v:"Wat moet je doen als je een fraudesignaal ziet in een dossier?", o:["Zelf de klant confronteren","De interne procedure volgen en het melden","Het dossier goedkeuren","Niets"], g:1, u:"Volg de interne procedure; bij een ongebruikelijke transactie geldt de Wwft-meldplicht." }
 ,{ v:"Wat geldt bij de rekenkracht van een klant met een korte rentevaste periode?", o:["Er wordt gerekend met de werkelijke rente","Er wordt gerekend met de toetsrente","Er wordt niet gerekend","Alleen de LTV telt"], g:1, u:"Bij een rentevaste periode korter dan 10 jaar rekent men met de toetsrente." }
];

ITEMS.push({ id:"training-basis-hypotheekmarkt", cat:"kantoor", kind:"opleiding", model:"gratis",
  title:"Training Basis Hypotheekmarkt", by:"Blinqx V&H",
  summary:"Gratis online training over hoe de Nederlandse hypotheekmarkt werkt: van hypotheekrecht, NHG, BKR en ECB-toezicht tot klantreis, mid- en backoffice, bijzonder beheer, het Nibud, studieschuld, hypotheekvormen en risicomanagement. 22 modules met toetsvragen en een afsluitende kennistoets.",
  free:["22 modules, samen ongeveer 8 uur","Per module een verdieping, een voorbeeld uit de praktijk met getallen, veelgemaakte fouten en vragen voor je eigen werk","Bronlinks naar AFM, DNB, ECB, EBA, NHG, BKR, Nibud en DUO bij begrippen en per module","Per module leerdoelen, begrippen en een toetsvraag","Afsluitende kennistoets met uitleg per vraag","Certificaat (bewijs van deelname) om te printen","Geen account, er wordt niets opgeslagen"],
  useCases:["Inwerken van nieuwe collega's op kantoor, in de mid- of backoffice","Opfrissen van de basis voor binnendienst en assistenten","Achtergrond voor marketing, sales en IT-collega's die met hypotheken werken"],
  channels:["Eigen gebruik","Inwerkprogramma","Teamoverleg"],
  tags:["opleiding","cursus","training","e-learning","basis","hypotheekmarkt","hypotheekrecht","nhg","bkr","ecb","srep","eba","ssm","klantreis","mid office","back office","bijzonder beheer","hypotheekvormen","bankgarantie","overbruggingshypotheek","boeterente","vergoeding vervroegde aflossing","risicomanagement","acceptatiebeleid","kredietrisico","renterisico","kennistoets","toets","inwerken"],
  compliance:"Deze training is algemene kennis en geen Wft-diploma of erkende PE-activiteit. Cijfers en regels veranderen jaarlijks: controleer altijd de actuele bron (Wft, Regeling hypothecair krediet, NHG-voorwaarden, acceptatiebeleid van de geldverstrekker) voordat je ze in advies of klantcommunicatie gebruikt.",
  opl:{ compliance:"Deze training geeft algemene kennis en is geen Wft-diploma of erkende PE-activiteit. Bedragen, percentages en regels gelden voor de genoemde jaren; controleer voor advies altijd de actuele bron en het acceptatiebeleid van de geldverstrekker.",
    modules:OPL_BHM_MODULES, quiz:OPL_BHM_QUIZ }
});

/* ============ Masterclass Hypotheekbranche (voor management). Peildatum december 2026. ============ */
const OPL_MC_MODULES = [
{ id:"welkom", titel:"Welkom: opzet van de masterclass", min:17,
  html:`<p>Deze masterclass is bedoeld voor bestuurders, directie en senior management bij geldverstrekkers, serviceproviders, adviesketens en leveranciers in de hypotheekmarkt. Je krijgt in ongeveer acht uur een strategisch overzicht: hoe de markt is opgebouwd, wie er toezicht houdt en waarop, hoe een hypotheekrente en de financiering ervan tot stand komen, welke risico's op bestuursniveau spelen, en wat we kunnen leren van succesvolle spelers in binnen- en buitenland.</p>
<h3>De vijf blokken</h3>
<div class="opl-grid">
<div><b>A. Markt en toezicht</b>Cijfers, spelers, AFM/DNB/ECB, de SSM-agenda 2027-2029, EBA en CRR III</div>
<div><b>B. Klant en propositie</b>Klantreis als strategisch instrument en lessen uit Duitsland</div>
<div><b>C. Risico</b>Risicomanagement op bestuursniveau, krediet- en renterisico</div>
<div><b>D. Geld en marge</b>Rentetarief, bankbalans, funding, covered bonds, securitisatie, hypotheekfondsen</div>
<div><b>E. Casussen</b>MUNT Hypotheken en ING</div>
</div>
<h3>Zo werkt het</h3>
<ul><li>Elke module heeft leerdoelen, een verdieping met rekenvoorbeelden en scenario’s, veelgemaakte denkfouten, vragen voor de directietafel, kernbegrippen en een toetsvraag.</li>
<li>Sluit af met de kennistoets; bij 70% of meer goed print je een bewijs van deelname.</li>
<li>Cijfers hebben een peildatum en een bron. Waar een cijfer uit een secundaire bron komt, staat dat erbij.</li></ul>
<div class="afm"><b>Let op:</b> deze masterclass geeft algemene kennis en analyse. Het is geen beleggings- of strategisch advies en geen erkende PE-activiteit. De casussen zijn gebaseerd op openbare bronnen en geven geen oordeel van de betrokken ondernemingen weer.</div>
<h3>Hoe haal je het meeste uit deze masterclass</h3>
<p>De masterclass is opgebouwd als een strategisch gesprek, niet als een cursus regelgeving. Elke module volgt dezelfde lijn: <b>hoe werkt het</b> (mechanisme), <b>wat betekent het in geld</b> (rekenvoorbeeld), <b>waar gaat het mis</b> (denkfouten) en <b>wat vraag je je eigen organisatie</b> (vragen voor de directietafel).</p>
<div class="tabel"><table><tr><th>Gebruik</th><th>Aanpak</th><th>Tijd</th></tr>
<tr><td>Zelfstudie</td><td>Alle modules op volgorde, met de kennistoets als afsluiter</td><td>circa 8 uur</td></tr>
<tr><td>Heidag managementteam</td><td>Per blok één sessie: lezen vooraf, in de sessie de stellingen en directievragen bespreken</td><td>5 sessies van 1,5 uur</td></tr>
<tr><td>Inwerken bestuurder of RvC-lid</td><td>Blok A en C eerst (toezicht en risico), daarna D (geld en marge)</td><td>circa 4 uur</td></tr>
<tr><td>Strategiesessie propositie</td><td>Blok B en E (klant, Duitsland, casussen), met de rekenvoorbeelden uit blok D erbij</td><td>circa 3 uur</td></tr></table></div>
<h3>De rode draad</h3>
<p>Drie vragen komen in elke module terug. Houd ze tijdens het lezen vast:</p>
<ol><li><b>Waar verdienen we geld, en wat kost dat aan kapitaal, funding en risico?</b> Een hypotheek is een product met een lange looptijd: de beslissing van vandaag bepaalt het resultaat van de komende tien tot dertig jaar.</li>
<li><b>Wie bepaalt de spelregels?</b> Europese regels (CRR, EBA, ECB) en Nederlandse normen (leennormen, NHG, AFM) beperken de ruimte voor prijs, product en proces.</li>
<li><b>Waar ligt onze positie in de keten?</b> Integreren of specialiseren, eigen balans of beleggersgeld, eigen kanaal of intermediair.</li></ol>
<div class="vb"><b>Opdracht vooraf:</b> schrijf in drie zinnen op wat volgens jou het onderscheidend vermogen van je organisatie in de hypotheekmarkt is. Leg die tekst na blok E naast je eigen aantekeningen: klopt hij nog?</div>` },

{ id:"marktcijfers", titel:"De Nederlandse hypotheekmarkt in cijfers", min:24,
  doelen:["de omvang en verdeling van de markt benoemen","de verschuivingen in marktaandeel tussen banken en niet-banken duiden","de rol van NHG en het intermediair in de markt inschatten"],
  html:`<p>De Nederlandse hypotheekmarkt is een van de grootste van Europa, gemeten naar schuld per inwoner. Wie strategische keuzes maakt, moet de belangrijkste verhoudingen kennen.</p>
<h3>Omvang</h3>
<div class="tabel"><table><tr><th>Kengetal</th><th>Waarde</th><th>Bron</th></tr>
<tr><td>Uitstaande hypotheekschuld bij Nederlandse instellingen</td><td>ruim € 890 mrd (eind 2025), circa 75% van het bbp</td><td>DNB</td></tr>
<tr><td>Waarvan banken</td><td>€ 628 mrd (71%)</td><td>DNB</td></tr>
<tr><td>Waarvan institutionele beleggers</td><td>€ 174 mrd (circa 20%)</td><td>DNB</td></tr>
<tr><td>Waarvan overige (securitisatievehikels, financieringsmaatschappijen)</td><td>bijna € 88 mrd (circa 10%)</td><td>DNB</td></tr>
<tr><td>Productie 2024</td><td>€ 139 mrd, 381.000 hypotheken</td><td>IG&amp;H / Kadaster</td></tr>
<tr><td>Productie 2025</td><td>circa € 174 mrd, een recordjaar</td><td>Kop-Munt hypotheekupdate (secundair)</td></tr>
<tr><td>NHG-aandeel binnen de kostengrens</td><td>85,8% van de aankopen van bestaande woningen (2025)</td><td>NHG</td></tr></table></div>
<h3>Wie verstrekt</h3>
<p>De drie grootbanken (Rabobank, ING, ABN AMRO) hadden in 2008 samen ongeveer 70% van de nieuwe productie. In 2024 was dat nog 47,9%. Regiepartijen (labels die met geld van beleggers werken) groeiden in die periode naar 16,6% van de productie in het vierde kwartaal van 2024. In 2025 draaide dat deels terug: het aandeel van de grootbanken steeg weer naar ruim 63%, regiepartijen zakten naar net onder 15% en verzekeraars kwamen uit op 7,3% (bron: Kop-Munt, secundair).</p>
<p>Top 5 labels in 2024 (IG&amp;H): ING, Rabobank, ABN AMRO, Florius en Obvion. MUNT steeg van plek 9 naar plek 6.</p>
<h3>Distributie</h3>
<p>Naar schatting circa 80% van de productie loopt via het intermediair (adviseurs en ketens; bron: Euromoney, secundair). Wie het intermediair goed bedient, met snelheid, voorspelbare acceptatie en goede systemen, wint marktaandeel. Dat zie je terug in beide casussen in blok E.</p>
<h3>Rente</h3>
<p>Volgens DNB steeg de rente op nieuwe hypotheken van ongeveer 1,6% vijf jaar geleden naar bijna 4% eind 2026. Dat raakt leenruimte, oversluitgedrag en de vraag naar lange rentevaste periodes.</p>
<div class="vb"><b>Stelling voor je team:</b> “De verschuiving terug naar de grootbanken in 2025 is tijdelijk; beleggersgeld zoekt weer rendement in hypotheken zodra de spread aantrekkelijk is.”</div>
<h3>Verdieping: de markt als voorraad en als stroom</h3>
<p>Kijk naar de hypotheekmarkt op twee manieren. De <b>voorraad</b> (ruim € 890 mrd uitstaand) bepaalt de rente-inkomsten, de kapitaalbehoefte en het risico van de komende jaren. De <b>stroom</b> (de jaarlijkse productie) bepaalt het marktaandeel en de groei. Een partij met een klein aandeel in de productie kan nog jaren een groot deel van de voorraad houden, en andersom.</p>
<ul><li><b>Aflossingen en oversluiten:</b> elk jaar verdwijnt een deel van de voorraad door reguliere aflossing, verhuizing, extra aflossing en oversluiten naar een andere verstrekker. Wie zijn portefeuille wil laten groeien, moet eerst dat weglekken compenseren.</li>
<li><b>Samenstelling van de productie:</b> productie bestaat uit aankopen (starters, doorstromers), oversluiters en verhogingen. Bij een lage rente domineren oversluiters; bij een stijgende rente valt dat deel weg en draait de markt om aankopen en renteverlengingen bij de eigen verstrekker, die vaak niet als productie meetellen.</li>
<li><b>Gemiddelde lening:</b> € 139 mrd voor 381.000 hypotheken in 2024 is gemiddeld ongeveer € 365.000 per hypotheek. Stijgende huizenprijzen verhogen het volume zonder dat er meer klanten bijkomen.</li></ul>
<h3>Rekenvoorbeeld: wat een procent marktaandeel waard is</h3>
<div class="vb"><b>Illustratief:</b> bij een productie van € 150 mrd is 1% marktaandeel € 1,5 mrd nieuwe leningen per jaar. Bij een netto rentemarge van 1,0% levert dat na een jaar ongeveer € 15 mln rentemarge per jaar op, vóór kosten, risico en kapitaal, en zolang de leningen in de boeken blijven. Wie 1% aandeel “koopt” met een 0,10% scherpere rente, levert op die € 1,5 mrd € 1,5 mln per jaar in, over de hele rentevaste periode.</div>
<h3>Drie strategische trends</h3>
<div class="opl-grid">
<div><b>Concentratie</b>De grootbanken wonnen in 2025 aandeel terug. Schaal in funding, IT en data loont.</div>
<div><b>Beleggersgeld</b>Regiepartijen en fondsen blijven een vaste factor, maar hun volume beweegt mee met het rendement elders.</div>
<div><b>Van productie naar portefeuille</b>Bij een hogere rente wordt het behouden en bedienen van bestaande klanten de belangrijkste bron van resultaat.</div></div>
<h3>Veelgemaakte denkfouten</h3>
<ul><li>“Marktaandeel in productie is marktaandeel in winst.” Volume tegen een te lage prijs vernietigt waarde voor de hele looptijd.</li>
<li>“De markt is verzadigd.” De voorraad draait elk jaar voor een groot deel om: wie goed is in renteverlenging en oversluiten, heeft altijd groeiruimte.</li>
<li>“Cijfers uit één bron zijn genoeg.” Productiecijfers verschillen per bron (Kadaster, IG&amp;H, HDN); vergelijk dus altijd dezelfde bron over de tijd.</li></ul>
<h3>Vragen voor de directietafel</h3>
<ol><li>Welk deel van onze groei komt uit nieuwe klanten, en welk deel uit behoud van bestaande klanten?</li>
<li>Wat kost ons één procent extra marktaandeel aan marge, en hoe lang duurt het voordat dat is terugverdiend?</li>
<li>Hoe gevoelig is ons volume voor de keuze van beleggers en pensioenfondsen om (niet) in hypotheken te beleggen?</li></ol>
<p class="bron">Bronnen: DNB, dashboard woninghypotheken; IG&amp;H Hypotheekupdate Q4 2024; NHG Jaarverslag 2025; Kop-Munt Hypotheekupdate Q4 2025; DNB november 2026.</p>`,
  begrippen:[["Regiepartij","Label dat hypotheken verstrekt met geld van institutionele beleggers en de uitvoering uitbesteedt."],["Productie","Nieuw verstrekte hypotheken in een periode, inclusief oversluiters."],["Intermediair","Adviseurs en ketens die tussen klant en geldverstrekker staan."]],
  bronnen:[["AFM", "https://www.afm.nl/"], ["DNB", "https://www.dnb.nl/"], ["ECB-Bankentoezicht", "https://www.bankingsupervision.europa.eu/about/thessm/html/index.en.html"]],
  bronnen:[["DNB: statistieken", "https://www.dnb.nl/statistieken/"], ["NHG", "https://www.nhg.nl/"], ["ECB: officiële rentetarieven", "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html"]],
  check:{ v:"Welk deel van de uitstaande Nederlandse hypotheekschuld staat eind 2025 bij banken (DNB)?", o:["Circa 50%","Circa 71%","Circa 90%","Circa 30%"], g:1, u:"Van ruim € 890 mrd stond € 628 mrd (71%) bij banken." } },

{ id:"spelers", titel:"Het speelveld: partijen in de hypotheekketen", min:24,
  doelen:["de waardeketen van een hypotheek beschrijven","per schakel de verdienmodellen en machtsposities duiden","bepalen waar jouw organisatie waarde toevoegt"],
  html:`<p>Een hypotheek gaat door een keten van partijen. Elke schakel heeft een eigen verdienmodel en een eigen machtspositie. Voor management is de vraag: in welke schakel voeg je waarde toe, en waar laat je je bedienen?</p>
<h3>De keten</h3>
<ol class="flow"><li>Kapitaal</li><li>Risicodrager</li><li>Label / merk</li><li>Distributie</li><li>Acceptatie</li><li>Beheer</li><li>Bijzonder beheer</li></ol>
<div class="tabel"><table><tr><th>Schakel</th><th>Wie</th><th>Verdienmodel</th></tr>
<tr><td>Kapitaal</td><td>Spaarders, obligatiebeleggers, pensioenfondsen, verzekeraars</td><td>Rente en spread</td></tr>
<tr><td>Risicodrager</td><td>Banken, verzekeraars, hypotheekfondsen</td><td>Rentemarge minus risico- en kapitaalkosten</td></tr>
<tr><td>Label</td><td>Bankmerken, verzekeraarsmerken, regiepartijen</td><td>Vergoeding per lening of over het volume</td></tr>
<tr><td>Distributie</td><td>Adviseurs, ketens, serviceproviders, eigen bankkanaal</td><td>Advies- en bemiddelingsfee (provisieverbod), abonnementen</td></tr>
<tr><td>Acceptatie en beheer</td><td>Eigen backoffice of servicers</td><td>Vergoeding per dossier en per lening in beheer</td></tr>
<tr><td>Infrastructuur</td><td>HDN, software- en datapartijen, taxatie- en validatie-instituten, notarissen, Kadaster, BKR, NHG</td><td>Licenties, transacties, leges</td></tr>
<tr><td>Normen</td><td>Nibud (rekent de woonquotes), ministerie van Financiën (stelt de leennormen vast), AFM (toezicht op naleving)</td><td>Publieke taak, geen verdienmodel in de keten</td></tr></table></div>
<p>Het <b>Nibud</b> is een stille maar bepalende schakel: het adviseert de minister van Financiën jaarlijks over de financieringslastpercentages en bepaalt daarmee indirect hoeveel volume de hele markt kan verstrekken. Voor 2027 kunnen bijna alle huishoudens meer lenen, maar het Nibud waarschuwt dat een koopwoning daardoor niet dichterbij komt als prijzen en rente stijgen. Zie de <a href="https://www.nibud.nl/nieuws/hogere-hypotheek-in-2027-maar-daarmee-koopwoning-nog-niet-dichterbij/" target="_blank" rel="noopener">toelichting van het Nibud ↗</a>.</p>
<h3>Strategische spanningsvelden</h3>
<ul><li><b>Integratie of specialisatie:</b> banken hebben de hele keten in huis; regiepartijen kopen alles in behalve het merk en de beleggersrelatie.</li>
<li><b>Wie bezit de klant:</b> de adviseur heeft de relatie, de geldverstrekker de lening. Nazorg en heroversluiting maken die vraag steeds belangrijker.</li>
<li><b>Data en platforms:</b> wie de standaarden en data in handen heeft (aanvraagstraat, inkomensbepaling, onderpanddata), bepaalt snelheid en kosten voor iedereen.</li>
<li><b>Schaal:</b> servicers en IT-platforms hebben schaal nodig; consolidatie ligt voor de hand.</li></ul>
<div class="vb"><b>Stelling:</b> “Over vijf jaar is de servicer, niet de geldverstrekker, de machtigste partij in de keten.”</div>
<h3>Verdieping: wie pakt welke marge</h3>
<p>Een hypotheek levert over de looptijd een stroom van rente op. Die wordt verdeeld over de schakels. Bij een geïntegreerde bank blijft (bijna) alles binnen één balans; bij een regiepartij gaat een deel naar de belegger, een deel naar het label, een deel naar de servicer en een deel naar de distributie (via de adviesfee die de klant betaalt).</p>
<div class="tabel"><table><tr><th>Schakel</th><th>Typische inkomstenbron</th><th>Belangrijkste risico</th><th>Wat schaal oplevert</th></tr>
<tr><td>Belegger / balans</td><td>Spread boven de risicovrije rente</td><td>Krediet, rente, vervroegde aflossing</td><td>Lagere fundingkosten, diversificatie</td></tr>
<tr><td>Label</td><td>Vergoeding over volume of per lening</td><td>Reputatie, afhankelijkheid van beleggers</td><td>Merkbekendheid bij adviseurs</td></tr>
<tr><td>Servicer</td><td>Vergoeding per dossier en per lening in beheer</td><td>Operationeel, IT, toezicht via de opdrachtgever</td><td>Lagere kosten per lening, investeringsruimte</td></tr>
<tr><td>Distributie</td><td>Adviesfee, abonnement, nazorg</td><td>Zorgplicht, aansprakelijkheid</td><td>Efficiëntie in advies en nazorg</td></tr>
<tr><td>Infrastructuur</td><td>Licenties en transactievergoedingen</td><td>Afhankelijkheid van standaarden en ketenpartners</td><td>Netwerkeffect: wie de standaard is, blijft</td></tr></table></div>
<h3>Machtsposities in de praktijk</h3>
<ul><li><b>De adviseur kiest de verstrekker.</b> Met naar schatting circa 80% van de productie via het intermediair bepaalt de adviseur grotendeels het volume. Snelheid, acceptatievoorspelbaarheid en een goede accountmanager wegen voor adviseurs zwaar.</li>
<li><b>De servicer bepaalt de klantervaring na het passeren.</b> Bij veel regiepartijen ziet de klant na het passeren vooral de servicer. Kwaliteit van beheer en renteverlenging is dus uitbesteed, maar de reputatie blijft bij het label.</li>
<li><b>De belegger bepaalt de prijs.</b> Een regiepartij kan geen tarief bieden dat onder het rendement ligt dat de belegger eist.</li>
<li><b>De normen bepalen het volume.</b> Nibud, ministerie en NHG stellen de grenzen waarbinnen iedereen werkt.</li></ul>
<h3>Strategische keuzes voor elk type speler</h3>
<div class="opl-grid">
<div><b>Grootbank</b>Hoe houd je de kosten per lening laag en de doorlooptijd kort, met een grote en oude IT-omgeving?</div>
<div><b>Verzekeraar</b>Hoe zet je de lange verplichtingen in, en wanneer wordt een externe belegger aantrekkelijker dan de eigen balans?</div>
<div><b>Regiepartij</b>Hoe zorg je voor stabiel beleggersgeld door de cyclus heen?</div>
<div><b>Servicer</b>Hoe financier je investeringen in data en AI met marges per dossier?</div>
<div><b>Adviesketen</b>Hoe bind je de klant na het advies, als de verstrekker de lening beheert?</div>
<div><b>Softwarepartij</b>Hoe word je onmisbaar in de keten zonder zelf risico te dragen?</div></div>
<h3>Vragen voor de directietafel</h3>
<ol><li>In welke schakel verdienen wij ons geld, en in welke schakel zijn wij afhankelijk van één partij?</li>
<li>Wie bezit over tien jaar de klantrelatie in onze keten, en hoe zorgen wij dat we die niet kwijtraken?</li>
<li>Welke schakel zouden we kunnen uitbesteden of juist naar binnen halen?</li></ol>`,
  begrippen:[["Waardeketen","De opeenvolgende schakels waarin een product waarde krijgt."],["Servicer","Uitvoerder van acceptatie en beheer voor meerdere geldverstrekkers."],["Provisieverbod","Verbod op provisie van de geldverstrekker aan de hypotheekadviseur (sinds 2013).","https://www.afm.nl/nl-nl/sector/themas/hypotheken"]],
  bronnen:[["AFM: hypotheken (sector)", "https://www.afm.nl/nl-nl/sector/themas/hypotheken"], ["NHG", "https://www.nhg.nl/"], ["BKR", "https://www.bkr.nl/"], ["HDN", "https://www.hdn.nl/"], ["Nibud: hogere hypotheek in 2027", "https://www.nibud.nl/nieuws/hogere-hypotheek-in-2027-maar-daarmee-koopwoning-nog-niet-dichterbij/"]],
  check:{ v:"Wat is kenmerkend voor een regiepartij?", o:["Zij financiert met eigen spaargeld","Zij biedt een merk en haalt het geld bij beleggers, terwijl de uitvoering vaak is uitbesteed","Zij is een adviesketen","Zij is een toezichthouder"], g:1, u:"Een regiepartij combineert merk, product en beleggersgeld; acceptatie en beheer worden meestal door een servicer gedaan." } },

{ id:"toezichthouders", titel:"Wie houdt toezicht: AFM, DNB en ECB", min:24,
  doelen:["het twin peaks-model uitleggen","per toezichthouder de taken en instrumenten benoemen","bepalen onder welk toezicht jouw organisatie valt"],
  html:`<p>Nederland werkt sinds 2002 met het <b>twin peaks-model</b>: één toezichthouder voor de soliditeit van instellingen en één voor het gedrag op de markt. Sinds 2014 is daar voor de grote banken de ECB bij gekomen.</p>
<div class="tabel"><table><tr><th></th><th>AFM</th><th>DNB</th><th>ECB (SSM)</th></tr>
<tr><td>Soort toezicht</td><td>Gedrag</td><td>Prudentieel (soliditeit) en macroprudentieel</td><td>Prudentieel</td></tr>
<tr><td>Voor wie</td><td>Alle financiële ondernemingen en adviseurs</td><td>Minder significante banken, verzekeraars, pensioenfondsen; financiële stabiliteit</td><td>Significante banken</td></tr>
<tr><td>Hypotheekthema's</td><td>Zorgplicht, advies, kredietwaardigheidstoets in het belang van de klant, leennormen, reclame, vergoeding vervroegde aflossing</td><td>Kapitaal, liquiditeit, risicoweging hypotheken, contracyclische buffer</td><td>SREP, kapitaaleisen, kredietacceptatie, IRB-modellen</td></tr></table></div>
<h3>Significante banken in Nederland</h3>
<p>Op de ECB-lijst van september 2026 staan als Nederlandse significante instellingen: ABN AMRO (inclusief ABN AMRO Hypotheken Groep en NIBC), ASN Bank (voorheen de Volksbank), BNG Bank, ING, NWB Bank, Rabobank en NatWest Markets N.V. Het toezicht gebeurt door gezamenlijke teams (Joint Supervisory Teams) waarin DNB meedraait.</p>
<h3>Macroprudentiële instrumenten van DNB</h3>
<ul><li><b>Contracyclische kapitaalbuffer:</b> 2%, om in goede tijden een buffer op te bouwen.</li>
<li><b>Minimale risicoweging hypotheken (art. 458 CRR):</b> ingevoerd in januari 2022 en per 30 november 2026 niet verlengd. Volgens vakmedia valt daardoor circa € 3 mrd kapitaal vrij bij banken.</li></ul>
<h3>Wat betekent dit voor management</h3>
<ul><li>Gedragsthema's (AFM) raken direct je propositie en communicatie.</li>
<li>Prudentiële thema's (DNB/ECB) raken je kapitaal, je prijs en je risicobereidheid.</li>
<li>Niet-banken (fondsen, verzekeraars) hebben andere kapitaalregels; dat verklaart deels hun concurrentiepositie.</li></ul>
<h3>Verdieping: hoe het toezicht werkt in de praktijk</h3>
<div class="tabel"><table><tr><th>Instrument</th><th>Wie</th><th>Wat merk je ervan</th></tr>
<tr><td>Vergunning en geschiktheid/betrouwbaarheid bestuurders</td><td>DNB/ECB (prudentieel), AFM (gedrag)</td><td>Toetsing van nieuwe bestuurders en commissarissen</td></tr>
<tr><td>Jaarlijkse beoordeling (SREP)</td><td>ECB of DNB</td><td>Kapitaalopslag (P2R/P2G) en bevindingen die moeten worden opgelost</td></tr>
<tr><td>Thematische onderzoeken</td><td>Alle drie</td><td>Uitvraag van data, dossiers en beleid, vaak sectorbreed</td></tr>
<tr><td>On-site inspecties</td><td>ECB/DNB</td><td>Diepgaand onderzoek, bijvoorbeeld naar kredietacceptatie of modellen</td></tr>
<tr><td>Dossieronderzoek en klantonderzoek</td><td>AFM</td><td>Toetsing van advies, kredietwaardigheidstoets en informatieverstrekking</td></tr>
<tr><td>Handhaving</td><td>Alle drie</td><td>Aanwijzing, last onder dwangsom, boete, openbaarmaking</td></tr></table></div>
<h3>Waar de drie elkaar raken</h3>
<ul><li><b>Kredietwaardigheidstoets:</b> voor de AFM een gedragsnorm (verantwoorde kredietverlening, belang van de klant), voor ECB en DNB een kwestie van kredietrisico en acceptatiekwaliteit. Een zwak proces is dus een risico in twee toezichtsporen tegelijk.</li>
<li><b>Prijsstelling:</b> de AFM kijkt naar eerlijke en uitlegbare prijzen (bijvoorbeeld bij de vergoeding voor vervroegde aflossing), de prudentiële toezichthouders naar de vraag of de prijs alle risico's en kosten dekt.</li>
<li><b>Uitbesteding:</b> uitbesteding aan servicers en IT-partijen valt onder prudentiële eisen én onder DORA; de verantwoordelijkheid blijft bij de instelling.</li>
<li><b>Macroprudentieel:</b> DNB kan buffers en risicowegingen opleggen om de financiële stabiliteit te beschermen; het ministerie stelt de leennormen vast die de AFM handhaaft.</li></ul>
<h3>Verdieping: kapitaal in lagen</h3>
<p>De kapitaaleis van een bank is een stapeling: <b>pijler 1</b> (minimumeis, voor CET1 4,5% van de risicogewogen activa), <b>pijler 2-vereiste</b> (P2R, bankspecifiek uit de SREP), de <b>gecombineerde bufferseis</b> (conserveringsbuffer 2,5%, contracyclische buffer, systeembuffers) en daarboven de <b>pijler 2-richtsnoer</b> (P2G, een verwachting) en de eigen <b>managementbuffer</b>. Zakt een bank in de buffers, dan gelden beperkingen voor uitkeringen zoals dividend en bonussen.</p>
<h3>Veelgemaakte denkfouten</h3>
<ul><li>“Wij zijn klein, dus het ECB-toezicht raakt ons niet.” Minder significante banken vallen onder DNB, maar DNB volgt dezelfde Europese methodiek; ook niet-banken voelen het via hun bankpartners en beleggers.</li>
<li>“Compliance is een afdeling.” Toezichthouders spreken het bestuur aan; de verantwoordelijkheid is niet te delegeren.</li></ul>
<h3>Vragen voor de directietafel</h3>
<ol><li>Welke drie bevindingen van toezichthouders hebben de afgelopen twee jaar de meeste invloed gehad op onze hypotheekstrategie?</li>
<li>Hoe groot is onze managementbuffer boven de kapitaaleisen, en wat betekent dat voor onze groeiruimte?</li>
<li>Kunnen we een AFM-dossieronderzoek en een ECB/DNB-inspectie naar kredietacceptatie tegelijk aan?</li></ol>
<p class="bron">Bronnen: DNB (twin peaks; maatregel risicoweging loopt af, 24 april 2026); ECB, List of supervised entities (1 september 2026).</p>`,
  begrippen:[["Twin peaks","Toezichtmodel met gescheiden prudentieel en gedragstoezicht.","https://www.afm.nl/"],["JST","Joint Supervisory Team van ECB en nationale toezichthouder.","https://www.bankingsupervision.europa.eu/about/thessm/html/index.en.html"],["Art. 458 CRR","Mogelijkheid voor een nationale toezichthouder om strengere prudentiële maatregelen op te leggen.","https://eur-lex.europa.eu/eli/reg/2013/575/oj"],["CCyB","Contracyclische kapitaalbuffer."]],
  bronnen:[["AFM", "https://www.afm.nl/"], ["DNB", "https://www.dnb.nl/"], ["ECB: wat is het SSM", "https://www.bankingsupervision.europa.eu/about/thessm/html/index.en.html"], ["ECB: lijst onder toezicht staande banken", "https://www.bankingsupervision.europa.eu/banking/list/html/index.en.html"], ["CRR", "https://eur-lex.europa.eu/eli/reg/2013/575/oj"]],
  check:{ v:"Wie houdt direct toezicht op de soliditeit van ING?", o:["De AFM","DNB alleen","De ECB, via een Joint Supervisory Team met DNB","Het Ministerie van Financiën"], g:2, u:"ING is een significante instelling en valt onder direct ECB-toezicht, uitgevoerd met DNB in een JST." } },

{ id:"ssmagenda", titel:"De agenda van de ECB-toezichthouder 2027-2029", min:24,
  doelen:["de twee toezichtsprioriteiten voor 2027-2029 benoemen","per prioriteit de gevolgen voor hypotheekverstrekkers duiden","vertalen naar actiepunten voor je eigen organisatie"],
  html:`<p>ECB-Bankentoezicht publiceert elk jaar de prioriteiten voor de komende drie jaar. Ze volgen uit de risicobeoordeling en de uitkomsten van de SREP. De prioriteiten voor 2027-2029 verschenen op 19 november 2026 en liggen in lijn met de vorige cyclus.</p>
<h3>Prioriteit 1: financiële weerbaarheid tegen geopolitieke risico's en macrofinanciële schokken</h3>
<ul><li><b>Verantwoorde risico's en gezonde kredietnormen:</b> kredietacceptatie en risicogebaseerde prijsstelling, met <b>gerichte reviews van de kredietwaardigheidstoets bij woninghypotheken</b> en bedrijfsleningen, en aandacht voor blootstellingen aan niet-bancaire financiële instellingen (private markets, fondsfinanciering).</li>
<li><b>Voldoende kapitaal en consistente invoering van CRR III:</b> kapitaalplanning onder stress, juiste berekening van risicogewogen activa en nieuw: aandacht voor securitisaties met significante risico-overdracht (SRT).</li>
<li><b>Klimaat- en natuurrisico's:</b> prudentiële transitieplannen, herstel van eerder gevonden tekortkomingen en meer nadruk op fysieke risico's zoals water.</li></ul>
<h3>Prioriteit 2: operationele weerbaarheid en sterke ICT</h3>
<ul><li><b>Weerbaarheid tegen technologierisico's:</b> ICT-beveiliging, derde partijen en cloud, naleving van DORA, AI-strategie, -governance en -risicobeheer, en een uitvraag naar voorbereiding op quantumcomputers.</li>
<li><b>Betrouwbare risicorapportage:</b> risicodata-aggregatie en informatiesystemen (RDARR, BCBS 239).</li></ul>
<h3>Vertaling naar de hypotheekpraktijk</h3>
<div class="tabel"><table><tr><th>Thema</th><th>Vraag voor je organisatie</th></tr>
<tr><td>Kredietwaardigheidstoets</td><td>Kunnen we per dossier aantonen hoe inkomen, lasten en onderpand zijn geverifieerd, ook bij snelle digitale processen?</td></tr>
<tr><td>Prijsstelling</td><td>Dekt de prijs alle kosten en risico's, of concurreren we op volume?</td></tr>
<tr><td>SRT en securitisatie</td><td>Gebruiken we risico-overdracht om kapitaal vrij te spelen, en is dat robuust?</td></tr>
<tr><td>Fysiek klimaatrisico</td><td>Weten we per onderpand het overstromings- en funderingsrisico?</td></tr>
<tr><td>Derde partijen</td><td>Welke servicers, cloud- en dataleveranciers zijn kritiek, en wat is ons exitplan?</td></tr>
<tr><td>AI</td><td>Waar zetten we AI in bij acceptatie of klantcontact, en hoe beheersen we dat?</td></tr></table></div>
<p>De ECB constateert dat hypotheekportefeuilles weerbaar zijn gebleken. De aandacht verschuift dus naar de kwaliteit van processen, data en modellen.</p>
<h3>Verdieping: hoe een prioriteit een bevinding wordt</h3>
<ol class="flow"><li>Risicobeoordeling</li><li>Prioriteit</li><li>Thematische review of inspectie</li><li>Bevinding</li><li>Herstelplan</li><li>SREP-uitkomst</li></ol>
<p>Prioriteiten zijn niet vrijblijvend. Ze bepalen waar de Joint Supervisory Teams de komende drie jaar hun capaciteit inzetten. Een thema dat als prioriteit is benoemd, levert in de praktijk gerichte uitvragen, deep dives en on-site inspecties op. Bevindingen die niet op tijd worden opgelost, kunnen doorwerken in de SREP-score en daarmee in de kapitaalopslag.</p>
<h3>Wat een review van de kredietwaardigheidstoets in de praktijk betekent</h3>
<ul><li><b>Dossiertrekking:</b> een steekproef van recente leningen, met de vraag of inkomen, lasten en onderpand aantoonbaar zijn geverifieerd volgens het eigen beleid en de EBA-richtsnoeren.</li>
<li><b>Uitzonderingen:</b> hoe vaak wordt afgeweken van het beleid (bijvoorbeeld via explain of maatwerk), wie keurt dat goed, en wordt dat gemonitord?</li>
<li><b>Prijsstelling:</b> is er een aantoonbaar verband tussen risico en prijs, of wordt de prijs vooral door de markt bepaald?</li>
<li><b>Automatisering:</b> wie valideert de regels in een geautomatiseerde acceptatiestraat, en hoe wordt AI ingezet en beheerst?</li></ul>
<h3>Scenario: geopolitieke schok</h3>
<div class="vb"><b>Denkoefening:</b> stel dat een geopolitieke schok de energieprijzen sterk laat stijgen, de inflatie oploopt en de kapitaalmarktrente in een half jaar 1,5 procentpunt stijgt. Wat gebeurt er met (1) de betaalbaarheid voor klanten met een renteherziening, (2) de waarde van de pijplijn van uitgebrachte offertes, (3) de fundingkosten en (4) de huizenprijzen? Precies dit soort scenario's wil de ECB terugzien in kapitaalplanning en stresstesten.</div>
<h3>Operationele weerbaarheid: wat vraagt DORA concreet</h3>
<ul><li>Een register van alle ICT-dienstverleners en de functies die zij ondersteunen.</li>
<li>Melden van grote ICT-incidenten bij de toezichthouder, binnen strakke termijnen.</li>
<li>Testen van digitale weerbaarheid, voor grote instellingen ook met dreigingsgestuurde penetratietests.</li>
<li>Exitstrategieën voor kritieke uitbestedingen, zoals een servicer of een cloudplatform.</li></ul>
<h3>Vragen voor de directietafel</h3>
<ol><li>Welke van de prioriteiten 2027-2029 raakt ons het hardst, en wie is daar in het bestuur eigenaar van?</li>
<li>Kunnen we binnen een week een representatieve steekproef van dossiers laten zien die volledig voldoet aan ons eigen acceptatiebeleid?</li>
<li>Wat is ons plan als onze belangrijkste servicer of IT-leverancier drie dagen uitvalt?</li></ol>
<p class="bron">Bron: ECB Banking Supervision, Supervisory priorities 2027-29 (19 november 2026).</p>`,
  begrippen:[["SRT","Significant risk transfer: securitisatie waarmee een bank kredietrisico overdraagt en kapitaal vrijspeelt.","https://www.bankingsupervision.europa.eu/banking/priorities/html/index.en.html"],["DORA","Digital Operational Resilience Act: Europese regels voor digitale weerbaarheid.","https://eur-lex.europa.eu/eli/reg/2022/2554/oj"],["RDARR","Risk data aggregation and risk reporting."],["NBFI","Niet-bancaire financiële instelling, zoals fondsen en private-creditpartijen.","https://www.bankingsupervision.europa.eu/banking/priorities/html/index.en.html"]],
  bronnen:[["ECB: toezichtsprioriteiten", "https://www.bankingsupervision.europa.eu/banking/priorities/html/index.en.html"], ["ECB: SREP", "https://www.bankingsupervision.europa.eu/banking/srep/html/index.en.html"], ["DORA (EU 2022/2554)", "https://eur-lex.europa.eu/eli/reg/2022/2554/oj"]],
  check:{ v:"Welk hypotheekgerelateerd thema noemt de ECB expliciet onder prioriteit 1 voor 2027-2029?", o:["Verlaging van de NHG-grens","Gerichte reviews van de kredietwaardigheidstoets bij woninghypotheken","Afschaffing van de hypotheekrenteaftrek","Verplichte variabele rente"], g:1, u:"Onder ‘prudent risk-taking and sound credit standards’ kondigt de ECB gerichte reviews aan van kredietwaardigheidstoetsen, met focus op woninghypotheken en bedrijfsleningen." } },

{ id:"europeseregels", titel:"Europese spelregels: EBA-richtsnoeren en CRR III", min:24,
  doelen:["de EBA-richtsnoeren voor kredietverlening en -monitoring samenvatten","het effect van de output floor op hypotheken uitleggen","de nieuwe SREP-richtsnoeren per 2027 plaatsen"],
  html:`<p>De <b>European Banking Authority (EBA)</b> maakt gezamenlijke regels en richtsnoeren voor alle banken in de EU. Toezichthouders verwachten dat banken die volgen (“comply or explain”).</p>
<h3>Kredietverlening en monitoring (EBA/GL/2020/06)</h3>
<p>Van kracht sinds 30 juni 2021 voor nieuwe leningen, sinds 30 juni 2022 voor heronderhandelde bestaande leningen. Kern:</p>
<ul><li><b>Governance:</b> kredietbeleid, risicobereidheid en kredietrisicocultuur, met ESG-factoren.</li>
<li><b>Kredietwaardigheid:</b> geverifieerd inkomen, betaalbaarheid onder stress, niet primair leunen op het onderpand.</li>
<li><b>Prijsstelling:</b> risicogebaseerd, met alle kosten inclusief kapitaalkosten.</li>
<li><b>Onderpandwaardering:</b> onafhankelijke, deskundige taxateur; regels voor modelmatige waardering en herwaardering.</li>
<li><b>Monitoring:</b> doorlopend, met vroegsignaleringsindicatoren.</li></ul>
<h3>Renterisico (EBA/GL/2022/14)</h3>
<p>Richtsnoeren voor renterisico en kredietspreadrisico in het bankenboek. Voor hypotheken zijn vervroegde aflossing en offerte- of pijplijnrisico de belangrijkste gedragsopties die een bank moet modelleren.</p>
<h3>Nieuwe SREP-richtsnoeren</h3>
<p>Per 1 januari 2027 gelden herziene SREP-richtsnoeren. Ze integreren DORA en ESG en verduidelijken hoe pijler 2 samenhangt met de output floor.</p>
<h3>CRR III en de output floor</h3>
<p>Banken met interne modellen (IRB) mogen hun risicogewogen activa niet lager berekenen dan een percentage van de standaardbenadering. Dat percentage loopt op:</p>
<div class="tabel"><table><tr><th>2025</th><th>2026</th><th>2027</th><th>2028</th><th>2029</th><th>2030</th></tr><tr><td>50%</td><td>55%</td><td>60%</td><td>65%</td><td>70%</td><td>72,5%</td></tr></table></div>
<p>Voor woninghypotheken geldt in de floor-berekening een overgangsregeling met lagere standaardgewichten tot eind 2032. Nederlandse hypotheken hebben onder interne modellen lage risicogewichten; naarmate de floor stijgt, kan het kapitaalbeslag stijgen. Dat drukt op het rendement en daarmee op de prijs, vooral voor banken met veel hypotheken.</p>
<div class="vb"><b>Stelling:</b> “De output floor maakt niet-banken structureel concurrerender in de Nederlandse hypotheekmarkt.”</div>
<h3>Rekenvoorbeeld: wat de output floor doet met één hypotheek</h3>
<p>Hieronder een sterk vereenvoudigd voorbeeld. In werkelijkheid geldt de floor op het totaal van de risicogewogen activa van de bank, niet per lening, en gelden overgangsregels.</p>
<div class="tabel"><table><tr><th>Stap</th><th>Interne modellen (IRB)</th><th>Standaardbenadering</th><th>Met floor 72,5% (2030)</th></tr>
<tr><td>Lening (LTV 80%)</td><td>€ 300.000</td><td>€ 300.000</td><td>€ 300.000</td></tr>
<tr><td>Risicogewicht</td><td>10% (aanname)</td><td>circa 37%*</td><td>72,5% × 37% ≈ 27%</td></tr>
<tr><td>Risicogewogen activa</td><td>€ 30.000</td><td>€ 111.600</td><td>€ 80.900</td></tr>
<tr><td>Kapitaal bij een eis van 14% (aanname)</td><td>€ 4.200</td><td>€ 15.600</td><td>€ 11.300</td></tr>
<tr><td>Kapitaalkosten bij 10% rendementseis, per jaar</td><td>€ 420 (0,14%)</td><td>€ 1.560 (0,52%)</td><td>€ 1.130 (0,38%)</td></tr></table></div>
<p class="hint">* Standaardbenadering CRR III voor woninghypotheken met splitsing van de lening: 20% over het deel tot 55% van de woningwaarde en het risicogewicht van de tegenpartij (voor particulieren 75%) over de rest. Bij LTV 80%: (55 × 20% + 25 × 75%) / 80 ≈ 37%. Voor woninghypotheken geldt in de floorberekening tot eind 2032 een overgangsregeling met lagere gewichten, waardoor het effect in de praktijk kleiner is en geleidelijk komt.</p>
<p>De les: bij een bank waarvoor de floor bindend wordt, kan het kapitaalbeslag per hypotheek in dit voorbeeld bijna verdrievoudigen. Dat moet terugkomen in prijs, rendement of portefeuillekeuzes, bijvoorbeeld via securitisatie met risico-overdracht (SRT) of samenwerking met beleggers.</p>
<h3>Verdieping: de vijf delen van de EBA-richtsnoeren voor kredietverlening</h3>
<div class="tabel"><table><tr><th>Deel</th><th>Kernvraag voor de hypotheekpraktijk</th></tr>
<tr><td>Interne governance</td><td>Is er een kredietrisicobeleid dat het bestuur heeft vastgesteld, met limieten, uitzonderingsbevoegdheden en aandacht voor ESG en geautomatiseerde modellen?</td></tr>
<tr><td>Kredietverleningsprocedures</td><td>Worden inkomen, vermogen en lasten geverifieerd en de betaalbaarheid getoetst onder ongunstige omstandigheden?</td></tr>
<tr><td>Prijsstelling</td><td>Dekt de prijs kosten, kapitaal, risico en funding, en wordt de winstgevendheid per product gevolgd?</td></tr>
<tr><td>Waardering van onderpand</td><td>Onafhankelijke, deskundige taxateurs, regels voor modelwaardering, periodieke herwaardering en monitoring?</td></tr>
<tr><td>Monitoring</td><td>Worden vroege signalen gevolgd en leiden ze tot actie, bijvoorbeeld bij betalingsachterstanden of waardedaling?</td></tr></table></div>
<h3>Veelgemaakte denkfouten</h3>
<ul><li>“EBA-richtsnoeren zijn geen wet.” Toezichthouders verwachten naleving en spreken instellingen erop aan; afwijken moet uitlegbaar zijn.</li>
<li>“De output floor is een probleem van de grootbanken.” Wie met grootbanken concurreert, merkt het via hun prijs- en volumebeleid; wie beleggersgeld aantrekt, kan juist profiteren.</li></ul>
<h3>Vragen voor de directietafel</h3>
<ol><li>Wanneer wordt de output floor voor ons bindend, en wat betekent dat voor de prijs van een hypotheek met een hoge LTV?</li>
<li>Welke onderdelen van de EBA-richtsnoeren hebben we volledig ingevoerd, en waar leggen we uit waarom we afwijken?</li>
<li>Hoe gaan we om met modelmatige taxaties, en wie bewaakt de kwaliteit?</li></ol>
<p class="bron">Bronnen: EBA (GL/2020/06, GL/2022/14, persbericht herziene SREP-richtsnoeren 26 juni 2026); KPMG, CRR III-overzicht (secundair, voor het floorpad).</p>`,
  begrippen:[["Output floor","Ondergrens voor risicogewogen activa uit interne modellen als percentage van de standaardbenadering.","https://eur-lex.europa.eu/eli/reg/2013/575/oj"],["IRB","Internal ratings based: interne modellen voor kapitaalberekening.","https://eur-lex.europa.eu/eli/reg/2013/575/oj"],["Comply or explain","Volgen, of uitleggen waarom niet."],["IRRBB","Interest rate risk in the banking book."]],
  bronnen:[["EBA: richtsnoeren LOM", "https://www.eba.europa.eu/activities/single-rulebook/regulatory-activities/credit-risk/guidelines-loan-origination-and-monitoring"], ["EBA", "https://www.eba.europa.eu/"], ["CRR", "https://eur-lex.europa.eu/eli/reg/2013/575/oj"], ["ECB: SREP", "https://www.bankingsupervision.europa.eu/banking/srep/html/index.en.html"]],
  check:{ v:"Waarom raakt de output floor juist Nederlandse hypotheekbanken?", o:["Omdat hypotheken onder interne modellen lage risicogewichten hebben, die door de floor worden opgetrokken","Omdat NHG verdwijnt","Omdat hypotheken niet meer mogen worden gesecuritiseerd","Omdat de AFM dat bepaalt"], g:0, u:"Interne modellen geven Nederlandse hypotheken lage gewichten. De floor beperkt dat voordeel en verhoogt zo het kapitaalbeslag." } },

{ id:"klantreisstrategie", titel:"De klantreis als strategisch instrument", min:24,
  doelen:["de klantreis vanuit management bekijken: conversie, doorlooptijd en kosten","de momenten benoemen waarop klanten worden gewonnen of verloren","prioriteiten stellen voor digitalisering"],
  html:`<p>Elke geldverstrekker kent de stappen van de klantreis. Het verschil zit in hoe snel, voorspelbaar en goedkoop die stappen verlopen, en in wat er na het passeren gebeurt.</p>
<ol class="flow"><li>Oriëntatie</li><li>Advies</li><li>Renteaanbod</li><li>Offerte</li><li>Acceptatie</li><li>Passeren</li><li>Beheer</li><li>Renteverlenging of oversluiten</li></ol>
<h3>Waar wordt gewonnen en verloren</h3>
<div class="tabel"><table><tr><th>Moment</th><th>Kritieke factor</th><th>Stuurinformatie</th></tr>
<tr><td>Renteaanbod</td><td>Prijs en acceptatiegrenzen</td><td>Aanvraagvolume, hit rate per adviseur</td></tr>
<tr><td>Acceptatie</td><td>Doorlooptijd tot passeerakkoord, first time right</td><td>Dagen tot akkoord, aantal uitvragen per dossier</td></tr>
<tr><td>Passeren</td><td>Zekerheid voor klant en adviseur</td><td>Afvalpercentage na offerte</td></tr>
<tr><td>Beheer</td><td>Service bij wijzigingen</td><td>Klanttevredenheid, doorlooptijd wijzigingen</td></tr>
<tr><td>Einde rentevaste periode</td><td>Retentie</td><td>Retentiepercentage, prijsverschil met de markt</td></tr></table></div>
<h3>Wat de winnaars gemeen hebben</h3>
<ul><li><b>Snelheid en voorspelbaarheid</b> voor de adviseur: een snel en betrouwbaar akkoord weegt voor veel adviseurs zwaarder dan een paar basispunten rente.</li>
<li><b>Gestandaardiseerde data:</b> inkomen via digitale bronnen, onderpanddata vooraf beschikbaar, digitaal ondertekenen.</li>
<li><b>Retentie als groeimotor:</b> bij een stijgende rente wordt behoud aan het einde van de rentevaste periode belangrijker dan nieuwe productie.</li></ul>
<h3>Compliance in de klantreis</h3>
<p>Snelheid mag niet ten koste gaan van de kredietwaardigheidstoets (EBA, ECB-prioriteit 2027-2029) en de zorgplicht (AFM). Ontwerp processen zo dat controle in de data zit, niet in handmatige uitvraag.</p>
<div class="vb"><b>Stelling:</b> “Doorlooptijd is de nieuwe rente.”</div>
<h3>Rekenvoorbeeld: de trechter van aanvraag tot passeren</h3>
<div class="tabel"><table><tr><th>Stap</th><th>Scenario A</th><th>Scenario B (sneller, voorspelbaarder)</th></tr>
<tr><td>Renteaanbod aangevraagd</td><td>1.000</td><td>1.000</td></tr>
<tr><td>Ingediend dossier (aandeel)</td><td>60% → 600</td><td>65% → 650</td></tr>
<tr><td>Bindend aanbod</td><td>85% → 510</td><td>90% → 585</td></tr>
<tr><td>Gepasseerd</td><td>85% → 434</td><td>90% → 527</td></tr>
<tr><td>Hit rate</td><td>43%</td><td>53%</td></tr></table></div>
<p class="hint">Illustratieve percentages. Bij een gemiddelde lening van € 365.000 is het verschil van 93 gepasseerde hypotheken circa € 34 mln volume, zonder één euro extra marketing of een lagere rente.</p>
<h3>Kosten per dossier</h3>
<p>Elke extra uitvraag, elke handmatige controle en elk teruggestuurd dossier kost tijd bij de acceptant, de adviseur en de klant. Kosten per dossier dalen vooral door:</p>
<ul><li><b>Gestandaardiseerde data aan de voorkant:</b> inkomen via digitale bronnen, onderpanddata en taxatie vooraf, identificatie digitaal.</li>
<li><b>Heldere acceptatieregels:</b> wat vooraf duidelijk is, hoeft niet te worden uitgevraagd.</li>
<li><b>Eerste-keer-goed:</b> een dossier dat in één keer compleet is, kost een fractie van een dossier met drie uitvraagrondes.</li></ul>
<h3>Verdieping: renteverlenging als vergeten klantreis</h3>
<p>Bij een rentestijging wordt het einde van de rentevaste periode het belangrijkste moment in de relatie. De klant krijgt een voorstel, vergelijkt (vaak met hulp van een adviseur) en blijft of vertrekt. Drie keuzes bepalen de retentie:</p>
<ol><li><b>Timing:</b> hoe vroeg krijgt de klant een voorstel, en mag hij vervroegd verlengen?</li>
<li><b>Prijs:</b> krijgt een bestaande klant dezelfde rente als een nieuwe klant, of een hogere?</li>
<li><b>Gemak:</b> kan de klant met een paar klikken verlengen, en wordt de adviseur betrokken?</li></ol>
<div class="afm"><b>Let op (AFM):</b> verschillen in prijs tussen nieuwe en bestaande klanten moeten uitlegbaar zijn; de AFM kijkt kritisch naar het benadelen van trouwe klanten. Ook bij een snelle digitale verlenging blijft de zorgplicht gelden.</div>
<h3>Vragen voor de directietafel</h3>
<ol><li>Wat is onze gemiddelde doorlooptijd van aanvraag tot passeerakkoord, en hoe verhoudt die zich tot de beste in de markt?</li>
<li>Hoeveel procent van de dossiers is eerste keer goed, en wat kost een dossier dat dat niet is?</li>
<li>Welk deel van de klanten verlengt bij ons aan het einde van de rentevaste periode, en waarom vertrekt de rest?</li></ol>`,
  begrippen:[["Hit rate","Aandeel aanvragen dat tot een gepasseerde hypotheek leidt."],["First time right","Dossier zonder aanvullende uitvraag geaccepteerd."],["Retentie","Klanten behouden aan het einde van de rentevaste periode."]],
  bronnen:[["AFM: hypotheken (sector)", "https://www.afm.nl/nl-nl/sector/themas/hypotheken"], ["HDN", "https://www.hdn.nl/"]],
  check:{ v:"Waarom wordt retentie belangrijker als de rente stijgt?", o:["Omdat er minder wordt verhuisd en oversluiten minder loont, waardoor de bestaande portefeuille de belangrijkste bron van volume wordt","Omdat de AFM dat verplicht","Omdat NHG stopt","Omdat de productie altijd stijgt"], g:0, u:"Bij een hogere rente nemen verhuizingen en oversluitingen af; het behouden van bestaande klanten bij renteverlenging wordt dan een belangrijke volumebron." } },

{ id:"duitsland", titel:"Over de grens: lessen uit Duitsland", min:24,
  doelen:["de belangrijkste verschillen tussen de Duitse en Nederlandse hypotheekmarkt benoemen","Duitse proposities en distributiemodellen beschrijven","beoordelen welke ideeën in Nederland toepasbaar zijn"],
  html:`<p>Duitsland is de grootste economie van de eurozone, maar heeft een heel andere woningmarkt. Juist daardoor biedt het inspiratie.</p>
<h3>Verschillen in één oogopslag</h3>
<div class="tabel"><table><tr><th></th><th>Duitsland</th><th>Nederland</th></tr>
<tr><td>Eigenwoningbezit</td><td>41,9% (Destatis, 2022)</td><td>ruim de helft van de woningen</td></tr>
<tr><td>Standaardproduct</td><td>Annuïteitenlening met 10-15+ jaar rentevast</td><td>Annuïteit, 10-20 jaar rentevast populair</td></tr>
<tr><td>Fiscale renteaftrek eigen woning</td><td>Nee</td><td>Ja</td></tr>
<tr><td>Vervroegd aflossen</td><td>Na 10 jaar wettelijk opzegbaar (§489 BGB); daarvoor renteschade</td><td>Vergoeding max. financieel nadeel; boetevrij deel per jaar</td></tr>
<tr><td>Funding</td><td>Sterk via Pfandbriefe (covered bonds)</td><td>Spaargeld, covered bonds, RMBS, beleggers</td></tr></table></div>
<h3>Proposities die opvallen</h3>
<ul><li><b>Platformdistributie:</b> op het B2B-platform Europace werd in 2025 voor € 74,8 mrd aan vastgoedfinanciering afgesloten. Adviseurs vergelijken honderden aanbieders, inclusief regionale banken, in één systeem.</li>
<li><b>Grote adviesplatforms:</b> Interhyp, onderdeel van ING, bemiddelde in 2025 voor ongeveer € 26,4 mrd (secundaire bron).</li>
<li><b>Bausparen:</b> eerst sparen bij een bouwspaarkas, daarna recht op een lening tegen een vooraf bekende rente. Combineert sparen en lenen in één propositie.</li>
<li><b>Overheidsprogramma's via de KfW:</b> bijvoorbeeld “Jung kauft Alt”: goedkope lening voor gezinnen die een oudere woning kopen en die binnen een vaste termijn verduurzamen (programma loopt volgens de KfW tot eind 2026).</li>
<li><b>Lange rentevaste periodes</b> als standaard, gefinancierd met Pfandbriefe (eind 2025 ruim € 300 mrd aan hypotheekpandbrieven uitstaand, secundaire bron).</li></ul>
<h3>Lessen voor Nederland</h3>
<ul><li>Eén open platform waarop alle aanbieders gelijk worden ontsloten, verlaagt de drempel voor nieuwe toetreders.</li>
<li>Koppeling van financiering aan verduurzaming kan sterker: vergelijk het met de extra leenruimte voor energielabels en de nieuwe NHG-regel voor labels E-G.</li>
<li>Een combinatie van sparen en lenen kan starters helpen, mits passend binnen Wft en leennormen.</li></ul>
<div class="afm"><b>Let op:</b> Duitse regels en programma's zijn niet één op één toepasbaar. Toets elke propositie aan de Wft, de leennormen en de zorgplicht.</div>
<h3>Verdieping: waarom de Duitse markt zo anders is</h3>
<ul><li><b>Huren is normaal.</b> Met een eigenwoningbezit van ruim 40% is huren in Duitsland voor veel huishoudens een volwaardig alternatief. De kopersmarkt is daardoor ouder en vermogender.</li>
<li><b>Eigen geld is de norm.</b> Omdat er geen fiscale renteaftrek is en lange rentevaste periodes gebruikelijk zijn, lossen Duitse kopers sneller af en brengen ze vaker eigen geld in. Een lagere LTV geeft een lagere rente.</li>
<li><b>Regionale banken spelen een grote rol.</b> Sparkassen en coöperatieve banken hebben een sterke lokale positie. Platforms zoals Europace maken die aanbieders landelijk bereikbaar voor adviseurs.</li>
<li><b>Funding via Pfandbriefe.</b> De Pfandbrief is een van de oudste en grootste covered bond-markten van Europa; lange rentevaste periodes worden daarmee gefinancierd.</li></ul>
<h3>Platformdistributie: hoe het werkt</h3>
<ol class="flow"><li>Adviseur voert klantdata één keer in</li><li>Platform toont aanbod van veel verstrekkers</li><li>Vooracceptatie per verstrekker</li><li>Aanvraag digitaal ingediend</li><li>Verstrekker beoordeelt</li></ol>
<p>Het verschil met Nederland zit minder in de techniek (Nederland heeft met HDN een sterke berichtenstandaard) dan in het model: in Duitsland verdient het platform aan het volume dat erover loopt, en sluiten veel kleine aanbieders aan die zelf geen landelijke distributie hebben.</p>
<h3>Wat zou in Nederland kunnen werken</h3>
<div class="tabel"><table><tr><th>Idee uit Duitsland</th><th>Kans in Nederland</th><th>Drempel</th></tr>
<tr><td>Open platform voor kleine aanbieders</td><td>Lagere toetredingsdrempel voor regionale banken en fondsen</td><td>Bestaande ketenafspraken, schaal van servicers</td></tr>
<tr><td>Sparen en lenen in één propositie</td><td>Starters helpen eigen geld op te bouwen</td><td>Wft, leennormen, kosten voor de aanbieder</td></tr>
<tr><td>Lange rentevaste periodes als standaard</td><td>Zekerheid voor de klant</td><td>Funding en kosten van vervroegde-aflossingsopties</td></tr>
<tr><td>Financiering gekoppeld aan verduurzaming</td><td>Past bij de energielabel-ruimte in de leennormen en NHG</td><td>Uitvoering en controle van de maatregelen</td></tr></table></div>
<h3>Vragen voor de directietafel</h3>
<ol><li>Welke Duitse propositie zou onze klanten echt helpen, en wat houdt ons tegen?</li>
<li>Wat zou er met onze positie gebeuren als er in Nederland een open platform komt waarop veel nieuwe aanbieders aansluiten?</li>
<li>Kunnen wij lange rentevaste periodes tegen een concurrerende prijs financieren?</li></ol>
<p class="bron">Bronnen: Destatis; Hypoport (Europace, kerncijfers 2025); Interhyp (secundair); vdp (Pfandbriefe, secundair); KfW (secundair).</p>`,
  begrippen:[["Pfandbrief","Duitse covered bond met hypotheken als onderpand."],["Bausparvertrag","Bouwspaarcontract: sparen met recht op een lening."],["Europace","Duits B2B-platform voor hypotheekbemiddeling."],["§489 BGB","Duits wetsartikel dat opzegging na tien jaar mogelijk maakt."]],
  check:{ v:"Wat is een opvallend kenmerk van de Duitse distributie?", o:["Alles loopt via één staatsbank","Een groot B2B-platform waarop adviseurs veel aanbieders tegelijk vergelijken en afsluiten","Er is geen intermediair","Hypotheken worden alleen online verkocht"], g:1, u:"Europace ontsluit honderden aanbieders voor adviseurs; in 2025 ging er € 74,8 mrd aan financiering over het platform." } },

{ id:"risicobestuur", titel:"Risicomanagement op bestuursniveau", min:24,
  doelen:["de verantwoordelijkheid van het bestuur voor risico beschrijven","risk appetite vertalen naar limieten en beleid","de belangrijkste stuurinformatie voor een hypotheekportefeuille benoemen"],
  html:`<p>Het bestuur is eindverantwoordelijk voor de risico's van de organisatie. Toezichthouders verwachten een expliciete risicobereidheid, onafhankelijke controlefuncties en stuurinformatie die het bestuur in staat stelt tijdig in te grijpen.</p>
<h3>Van strategie naar limiet</h3>
<ol class="flow"><li>Strategie</li><li>Risk appetite statement</li><li>Limieten en indicatoren</li><li>Acceptatie- en prijsbeleid</li><li>Monitoring</li><li>Bijsturing</li></ol>
<h3>Typische indicatoren voor een hypotheekportefeuille</h3>
<div class="tabel"><table><tr><th>Risico</th><th>Indicator</th></tr>
<tr><td>Krediet</td><td>Aandeel leningen met hoge LTV, achterstanden (30/90 dagen), aflossingsvrij aandeel, verwacht verlies</td></tr>
<tr><td>Rente</td><td>Gevoeligheid van renteresultaat (NII) en economische waarde (EVE), pijplijnpositie</td></tr>
<tr><td>Liquiditeit</td><td>LCR, NSFR, financieringsconcentratie</td></tr>
<tr><td>Operationeel</td><td>Doorlooptijden, incidenten, prestaties kritieke derde partijen</td></tr>
<tr><td>Klimaat</td><td>Aandeel onderpand met slecht energielabel, overstromings- en funderingsrisico</td></tr>
<tr><td>Gedrag</td><td>Klachten, dossierkwaliteit, uitkomsten kwaliteitscontroles</td></tr></table></div>
<h3>Three lines</h3>
<p>De business neemt en beheerst risico (eerste lijn), risicomanagement en compliance stellen kaders en houden toezicht (tweede lijn), interne audit toetst onafhankelijk (derde lijn). Voor management is de vraag niet of dit model er is, maar of de tweede lijn genoeg gezag en informatie heeft om “nee” te zeggen.</p>
<h3>Stresstesten</h3>
<p>Een goede stresstest combineert een daling van de huizenprijzen, oplopende werkloosheid en een renteschok, en laat zien wat dat doet met verliezen, kapitaal en liquiditeit. De uitkomst stuurt kapitaalplanning en risicobereidheid.</p>
<div class="vb"><b>Stelling:</b> “Ons bestuur ziet elke maand de juiste drie risico-indicatoren, niet dertig.”</div>
<h3>Voorbeeld: een risk appetite statement voor hypotheken</h3>
<div class="tabel"><table><tr><th>Dimensie</th><th>Voorbeeldformulering (illustratief)</th><th>Signaal / limiet</th></tr>
<tr><td>Kredietkwaliteit</td><td>Wij verstrekken alleen hypotheken die passen binnen de leennormen; afwijkingen zijn uitzonderingen</td><td>Explain-dossiers max. x% van de productie</td></tr>
<tr><td>Concentratie</td><td>Geen te grote afhankelijkheid van één regio of woningtype</td><td>Max. x% van de portefeuille in één regio</td></tr>
<tr><td>Hoge LTV</td><td>Beperkt aandeel leningen boven 90% LTV zonder NHG</td><td>Max. x% van de productie</td></tr>
<tr><td>Achterstanden</td><td>Vroeg signaleren en klanten actief benaderen</td><td>Achterstanden > 90 dagen onder x%</td></tr>
<tr><td>Rente</td><td>Renterisico beperkt houden binnen het kapitaal</td><td>EVE-gevoeligheid onder x% van het kapitaal</td></tr>
<tr><td>Klimaat</td><td>Inzicht in fysiek risico en energielabels van het onderpand</td><td>Dekking van data per onderpand > x%</td></tr></table></div>
<h3>Verdieping: van indicator naar actie</h3>
<p>Een indicator heeft pas waarde als er afspraken bij horen. Gebruik per indicator drie niveaus:</p>
<ul><li><b>Groen:</b> binnen de risicobereidheid, normale monitoring.</li>
<li><b>Oranje (signaal):</b> de eerste lijn analyseert de oorzaak en stelt maatregelen voor; de tweede lijn rapporteert aan het bestuur.</li>
<li><b>Rood (limiet):</b> het bestuur besluit over maatregelen, zoals aangepast acceptatiebeleid, prijs of volume.</li></ul>
<h3>Stresstest: een eenvoudig scenario</h3>
<div class="vb"><b>Illustratief scenario:</b> huizenprijzen −20% in twee jaar, werkloosheid +3 procentpunt, kapitaalmarktrente +2 procentpunt. Wat gebeurt er met (1) het aandeel leningen met een LTV boven 100%, (2) de achterstanden, met name bij klanten met een renteherziening, (3) het verlies bij gedwongen verkoop, (4) de waarde van de renteposities en (5) de liquiditeit? Een goede stresstest laat per stap zien welke aannames zijn gedaan.</div>
<h3>Veelgemaakte denkfouten</h3>
<ul><li>“We hebben historisch weinig verlies, dus weinig risico.” Een lange periode van stijgende huizenprijzen verbergt kredietrisico.</li>
<li>“Meer indicatoren is meer grip.” Een bestuur dat dertig indicatoren krijgt, ziet de drie belangrijkste niet.</li></ul>
<h3>Vragen voor de directietafel</h3>
<ol><li>Welke drie indicatoren zouden we als eerste willen zien als het misgaat in de hypotheekmarkt?</li>
<li>Wanneer heeft de tweede lijn voor het laatst “nee” gezegd tegen een commercieel voorstel, en wat gebeurde er toen?</li>
<li>Welk scenario uit onze stresstest vinden we zelf het meest geloofwaardig, en waarom?</li></ol>`,
  begrippen:[["Risk appetite statement","Formele vastlegging van de risicobereidheid door het bestuur."],["LCR / NSFR","Liquiditeitsratio's voor de korte en lange termijn."],["Stresstest","Doorrekening van een ongunstig scenario."]],
  bronnen:[["ECB: SREP", "https://www.bankingsupervision.europa.eu/banking/srep/html/index.en.html"], ["EBA", "https://www.eba.europa.eu/"], ["DNB", "https://www.dnb.nl/"]],
  check:{ v:"Wat is de functie van een risk appetite statement?", o:["Marketingdocument","Vastleggen hoeveel risico de organisatie wil lopen, als basis voor limieten en beleid","Jaarverslag","Verplichte klantinformatie"], g:1, u:"Het risk appetite statement vertaalt strategie naar risicogrenzen, waarop limieten, acceptatie- en prijsbeleid worden gebaseerd." } },

{ id:"kredietportefeuille", titel:"Kredietrisico in de portefeuille", min:24,
  doelen:["verwacht en onverwacht verlies uitleggen","de belangrijkste kredietrisicodrivers in de Nederlandse markt benoemen","de rol van NHG, LTV en aflossingsvrij in de portefeuille beoordelen"],
  html:`<p>Nederlandse hypotheken hebben historisch zeer lage verliezen. Dat is geen garantie voor de toekomst: het kredietrisico zit in een paar specifieke segmenten en scenario's.</p>
<h3>Verwacht en onverwacht verlies</h3>
<ul><li><b>Verwacht verlies</b> = PD × LGD × EAD. Dit wordt gedekt door de prijs en door voorzieningen (IFRS 9).</li>
<li><b>Onverwacht verlies</b> in een stressscenario wordt gedekt door kapitaal.</li></ul>
<h3>Waar zit het risico</h3>
<div class="opl-grid">
<div><b>Aflossingsvrij</b>Leningen van vóór 2013 die aan het einde van de looptijd moeten worden afgelost of geherfinancierd.</div>
<div><b>Hoge LTV</b>Starters met 100% financiering bij een prijsdaling.</div>
<div><b>Renteschok bij herziening</b>Klanten met een lage rente die aan het einde van hun rentevaste periode fors meer gaan betalen.</div>
<div><b>Onderpand</b>Funderingsproblemen, overstromingsrisico en waardedaling bij slechte energielabels.</div>
<div><b>Inkomen</b>Zzp'ers en flexibele inkomens bij een economische terugval.</div>
<div><b>Concentratie</b>Regio's of woningtypes met veel blootstelling.</div></div>
<h3>Mitigatie</h3>
<ul><li><b>NHG:</b> met een NHG-aandeel van 85,8% binnen de kostengrens is een groot deel van het risico op starters gedekt. In 2025 waren er slechts 26 verliesdeclaraties.</li>
<li><b>Actief klantbeheer:</b> klanten met aflossingsvrije leningen of een grote rentestijging tijdig benaderen.</li>
<li><b>Data:</b> per onderpand inzicht in label, fundering en klimaatrisico.</li></ul>
<div class="vb"><b>Stelling:</b> “Het grootste kredietrisico in onze portefeuille zit niet bij starters, maar bij 60-plussers met een aflossingsvrije lening.”</div>
<h3>Rekenvoorbeeld: verwacht verlies</h3>
<div class="tabel"><table><tr><th>Component</th><th>Waarde (illustratief)</th></tr>
<tr><td>EAD: openstaande lening</td><td>€ 300.000</td></tr>
<tr><td>PD: kans op wanbetaling per jaar</td><td>0,5%</td></tr>
<tr><td>LGD: verlies bij wanbetaling (na verkoop onderpand)</td><td>10%</td></tr>
<tr><td>Verwacht verlies per jaar = PD × LGD × EAD</td><td>€ 150 (0,05% van de lening)</td></tr></table></div>
<p>Dezelfde lening met een LTV van 100% en een prijsdaling van 15% heeft een veel hogere LGD, omdat de opbrengst bij verkoop de schuld niet meer dekt. Bij NHG schuift een groot deel van dat verlies naar het Waarborgfonds, mits aan de voorwaarden is voldaan.</p>
<h3>Verdieping: IFRS 9 in drie fasen</h3>
<div class="tabel"><table><tr><th>Fase</th><th>Wanneer</th><th>Voorziening</th></tr>
<tr><td>1</td><td>Geen significante verslechtering sinds verstrekking</td><td>Verwacht verlies over 12 maanden</td></tr>
<tr><td>2</td><td>Significante verslechtering van het kredietrisico (bijvoorbeeld achterstand of signalen)</td><td>Verwacht verlies over de hele looptijd</td></tr>
<tr><td>3</td><td>Wanbetaling (default)</td><td>Verwacht verlies over de looptijd, rente over netto boekwaarde</td></tr></table></div>
<p>Toekomstgerichte scenario's (bijvoorbeeld huizenprijzen en werkloosheid) tellen mee. Daardoor kunnen voorzieningen al stijgen voordat er achterstanden zijn: een vroeg signaal voor het bestuur.</p>
<h3>Aflossingsvrij: het risico van de toekomst</h3>
<p>Een groot deel van de Nederlandse portefeuilles bestaat nog uit aflossingsvrije leningen van vóór 2013. Veel daarvan lopen de komende jaren af. De vraag is of klanten kunnen herfinancieren, aflossen of de woning moeten verkopen. Risicofactoren zijn een hoge leeftijd, een pensioeninkomen dat de lasten niet draagt en een hoge LTV. De AFM roept geldverstrekkers al jaren op om deze klanten tijdig te benaderen.</p>
<h3>Vroegsignalering</h3>
<ul><li>Betalingsgedrag: gemiste incasso's, wisselende betaaldatum.</li>
<li>Externe signalen: BKR-registraties op andere kredieten, beslagleggingen.</li>
<li>Gebeurtenissen: einde rentevaste periode met een grote rentestijging, pensionering, scheiding.</li>
<li>Onderpand: waardedaling in de regio, funderingsproblematiek.</li></ul>
<h3>Vragen voor de directietafel</h3>
<ol><li>Hoeveel klanten met een aflossingsvrije lening lopen de komende vijf jaar af, en hoeveel daarvan hebben we gesproken?</li>
<li>Hoeveel klanten krijgen de komende twee jaar een renteherziening met een stijging van meer dan 2 procentpunt?</li>
<li>Hoe snel zien we in onze data dat een klant in betalingsproblemen raakt?</li></ol>
<p class="bron">Bron: NHG Jaarverslag 2025.</p>`,
  begrippen:[["Verwacht verlies","PD × LGD × EAD; gedekt door prijs en voorzieningen."],["Onverwacht verlies","Verlies in een stressscenario; gedekt door kapitaal."],["IFRS 9","Verslaggevingsstandaard voor verwachte kredietverliezen."]],
  bronnen:[["NHG", "https://www.nhg.nl/"], ["EBA: richtsnoeren LOM", "https://www.eba.europa.eu/activities/single-rulebook/regulatory-activities/credit-risk/guidelines-loan-origination-and-monitoring"], ["DNB: statistieken", "https://www.dnb.nl/statistieken/"]],
  check:{ v:"Waarmee wordt onverwacht verlies gedekt?", o:["Met de rente-opslag","Met voorzieningen","Met kapitaal","Met NHG alleen"], g:2, u:"Verwacht verlies dekt een bank met prijs en voorzieningen; onverwacht verlies in stress wordt gedekt door kapitaal." } },

{ id:"renteopties", titel:"Renterisico en de opties van de klant", min:24,
  doelen:["de gedragsopties van hypotheekklanten benoemen","uitleggen hoe die opties renterisico veroorzaken","beheersmaatregelen en hun kosten beoordelen"],
  html:`<p>Een Nederlandse hypotheek bevat meerdere opties voor de klant: boetevrij aflossen, verhuizen met meeneemregeling, rentebedenktijd, offertes met lange geldigheid. Voor de klant zijn dat voordelen; voor de geldverstrekker zijn het renterisico's die geld kosten.</p>
<h3>De opties</h3>
<div class="tabel"><table><tr><th>Optie</th><th>Risico voor de verstrekker</th></tr>
<tr><td>Offerte met lange geldigheid of rentebedenktijd</td><td>Pijplijnrisico: de klant kiest de laagste rente als de markt daalt</td></tr>
<tr><td>Boetevrij aflossen (10-20% per jaar)</td><td>Vervroegde aflossing zonder compensatie</td></tr>
<tr><td>Aflossen bij verkoop of overlijden zonder vergoeding</td><td>Vervroegde aflossing zonder compensatie</td></tr>
<tr><td>Meeneemregeling</td><td>Lening blijft, maar kan worden verhoogd tegen een gemiddelde rente</td></tr>
<tr><td>Rentemiddeling</td><td>Herprijzing midden in de rentevaste periode</td></tr></table></div>
<h3>Meten en beheersen</h3>
<ul><li>Banken modelleren het klantgedrag (vervroegde aflossing, gebruik van offertes) in hun renterisicomodellen, conform de EBA-richtsnoeren voor IRRBB.</li>
<li>Afdekking gebeurt met renteswaps en met financiering met een passende looptijd.</li>
<li>De kosten van opties horen in de prijs: een lange offertetermijn of rentebedenktijd kost geld.</li>
<li>Bij hypotheekfondsen dragen de beleggers het renterisico; zij zijn daarom kritisch op vervroegde aflossingen.</li></ul>
<h3>Strategische keuze</h3>
<p>Ruime klantopties zijn een sterk verkoopargument, maar maken het product duurder of de marge lager. Management moet bewust kiezen welke opties de propositie onderscheiden en welke alleen kosten opleveren.</p>
<div class="vb"><b>Stelling:</b> “We geven klanten te veel gratis opties die ze niet waarderen.”</div>
<h3>Rekenvoorbeeld: hoe gevoelig is een rentevaste hypotheek?</h3>
<p>Neem een annuïtaire hypotheek van € 300.000, looptijd 30 jaar, rente 4,0%. Wat gebeurt er met de waarde van de vaste kasstromen voor de geldverstrekker als de marktrente stijgt of daalt?</p>
<div class="tabel"><table><tr><th>Rentevaste periode</th><th>Marktrente +2 procentpunt</th><th>Marktrente −1 procentpunt</th></tr>
<tr><td>10 jaar</td><td>waarde circa −14%</td><td>waarde stijgt</td></tr>
<tr><td>20 jaar</td><td>waarde circa −19%</td><td>waarde circa +12%, maar de klant kan (deels) vervroegd aflossen</td></tr></table></div>
<p class="hint">Eigen berekening, sterk vereenvoudigd: contante waarde van de maandtermijnen en de restschuld aan het einde van de rentevaste periode, zonder vervroegde aflossing en zonder afdekking.</p>
<p>Het voorbeeld laat de asymmetrie zien. Stijgt de rente, dan draagt de verstrekker (of de belegger) het waardeverlies. Daalt de rente, dan wordt een deel van de winst weggenomen doordat klanten boetevrij aflossen, verhuizen of oversluiten. Dat is het economische karakter van een optie: de klant heeft het recht, de verstrekker de plicht.</p>
<h3>Rekenvoorbeeld: de vergoeding voor vervroegde aflossing</h3>
<div class="vb"><b>Illustratief:</b> een klant met € 300.000 tegen 4,0% wil volledig oversluiten met nog 8 jaar rentevast. De vergelijkingsrente is 3,0%. Na aftrek van het boetevrije deel (10%) blijft € 270.000 over. Het renteverschil is 1% × € 270.000 = € 2.700 per jaar; contant gemaakt over 8 jaar tegen 3% is dat ongeveer € 19.000. In de praktijk rekent elke verstrekker met eigen regels binnen art. 81c Bgfo, en mag de vergoeding niet hoger zijn dan het financiële nadeel.</div>
<h3>Verdieping: offerte- en pijplijnrisico beheersen</h3>
<ul><li><b>Gedragsmodel:</b> welk deel van de uitgebrachte offertes passeert, afhankelijk van de renteontwikkeling?</li>
<li><b>Afdekking:</b> de verwachte pijplijn wordt afgedekt met swaps of swaptions; te veel afdekken kost geld als offertes niet worden gebruikt, te weinig afdekken kost geld als de rente stijgt.</li>
<li><b>Productkeuzes:</b> lengte van de offertetermijn, verlenging, rentedaling tijdens de offerteperiode. Elk van die keuzes heeft een prijs.</li></ul>
<h3>Vragen voor de directietafel</h3>
<ol><li>Wat kost ons de rentebedenktijd of de rentedaling-in-offerte per jaar, en wat levert het op aan volume?</li>
<li>Hoe goed voorspelt ons model het vervroegd aflossen, en wanneer is het voor het laatst getoetst aan de werkelijkheid?</li>
<li>Welke klantopties zouden we schrappen als we opnieuw konden beginnen?</li></ol>`,
  begrippen:[["Pijplijnrisico","Renterisico tussen aanbod en passeren."],["Gedragsoptie","Keuze van de klant die de kasstromen van de lening verandert."],["IRRBB","Renterisico in het bankenboek."]],
  bronnen:[["EBA", "https://www.eba.europa.eu/"], ["Bgfo (art. 81c)", "https://wetten.overheid.nl/BWBR0020421"], ["AFM: hypotheken (sector)", "https://www.afm.nl/nl-nl/sector/themas/hypotheken"]],
  check:{ v:"Waarom is rentebedenktijd een kostenpost voor de geldverstrekker?", o:["Omdat de klant een hogere rente betaalt","Omdat de klant de lagere rente kiest als de markt daalt, terwijl de verstrekker de financiering al heeft vastgelegd","Omdat de notaris duurder is","Het is geen kostenpost"], g:1, u:"Rentebedenktijd is een optie voor de klant: de verstrekker draagt het risico van een dalende rente en moet dat afdekken." } },

{ id:"rentetarief", titel:"Hoe een hypotheekrente tot stand komt", min:24,
  doelen:["de componenten van een hypotheekrente benoemen","uitleggen welke componenten markt- en welke instellingsgebonden zijn","het effect van NHG en LTV op het tarief verklaren"],
  html:`<p>Een hypotheekrente is opgebouwd uit een marktrente plus een aantal opslagen. Exacte opbouwen zijn bedrijfsgevoelig en worden niet openbaar gemaakt, maar de componenten zijn bij iedere verstrekker gelijk.</p>
<h3>De bouwstenen</h3>
<div class="tabel"><table><tr><th>Component</th><th>Wat het is</th><th>Stuurbaar?</th></tr>
<tr><td>Swaprente</td><td>Marktrente voor de gekozen rentevaste periode</td><td>Nee, markt</td></tr>
<tr><td>Fundingopslag</td><td>Wat de verstrekker boven de swaprente betaalt voor spaargeld, covered bonds of beleggersgeld</td><td>Deels, via fundingmix</td></tr>
<tr><td>Liquiditeitskosten</td><td>Kosten van buffers en lange financiering</td><td>Deels</td></tr>
<tr><td>Kredietrisico</td><td>Verwacht verlies; lager bij NHG en lage LTV</td><td>Via acceptatie</td></tr>
<tr><td>Kapitaalkosten</td><td>Rendementseis op het kapitaal dat de lening vraagt</td><td>Via modellen en kapitaalstructuur</td></tr>
<tr><td>Optiekosten</td><td>Rentebedenktijd, offertetermijn, boetevrij aflossen</td><td>Ja, productkeuze</td></tr>
<tr><td>Operationele kosten</td><td>Acceptatie, beheer, IT, distributie</td><td>Ja, efficiëntie</td></tr>
<tr><td>Marge</td><td>Winst</td><td>Ja, strategie</td></tr></table></div>
<h3>Wat zeggen openbare bronnen</h3>
<ul><li>De ACM concludeerde in 2013 dat de marges na de kredietcrisis met 0,24 tot 0,74 procentpunt waren gestegen, vooral door strengere kapitaaleisen.</li>
<li>Een hypotheekfondsbeheerder noemt in 2025 een marktbrede spread van 150 tot 200 basispunten boven staatsobligaties (secundaire bron).</li></ul>
<h3>Waarom NHG en LTV verschil maken</h3>
<p>Bij NHG of een lage LTV zijn het verwachte verlies en het kapitaalbeslag lager. Daarom kennen verstrekkers risicoklassen: hoe lager de LTV, hoe lager de rente.</p>
<div class="vb"><b>Illustratie (fictief):</b> swaprente 2,6% + fundingopslag 0,5% + risico 0,1% + kapitaal 0,3% + opties 0,1% + kosten 0,3% + marge 0,2% = <b>4,1%</b>. De verhoudingen verschillen per verstrekker en per periode.</div>
<h3>Verdieping: van kostprijs naar tarief</h3>
<p>In de praktijk werkt een prijsstellingscommissie met een <b>kostprijsmodel</b> (wat kost deze lening ons?) en een <b>marktmodel</b> (waar staan de concurrenten?). Het verschil tussen beide is de marge, en die marge is een bewuste keuze per looptijd, per risicoklasse en per kanaal.</p>
<div class="tabel"><table><tr><th>Stuurknop</th><th>Effect</th><th>Risico</th></tr>
<tr><td>Rente per rentevaste periode</td><td>Stuurt de mix van looptijden</td><td>Te veel volume in één looptijd geeft concentratie in renterisico</td></tr>
<tr><td>Opslag per LTV-klasse</td><td>Stuurt het kredietrisico</td><td>Te kleine stappen trekken klanten met een hoge LTV aan</td></tr>
<tr><td>Korting energielabel of NHG</td><td>Stuurt de kwaliteit van de portefeuille</td><td>Korting moet in verhouding staan tot het lagere risico</td></tr>
<tr><td>Rente voor bestaande klanten</td><td>Stuurt de retentie</td><td>AFM: geen onuitlegbare benadeling van trouwe klanten</td></tr></table></div>
<h3>Rekenvoorbeeld: kapitaalkosten in de prijs</h3>
<p>Uit de module over Europese spelregels: bij interne modellen kost het kapitaal voor een hypotheek van € 300.000 in het voorbeeld circa 0,14% per jaar; met een bindende output floor circa 0,38%. Een verschil van ongeveer 0,24 procentpunt. Dat is een groot deel van de totale marge, en verklaart waarom de kapitaalpositie van een verstrekker direct doorwerkt in zijn tarief.</p>
<h3>Waarom tarieven zo dicht bij elkaar liggen</h3>
<ul><li>Iedereen gebruikt dezelfde swaprente als basis.</li>
<li>Adviseurs en vergelijkers maken prijsverschillen direct zichtbaar.</li>
<li>Verschillen zitten vooral in fundingkosten, kapitaal en kosten. Die zijn moeilijk snel te veranderen.</li></ul>
<div class="afm"><b>Let op (mededinging):</b> tarieven worden zelfstandig bepaald. Afstemming van prijzen of prijsintenties met concurrenten is verboden (Mededingingswet), ook informeel.</div>
<h3>Vragen voor de directietafel</h3>
<ol><li>Kennen we per rentevaste periode en per risicoklasse onze werkelijke kostprijs?</li>
<li>Welke marge accepteren we om volume te houden, en hoe lang?</li>
<li>Hoe verschilt onze prijs voor bestaande klanten van die voor nieuwe klanten, en kunnen we dat uitleggen?</li></ol>
<p class="bron">Bronnen: ACM (18 april 2013); Financial Investigator (april 2025, secundair).</p>`,
  begrippen:[["Swaprente","Marktrente voor een vaste looptijd."],["Fundingopslag","Extra kosten van de financiering boven de swaprente."],["Risicoklasse","Tariefgroep op basis van LTV of NHG."]],
  bronnen:[["ECB: officiële rentetarieven", "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html"], ["ACM", "https://www.acm.nl/"], ["NHG", "https://www.nhg.nl/"]],
  check:{ v:"Welke component van de hypotheekrente kan een individuele verstrekker het minst beïnvloeden?", o:["De marge","De operationele kosten","De swaprente","De optiekosten"], g:2, u:"De swaprente is een marktrente; de overige componenten hangen deels of geheel af van keuzes van de verstrekker." } },

{ id:"bankbalans", titel:"De balans van een bank", min:24,
  doelen:["de opbouw van een bankbalans met hypotheken beschrijven","de belangrijkste ratio's voor kapitaal en liquiditeit uitleggen","het verband tussen balansstructuur en hypotheekbeleid leggen"],
  html:`<p>Hypotheken zijn bij Nederlandse banken vaak de grootste post aan de actiefkant van de balans. Hoe een bank die financiert, bepaalt haar prijs, haar risico's en haar groeiruimte.</p>
<div class="tabel"><table><tr><th>Activa (bezittingen)</th><th>Passiva (financiering)</th></tr>
<tr><td>Woninghypotheken</td><td>Spaar- en betaalrekeningen van klanten</td></tr>
<tr><td>Bedrijfsleningen</td><td>Covered bonds</td></tr>
<tr><td>Liquide middelen en obligaties (buffer)</td><td>Senior obligaties en ander marktgeld</td></tr>
<tr><td>Overige activa</td><td>Eigen vermogen (kapitaal)</td></tr></table></div>
<h3>Belangrijke ratio's</h3>
<ul><li><b>Loan-to-deposit-ratio:</b> leningen gedeeld door deposito's. Nederlandse grootbanken lagen volgens het IMF (cijfers 2022) rond 108%: ze lenen meer uit dan ze aan spaargeld hebben en zijn dus afhankelijk van de kapitaalmarkt.</li>
<li><b>CET1-ratio:</b> hoogwaardig kapitaal gedeeld door risicogewogen activa. Hierop stuurt de SREP met pijler 2-eisen.</li>
<li><b>Leverage ratio:</b> kapitaal gedeeld door het ongewogen balanstotaal, minimaal 3%. Raakt banken met veel laag-gewogen hypotheken.</li>
<li><b>LCR en NSFR:</b> liquiditeitsbuffers voor de korte termijn en stabiele financiering voor de lange termijn, beide minimaal 100%.</li></ul>
<h3>Wat dit betekent voor hypotheekbeleid</h3>
<ul><li>Een bank met veel spaargeld kan goedkoper financieren, maar spaargeld is korter dan een hypotheek met 20 jaar rentevast: renterisico.</li>
<li>Een bank die tegen de leverage ratio aanzit, heeft weinig aan het lage risicogewicht van hypotheken.</li>
<li>Groei in hypotheken vraagt groei in financiering en kapitaal. Dat maakt fondsen, securitisatie en covered bonds strategisch.</li></ul>
<h3>Voorbeeld: een vereenvoudigde hypotheekbank</h3>
<div class="tabel"><table><tr><th>Activa</th><th>€ mrd</th><th>Passiva</th><th>€ mrd</th></tr>
<tr><td>Woninghypotheken</td><td>80</td><td>Spaargeld en deposito's</td><td>65</td></tr>
<tr><td>Overige leningen</td><td>5</td><td>Covered bonds</td><td>15</td></tr>
<tr><td>Liquide middelen en obligaties</td><td>15</td><td>Overige obligaties en marktfunding</td><td>14</td></tr>
<tr><td></td><td></td><td>Eigen vermogen</td><td>6</td></tr>
<tr><td><b>Totaal</b></td><td><b>100</b></td><td><b>Totaal</b></td><td><b>100</b></td></tr></table></div>
<p class="hint">Illustratieve bank. Leverage ratio: 6 / 100 = 6%. Loan-to-deposit: 85 / 65 ≈ 131%.</p>
<h3>Wat er gebeurt als deze bank € 10 mrd hypotheken wil groeien</h3>
<ol><li><b>Funding:</b> € 10 mrd extra geld nodig. Lukt dat met spaargeld? Of met covered bonds, waarmee nog meer hypotheken worden bezwaard?</li>
<li><b>Kapitaal:</b> bij een risicogewicht van 10% en een eis van 14% is € 140 mln extra kapitaal nodig; bij een gewicht van 27% (floor) € 378 mln.</li>
<li><b>Leverage:</b> de leverage ratio daalt van 6,0% naar circa 5,5% (6 / 110), ongeacht het risicogewicht.</li>
<li><b>Liquiditeit:</b> nieuwe funding moet stabiel genoeg zijn voor de NSFR, en de buffer moet meegroeien voor de LCR.</li>
<li><b>Rente:</b> als de nieuwe hypotheken 20 jaar vast zijn en het spaargeld variabel, moet het renterisico worden afgedekt.</li></ol>
<h3>Verdieping: netto rentemarge en renteresultaat</h3>
<p>Het renteresultaat (NII) is het verschil tussen rente-inkomsten en rentekosten. Voor een hypotheekbank wordt het bepaald door de spread tussen hypotheekrente en fundingkosten, de looptijdtransformatie (kort lenen, lang uitlenen) en de afdekking daarvan. Bij een stijgende rente stijgen eerst de fundingkosten (spaarrente, nieuwe obligaties), terwijl hypotheekrentes pas bij herziening omhooggaan. Dat kan de marge tijdelijk drukken, of juist verhogen als spaarrentes achterblijven.</p>
<h3>Vragen voor de directietafel</h3>
<ol><li>Welke van de vier grenzen (CET1, leverage, LCR/NSFR, funding) bepaalt als eerste onze groeiruimte in hypotheken?</li>
<li>Hoe gevoelig is ons renteresultaat voor een daling van de rente met 1 procentpunt, en voor een stijging?</li>
<li>Welk deel van onze hypotheken is bezwaard, en hoeveel ruimte is er nog?</li></ol>
<p class="bron">Bron: IMF, Netherlands Article IV / FSAP (2024, cijfers 2022) voor de loan-to-deposit-ratio.</p>`,
  begrippen:[["CET1","Common Equity Tier 1: het hoogwaardigste bankkapitaal."],["Leverage ratio","Kapitaal gedeeld door het ongewogen balanstotaal."],["Loan-to-deposit","Leningen gedeeld door deposito's."]],
  bronnen:[["CRR", "https://eur-lex.europa.eu/eli/reg/2013/575/oj"], ["DNB: statistieken", "https://www.dnb.nl/statistieken/"], ["ECB: SREP", "https://www.bankingsupervision.europa.eu/banking/srep/html/index.en.html"]],
  check:{ v:"Wat betekent een loan-to-deposit-ratio boven 100%?", o:["De bank heeft meer spaargeld dan leningen","De bank leent meer uit dan zij aan deposito's heeft en financiert een deel via de kapitaalmarkt","De bank is failliet","De bank heeft geen hypotheken"], g:1, u:"Boven 100% is extra financiering nodig, bijvoorbeeld via covered bonds of andere obligaties." } },

{ id:"funding", titel:"Waar komt het geld vandaan: funding", min:22,
  doelen:["de belangrijkste fundingbronnen voor hypotheken vergelijken","kosten, looptijd en risico per bron afwegen","de fundingmix van verschillende typen verstrekkers verklaren"],
  html:`<p>Een hypotheek met 20 jaar rentevast moet worden gefinancierd met geld dat liefst even lang en tegen een vaste prijs beschikbaar is. Er zijn vijf hoofdbronnen.</p>
<div class="tabel"><table><tr><th>Bron</th><th>Voordeel</th><th>Nadeel</th><th>Typisch voor</th></tr>
<tr><td>Spaargeld en deposito's</td><td>Goedkoop, stabiel in volume</td><td>Kort en direct opvraagbaar; renterisico</td><td>Banken</td></tr>
<tr><td>Covered bonds</td><td>Lang en relatief goedkoop</td><td>Bezwaart hypotheken als onderpand</td><td>Banken</td></tr>
<tr><td>Securitisatie (RMBS)</td><td>Risico-overdracht, kapitaalvrijval mogelijk</td><td>Complex, duurder</td><td>Banken en niet-banken</td></tr>
<tr><td>Hypotheekfondsen en mandaten</td><td>Lang geld van pensioenfondsen en verzekeraars</td><td>Beleggers verwachten een stabiele spread</td><td>Regiepartijen, verzekeraars</td></tr>
<tr><td>Eigen balans verzekeraar</td><td>Past bij lange verplichtingen</td><td>Kapitaalregels (Solvency II)</td><td>Verzekeraars</td></tr></table></div>
<h3>Trends</h3>
<ul><li>Covered bonds verdringen RMBS als financieringsbron voor Nederlandse banken (DNB, april 2026).</li>
<li>Hypotheekfondsen groeiden van € 4 mrd in 2013 naar circa € 82,5 mrd in 2024, maar de instroom nam af toen andere beleggingen weer aantrekkelijker werden (DNB).</li>
<li>De pensioentransitie (Wtp) kan de vraag van pensioenfondsen naar hypotheken veranderen; sommige fondsbeheerders verwachten dat de allocatie gelijk blijft of stijgt.</li></ul>
<div class="vb"><b>Stelling:</b> “Wie zijn funding niet onder controle heeft, kan geen stabiele hypotheekpropositie bieden.”</div>
<h3>Verdieping: looptijd, prijs en zekerheid</h3>
<p>Een goede fundingmix balanceert drie dingen: de <b>looptijd</b> (past de financiering bij de rentevaste periodes?), de <b>prijs</b> (wat kost het boven de swaprente?) en de <b>zekerheid</b> (is het geld er ook in een crisis?). Spaargeld is goedkoop maar kort, covered bonds zijn lang en betrouwbaar maar bezwaren activa, beleggersgeld is lang maar beweeglijk.</p>
<div class="tabel"><table><tr><th>Scenario</th><th>Spaargeld</th><th>Covered bonds</th><th>RMBS</th><th>Beleggersgeld</th></tr>
<tr><td>Rente stijgt snel</td><td>Spaarders eisen hogere rente of verplaatsen geld</td><td>Nieuwe uitgifte duurder</td><td>Duurder, minder vraag</td><td>Beleggers vragen een hogere spread of trekken terug</td></tr>
<tr><td>Bankencrisis</td><td>Risico op uitstroom (depositogarantie beperkt dat)</td><td>Markt blijft relatief open</td><td>Markt kan sluiten</td><td>Hangt af van de belegger</td></tr>
<tr><td>Rente daalt</td><td>Marge onder druk door ondergrens spaarrente</td><td>Goedkoper</td><td>Goedkoper</td><td>Meer vraag naar hypotheken</td></tr></table></div>
<h3>Liquiditeitsregels in het kort</h3>
<ul><li><b>LCR:</b> een buffer van liquide activa die 30 dagen stress opvangt (minimaal 100%).</li>
<li><b>NSFR:</b> stabiele financiering voor activa met een lange looptijd (minimaal 100%). Hypotheken vragen veel stabiele funding; spaargeld van particulieren telt daarvoor gunstig mee.</li></ul>
<h3>Vragen voor de directietafel</h3>
<ol><li>Hoe lang kunnen we doorgaan met verstrekken als één fundingbron drie maanden wegvalt?</li>
<li>Wat kost ons een extra jaar rentevaste periode aan funding, en rekenen we dat door in de prijs?</li>
<li>Welke beleggers zijn de komende vijf jaar onze natuurlijke partner, en wat vragen zij van ons?</li></ol>`,
  begrippen:[["Funding","Financiering van de activa van een verstrekker."],["Fundingmix","De verhouding tussen de verschillende financieringsbronnen."],["Wtp","Wet toekomst pensioenen."]],
  bronnen:[["DNB: statistieken", "https://www.dnb.nl/statistieken/"], ["ECB: monetair beleid", "https://www.ecb.europa.eu/press/govcdec/mopo/html/index.en.html"]],
  check:{ v:"Welke fundingbron is typisch voor regiepartijen?", o:["Spaargeld","Hypotheekfondsen en beleggersmandaten","Overheidsleningen","Bankgaranties"], g:1, u:"Regiepartijen halen hun geld bij institutionele beleggers via fondsen en mandaten." } },

{ id:"coveredbonds", titel:"Covered bonds", min:22,
  doelen:["uitleggen wat een covered bond is en waarom het goedkoop financiert","het Nederlandse wettelijke kader kennen","de omvang en spelers van de Nederlandse markt benoemen"],
  html:`<p>Een <b>covered bond</b> is een obligatie van een bank met een dubbele zekerheid: de belegger heeft een vordering op de bank én op een afgescheiden pool van hypotheken (de cover pool). Gaat de bank failliet, dan blijft de pool beschikbaar voor de obligatiehouders.</p>
<h3>Waarom aantrekkelijk</h3>
<ul><li>Lage risico-opslag door de dubbele zekerheid; vaak hoge kredietbeoordelingen.</li>
<li>Lange looptijden die passen bij lange rentevaste periodes.</li>
<li>Gunstige behandeling voor beleggers in kapitaal- en liquiditeitsregels.</li></ul>
<h3>Kader in Nederland</h3>
<p>De Europese covered bond-richtlijn is per 8 juli 2022 in de Wft geïmplementeerd. Sindsdien bestaan alleen nog programma's met het label “European covered bond (premium)”. DNB registreert de programma's.</p>
<h3>Markt</h3>
<ul><li>Volgens DNB stond eind 2024 € 99,1 mrd aan Nederlandse covered bonds uit, 4% meer dan een jaar eerder. Andere bronnen noemen hogere bedragen, afhankelijk van de afbakening (bijvoorbeeld inclusief ingehouden obligaties).</li>
<li>Uitgevende instellingen zijn onder meer ABN AMRO, ING, Rabobank, ASN Bank, Aegon Bank, Achmea Bank, NIBC en Van Lanschot Kempen (secundaire bron).</li>
<li>Structuren zijn soft bullet of conditional pass-through: de aflossingsdatum kan bij problemen worden uitgesteld.</li></ul>
<h3>Strategisch</h3>
<p>Hypotheken in de cover pool zijn bezwaard (asset encumbrance) en niet meer beschikbaar voor andere financiering. Hoe meer covered bonds, hoe minder ruimte voor andere schuldeisers. Ook de kwaliteit van de pool (LTV, energielabel) bepaalt de prijs: groene covered bonds gebruiken hypotheken op energiezuinige woningen.</p>
<h3>Verdieping: hoe een covered bond-programma werkt</h3>
<ol class="flow"><li>Bank verstrekt hypotheken</li><li>Hypotheken naar de cover pool</li><li>Bank geeft covered bonds uit</li><li>Belegger ontvangt rente van de bank</li><li>Bij faillissement: betaling uit de pool</li></ol>
<ul><li><b>Overdekking (overcollateralisation):</b> de waarde van de pool ligt boven het uitstaande bedrag aan covered bonds, zodat er een buffer is voor verliezen en waardedalingen. Wettelijke minimumeisen gelden; ratingbureaus en beleggers vragen vaak meer.</li>
<li><b>Kwaliteitseisen aan de pool:</b> alleen leningen die aan voorwaarden voldoen (bijvoorbeeld een maximale LTV) tellen mee. Leningen met een achterstand worden vervangen.</li>
<li><b>Toezicht:</b> DNB registreert programma's en controleert of aan de eisen wordt voldaan; een onafhankelijke cover pool monitor kijkt mee.</li>
<li><b>Soft bullet / conditional pass-through:</b> bij problemen kan de aflossing worden uitgesteld, zodat de pool niet in een slechte markt hoeft te worden verkocht.</li></ul>
<h3>Rekenvoorbeeld: bezwaring</h3>
<div class="vb"><b>Illustratief:</b> een bank heeft € 80 mrd hypotheken en € 15 mrd covered bonds uitstaan met een overdekking van 25%. Dan is ongeveer € 18,75 mrd hypotheken bezwaard (23% van de portefeuille). Wil de bank nog € 10 mrd covered bonds uitgeven, dan stijgt de bezwaring naar ongeveer € 31 mrd (39%). Hoe hoger de bezwaring, hoe minder er overblijft voor ongedekte schuldeisers en spaarders boven de depositogarantie. Ratingbureaus en toezichthouders kijken daar kritisch naar.</div>
<h3>Groene covered bonds</h3>
<p>Een groene covered bond is gedekt door hypotheken op energiezuinige woningen, of de opbrengst wordt daarvoor gebruikt. Dat vraagt betrouwbare data over energielabels. Een portefeuille met veel goede labels kan dus ook een fundingvoordeel opleveren.</p>
<h3>Vragen voor de directietafel</h3>
<ol><li>Hoeveel van onze hypotheken zijn geschikt voor de cover pool, en hoeveel zijn al bezwaard?</li>
<li>Hebben we de data om een groene covered bond te kunnen uitgeven?</li>
<li>Wat is ons plan als de covered bond-markt een periode duurder wordt?</li></ol>
<p class="bron">Bronnen: DNB (implementatie covered bond-richtlijn; statistisch nieuws 2025).</p>`,
  begrippen:[["Cover pool","Afgescheiden pool van hypotheken als onderpand voor covered bonds."],["Asset encumbrance","Bezwaring van activa als onderpand."],["Soft bullet / CPT","Structuren met uitstel van aflossing bij problemen."]],
  bronnen:[["DNB", "https://www.dnb.nl/"], ["CRR", "https://eur-lex.europa.eu/eli/reg/2013/575/oj"]],
  check:{ v:"Wat maakt een covered bond veiliger dan een gewone bankobligatie?", o:["Een staatsgarantie","Dubbele zekerheid: vordering op de bank én op een afgescheiden hypothekenpool","NHG op elke lening","Een hogere rente"], g:1, u:"Beleggers hebben verhaal op de bank en, bij faillissement, op de afgescheiden cover pool." } },

{ id:"securitisatie", titel:"Securitisatie en RMBS", min:22,
  doelen:["uitleggen hoe een RMBS-transactie werkt","de doelen van securitisatie benoemen","de huidige ontwikkeling van de Nederlandse markt duiden"],
  html:`<p>Bij <b>securitisatie</b> verkoopt een geldverstrekker een pakket hypotheken aan een speciaal opgerichte entiteit (SPV). Die financiert de aankoop door obligaties uit te geven: <b>RMBS</b> (residential mortgage-backed securities). Beleggers ontvangen de rente en aflossing van de hypotheken.</p>
<h3>Opbouw in tranches</h3>
<ul><li><b>Senior tranche:</b> wordt als eerste betaald, laagste risico en rente.</li>
<li><b>Mezzanine:</b> daarna.</li>
<li><b>Junior of first loss:</b> draagt de eerste verliezen; vaak behouden door de verstrekker.</li></ul>
<h3>Waarom securitiseren</h3>
<ul><li><b>Funding:</b> geld ophalen bij beleggers met een lange looptijd.</li>
<li><b>Kapitaal:</b> bij significante risico-overdracht (SRT) daalt het kapitaalbeslag. De ECB richt zich in 2027-2029 nadrukkelijk op SRT-strategieën.</li>
<li><b>Onderpand:</b> RMBS kunnen worden ingezet bij de centrale bank.</li>
<li><b>Niet-banken:</b> regiepartijen en fondsen gebruiken securitisatie om te groeien of portefeuilles te herfinancieren.</li></ul>
<h3>Nederlandse markt</h3>
<p>Volgens DNB stond eind 2025 € 29,6 mrd aan bij beleggers geplaatste Nederlandse securitisaties uit, tegen € 38 mrd in 2020. Woninghypotheken maken 71% uit (EU-gemiddelde rond 50%). Covered bonds verdringen RMBS als bankfinanciering, terwijl andere onderliggende activa (zoals consumentenkrediet) groeien.</p>
<h3>Regels</h3>
<p>De Europese Securitisatieverordening stelt eisen aan transparantie en risicobehoud (de verstrekker houdt minimaal 5% van het risico). Transacties die aan extra eisen voldoen, kunnen het STS-label krijgen (simple, transparent and standardised) en gunstiger kapitaalbehandeling.</p>
<h3>Rekenvoorbeeld: een waterval met verlies</h3>
<div class="tabel"><table><tr><th>Tranche</th><th>Omvang</th><th>Verlies 2% van de pool (€ 20 mln)</th><th>Verlies 8% (€ 80 mln)</th></tr>
<tr><td>Senior</td><td>€ 900 mln (90%)</td><td>€ 0</td><td>€ 0</td></tr>
<tr><td>Mezzanine</td><td>€ 50 mln (5%)</td><td>€ 0</td><td>€ 30 mln (60% verlies)</td></tr>
<tr><td>Junior / first loss</td><td>€ 50 mln (5%)</td><td>€ 20 mln (40% verlies)</td><td>€ 50 mln (volledig verloren)</td></tr></table></div>
<p class="hint">Illustratieve pool van € 1 mrd, zonder overschotrente (excess spread) en reserves, die in werkelijkheid eerst verliezen opvangen.</p>
<p>Het voorbeeld laat zien waarom de senior tranche een hoge rating krijgt en een lage rente, en waarom de junior tranche het risico draagt. Behoudt de verstrekker de junior tranche, dan houdt hij het grootste deel van het kredietrisico, en is er weinig risico-overdracht. Verkoopt hij ook de junior of mezzanine tranche, dan kan er wel <b>significante risico-overdracht (SRT)</b> zijn, en daalt het kapitaalbeslag.</p>
<h3>Verdieping: soorten transacties</h3>
<div class="tabel"><table><tr><th>Soort</th><th>Doel</th><th>Kenmerk</th></tr>
<tr><td>Funding-RMBS</td><td>Geld ophalen</td><td>Verkoop van vooral senior tranches</td></tr>
<tr><td>Ingehouden RMBS</td><td>Onderpand bij de centrale bank</td><td>Bank houdt alle tranches zelf</td></tr>
<tr><td>SRT-transactie</td><td>Kapitaal vrijspelen</td><td>Mezzanine of junior bij beleggers; vaak synthetisch (via een garantie of credit-linked note)</td></tr>
<tr><td>Portefeuilleverkoop</td><td>Herfinanciering of afbouw</td><td>Vaak bij regiepartijen en fondsen</td></tr></table></div>
<h3>Waarom de ECB naar SRT kijkt</h3>
<p>Het kapitaalvoordeel van SRT is alleen terecht als het risico echt is overgedragen. Toezichthouders letten op terugkoopconstructies, op kosten die het voordeel teniet doen, op wie de risico's uiteindelijk draagt (vaak niet-bancaire beleggers) en op de afhankelijkheid van deze transacties in de kapitaalplanning.</p>
<h3>Vragen voor de directietafel</h3>
<ol><li>Gebruiken we securitisatie voor funding, kapitaal of beide, en is dat een structurele of een tijdelijke keuze?</li>
<li>Wat gebeurt er met onze kapitaalratio als de SRT-markt een jaar dicht zit?</li>
<li>Zijn onze data per lening goed genoeg voor de transparantie-eisen van de Securitisatieverordening?</li></ol>
<p class="bron">Bron: DNB, statistisch nieuws 8 april 2026.</p>`,
  begrippen:[["SPV","Special purpose vehicle: juridische entiteit die de hypotheken koopt."],["RMBS","Obligaties gedekt door woninghypotheken."],["Tranche","Laag van een securitisatie met eigen rangorde."],["STS","Label voor eenvoudige, transparante en gestandaardiseerde securitisaties."]],
  bronnen:[["DNB: statistieken", "https://www.dnb.nl/statistieken/"], ["ECB: toezichtsprioriteiten (SRT)", "https://www.bankingsupervision.europa.eu/banking/priorities/html/index.en.html"]],
  check:{ v:"Welke tranche draagt de eerste verliezen in een RMBS?", o:["De senior tranche","De junior of first-loss tranche","Alle tranches gelijk","De SPV zelf"], g:1, u:"De junior tranche absorbeert de eerste verliezen; de senior tranche wordt als eerste betaald." } },

{ id:"hypotheekfondsen", titel:"Hypotheekfondsen en regiepartijen", min:22,
  doelen:["het model van hypotheekfondsen beschrijven","de groei en recente afkoeling verklaren","kansen en risico's van fondsfinanciering voor de markt afwegen"],
  html:`<p><b>Hypotheekfondsen</b> verzamelen geld van pensioenfondsen, verzekeraars en andere beleggers en beleggen dat direct in Nederlandse woninghypotheken. Ze werken vaak met een eigen label of een regiepartij als merk, en met een servicer voor acceptatie en beheer.</p>
<h3>Groei</h3>
<ul><li>Van € 4 mrd in 2013 naar circa € 82,5 mrd (ongeveer 10% van de markt) in 2024.</li>
<li>Tussen 2021 en het derde kwartaal van 2024 haalden fondsen € 26,2 mrd op, waarvan € 11,9 mrd bij pensioenfondsen. De interesse nam daarna af (DNB, december 2024).</li></ul>
<h3>Waarom beleggers hypotheken kopen</h3>
<ul><li>Aantrekkelijke spread boven staatsobligaties bij laag verlies, zeker met NHG.</li>
<li>Lange looptijd die past bij pensioenverplichtingen.</li>
<li>Diversificatie en een maatschappelijk thema (wonen, verduurzaming).</li></ul>
<h3>Wat het betekent voor de markt</h3>
<ul><li>Meer concurrentie, vooral in lange rentevaste periodes.</li>
<li>Prijzen volgen de beleggersvraag: als andere beleggingen aantrekkelijker worden, trekt het aanbod terug. Dat zag je in 2025 met een lager aandeel regiepartijen.</li>
<li>De uitvoering ligt bij een paar grote servicers: concentratierisico voor de keten.</li></ul>
<p>Beheerd vermogen per fonds is niet in een openbare primaire bron gevonden: <b>op aanvraag</b> bij de fondsbeheerders.</p>
<div class="vb"><b>Stelling:</b> “Hypotheekfondsen zijn een blijvende pijler onder de markt, geen tijdelijk fenomeen van de lage rente.”</div>
<h3>Verdieping: de belegger aan het woord</h3>
<p>Een pensioenfonds of verzekeraar vergelijkt hypotheken met andere vastrentende beleggingen, zoals staatsobligaties, bedrijfsobligaties en covered bonds. Hypotheken zijn aantrekkelijk zolang de extra opbrengst (spread) opweegt tegen de nadelen: minder verhandelbaar, onzekere looptijd door vervroegde aflossing en operationele complexiteit.</p>
<div class="tabel"><table><tr><th>Wat de belegger wil</th><th>Wat dat vraagt van label en servicer</th></tr>
<tr><td>Voorspelbaar rendement</td><td>Stabiele productie en lage verliezen</td></tr>
<tr><td>Inzicht in vervroegde aflossing</td><td>Goede data en rapportages</td></tr>
<tr><td>Duurzaamheid</td><td>Data over energielabels en verduurzaming</td></tr>
<tr><td>Lage kosten</td><td>Efficiënte acceptatie en beheer</td></tr>
<tr><td>Liquiditeit bij uittreden</td><td>Duidelijke afspraken over toe- en uittreding in het fonds</td></tr></table></div>
<h3>Mandaat of fonds</h3>
<ul><li><b>Fonds:</b> meerdere beleggers delen in één pool. Laagdrempelig, maar beperkte invloed per belegger.</li>
<li><b>Mandaat:</b> één grote belegger laat voor eigen rekening hypotheken verstrekken, vaak onder een eigen label of via een regiepartij. Meer invloed op beleid en duurzaamheid, maar minder diversificatie.</li></ul>
<h3>Scenario: beleggers trekken terug</h3>
<div class="vb"><b>Denkoefening:</b> stel dat staatsobligaties een jaar lang bijna dezelfde opbrengst geven als hypotheken. Beleggers verminderen hun inleg met de helft. Wat betekent dat voor het label (minder volume, hogere prijs), de servicer (minder dossiers, dezelfde vaste kosten), de adviseur (minder keuze) en de klant (hogere rente)?</div>
<h3>Vragen voor de directietafel</h3>
<ol><li>Hoe afhankelijk zijn wij van één of enkele beleggers, en hoe lang lopen hun toezeggingen?</li>
<li>Welke informatie vragen beleggers die wij nu nog niet kunnen leveren?</li>
<li>Kunnen wij een belegger aantrekken voor een niche, zoals verduurzaming of senioren?</li></ol>
<p class="bron">Bron: DNB, statistisch nieuws 6 december 2024.</p>`,
  begrippen:[["Hypotheekfonds","Beleggingsfonds dat direct in woninghypotheken belegt."],["Mandaat","Afspraak waarbij een belegger een beheerder hypotheken laat verstrekken voor zijn rekening."],["Spread","Rente-opslag boven een referentierente."]],
  bronnen:[["DNB: statistieken", "https://www.dnb.nl/statistieken/"], ["AFM", "https://www.afm.nl/"]],
  check:{ v:"Wat gebeurt er met het aanbod van hypotheekfondsen als andere beleggingen aantrekkelijker worden?", o:["Het stijgt","Het neemt af, omdat beleggers hun geld elders inzetten","Het verandert niet","Het wordt door de overheid overgenomen"], g:1, u:"Fondsen zijn afhankelijk van beleggersvraag; bij betere alternatieven daalt de instroom, zoals DNB vanaf 2024 zag." } },

{ id:"casusmunt", titel:"Casus: de opmars van MUNT Hypotheken", min:22,
  doelen:["het businessmodel van een regiepartij concreet maken","de succesfactoren van MUNT analyseren","de lessen vertalen naar je eigen organisatie"],
  html:`<p>MUNT Hypotheken is een label van DMFCO (Dutch Mortgage Funding Company) uit Den Haag. Het groeide in tien jaar uit tot een van de grotere hypotheekmerken van Nederland.</p>
<h3>Feiten</h3>
<ul><li>Het label werd volgens vakmedia in 2014 opgericht.</li>
<li>HAL Investments heeft sinds 2017 een belang van 28,5% in DMFCO.</li>
<li>De financiering komt van pensioenfondsen en andere institutionele beleggers. Ook Achmea Bank investeert sinds 2023 via het platform (secundaire bron).</li>
<li>Distributie loopt uitsluitend via onafhankelijke adviseurs; de uitvoering ligt bij een servicer (secundaire bron: Stater).</li>
<li>In 2024 steeg MUNT van plek 9 naar plek 6 in de ranglijst van labels (IG&amp;H). De productie lag volgens de beheerder boven € 4 mrd per jaar, met zeer lage afschrijvingen.</li></ul>
<h3>Analyse: waarom werkt het</h3>
<p>Onderstaande is een analyse op basis van openbare informatie, geen standpunt van de onderneming.</p>
<ul><li><b>Focus:</b> één kanaal (het intermediair), één product (de woninghypotheek), geen eigen balans.</li>
<li><b>Beleggersrelatie:</b> een stabiel netwerk van lange-termijnbeleggers die een voorspelbare spread zoeken.</li>
<li><b>Propositie voor de adviseur:</b> scherpe tarieven, en een automatische renteverlaging als het risicoprofiel van de klant verbetert.</li>
<li><b>Licht model:</b> acceptatie en beheer zijn ingekocht, waardoor de organisatie klein en wendbaar blijft.</li></ul>
<h3>Kwetsbaarheden</h3>
<ul><li>Afhankelijk van beleggersvraag en de relatieve aantrekkelijkheid van hypotheken.</li>
<li>Afhankelijk van één kanaal en één servicer.</li>
<li>Geen deposito's om in een stressperiode op terug te vallen.</li></ul>
<div class="vb"><b>Discussievraag:</b> welke van de succesfactoren kan jouw organisatie kopiëren, en welke niet?</div>
<h3>Verdieping: het model in getallen</h3>
<div class="vb"><b>Illustratief, geen cijfers van de onderneming:</b> stel dat een regiepartij € 4 mrd per jaar produceert. Als het label een vergoeding van 0,25% per jaar over het beheerde volume ontvangt en de portefeuille over de jaren groeit naar € 30 mrd, is dat € 75 mln per jaar, waarvan de eigen organisatie, de marketing en het accountmanagement worden betaald. Het model is licht omdat de grote kosten (kapitaal, beheer) elders liggen, maar ook afhankelijk: zonder beleggers geen productie.</div>
<h3>Succesfactoren onder de loep</h3>
<div class="tabel"><table><tr><th>Factor</th><th>Waarom het werkt</th><th>Wat het vraagt</th></tr>
<tr><td>Eén kanaal</td><td>Alle aandacht voor de adviseur</td><td>Sterk accountmanagement, voorspelbare acceptatie</td></tr>
<tr><td>Lange-termijnbeleggers</td><td>Stabiele prijs en volume</td><td>Vertrouwen, rapportages, lage verliezen</td></tr>
<tr><td>Uitbestede uitvoering</td><td>Schaal zonder eigen backoffice</td><td>Strak regiemanagement op de servicer</td></tr>
<tr><td>Productvernieuwing</td><td>Onderscheid zonder alleen op prijs te concurreren</td><td>Snel kunnen aanpassen in systemen van de servicer</td></tr></table></div>
<h3>Wat als de wind draait</h3>
<ul><li>In 2025 daalde het aandeel van regiepartijen in de markt; de grootbanken wonnen terug. Regiepartijen voelen een verschuiving in beleggersvraag direct in volume.</li>
<li>Een label zonder balans kan bij een plotselinge renteschok minder flexibel zijn: offertes en pijplijn moeten door de belegger worden gedragen of afgedekt.</li>
<li>De afhankelijkheid van één servicer is een operationeel risico; bij uitval staat de hele productie stil.</li></ul>
<h3>Vragen voor de directietafel</h3>
<ol><li>Welk deel van onze keten zouden we net als een regiepartij kunnen uitbesteden, en wat winnen we daarmee aan wendbaarheid?</li>
<li>Hoe zou een regiepartij onze klanten bij adviseurs kunnen afsnoepen, en wat doen we daartegen?</li>
<li>Hebben wij een netwerk van lange-termijnbeleggers dat ons volume door de cyclus heen kan dragen?</li></ol>
<p class="bron">Bronnen: HAL Investments; IG&amp;H Hypotheekupdate Q4 2024; Holland Fintech (2023, secundair); Financial Investigator (april 2025, secundair).</p>`,
  begrippen:[["Label","Merknaam waaronder hypotheken worden aangeboden."],["DMFCO","Dutch Mortgage Funding Company, de organisatie achter MUNT."]],
  check:{ v:"Wat is een kenmerk van het model van MUNT Hypotheken?", o:["Financiering met spaargeld","Uitsluitend distributie via onafhankelijke adviseurs met geld van institutionele beleggers","Eigen bankkantoren","Alleen hypotheken met variabele rente"], g:1, u:"MUNT werkt via het intermediair en financiert met geld van pensioenfondsen en andere beleggers." } },

{ id:"casusing", titel:"Casus: de groei van ING in het intermediair", min:22,
  doelen:["de strategie van een grootbank in het intermediaire kanaal analyseren","de rol van digitalisering en doorlooptijd in marktaandeel duiden","lessen trekken voor banken en niet-banken"],
  html:`<p>ING werd de afgelopen jaren de grootste hypotheekverstrekker op labelniveau in de ranglijst van IG&amp;H (2024). Volgens vakmedia steeg het marktaandeel in vier jaar van ongeveer 10% naar ongeveer 17%, zonder extra kantoren.</p>
<h3>Wat ING deed</h3>
<ul><li><b>Investeren in het intermediair:</b> een eigen omgeving voor adviseurs om klantgegevens en identificatie vooraf te regelen (2024) en digitaal ondertekenen van offertes (2025).</li>
<li><b>Snelheid:</b> korte doorlooptijden tot een akkoord, een factor die adviseurs zwaar laten wegen.</li>
<li><b>Prijs:</b> scherpe tarieven, met een rente die afhangt van het energielabel (aangekondigd in 2025).</li>
<li><b>Productaanpassing:</b> een aflossingsvrij deel tot 30% van de woningwaarde voor nieuwe klanten (juni 2026, secundaire bron).</li>
<li><b>Internationaal:</b> ING is ook eigenaar van het Duitse adviesplatform Interhyp, waardoor het kennis heeft van platformdistributie.</li></ul>
<h3>Analyse</h3>
<p>Onderstaande is een analyse op basis van openbare informatie, geen standpunt van de onderneming.</p>
<ul><li>Een grootbank kan met lage fundingkosten en een sterke balans concurreren op prijs, en wint daarnaast op <b>gemak voor de adviseur</b>.</li>
<li>Digitale processen verlagen de kosten per dossier en maken schaal mogelijk.</li>
<li>De combinatie van prijs en snelheid trekt volume uit het intermediair weg bij partijen die op één van beide achterblijven.</li></ul>
<h3>Vergelijk met MUNT</h3>
<div class="tabel"><table><tr><th></th><th>ING</th><th>MUNT</th></tr>
<tr><td>Funding</td><td>Eigen balans, spaargeld, covered bonds</td><td>Institutionele beleggers</td></tr>
<tr><td>Kanaal</td><td>Eigen en intermediair</td><td>Alleen intermediair</td></tr>
<tr><td>Uitvoering</td><td>Grotendeels eigen</td><td>Servicer</td></tr>
<tr><td>Onderscheidend</td><td>Prijs, snelheid, digitaal</td><td>Prijs, focus, beleggersnetwerk</td></tr></table></div>
<div class="vb"><b>Discussievraag:</b> wat is voor jouw organisatie de belangrijkste les: prijs, snelheid of focus?</div>
<h3>Verdieping: de vliegwiel-logica</h3>
<ol class="flow"><li>Lage fundingkosten</li><li>Scherpe prijs</li><li>Meer aanvragen</li><li>Schaal in digitale processen</li><li>Lagere kosten per dossier</li><li>Nog scherpere prijs</li></ol>
<p>Een grootbank die investeert in processen voor het intermediair, profiteert dubbel: de kosten per dossier dalen en de adviseur stuurt meer aanvragen. Dat versterkt zichzelf, zolang de acceptatiekwaliteit en de doorlooptijd op peil blijven bij een groeiend volume.</p>
<h3>Risico's van snelle groei</h3>
<ul><li><b>Capaciteit:</b> groeit het volume sneller dan de acceptatiecapaciteit, dan lopen doorlooptijden op en verdwijnt het voordeel.</li>
<li><b>Kredietkwaliteit:</b> een groot marktaandeel betekent een breed klantprofiel; de risicobereidheid moet meegroeien met het volume.</li>
<li><b>Toezicht:</b> een snel groeiende portefeuille trekt de aandacht van toezichthouders, zeker bij de ECB-prioriteit voor kredietnormen.</li>
<li><b>Kapitaal:</b> groei in hypotheken vraagt kapitaal, en de output floor maakt dat duurder.</li></ul>
<h3>Lessen voor andere spelers</h3>
<div class="opl-grid">
<div><b>Andere grootbanken</b>Prijs alleen is niet genoeg; gemak voor de adviseur beslist bij gelijke prijzen.</div>
<div><b>Regiepartijen</b>Concurreer op focus en voorspelbaarheid, niet op fundingkosten.</div>
<div><b>Servicers en software</b>Wie de doorlooptijd van verstrekkers verkort, levert direct marktaandeel op.</div>
<div><b>Adviesketens</b>De keuze van de verstrekker wordt steeds meer bepaald door procesgemak; bewaak de belangen van de klant.</div></div>
<h3>Vragen voor de directietafel</h3>
<ol><li>Wat is ons equivalent van het vliegwiel, en waar hapert het?</li>
<li>Wat zou er met ons volume gebeuren als de grootste concurrent zijn doorlooptijd halveert?</li>
<li>Groeien onze acceptatiecapaciteit en risicobeheersing mee met onze commerciële ambitie?</li></ol>
<p class="bron">Bronnen: IG&amp;H Hypotheekupdate Q4 2024; Euromoney (2025, secundair); banken.nl (secundair); ING jaarcijfers 2025.</p>`,
  begrippen:[["Marktaandeel","Deel van de nieuwe productie van een verstrekker."],["Kosten per dossier","Totale kosten van acceptatie en beheer per lening."]],
  check:{ v:"Welke combinatie verklaart volgens openbare bronnen vooral de groei van ING bij adviseurs?", o:["Meer kantoren en hogere rente","Scherpe prijs, snelle doorlooptijd en investeringen in digitale processen voor het intermediair","Alleen reclame","Uitsluitend aflossingsvrije hypotheken"], g:1, u:"Bronnen noemen investeringen in de koppeling met het intermediair, snelle doorlooptijden en scherpe prijzen." } },

{ id:"kennistoets", titel:"Kennistoets", min:20, quiz:true,
  html:`<p>Toets je kennis met 30 vragen over alle modules van de masterclass. Bij 70% of meer goed kun je een bewijs van deelname printen. Na het nakijken zie je per vraag de uitleg. Tip voor teams: doe de kennistoets samen als afsluiter van een managementsessie.</p>` }
];

const OPL_MC_QUIZ = [
 { v:"Hoe groot was de uitstaande hypotheekschuld bij Nederlandse financiële instellingen eind 2025 (DNB)?", o:["Circa € 500 mrd","Ruim € 890 mrd","Circa € 1.500 mrd","Circa € 250 mrd"], g:1, u:"DNB: ruim € 890 mrd, waarvan € 628 mrd bij banken." },
 { v:"Welk aandeel van de productie hadden de drie grootbanken samen in 2024 (IG&H)?", o:["Circa 30%","47,9%","Circa 70%","Circa 90%"], g:1, u:"In 2024 was dat 47,9%, tegen ongeveer 70% in 2008." },
 { v:"Wat doet een servicer in de hypotheekketen?", o:["Hypotheken financieren","Acceptatie en beheer uitvoeren voor geldverstrekkers","Toezicht houden","Klanten adviseren"], g:1, u:"Een servicer voert de uitvoering uit voor labels en fondsen." },
 { v:"Welke toezichthouder is verantwoordelijk voor gedragstoezicht op hypotheekverstrekkers?", o:["DNB","ECB","AFM","EBA"], g:2, u:"In het twin peaks-model houdt de AFM gedragstoezicht." },
 { v:"Wat gebeurde er per 30 november 2026 met de minimale risicoweging voor hypotheken (art. 458 CRR)?", o:["Verdubbeld","Niet verlengd en afgelopen","Ingevoerd","Overgenomen door de ECB"], g:1, u:"DNB heeft de maatregel uit 2022 niet verlengd." },
 { v:"Welke twee prioriteiten heeft ECB-Bankentoezicht voor 2027-2029?", o:["Klantbescherming en rente","Financiële weerbaarheid tegen geopolitieke en macrofinanciële schokken, en operationele en ICT-weerbaarheid","Woningbouw en NHG","Duurzaamheid en marketing"], g:1, u:"Dit zijn de twee prioriteiten zoals gepubliceerd op 19 november 2026." },
 { v:"Wat is SRT?", o:["Een renteswap","Significant risk transfer: securitisatie waarmee kredietrisico wordt overgedragen","Een type covered bond","Een AFM-norm"], g:1, u:"SRT-securitisaties spelen kapitaal vrij; de ECB richt zich er in 2027-2029 extra op." },
 { v:"Sinds wanneer gelden de EBA-richtsnoeren voor kredietverlening en -monitoring voor nieuwe leningen?", o:["1 januari 2013","30 juni 2021","1 januari 2027","14 juli 2016"], g:1, u:"EBA/GL/2020/06 geldt sinds 30 juni 2021." },
 { v:"Wat is de output floor in 2027?", o:["50%","60%","72,5%","100%"], g:1, u:"Het pad is 50% (2025), 55% (2026), 60% (2027), oplopend naar 72,5% in 2030." },
 { v:"Waarom wordt retentie belangrijker bij een stijgende rente?", o:["Omdat er meer wordt verhuisd","Omdat verhuizen en oversluiten afnemen en de bestaande portefeuille de belangrijkste volumebron wordt","Omdat de AFM dat eist","Het wordt juist minder belangrijk"], g:1, u:"Bij een hogere rente dalen verhuizingen en oversluitingen." },
 { v:"Welk Duits platform ontsluit veel aanbieders voor adviseurs?", o:["Interhyp","Europace","KfW","Bausparkasse"], g:1, u:"Europace is het B2B-platform; Interhyp is een adviesplatform dat ook via Europace werkt." },
 { v:"Na hoeveel jaar mag een Duitse lener een lening met vaste rente wettelijk opzeggen?", o:["5 jaar","10 jaar","15 jaar","Nooit"], g:1, u:"§489 BGB: na tien jaar, met zes maanden opzegtermijn." },
 { v:"Wat dekt een bank met kapitaal?", o:["Verwacht verlies","Onverwacht verlies in stress","Operationele kosten","Marketing"], g:1, u:"Verwacht verlies wordt gedekt door prijs en voorzieningen, onverwacht verlies door kapitaal." },
 { v:"Waarom is een offerte met lange geldigheid een kostenpost?", o:["Vanwege pijplijnrisico: de klant kiest de laagste rente als de markt daalt","Vanwege de notariskosten","Vanwege het BKR","Het is geen kostenpost"], g:0, u:"De verstrekker draagt het renterisico tot het passeren." },
 { v:"Welke component van de hypotheekrente is een marktrente?", o:["Marge","Swaprente","Optiekosten","Operationele kosten"], g:1, u:"De swaprente voor de rentevaste periode is de marktcomponent." },
 { v:"Wat meet de leverage ratio?", o:["Kapitaal gedeeld door het ongewogen balanstotaal","Leningen gedeeld door deposito's","Liquiditeit op 30 dagen","Rente-inkomsten gedeeld door kosten"], g:0, u:"De leverage ratio is ongewogen; minimaal 3%." },
 { v:"Wat is een cover pool?", o:["Een groep adviseurs","Afgescheiden hypotheken als onderpand voor covered bonds","Een NHG-fonds","Een SPV voor RMBS"], g:1, u:"De cover pool geeft beleggers een tweede verhaalsbron naast de bank." },
 { v:"Hoe ontwikkelde de Nederlandse RMBS-markt (bij beleggers geplaatst) zich tussen 2020 en 2025?", o:["Gegroeid van € 10 naar € 30 mrd","Gedaald van € 38 naar € 29,6 mrd","Gelijk gebleven","Volledig verdwenen"], g:1, u:"DNB: van € 38 mrd in 2020 naar € 29,6 mrd eind 2025; covered bonds verdringen RMBS." },
 { v:"Hoe groot waren Nederlandse hypotheekfondsen in 2024 ongeveer?", o:["€ 4 mrd","€ 82,5 mrd","€ 300 mrd","€ 890 mrd"], g:1, u:"DNB: circa € 82,5 mrd, ongeveer 10% van de markt." },
 { v:"Welk element hebben de casussen MUNT en ING gemeen?", o:["Beide financieren met spaargeld","Beide winnen bij het intermediair met scherpe prijs en een goede bediening van de adviseur","Beide hebben eigen bankkantoren","Beide werken zonder servicer"], g:1, u:"Beide groeiden via het intermediair met prijs en gemak voor de adviseur, maar met een heel ander fundingmodel." }
 ,{ v:"Wat is het verschil tussen de voorraad en de stroom in de hypotheekmarkt?", o:["Er is geen verschil","De voorraad is het uitstaande bedrag aan hypotheken, de stroom de jaarlijkse nieuwe productie","De voorraad zijn de woningen, de stroom de verkopen","De stroom is de rente, de voorraad de aflossing"], g:1, u:"De voorraad bepaalt rente-inkomsten en risico; de stroom het marktaandeel en de groei." }
 ,{ v:"Wat gebeurt er als een bank in de gecombineerde bufferseis zakt?", o:["De vergunning vervalt direct","Er gelden beperkingen voor uitkeringen zoals dividend en bonussen","Niets","De bank moet stoppen met hypotheken"], g:1, u:"Onder de bufferseis gelden uitkeringsbeperkingen (maximaal uitkeerbaar bedrag)." }
 ,{ v:"Hoe berekent de standaardbenadering onder CRR III het risicogewicht van een woninghypotheek met splitsing van de lening?", o:["Altijd 35%","20% over het deel tot 55% van de woningwaarde, het risicogewicht van de tegenpartij over de rest","100% over de hele lening","0% bij NHG"], g:1, u:"Loan-splitting: 20% tot 55% van de woningwaarde, daarboven het tegenpartijgewicht (particulieren 75%)." }
 ,{ v:"Waarom is een rentevaste hypotheek voor de verstrekker een asymmetrisch risico?", o:["Omdat de klant altijd meer betaalt","Omdat de verstrekker waardeverlies draagt als de rente stijgt, terwijl de klant bij een dalende rente kan aflossen of oversluiten","Omdat NHG het risico draagt","Het is niet asymmetrisch"], g:1, u:"De klant heeft opties; bij stijgende rente blijft de lening, bij dalende rente kan de klant (deels) vertrekken." }
 ,{ v:"In welke IFRS 9-fase wordt het verwachte verlies over de hele looptijd voorzien zonder dat de klant in default is?", o:["Fase 1","Fase 2","Fase 3","Geen enkele"], g:1, u:"Fase 2: significante verslechtering van het kredietrisico, voorziening over de hele looptijd." }
 ,{ v:"Wat betekent asset encumbrance bij covered bonds?", o:["Een lagere rente","Hypotheken in de cover pool zijn bezwaard en niet beschikbaar voor andere schuldeisers","Een verbod op securitisatie","Een NHG-garantie"], g:1, u:"Hoe meer covered bonds, hoe meer hypotheken bezwaard zijn." }
 ,{ v:"Wanneer is er bij een securitisatie sprake van significante risico-overdracht?", o:["Als de bank alle tranches zelf houdt","Als een wezenlijk deel van het risico (vaak mezzanine en/of junior) bij beleggers ligt","Als de senior tranche wordt verkocht","Altijd"], g:1, u:"Alleen als het risico echt naar beleggers gaat, mag het kapitaalbeslag dalen." }
 ,{ v:"Welke ratio meet of een bank genoeg stabiele financiering heeft voor activa met een lange looptijd?", o:["LCR","NSFR","CET1","LTV"], g:1, u:"De NSFR (minimaal 100%) kijkt naar stabiele financiering op langere termijn; de LCR naar 30 dagen stress." }
 ,{ v:"Waarom mag een verstrekker zijn tarieven niet afstemmen met concurrenten?", o:["Omdat de AFM dat zegt","Omdat dat in strijd is met de Mededingingswet","Omdat NHG dat verbiedt","Het mag wel"], g:1, u:"Prijsafstemming is een verboden kartelafspraak, ook informeel." }
 ,{ v:"Wat is het grootste risico van het lichte model van een regiepartij?", o:["Te veel kapitaal","Afhankelijkheid van beleggersvraag en van één servicer","Te veel kantoren","Geen toegang tot adviseurs"], g:1, u:"Zonder beleggers geen productie, en uitval van de servicer legt de keten stil." }
];

ITEMS.push({ id:"masterclass-hypotheekbranche", cat:"kantoor", kind:"opleiding", model:"gratis",
  title:"Masterclass Hypotheekbranche: strategie voor management", by:"Blinqx V&H",
  summary:"Strategische masterclass voor bestuurders en senior management: marktcijfers, toezicht door AFM, DNB en ECB, de SSM-agenda 2027-2029, EBA en CRR III, klantreis, lessen uit Duitsland, risicomanagement, rentetarief, funding, covered bonds, securitisatie, hypotheekfondsen en de casussen MUNT en ING.",
  free:["20 modules, samen ongeveer 8 uur","Per module een verdieping met eigen rekenvoorbeelden, scenario’s en veelgemaakte denkfouten","Vragen voor de directietafel en een stelling voor je team","Bronlinks naar AFM, DNB, ECB, EBA en wetgeving","Cijfers met peildatum en bron","Afsluitende kennistoets met uitleg per vraag","Certificaat (bewijs van deelname) om te printen"],
  useCases:["Managementsessie of heidag: één module per agendapunt","Inwerken van nieuwe directieleden en toezichthouders (RvC)","Strategische discussie over funding, kanaal en propositie"],
  channels:["Eigen gebruik","Managementteam","Raad van commissarissen"],
  tags:["masterclass","management","bestuur","directie","hypotheekbranche","bedrijfstak","hypotheekmarkt","afm","dnb","ecb","ssm","toezichtsprioriteiten","2027-2029","eba","crr iii","output floor","srep","dora","klantreis","duitsland","europace","interhyp","pfandbrief","risicomanagement","kredietrisico","renterisico","rentetarief","funding","bankbalans","covered bonds","securitisatie","rmbs","hypotheekfondsen","regiepartij","munt","dmfco","ing","kennistoets","opleiding"],
  compliance:"Deze masterclass is algemene kennis en analyse, geen beleggings- of strategisch advies en geen erkende PE-activiteit. Casussen zijn gebaseerd op openbare bronnen en geven geen standpunt van de betrokken ondernemingen weer. Cijfers hebben een peildatum; controleer de bron voordat je ze extern gebruikt.",
  opl:{ niveau:"management", afsluiter:"Afsluitende kennistoets",
    compliance:"Algemene kennis en analyse, geen beleggings- of strategisch advies en geen erkende PE-activiteit. Casussen zijn gebaseerd op openbare bronnen en geven geen standpunt van de betrokken ondernemingen weer. Cijfers met ‘secundaire bron’ zijn niet in een primaire bron gecontroleerd.",
    modules:OPL_MC_MODULES, quiz:OPL_MC_QUIZ }
});
