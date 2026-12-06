/* ============================================================
   CAMPAGNES 4: vindbaarheid, klantreis, video, events, aanbrengen, co-marketing,
   pensioen (Wtp), schenken, AOV, schade (weer, verduurzaming, zakelijk, huurders),
   scheiding, advertenties. Peildatum december 2026.
   ============================================================ */
const CAMP4 = [
{ id:"campagne-google-bedrijfsprofiel", geenPS:true, title:"Google Bedrijfsprofiel: zo word je lokaal gevonden", short:"Google Bedrijfsprofiel",
  summary:"Stap voor stap een Google Bedrijfsprofiel maken, verifiëren en goed vullen, met een maandplanning voor posts, teksten voor diensten en vragen, en een checklist om lokaal beter gevonden te worden in Google Zoeken en Maps.",
  waarom:["Wie zoekt op ‘hypotheekadviseur [plaats]’ of ‘verzekeringsadviseur in de buurt’, ziet bovenaan een kaart met drie bedrijven. Die plekken komen uit Google Bedrijfsprofiel. Een volledig en actief profiel met reviews en foto's wordt vaker getoond en vaker aangeklikt. Het profiel is gratis.",
    "Veel kantoren hebben een profiel dat ooit automatisch is aangemaakt, met verkeerde openingstijden, zonder foto's en zonder posts. Met een paar uur werk en daarna een kwartier per maand haal je daar veel meer uit."],
  blokken:[["Aanmaken",["Ga naar google.com/business en log in met een zakelijk Google-account","Zoek je bedrijf: bestaat het al, claim het dan","Kies de juiste hoofdcategorie, bijvoorbeeld ‘Hypotheekadviseur’ of ‘Verzekeringsagentschap’","Vul adres in, of kies een servicegebied als klanten niet op je adres komen"]],["Verifiëren",["Google kiest de methode: vaak een video-opname van je kantoor en bedrijfsbord, soms telefoon, e-mail of een brief","Houd KvK-uittreksel en bewijs van je adres bij de hand","Na verificatie verschijnt je profiel in Zoeken en Maps (kan enkele dagen duren)"]],["Vullen",["Naam precies zoals op je gevel en in de KvK (geen extra zoekwoorden)","Openingstijden, telefoon, website en afspraaklink","Diensten met korte omschrijving","Minstens 10 foto's: gevel, team, kantoor","Bedrijfsomschrijving van maximaal 750 tekens"]]],
  doelgroep:["Elk advieskantoor met een fysieke vestiging of een vast werkgebied","Ook kantoren die vooral aan huis of online adviseren (met een servicegebied)"],
  watDoen:"Maak of claim het profiel, verifieer het en vul alles volledig in. Plaats daarna elke maand één of twee posts, beantwoord vragen en reviews, en controleer elk kwartaal of gegevens nog kloppen.",
  stappen:[["Account","Ga naar google.com/business, log in met een zakelijk Google-account (niet een privéaccount van één medewerker) en klik op ‘Nu beheren’."],["Bedrijf zoeken of toevoegen","Typ de naam van je kantoor. Verschijnt die al, kies dan ‘Dit bedrijf claimen’. Zo niet, voeg het toe."],["Categorie","Kies een hoofdcategorie die past (bijvoorbeeld Hypotheekadviseur, Financieel adviseur of Verzekeringsagentschap) en eventueel extra categorieën."],["Locatie of servicegebied","Ontvang je klanten op kantoor, vul dan het adres in. Kom je bij klanten thuis of werk je online, kies dan een servicegebied met plaatsen of regio's en verberg je adres."],["Contact","Vul telefoonnummer en website in. Gebruik in de websitelink een UTM-code, zodat je in je statistieken ziet hoeveel bezoekers uit het profiel komen (zie de UTM-linkbouwer)."],["Verifiëren","Volg de methode die Google aanbiedt. Bij een video: film doorlopend het bedrijfsbord of de gevel, de omgeving en het kantoor met bewijs dat je er werkt (bijvoorbeeld sleutels of materialen met logo)."],["Vullen","Voeg openingstijden, diensten, omschrijving, foto's en een afspraaklink toe. Zet ‘Vragen en antwoorden’ klaar met de meest gestelde vragen."],["Collega's toegang geven","Voeg via Instellingen, Personen en toegang, een tweede beheerder toe, zodat het profiel niet aan één persoon hangt."],["Onderhouden","Plaats maandelijks posts, reageer op reviews, controleer openingstijden rond feestdagen."]],
  sjablonen:[
    {naam:"Bedrijfsomschrijving (max. 750 tekens)", onderwerp:"Voor het profiel", tekst:`{kantoor} is een onafhankelijk advieskantoor in [plaats] voor hypotheken, verzekeringen en financiële planning. Wij helpen starters, doorstromers, senioren en ondernemers met persoonlijk advies, van de eerste berekening tot de sleuteloverdracht, en blijven daarna aanspreekpunt. Een kennismakingsgesprek is vrijblijvend. Wij werken met een vaste adviesvergoeding; vooraf weet u waar u aan toe bent. Bel {tel} of plan online een afspraak.`},
    {naam:"Diensten (kort per dienst)", onderwerp:"Voor de dienstenlijst", tekst:`Hypotheekadvies: advies bij aankoop, oversluiten of verhogen, met NHG waar mogelijk.
Advies bij einde rentevaste periode: wij vergelijken uw opties.
Overlijdensrisicoverzekering: bescherming voor uw gezin en uw woning.
Schadeverzekeringen: wonen, auto, aansprakelijkheid, reis.
Pensioen en vermogen: inzicht in uw pensioen en de nieuwe pensioenwet.
Woonlastenbescherming: als u ziek of arbeidsongeschikt wordt.`},
    {naam:"Post: maand januari (nieuwe regels)", onderwerp:"Google-post", tekst:`Nieuw jaar, nieuwe regels. Wat verandert er in 2027 voor uw hypotheek, NHG en schenkingen? Wij zetten het op een rij en kijken samen wat het voor u betekent. Plan een kennismaking: {tel}.`},
    {naam:"Post: einde rentevaste periode", onderwerp:"Google-post", tekst:`Loopt uw rentevaste periode binnenkort af? Vergelijk op tijd. Wij laten u zien welke rente en voorwaarden bij u passen, ook bij uw huidige geldverstrekker. Bel {tel} of plan online.`},
    {naam:"Post: schade na storm", onderwerp:"Google-post", tekst:`Stormschade? Beperk verdere schade, maak foto's en meld het zo snel mogelijk. Twijfelt u of iets gedekt is? Klanten van {kantoor} kunnen ons direct bellen: {tel}.`},
    {naam:"Vragen en antwoorden (klaarzetten)", onderwerp:"Q&A", tekst:`Vraag: Is een kennismakingsgesprek gratis?
Antwoord: Ja, het eerste gesprek is vrijblijvend. Daarin bespreken we ook wat ons advies kost.

Vraag: Adviseren jullie ook in het Engels?
Antwoord: [Ja / Nee].

Vraag: Kan ik ook online of bij mij thuis een afspraak maken?
Antwoord: Ja, dat kan. Bel {tel} of plan via onze website.`},
    {naam:"Maandplanning posts", onderwerp:"Planning", tekst:`Januari: nieuwe regels 2027 (hypotheek, NHG, schenken)
Februari: WOZ-beschikking en bezwaar
Maart: aangifte inkomstenbelasting en hypotheekrenteaftrek
April: einde rentevaste periode
Mei: verduurzamen en uw verzekering
Juni: op vakantie, reisverzekering
Juli: zomerstormen en schade melden
Augustus: studerende kinderen en verzekeringen
September: Prinsjesdag, wat betekent het voor u
Oktober: pensioen en de nieuwe pensioenwet
November: eindejaarscheck lijfrente
December: terugblik en dank aan klanten`}],
  links:[{label:"Google Bedrijfsprofiel", url:"https://www.google.com/business/"},{label:"Reviews-campagne", url:"#/item/campagne-reviews"},{label:"UTM-linkbouwer", url:"#/item/utm-linkbouwer"},{label:"Training SEO en GEO", url:"#/item/training-seo-geo"}],
  tags:["google bedrijfsprofiel","google mijn bedrijf","google business profile","lokaal","lokale seo","maps","vindbaarheid","posts","reviews","verificatie","servicegebied"],
  compliance:"Gebruik je echte handelsnaam en adres, geen extra zoekwoorden in de naam: Google kan het profiel dan blokkeren. Posts zijn reclame: correct, duidelijk en niet misleidend (Wft). Noem geen rente zonder de verplichte informatie. Gebruik alleen foto's van mensen die daar toestemming voor gaven (AVG)." },

{ id:"campagne-klantreis-mailreeks", geenPS:true, title:"Klantreis als e-mailreeks: van welkom tot renteherziening", short:"E-mailreeks klantreis",
  summary:"Een doorlopende reeks van acht mails die klanten na het advies automatisch begeleidt: welkom, na het passeren, na één jaar, jaarlijkse check, levensgebeurtenissen, pensioen in zicht en het einde van de rentevaste periode. Klaar voor je mailprogramma of CRM.",
  waarom:["Na het passeren hoort een klant vaak jaren niets van zijn adviseur. Juist dan vinden de momenten plaats waarop advies waarde heeft: een verbouwing, een kind, een scheiding, pensioen, het einde van de rentevaste periode. Een vaste reeks mails zorgt dat je contact houdt, zonder dat je eraan hoeft te denken.",
    "Nazorg hoort bovendien bij je zorgplicht als je een doorlopende dienstverlening of abonnement aanbiedt. Een reeks die je vooraf hebt afgesproken en vastlegt, laat zien dat je die belofte nakomt."],
  blokken:[["De reeks",["1. Welkom na het tekenen van de opdracht","2. Na het passeren: gefeliciteerd en wat nu","3. Na 3 maanden: alles goed geregeld?","4. Na 1 jaar: jaarlijkse check","5. Levensgebeurtenis (bij signaal)","6. Pensioen in zicht (vanaf 55)","7. Einde rentevaste periode (12 maanden vooraf)","8. Einde rentevaste periode (6 maanden vooraf)"]],["Inrichten",["Triggers: passeerdatum, geboortedatum, einddatum rentevast","Afmeldlink in elke commerciële mail","Persoonlijke afzender, geen noreply","Reacties komen bij een vaste collega binnen"]]],
  doelgroep:["Alle klanten na een hypotheekadvies","Klanten met een nazorg- of serviceabonnement","Instromen vanaf de passeerdatum"],
  watDoen:"Zet de acht mails in je mailprogramma of CRM als automatische reeks met triggers op passeerdatum, leeftijd en einddatum rentevast. Controleer elk half jaar of de teksten nog kloppen.",
  stappen:[["Data","Zorg dat passeerdatum, geboortedatum en einddatum rentevast in je CRM staan."],["Teksten","Neem de sjablonen over en pas ze aan op je eigen dienstverlening."],["Triggers","Stel per mail de trigger en de vertraging in."],["Test","Stuur de hele reeks naar jezelf en een collega."],["Opvolgen","Spreek af wie reageert op antwoorden en hoe snel."]],
  sjablonen:[
    {naam:"1. Welkom", onderwerp:"Welkom bij {kantoor}", tekst:`{aanhef},

Fijn dat u ons de opdracht hebt gegeven. In de komende weken begeleiden wij u van advies tot passeren. Hieronder leest u wat u van ons kunt verwachten.

## Zo werken we
- U krijgt van ons een overzicht van de stukken die we nodig hebben.
- Wij houden u op de hoogte van elke stap.
- Uw vaste aanspreekpunt is {adviseur}.

Vragen? Bel {tel} of mail {email}.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"2. Na het passeren", onderwerp:"Gefeliciteerd met uw nieuwe woning!", tekst:`{aanhef},

Gefeliciteerd! Vandaag is de sleutel van u. Een paar tips voor de eerste weken:

- Bewaar de hypotheekakte en het taxatierapport goed (digitaal en op papier).
- Controleer of uw opstal- en inboedelverzekering ingaan op de juiste datum.
- Geef uw adreswijziging door aan uw zorgverzekeraar, pensioenfonds en andere verzekeraars.
- In de aangifte inkomstenbelasting kunt u de advies- en notariskosten voor de hypotheek aftrekken.

Wij blijven uw aanspreekpunt. Hartelijk dank voor uw vertrouwen.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"4. Jaarlijkse check", onderwerp:"Een jaar verder: is alles nog goed geregeld?", tekst:`{aanhef},

Een jaar geleden hebben wij uw hypotheek geregeld. Is er in het afgelopen jaar iets veranderd? Denk aan uw inkomen, gezin, werk of plannen met de woning.

Met een korte check kijken we samen of uw hypotheek en verzekeringen nog passen. Het kost u een kwartier. Plan een moment via {tel} of reageer op deze mail.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"5. Levensgebeurtenis", onderwerp:"Er verandert iets in uw leven: denk aan uw hypotheek en verzekeringen", tekst:`{aanhef},

Een nieuwe baan, samenwonen, een kind, een scheiding of een verbouwing: zulke veranderingen hebben vaak gevolgen voor uw hypotheek en verzekeringen. Laat het ons weten, dan kijken we samen wat er moet gebeuren.

Bel {tel} of mail {email}.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"6. Pensioen in zicht", onderwerp:"Over een aantal jaar met pensioen: past uw hypotheek dan nog?", tekst:`{aanhef},

Over een aantal jaar gaat u met pensioen. Uw inkomen verandert dan vaak. Daarom is dit een goed moment om te kijken of uw woonlasten daarna nog passen, en of u wilt blijven wonen of juist wilt verhuizen.

Wij maken graag een overzicht met u. Plan een gesprek via {tel}.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"7. Einde rentevast (12 maanden)", onderwerp:"Uw rentevaste periode loopt over een jaar af", tekst:`{aanhef},

Over ongeveer een jaar loopt de rentevaste periode van (een deel van) uw hypotheek af. U kunt dan opnieuw kiezen. Bij veel geldverstrekkers kunt u al eerder een nieuwe rente vastzetten.

Wij vergelijken voor u wat het voorstel van uw geldverstrekker is en welke andere mogelijkheden er zijn. Zo maakt u een goede keuze. Plan een gesprek via {tel}.

Met vriendelijke groet,

{adviseur}
{kantoor}`}],
  links:[{label:"Campagne: einde rentevaste periode en verduurzamen", url:"#/item/campagne-rentevast-duurzaam"},{label:"Nazorgscan hypotheken", url:"#/item/nazorgscan"},{label:"Calculator onderhoud- en nazorgabonnement", url:"#/item/dfo-nazorgcalculator"}],
  tags:["e-mailreeks","mailreeks","automatisering","klantreis","nazorg","welkom","passeren","jaarlijkse check","levensgebeurtenis","renteherziening","crm","drip"],
  compliance:"Stuur commerciële mails alleen aan klanten of met toestemming, met een afmeldlink (Telecommunicatiewet). Leg vast welke nazorg je belooft en kom die na (zorgplicht). Geen rente of voorspellingen noemen zonder de verplichte informatie. Controleer de reeks minimaal elk half jaar op actualiteit." },

{ id:"campagne-video-reels", geenPS:true, title:"Video en reels: korte uitlegvideo's van 30 tot 60 seconden", short:"Video en reels",
  summary:"Tien scripts voor korte video's voor LinkedIn, Instagram, Facebook en YouTube Shorts over rente, NHG, energielabel, pensioen, schade en de rol van een adviseur. Met opnametips voor de telefoon en een checklist voor ondertiteling en compliance.",
  waarom:["Korte video's worden op sociale media vaker getoond en langer bekeken dan tekst. Een adviseur die in 45 seconden helder uitlegt hoe iets werkt, bouwt vertrouwen op bij mensen die nog geen klant zijn.",
    "Je hebt er geen studio voor nodig: een telefoon, goed licht en een duidelijk script zijn genoeg. Dit pakket geeft je de scripts; jij geeft het gezicht."],
  blokken:[["Opnemen",["Telefoon rechtop (9:16) voor reels, liggend voor YouTube","Licht van voren, bijvoorbeeld bij een raam","Losse microfoon of oortjes voor beter geluid","Kijk in de camera, niet naar jezelf"]],["Opbouw",["0-3 sec: haak (vraag of verrassend feit)","3-40 sec: uitleg in drie punten","Laatste 5 sec: wat moet de kijker doen","Altijd ondertiteling (veel mensen kijken zonder geluid)"]],["Compliance",["Geen rente of rendement noemen zonder verplichte informatie","Geen garanties of voorspellingen","Algemene uitleg, geen persoonlijk advies","Datum van de stand van zaken in de beschrijving"]]],
  doelgroep:["Volgers en connecties op sociale media","Websitebezoekers (video op de dienstenpagina)","Bestaande klanten via nieuwsbrief"],
  watDoen:"Kies één script per week of per twee weken, neem het op met je telefoon, zet er ondertiteling onder en plaats het op je kanalen. Hergebruik dezelfde video op website en in de nieuwsbrief.",
  stappen:[["Kiezen","Kies een script dat past bij de maand (zie de marketingkalender)."],["Oefenen","Lees het script twee keer hardop; het mag in je eigen woorden."],["Opnemen","Neem op in één of twee takes."],["Ondertitelen","Gebruik de automatische ondertiteling van de app en controleer die."],["Plaatsen","Plaats met een korte beschrijving en de datum van de stand van zaken."]],
  sjablonen:[
    {naam:"Script 1: Wat doet NHG voor jou?", onderwerp:"45 seconden", tekst:`[Haak] Wist je dat je met NHG vaak een lagere rente krijgt?
[Uitleg] NHG staat voor Nationale Hypotheek Garantie. In 2027 kan het tot € 500.000, of € 530.000 met energiebesparende maatregelen. Moet je je huis door bijvoorbeeld werkloosheid of een scheiding met verlies verkopen? Dan kan NHG de restschuld onder voorwaarden overnemen. En omdat de bank minder risico loopt, is de rente meestal lager.
[Actie] Benieuwd of NHG voor jou kan? Stuur ons een bericht.`},
    {naam:"Script 2: Je rentevaste periode loopt af", onderwerp:"40 seconden", tekst:`[Haak] Loopt je rentevaste periode af? Teken niet meteen het voorstel van je bank.
[Uitleg] Je krijgt een voorstel met nieuwe rentes. Dat is niet altijd het beste aanbod. Vergelijk ook andere looptijden en andere geldverstrekkers. En kijk of je risicoklasse lager is geworden doordat je hebt afgelost of je huis meer waard is.
[Actie] Wij vergelijken het voor je. Link in bio.`},
    {naam:"Script 3: Energielabel en meer lenen", onderwerp:"45 seconden", tekst:`[Haak] Een beter energielabel kan je extra leenruimte geven.
[Uitleg] Bij een woning met een goed energielabel mag je soms meer lenen. En wil je verduurzamen, dan kun je onder voorwaarden extra lenen voor energiebesparende maatregelen. Maar: meer lenen betekent ook hogere lasten. Reken het dus goed door.
[Actie] Wil je weten wat er bij jou kan? Plan een gesprek.`},
    {naam:"Script 4: De nieuwe pensioenwet in 45 seconden", onderwerp:"45 seconden", tekst:`[Haak] Je pensioen verandert. Wat betekent dat voor jou?
[Uitleg] Veel pensioenfondsen stappen over op het nieuwe stelsel, uiterlijk op 1 januari 2028. Je pensioen wordt persoonlijker en beweegt meer mee met de economie. Je fonds stuurt je informatie over wat er voor jou verandert. Lees die goed en kijk op mijnpensioenoverzicht.nl.
[Actie] Wil je weten wat het betekent voor je hypotheek en je plannen? Wij denken mee.`},
    {naam:"Script 5: Stormschade, wat nu?", onderwerp:"30 seconden", tekst:`[Haak] Stormschade aan je huis? Doe dit eerst.
[Uitleg] Eén: zorg dat het veilig is en voorkom meer schade. Twee: maak foto's. Drie: meld het zo snel mogelijk bij je verzekeraar of bij ons. Gooi kapotte spullen niet direct weg.
[Actie] Klant bij ons? Bel ons, we helpen je.`},
    {naam:"Script 6: Zonnepanelen en je verzekering", onderwerp:"35 seconden", tekst:`[Haak] Zonnepanelen gekocht? Check je verzekering.
[Uitleg] Panelen op je dak vallen vaak onder je opstalverzekering, maar niet altijd. En klopt je herbouwwaarde nog na een verbouwing? Een thuisbatterij of laadpaal heeft soms ook aandacht nodig.
[Actie] Laat ons het checken. Stuur een bericht.`},
    {naam:"Script 7: Wat kost een hypotheekadviseur?", onderwerp:"45 seconden", tekst:`[Haak] Wat kost hypotheekadvies eigenlijk?
[Uitleg] Een adviseur mag geen provisie van de bank krijgen. Je betaalt dus zelf voor het advies. Vooraf hoor je wat het kost, en een deel van de kosten is fiscaal aftrekbaar bij de aankoop van een eigen woning. Daarvoor krijg je iemand die je hele situatie bekijkt en de hypotheek regelt.
[Actie] Vraag gerust wat het bij ons kost.`},
    {naam:"Script 8: Samenwonen en je verzekeringen", onderwerp:"35 seconden", tekst:`[Haak] Gaan jullie samenwonen? Regel deze drie dingen.
[Uitleg] Eén: één inboedelverzekering, niet twee. Twee: een gezinspolis voor aansprakelijkheid. Drie: denk na over wat er gebeurt als een van jullie overlijdt, zeker als je samen een huis koopt.
[Actie] Wij zetten het voor je op een rij.`},
    {naam:"Script 9: Schenken voor een huis", onderwerp:"40 seconden", tekst:`[Haak] Willen je ouders je helpen met een huis?
[Uitleg] Ouders kunnen hun kinderen belastingvrij een bedrag schenken. De bedragen en regels veranderen regelmatig, kijk daarom altijd op belastingdienst.nl. Een lening van je ouders kan ook, maar leg die goed vast.
[Actie] Wij rekenen uit wat het voor jullie betekent.`},
    {naam:"Script 10: Waarom een adviseur?", onderwerp:"45 seconden", tekst:`[Haak] Online kun je alles zelf. Waarom dan nog een adviseur?
[Uitleg] Omdat een hypotheek of verzekering niet los staat van de rest van je leven. Een adviseur kijkt naar je inkomen, je plannen, je risico's en je toekomst. En als er iets verandert, ben je niet alleen.
[Actie] Kennismaken? Het eerste gesprek is vrijblijvend.`}],
  links:[{label:"Social-postbank", url:"#/item/social-posts"},{label:"Marketingkalender 2027", url:"#/item/marketingkalender"},{label:"Mijnpensioenoverzicht.nl", url:"https://www.mijnpensioenoverzicht.nl/"}],
  tags:["video","reels","shorts","youtube","instagram","tiktok","linkedin","script","uitlegvideo","ondertiteling","content"],
  compliance:"Een video is reclame: correct, duidelijk en niet misleidend (Wft). Noem geen rente, rendement of premie zonder de verplichte informatie. Geef algemene uitleg en geen persoonlijk advies. Vermeld de datum van de stand van zaken en verwijder of actualiseer oude video's als regels veranderen. Toon klanten alleen met schriftelijke toestemming." }
,

{ id:"campagne-klantavond-webinar", geenPS:true, title:"Klantavond of webinar: complete kit", short:"Klantavond of webinar",
  summary:"Alles voor een eigen informatieavond of webinar: drie uitgewerkte thema's (starters, pensioen en wonen, ondernemers), uitnodiging, herinnering, programma, opzet van de presentatie, vragenformulier en opvolgmail.",
  waarom:["Een avond of webinar met uitleg zonder verkooppraatje is een van de sterkste manieren om nieuwe klanten te leren kennen. Bezoekers hebben al interesse, stellen hun vragen en zien hoe jij werkt.",
    "Een webinar van 45 minuten kun je opnemen en daarna als video op je website en in je nieuwsbrief hergebruiken."],
  blokken:[["Thema's",["Startersavond: hoe koop je je eerste huis in 2027?","Pensioen en wonen: blijven, aanpassen of verhuizen?","Ondernemersavond: hypotheek, AOV en pensioen voor zzp'ers"]],["Programma (75 min)",["Welkom en voorstellen (5 min)","Uitleg in drie blokken (40 min)","Pauze met vragen op briefjes (10 min)","Vragen beantwoorden (15 min)","Afsluiting en vervolg (5 min)"]],["Praktisch",["Locatie: eigen kantoor, bibliotheek, makelaarskantoor of online","Maximaal 25 deelnemers voor een fysieke avond","Gastspreker: notaris, makelaar of pensioendeskundige","Aanmelden via formulier of mail"]]],
  doelgroep:["Starters en hun ouders","Klanten vanaf 55 jaar","Zzp'ers en ondernemers","Relaties van makelaars en notarissen"],
  watDoen:"Kies een thema en datum, nodig zes weken vooraf uit, stuur een week vooraf een herinnering en binnen twee dagen na afloop de opvolgmail met de presentatie en een uitnodiging voor een persoonlijk gesprek.",
  stappen:[["Thema en datum","Kies een thema en een avond doordeweeks (di t/m do)."],["Uitnodigen","Mail, social, Google-post en een aankondiging op je website, zes weken vooraf."],["Herinneren","Een week en een dag vooraf een herinnering."],["Voorbereiden","Presentatie volgens de opzet, met de datum van de stand van zaken."],["Opvolgen","Binnen twee dagen de opvolgmail. Bel na een week wie een gesprek wilde."]],
  sjablonen:[
    {naam:"Uitnodiging", onderwerp:"Uitnodiging: [thema] op [datum]", tekst:`{aanhef},

Op [datum] om [tijd] organiseren wij een informatieavond over [thema]. In ruim een uur leggen we uit hoe het werkt, wat er verandert en waar u op moet letten. U kunt al uw vragen stellen.

## Programma
- Uitleg in drie blokken
- Vragen beantwoorden
- Na afloop een drankje

Locatie: [adres of online]
Aanmelden: reageer op deze mail of bel {tel}. Deelname is gratis en vrijblijvend. Neem gerust iemand mee.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"Herinnering", onderwerp:"Herinnering: [thema] op [datum]", tekst:`{aanhef},

Fijn dat u zich hebt aangemeld. Een korte herinnering: [datum] om [tijd], [adres of link]. Heeft u al een vraag die u beantwoord wilt zien? Mail hem gerust vooraf.

Tot dan,

{adviseur}`},
    {naam:"Opzet presentatie: startersavond", onderwerp:"Dia-opzet", tekst:`1. Welkom en wie zijn wij
2. Hoeveel kun je lenen? Inkomen, Nibud-normen, studieschuld
3. Eigen geld: kosten koper, schenken, starterslening
4. NHG: wat het is en wat het oplevert
5. Het koopproces: van bezichtiging tot sleutel
6. Valkuilen: ontbindende voorwaarden, bouwkundige keuring, overbieden
7. Wat doet een adviseur en wat kost het
8. Vragen
Laatste dia: stand van zaken [datum], algemene uitleg, geen persoonlijk advies.`},
    {naam:"Opzet presentatie: pensioen en wonen", onderwerp:"Dia-opzet", tekst:`1. Welkom
2. Uw inkomen na pensioen: AOW, pensioen, lijfrente
3. De nieuwe pensioenwet in het kort
4. Past uw hypotheek straks nog? Toetsing na de AOW-leeftijd
5. Blijven wonen: aanpassen, verduurzamen, overwaarde
6. Verhuizen: kleiner, huren, verkopen en terughuren
7. Schenken aan kinderen en nalaten
8. Vragen`},
    {naam:"Opvolgmail", onderwerp:"Bedankt voor uw komst", tekst:`{aanhef},

Bedankt voor uw aanwezigheid bij onze avond over [thema]. In de bijlage vindt u de presentatie.

Wilt u weten wat het voor uw eigen situatie betekent? Plan een persoonlijk gesprek via {tel} of reageer op deze mail. Het eerste gesprek is vrijblijvend.

Met vriendelijke groet,

{adviseur}
{kantoor}`}],
  links:[{label:"Campagne: starters 2027", url:"#/item/campagne-starters-2027"},{label:"Campagne: pensioen", url:"#/item/campagne-pensioen"},{label:"Campagne: video en reels", url:"#/item/campagne-video-reels"}],
  tags:["klantavond","informatieavond","webinar","event","seminar","startersavond","pensioen","ondernemers","presentatie","uitnodiging"],
  compliance:"Een presentatie is reclame en geen persoonlijk advies: zeg dat er duidelijk bij. Noem geen rente zonder de verplichte informatie. Vermeld de datum van de stand van zaken. Vraag toestemming voordat u deelnemers na afloop commercieel mailt, tenzij zij al klant zijn. Bij een gastspreker van een aanbieder: wees transparant over de relatie." },

{ id:"campagne-tip-een-bekende", geenPS:true, title:"Tip een bekende: klanten die je aanbevelen", short:"Tip een bekende",
  summary:"Een eenvoudig aanbevelingsprogramma: wanneer en hoe je klanten vraagt je aan te bevelen, met teksten voor mail, kaartje en gesprek, een bedankbrief en een duidelijke uitleg over wat wel en niet mag met beloningen.",
  waarom:["De meeste nieuwe klanten van een advieskantoor komen via via. Toch vragen weinig adviseurs er actief om. Wie het op het goede moment vraagt, bijvoorbeeld net na de sleuteloverdracht, krijgt vaker een naam.",
    "Je hoeft niets te beloven: tevreden klanten bevelen je graag aan als je het ze makkelijk maakt."],
  blokken:[["Het goede moment",["Na de sleuteloverdracht","Na een snel afgehandelde schade","Na een positieve review","Bij de jaarlijkse check als alles goed is"]],["Maak het makkelijk",["Een kaartje of mail die ze kunnen doorsturen","Een vaste link naar je afsprakenpagina","Duidelijk wie je helpt (starters, ondernemers, senioren)"]],["Beloning?",["Veiligste keuze: geen beloning, wel een persoonlijk bedankje","Geen geld, waardebon of korting die aan een product hangt","Een kleine attentie achteraf, los van of er een product wordt afgesloten: overleg met je compliance-officer"]]],
  doelgroep:["Tevreden klanten na een hypotheek of schadeafhandeling","Klanten die een positieve review gaven"],
  watDoen:"Vraag op vaste momenten actief om een aanbeveling, geef een doorstuurbare tekst mee en bedank de aanbrenger persoonlijk. Leg vast dat de aanbevolen persoon toestemming gaf voor contact.",
  stappen:[["Momenten kiezen","Leg vast op welke momenten je het vraagt (sleuteloverdracht, schade, jaarlijkse check)."],["Teksten klaarzetten","Kaartje, mail en een doorstuurtekst."],["Toestemming","Neem pas contact op met een getipte persoon als die zelf contact zoekt of toestemming gaf."],["Bedanken","Bedank de aanbrenger altijd, ook als het niets oplevert."],["Bijhouden","Noteer in je CRM waar nieuwe klanten vandaan komen."]],
  sjablonen:[
    {naam:"Vraag in het gesprek", onderwerp:"Gespreksregel", tekst:`"Fijn dat alles goed geregeld is. Wij werken vooral voor mensen die via via bij ons komen. Kent u iemand die binnenkort een huis gaat kopen of vragen heeft over zijn verzekeringen? Dan mag u ons gerust noemen. Ik geef u een kaartje mee."`},
    {naam:"Mail na de sleuteloverdracht", onderwerp:"Kent u iemand die we ook kunnen helpen?", tekst:`{aanhef},

Nogmaals gefeliciteerd met uw nieuwe woning. Wij vonden het prettig om u te helpen.

Kent u iemand die ook een huis wil kopen, wil oversluiten of vragen heeft over verzekeringen? Stuur deze mail dan gerust door of geef ons nummer: {tel}. Wij helpen graag op dezelfde manier.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"Doorstuurtekst voor de klant", onderwerp:"Tip: onze adviseur", tekst:`Wij hebben onze hypotheek geregeld via {kantoor}. Duidelijk, persoonlijk en ze denken echt mee. Ga je ook een huis kopen? Bel {tel} of kijk op {web}. Het eerste gesprek is vrijblijvend.`},
    {naam:"Bedankbericht aan aanbrenger", onderwerp:"Dank voor uw aanbeveling", tekst:`{aanhef},

[Naam] nam contact met ons op en noemde uw naam. Dank u wel voor uw vertrouwen. Dat waarderen wij zeer.

Met vriendelijke groet,

{adviseur}
{kantoor}`}],
  links:[{label:"Campagne: reviews", url:"#/item/campagne-reviews"},{label:"E-mailreeks klantreis", url:"#/item/campagne-klantreis-mailreeks"}],
  tags:["aanbevelen","tip een bekende","referral","doorverwijzen","mond-tot-mond","klant werft klant","aanbrengen","bedanken"],
  compliance:"⚠️ Let op: beloningen voor aanbrengers kunnen botsen met het provisieverbod en de regels over beloningen en belangenconflicten (Wft/BGfo), vooral bij hypotheken en complexe producten. Geef geen geld, waardebon of korting die afhangt van het afsluiten van een product. Neem contact op met een getipte persoon alleen als die daar zelf om vraagt of toestemming gaf (AVG). Overleg bij twijfel met je compliance-officer." },

{ id:"campagne-co-marketing-makelaar-notaris", geenPS:true, title:"Samenwerken met makelaars en notarissen", short:"Co-marketing makelaar en notaris",
  summary:"Zo bouw je een samenwerking op met makelaars, notarissen en taxateurs: een kennismakingsmail, gezamenlijke contentideeën, een gezamenlijke informatieavond en duidelijke afspraken die binnen het provisieverbod blijven.",
  waarom:["Makelaars en notarissen spreken je toekomstige klanten vaak eerder dan jij. Een goede samenwerking levert verwijzingen in beide richtingen op en geeft klanten een soepel koopproces.",
    "Gezamenlijke content, zoals een avond of een gids voor kopers, is voor beide partijen goedkoper en wordt breder gezien."],
  blokken:[["Samen doen",["Gezamenlijke koperavond (zie de klantavond-kit)","Gids ‘Je eerste huis kopen’ met bijdragen van alle drie","Elkaars artikelen delen op LinkedIn","Vaste contactpersoon voor snelle vragen"]],["Afspraken op papier",["Geen vergoeding per doorverwijzing","Ieder doet eigen advies en eigen kosten","Klant kiest altijd zelf","Hoe ga je om met klantgegevens"]]],
  doelgroep:["Makelaars en aankoopmakelaars in je regio","Notariskantoren","Taxateurs en bouwkundig keurders"],
  watDoen:"Kies drie kantoren, stuur een kennismakingsmail, plan een kop koffie en spreek één concrete gezamenlijke actie af, bijvoorbeeld een koperavond. Leg de afspraken vast.",
  stappen:[["Selecteren","Kies kantoren met dezelfde doelgroep en werkwijze."],["Kennismaken","Mail en bel voor een kennismaking."],["Eén actie","Begin klein: één avond of één gezamenlijk artikel."],["Vastleggen","Leg afspraken vast in een korte samenwerkingsnotitie."],["Evalueren","Na een half jaar kijken wat het opleverde."]],
  sjablonen:[
    {naam:"Kennismakingsmail", onderwerp:"Kennismaken: samen kopers beter helpen", tekst:`Beste [naam],

Ik ben {adviseur} van {kantoor}, advieskantoor voor hypotheken en verzekeringen in [plaats]. Wij zien veel kopers die ook bij u terechtkomen. Ik zou graag kennismaken om te kijken hoe we samen kopers nog beter kunnen helpen, bijvoorbeeld met een gezamenlijke informatieavond.

Heeft u in de komende weken een half uur voor een kop koffie?

Met vriendelijke groet,

{adviseur}
{kantoor}
{tel}`},
    {naam:"Samenwerkingsnotitie", onderwerp:"Afspraken", tekst:`Samenwerking {kantoor} en [kantoor]

1. Wij verwijzen klanten naar elkaar als dat in het belang van de klant is. De klant kiest altijd zelf.
2. Er is geen vergoeding, korting of andere tegenprestatie voor doorverwijzingen.
3. Ieder kantoor is zelf verantwoordelijk voor eigen advies, dienstverlening en kosten.
4. Klantgegevens worden alleen gedeeld met toestemming van de klant.
5. Gezamenlijke acties: [bijvoorbeeld koperavond in het voorjaar en het najaar]. Kosten worden gelijk verdeeld.
6. Evaluatie: elk half jaar.

Datum en handtekeningen`},
    {naam:"LinkedIn-post: samenwerking", onderwerp:"Post", tekst:`Een huis kopen doe je niet alleen. Daarom werken wij samen met [makelaar] en [notaris]. Op [datum] organiseren we samen een avond voor kopers: van zoeken tot sleutel. Gratis, aanmelden via {web}.`}],
  links:[{label:"Klantavond of webinar", url:"#/item/campagne-klantavond-webinar"},{label:"Campagne: starters 2027", url:"#/item/campagne-starters-2027"}],
  tags:["makelaar","notaris","taxateur","samenwerking","co-marketing","partners","verwijzen","netwerk","koperavond"],
  compliance:"⚠️ Let op: spreek geen vergoeding, korting of tegenprestatie per doorverwijzing af. Dat kan in strijd zijn met het provisieverbod en de regels over belangenconflicten en onafhankelijkheid. Vermeld je ‘onafhankelijk’, dan mag er geen binding zijn die je advies beïnvloedt. Deel klantgegevens alleen met toestemming (AVG). Bij gezamenlijke reclame blijft ieder verantwoordelijk voor de eigen informatie." },

{ id:"campagne-nieuwe-pensioenwet", geenPS:true, title:"Nieuwe pensioenwet (Wtp): klanten helpen begrijpen wat er verandert", short:"Nieuwe pensioenwet",
  summary:"Klantcampagne over de overstap naar het nieuwe pensioenstelsel: wat er verandert, wanneer, en wat het betekent voor de hypotheek, de nabestaanden en het eigen vermogen. Met klantbrief, posts, gesprekshulp en verwijzing naar mijnpensioenoverzicht.nl.",
  waarom:["Pensioenfondsen stappen over naar het nieuwe stelsel; de wettelijke uiterste datum is 1 januari 2028. Rond de 30 fondsen met zo'n 10 miljoen deelnemers stapten op 1 januari 2026 over, een volgende groep in 2027 en de rest uiterlijk op 1 januari 2028. Klanten krijgen post van hun fonds en hebben vragen.",
    "Voor de hypotheekadviseur is dit een natuurlijk moment om te praten over inkomen na pensioen, het nabestaandenpensioen en de vraag of de woonlasten later nog passen."],
  blokken:[["Wat verandert",["Pensioen wordt persoonlijker: een eigen pensioenvermogen binnen een collectief","De uitkering beweegt meer mee met de economie","Nabestaandenpensioen kan anders geregeld zijn (vaak op risicobasis)","De AOW verandert niet door deze wet"]],["Wat de klant kan doen",["De brieven van het fonds lezen","Kijken op mijnpensioenoverzicht.nl","Nabestaandenpensioen checken: is dat er nog als je van baan wisselt?","Kijken of de hypotheek na pensioen past"]],["Gesprek",["Inkomen na AOW-leeftijd","Nabestaanden en ORV","Aflossen of niet","Schenken en nalaten"]]],
  doelgroep:["Klanten van 50 jaar en ouder","Klanten met een hypotheek die doorloopt na de AOW-leeftijd","Stellen met jonge kinderen (nabestaandenpensioen)"],
  watDoen:"Stuur de klantbrief, plaats de posts en bied een gesprek aan over inkomen na pensioen en nabestaanden. Geef geen voorspelling van het pensioen van de klant: verwijs voor bedragen naar het fonds en mijnpensioenoverzicht.nl.",
  stappen:[["Selectie","Klanten van 50+ en klanten met jonge kinderen."],["Klantbrief","Verstuur de brief met uitleg en uitnodiging."],["Posts","Plaats de posts in de maanden rond de overstap."],["Gesprek","Gebruik de gesprekshulp."],["Vastleggen","Leg uitkomsten en afspraken vast in het dossier."]],
  sjablonen:[
    {naam:"Klantbrief", onderwerp:"Uw pensioen verandert: wat betekent dat voor u?", tekst:`{aanhef},

Pensioenfondsen stappen over naar een nieuw pensioenstelsel. Dat moet uiterlijk op 1 januari 2028 gebeurd zijn. Misschien heeft u al post van uw fonds gehad.

## Wat verandert er?
- Uw pensioen wordt persoonlijker: u ziet welk deel van het pensioenvermogen voor u is.
- Uw uitkering beweegt meer mee met hoe het met de economie gaat.
- Het nabestaandenpensioen kan anders geregeld zijn dan nu.

## Wat kunt u doen?
- Lees de informatie van uw pensioenfonds.
- Bekijk uw pensioen op mijnpensioenoverzicht.nl.
- Laat samen met ons kijken of uw hypotheek en verzekeringen goed blijven aansluiten, ook na uw pensioen en voor uw nabestaanden.

Plan een gesprek via {tel}.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"Post: wanneer stapt mijn fonds over?", onderwerp:"Social", tekst:`Uw pensioen verandert. Pensioenfondsen stappen over naar het nieuwe stelsel, uiterlijk op 1 januari 2028. Wanneer uw fonds overstapt, leest u in de post van uw fonds. Benieuwd wat het betekent voor uw hypotheek en uw gezin? Wij kijken graag mee.`},
    {naam:"Post: nabestaandenpensioen", onderwerp:"Social", tekst:`Wist u dat het nabestaandenpensioen in het nieuwe stelsel vaak gekoppeld is aan uw dienstverband? Wisselt u van baan of stopt u met werken, dan kan de dekking veranderen. Check het, zeker als u samen een huis hebt.`},
    {naam:"Gesprekshulp", onderwerp:"Vragen voor het gesprek", tekst:`1. Wanneer stapt uw fonds over en heeft u de informatie gelezen?
2. Wat is uw verwachte inkomen na uw AOW-leeftijd? (bron: mijnpensioenoverzicht.nl)
3. Loopt uw hypotheek door na uw AOW-leeftijd? Passen de lasten dan nog?
4. Hoe is het nabestaandenpensioen geregeld, nu en straks? Is aanvullende overlijdensrisicodekking nodig?
5. Wilt u blijven wonen, aanpassen of verhuizen?
6. Heeft u plannen om te schenken of na te laten?`}],
  links:[{label:"Mijnpensioenoverzicht.nl", url:"https://www.mijnpensioenoverzicht.nl/"},{label:"Rijksoverheid: pensioen", url:"https://www.rijksoverheid.nl/onderwerpen/pensioen"},{label:"DNB", url:"https://www.dnb.nl/"},{label:"Campagne: pensioen", url:"#/item/campagne-pensioen"}],
  tags:["pensioen","nieuwe pensioenwet","wtp","wet toekomst pensioenen","pensioenstelsel","nabestaandenpensioen","aow","mijnpensioenoverzicht","senioren","50-plus"],
  compliance:"⚠️ Let op: pensioen kent eigen regels. Geef alleen advies over pensioen als je daarvoor de juiste vergunning en vakbekwaamheid hebt; anders algemene uitleg en doorverwijzen naar het fonds. Voorspel geen pensioenbedragen of rendementen. De uiterste datum 1 januari 2028 is wettelijk vastgelegd; de overstapdatum per fonds kan wijzigen. Stand van zaken december 2026." },

{ id:"campagne-schenken-nalaten", geenPS:true, title:"Schenken en nalaten: ouders helpen kinderen aan een huis", short:"Schenken en nalaten",
  summary:"Campagne voor ouders en grootouders die willen schenken of nalaten: vrijstellingen 2026, schenken voor de eigen woning (na afschaffing van de jubelton), lenen aan kinderen, levenstestament en erfbelasting. Met klantbrief, posts en gesprekshulp.",
  waarom:["Veel starters kunnen alleen kopen met hulp van hun ouders. Tegelijk willen ouders weten wat fiscaal slim is en hoe ze het netjes vastleggen. De regels veranderden de laatste jaren regelmatig: de jubelton voor de eigen woning is per 2024 afgeschaft.",
    "Met een gesprek over schenken bereik je twee generaties tegelijk: de ouder en het kind dat gaat kopen."],
  blokken:[["Vrijstellingen 2026 (ouder aan kind)",["Jaarlijks: € 6.908","Eenmalig verhoogd (18-40 jaar): € 33.129, vrij te besteden","Eenmalig verhoogd voor een dure studie: € 69.009","Andere personen (zoals kleinkinderen): € 2.769 per jaar"]],["Andere mogelijkheden",["Lenen aan je kind (familiebank) met een schriftelijke overeenkomst en zakelijke rente","Schenken op papier","Schenken via de hypotheek: rente of aflossing betalen"]],["Nalaten",["Testament en levenstestament","Erfbelasting en vrijstellingen","Overlijdensrisicoverzekering voor de partner"]]],
  doelgroep:["Ouders van kinderen tussen 18 en 40 jaar","Grootouders","Starters die met hulp van ouders willen kopen","Klanten vanaf 55 jaar (nalaten)"],
  watDoen:"Stuur de brief aan klanten met kinderen in de koopleeftijd, plaats de posts en bied een gesprek aan. Werk samen met een notaris of fiscalist voor testamenten en levenstestamenten.",
  stappen:[["Bedragen controleren","Controleer de actuele bedragen op belastingdienst.nl vóór verzending."],["Selectie","Klanten van 50+ en klanten met kinderen in de koopleeftijd."],["Communicatie","Brief en posts."],["Gesprek","Gebruik de gesprekshulp, eventueel samen met het kind."],["Notaris","Verwijs voor testament en levenstestament naar een notaris."]],
  sjablonen:[
    {naam:"Klantbrief", onderwerp:"Uw kinderen helpen met een huis? Zo pakt u het goed aan", tekst:`{aanhef},

Een eerste huis kopen is voor veel jongeren lastig zonder hulp. Wilt u uw kind helpen, dan kan dat op verschillende manieren:

## Schenken
In 2026 mag u uw kind jaarlijks € 6.908 belastingvrij schenken. Eenmalig kan een hoger bedrag, € 33.129, voor kinderen tussen 18 en 40 jaar. De speciale vrijstelling voor schenken voor de eigen woning (de ‘jubelton’) bestaat sinds 2024 niet meer.

## Lenen
U kunt ook geld lenen aan uw kind, met een schriftelijke overeenkomst en een zakelijke rente. Dat kan gunstig zijn voor beide kanten.

## Vastleggen
Leg alles goed vast en doe tijdig aangifte schenkbelasting als dat nodig is.

Wij rekenen graag samen met u en uw kind uit wat het beste past. Bel {tel}.

Met vriendelijke groet,

{adviseur}
{kantoor}

Bedragen 2026. Controleer de actuele bedragen op belastingdienst.nl.`},
    {naam:"Post: familiebank", onderwerp:"Social", tekst:`Ouders die hun kind willen helpen met een huis, kunnen schenken of lenen. Een lening van ouders, de ‘familiebank’, kan gunstig zijn, maar alleen als het goed is vastgelegd. Wij rekenen het voor u door.`},
    {naam:"Post: levenstestament", onderwerp:"Social", tekst:`Een testament regelt wat er gebeurt na uw overlijden. Een levenstestament regelt wie beslist als u dat zelf niet meer kunt. Ook over uw huis en hypotheek. Denk er op tijd over na, samen met een notaris.`},
    {naam:"Gesprekshulp", onderwerp:"Vragen", tekst:`1. Wilt u schenken, lenen of beide?
2. Heeft u al eerder geschonken aan dit kind (ook de eenmalig verhoogde vrijstelling)?
3. Wilt u alle kinderen gelijk behandelen?
4. Moet het geld terugkomen bij overlijden of scheiding van het kind? (uitsluitingsclausule)
5. Heeft u een testament en levenstestament?
6. Wat betekent de schenking voor uw eigen inkomen en vermogen later?`}],
  links:[{label:"Belastingdienst: schenken", url:"https://www.belastingdienst.nl/wps/wcm/connect/nl/schenken/schenken-en-schenkbelasting"},{label:"Notaris.nl: levenstestament", url:"https://www.notaris.nl/levenstestament"},{label:"Campagne: starters 2027", url:"#/item/campagne-starters-2027"}],
  tags:["schenken","schenking","nalaten","erfbelasting","erven","jubelton","familiebank","lenen aan kind","levenstestament","testament","ouders","starters"],
  compliance:"⚠️ Let op: bedragen gelden voor 2026; die voor 2027 zijn bij de peildatum nog niet definitief gepubliceerd, en er is politiek gesproken over het afschaffen van de eenmalig verhoogde vrijstelling. Controleer altijd belastingdienst.nl voordat je bedragen noemt. Geef geen fiscaal of juridisch advies buiten je deskundigheid: verwijs naar notaris of fiscalist. Bij een lening van ouders: zakelijke voorwaarden en goede vastlegging." },

{ id:"campagne-aov-zzp", geenPS:true, title:"Arbeidsongeschikt als zzp'er: AOV en woonlasten", short:"AOV voor zzp'ers",
  summary:"Campagne voor zelfstandigen over het risico van arbeidsongeschiktheid: wat de plannen voor een verplichte basisverzekering (BAZ) inhouden, waarom die niet genoeg is voor woonlasten, en welke alternatieven er nu zijn.",
  waarom:["Een groot deel van de zzp'ers is niet verzekerd tegen arbeidsongeschiktheid. Wie een hypotheek heeft, loopt een groot risico: de woonlasten lopen door als het inkomen wegvalt.",
    "Er ligt een wetsvoorstel voor een verplichte basisverzekering (BAZ), maar die komt er op zijn vroegst in 2030 en dekt hooguit een uitkering tot het minimumloon. Een goed moment om nu het gesprek aan te gaan."],
  blokken:[["De plannen (BAZ)",["Wetsvoorstel in behandeling in de Tweede Kamer","Niet eerder dan 2030","Uitkering op basis van het minimumloon (70%), na een wachttijd van 2 jaar","Premie in de plannen ongeveer 5,4% van het inkomen met een maximum","Opt-out voor wie een private AOV heeft: onder voorwaarden"]],["Opties nu",["Private AOV","Broodfonds","Woonlastenverzekering","Eigen buffer","Combinaties"]],["Gesprek",["Wat gebeurt er met de woonlasten bij ziekte?","Hoe lang kun je zonder inkomen?","Wat dekt je huidige verzekering?"]]],
  doelgroep:["Zzp'ers en ondernemers met een hypotheek","Starters die als zelfstandige een huis willen kopen","Klanten die van loondienst naar zzp overstappen"],
  watDoen:"Stuur de klantbrief aan ondernemende klanten, plaats de posts en bied een woonlastencheck aan. Noem de BAZ als plan, niet als feit.",
  stappen:[["Selectie","Klanten met inkomen uit onderneming."],["Brief","Uitleg en uitnodiging."],["Check","Bereken wat er gebeurt met de woonlasten bij arbeidsongeschiktheid."],["Advies","Bespreek opties, met vergelijking van voorwaarden."],["Vastleggen","Leg vast als de klant afziet van een verzekering."]],
  sjablonen:[
    {naam:"Klantbrief", onderwerp:"Ziek als ondernemer: wie betaalt dan uw hypotheek?", tekst:`{aanhef},

Als ondernemer heeft u geen werkgever die doorbetaalt bij ziekte. Valt uw inkomen weg, dan lopen uw woonlasten gewoon door.

## Wat zijn de plannen?
Het kabinet werkt aan een verplichte basisverzekering voor zelfstandigen. Die komt er op zijn vroegst in 2030 en geeft dan een uitkering op het niveau van het minimumloon, na twee jaar wachttijd. Voor de meeste ondernemers met een hypotheek is dat niet genoeg.

## Wat kunt u nu doen?
Er zijn verschillende mogelijkheden: een arbeidsongeschiktheidsverzekering, een broodfonds, een woonlastenverzekering of een eigen buffer. Wij zetten de mogelijkheden voor u op een rij.

Plan een gesprek via {tel}.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"Post: zzp en ziekte", onderwerp:"Social", tekst:`Zzp'er met een hypotheek? Wat gebeurt er met uw woonlasten als u een jaar niet kunt werken? De plannen voor een verplichte basisverzekering gaan op zijn vroegst in 2030 in en dekken hooguit het minimumloon. Laat het nu doorrekenen.`},
    {naam:"Gesprekshulp", onderwerp:"Vragen", tekst:`1. Wat is uw netto besteedbaar inkomen per maand en wat zijn uw vaste lasten?
2. Hoeveel maanden kunt u overbruggen met uw buffer?
3. Heeft u een AOV, broodfonds of woonlastenverzekering? Wat is de eigenrisicoperiode en eindleeftijd?
4. Wat verdient uw partner en kunt u samen de lasten dragen?
5. Wat wilt u verzekeren: woonlasten of een deel van uw inkomen?`}],
  links:[{label:"Tweede Kamer: wetsvoorstel 36912 (BAZ)", url:"https://www.tweedekamer.nl/kamerstukken/wetsvoorstellen/detail?cfg=wetsvoorsteldetails&qry=wetsvoorstel%3A36912"},{label:"Campagne: woonlasten en inkomen", url:"#/item/campagne-woonlasten-inkomen"}],
  tags:["aov","arbeidsongeschiktheid","zzp","zelfstandige","ondernemer","baz","basisverzekering","broodfonds","woonlastenverzekering","inkomen"],
  compliance:"⚠️ Let op: de BAZ is een wetsvoorstel, geen wet. Premie, uitkering en ingangsdatum kunnen nog veranderen; presenteer het als plan met de stand van zaken (december 2026). Een AOV is een complex product: adviseer alleen met de juiste vergunning en vakbekwaamheid, en vergelijk voorwaarden zorgvuldig. Leg vast als een klant afziet van een verzekering." },

{ id:"campagne-weer-seizoen-schade", geenPS:true, title:"Weer- en seizoensalerts: storm, hagel en wateroverlast", short:"Weeralerts schade",
  summary:"Kant-en-klare berichten voor als het weer omslaat: een waarschuwing vooraf, een bericht na de storm, wat te doen bij hagel of wateroverlast, en seizoenstips voor winter, voorjaar en zomer. Voor mail, social, website en Google Bedrijfsprofiel.",
  waarom:["Bij een storm of hevige regen zoeken klanten direct naar wat ze moeten doen. Een snel en praktisch bericht van hun eigen adviseur laat zien dat je er bent, juist op het moment dat het telt.",
    "Door de berichten klaar te hebben, kun je binnen een uur na een KNMI-waarschuwing posten."],
  blokken:[["Bij code oranje of rood",["Losse spullen vastzetten of binnenzetten","Dakgoten en afvoeren vrij","Auto niet onder bomen","Volg de berichten van KNMI en gemeente"]],["Na de schade",["Veiligheid eerst","Verdere schade beperken","Foto's en video maken","Schade direct melden","Bonnetjes van noodmaatregelen bewaren"]],["Wat is gedekt?",["Storm vanaf windkracht 7 (meestal)","Neerslag: vaak gedekt, overstroming soms beperkt","Hagel: opstal, inboedel, auto (casco)","Controleer altijd de polisvoorwaarden"]]],
  doelgroep:["Alle particuliere klanten met woonverzekeringen","Zakelijke klanten met een pand","Volgers op social media in je regio"],
  watDoen:"Zet de berichten klaar in je planner. Plaats de waarschuwing als het KNMI code oranje afgeeft en het herstelbericht direct na de storm. Zorg dat je telefoon en mailbox bemenst zijn.",
  stappen:[["Klaarzetten","Kopieer de berichten in je social-planner als concept."],["Signaal","Volg knmi.nl of de KNMI-app voor waarschuwingen."],["Plaatsen","Waarschuwing bij code oranje, herstelbericht erna."],["Bereikbaar","Extra bezetting na een storm."],["Opvolgen","Help klanten bij het melden en volg de afhandeling."]],
  sjablonen:[
    {naam:"Waarschuwing (code oranje)", onderwerp:"Social en Google-post", tekst:`Het KNMI waarschuwt voor zware windstoten. Zet tuinmeubels en losse spullen binnen of vast, houd dakgoten vrij en parkeer niet onder bomen. Blijf veilig. Heeft u toch schade? Klanten van {kantoor} kunnen ons bellen: {tel}.`},
    {naam:"Na de storm", onderwerp:"Schade door de storm? Dit kunt u doen", tekst:`{aanhef},

Heeft u schade door de storm van [datum]? Dit kunt u het beste doen:

- Zorg eerst dat het veilig is.
- Beperk verdere schade, bijvoorbeeld door een gat in het dak af te dekken.
- Maak foto's en video's van de schade.
- Gooi beschadigde spullen niet direct weg.
- Meld de schade zo snel mogelijk bij ons via {tel} of {email}.
- Bewaar bonnetjes van noodreparaties.

Wij helpen u bij het melden en volgen de afhandeling.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"Hagel", onderwerp:"Social", tekst:`Hagelschade aan uw auto, dak of serre? Maak foto's met iets erbij voor de schaal (bijvoorbeeld een munt), en meld het snel. Twijfelt u of het gedekt is? Wij kijken het voor u na.`},
    {naam:"Wateroverlast", onderwerp:"Social", tekst:`Water in huis na hevige regen? Zet spullen hoog, schakel de stroom uit in natte ruimtes en maak foto's. Niet elke waterschade is gedekt: water dat door een dijkdoorbraak of overstroming binnenkomt is vaak uitgesloten. Wij helpen u het uit te zoeken.`},
    {naam:"Seizoenstips", onderwerp:"Planning", tekst:`Herfst (sept-okt): dakgoten schoonmaken, stormklaar maken
Winter (dec-feb): leidingen vorstvrij, gladheid en aansprakelijkheid, schoorsteen vegen
Voorjaar (mrt-apr): dak en zonnepanelen nakijken, tuin en inbraakpreventie
Zomer (jun-aug): onweer en blikseminslag, vakantie en inbraak, hitte en brandgevaar barbecue`}],
  links:[{label:"KNMI weerwaarschuwingen", url:"https://www.knmi.nl/nederland-nu/weer/waarschuwingen"},{label:"Verbond van Verzekeraars: stormschade", url:"https://www.verzekeraars.nl/"},{label:"Campagne: opstal en inboedel", url:"#/item/campagne-opstal-inboedel"}],
  tags:["storm","hagel","wateroverlast","weer","knmi","code oranje","schade melden","seizoen","winter","onweer","schadeverzekering"],
  compliance:"Doe geen toezeggingen over dekking: die hangt af van de polisvoorwaarden en de beoordeling door de verzekeraar. Gebruik ‘meestal’ of ‘vaak’ en verwijs naar de polis. Geen paniek zaaien: volg de officiële KNMI-waarschuwingen." },

{ id:"campagne-verduurzaming-dekking", geenPS:true, title:"Verduurzaamd? Check je verzekering", short:"Verduurzaming en dekking",
  summary:"Campagne voor klanten die zonnepanelen, een thuisbatterij, warmtepomp of laadpaal hebben laten plaatsen of hun huis hebben verbouwd: klopt de herbouwwaarde nog, zijn de installaties meeverzekerd en wat zijn de risico's?",
  waarom:["Veel woningen zijn de afgelopen jaren verduurzaamd. Daarmee verandert de waarde van het huis en het risico. Een warmtepomp of thuisbatterij vertegenwoordigt duizenden euro's. Wie de verzekering niet aanpast, loopt het risico op onderverzekering.",
    "Het is een concrete en nuttige reden om contact op te nemen met klanten, ook met hypotheekklanten die bij een ander verzekerd zijn."],
  blokken:[["Wat te checken",["Herbouwwaarde na verbouwing of uitbouw","Zonnepanelen: opstal of inboedel? Ook schade door storm en hagel?","Thuisbatterij: brandrisico en installatievoorschriften","Warmtepomp: storing en vorstschade","Laadpaal: op eigen terrein of aan de gevel"]],["Bij huurders of VvE",["Panelen op een VvE-dak: wie verzekert?","Huurder met eigen installaties: inboedel of huurdersbelang"]]],
  doelgroep:["Klanten die verduurzaamd hebben (bijvoorbeeld met een energiebespaarbudget in de hypotheek)","Klanten met een verbouwing","Klanten met een energielabel A of hoger"],
  watDoen:"Stuur de brief aan klanten van wie je weet dat ze verduurzaamd hebben en aan alle klanten met een opstalverzekering. Bied een herbouwwaardecheck aan.",
  stappen:[["Selectie","Klanten met een verduurzamingsbudget, bouwdepot of recente verbouwing."],["Brief","Stuur de checkbrief."],["Check","Gebruik een herbouwwaardemeter en controleer de polisvoorwaarden."],["Aanpassen","Pas de polis aan of leg vast dat de klant afziet."]],
  sjablonen:[
    {naam:"Klantbrief", onderwerp:"Verduurzaamd? Check of uw verzekering nog klopt", tekst:`{aanhef},

Heeft u de afgelopen jaren zonnepanelen, een warmtepomp, een thuisbatterij of een laadpaal laten plaatsen, of uw huis verbouwd? Dan is het goed om te kijken of uw verzekering daar nog bij past.

## Waar letten we op?
- Klopt de herbouwwaarde van uw woning nog?
- Zijn uw installaties meeverzekerd, ook bij storm, hagel of brand?
- Zijn er voorwaarden voor de installatie, bijvoorbeeld bij een thuisbatterij?

Een check kost u een kwartier. Bel {tel} of reageer op deze mail.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"Post: thuisbatterij", onderwerp:"Social", tekst:`Thuisbatterij aangeschaft? Laat hem installeren door een erkend installateur en check uw verzekering. Sommige verzekeraars stellen eisen aan de plaats en installatie. Wij zoeken het voor u uit.`},
    {naam:"Post: herbouwwaarde", onderwerp:"Social", tekst:`Uitbouw, nieuwe keuken of dakkapel? Dan is uw huis vaak meer waard om te herbouwen. Is de herbouwwaarde te laag, dan krijgt u bij schade misschien niet alles vergoed. Laat het checken.`}],
  links:[{label:"Campagne: verduurzamen en rentevast", url:"#/item/campagne-rentevast-duurzaam"},{label:"Campagne: opstal en inboedel", url:"#/item/campagne-opstal-inboedel"},{label:"Video-script: zonnepanelen", url:"#/item/campagne-video-reels"}],
  tags:["verduurzamen","zonnepanelen","thuisbatterij","warmtepomp","laadpaal","herbouwwaarde","opstal","onderverzekering","verbouwing","energielabel"],
  compliance:"Doe geen toezeggingen over dekking zonder de polisvoorwaarden te controleren. Leg herbouwwaardeberekeningen en de keuze van de klant vast. Een verwijzing naar de hypotheek (energiebespaarbudget) mag alleen met de juiste vergunning; geen rente noemen zonder verplichte informatie." },

{ id:"campagne-zakelijke-klanten", geenPS:true, title:"Zakelijke klanten: cyber, aansprakelijkheid en bedrijfsschade", short:"Zakelijke schade",
  summary:"Campagne voor mkb- en zzp-klanten over drie risico's die vaak onderschat worden: cyberaanvallen en datalekken, aansprakelijkheid (AVB en beroepsaansprakelijkheid) en bedrijfsschade na brand of uitval. Met klantbrief, checklist en posts.",
  waarom:["Veel ondernemers denken dat cybercriminaliteit vooral grote bedrijven treft, terwijl juist kleine bedrijven vaak slachtoffer zijn. En een brand of lekkage kan een bedrijf wekenlang stilleggen, met doorlopende kosten.",
    "Een jaarlijkse zakelijke risicocheck is een goede reden voor contact en leidt vaak tot betere dekking."],
  blokken:[["Cyber",["Ransomware, phishing, CEO-fraude","Datalek: meldplicht bij de Autoriteit Persoonsgegevens","Wat dekt een cyberverzekering: herstel, onderbreking, aansprakelijkheid","Preventie: back-ups, tweestapsverificatie, updates"]],["Aansprakelijkheid",["AVB: schade aan derden","Beroepsaansprakelijkheid: fouten in advies of ontwerp","Productaansprakelijkheid"]],["Bedrijfsschade",["Doorlopende kosten en gederfde winst na brand of storm","Uitkeringstermijn","Afhankelijkheid van één leverancier of klant"]]],
  doelgroep:["Mkb-bedrijven","Zzp'ers met klantgegevens of een beroepsrisico","Ondernemers met een eigen pand of winkel"],
  watDoen:"Stuur de brief met de checklist aan zakelijke klanten, plan jaarlijkse risicogesprekken en plaats de posts. Werk eventueel samen met een IT-partner voor preventie.",
  stappen:[["Selectie","Zakelijke klanten en zzp'ers."],["Brief en checklist","Verstuur met uitnodiging voor een risicogesprek."],["Gesprek","Loop de checklist samen door."],["Advies","Vergelijk dekkingen en voorwaarden."],["Vastleggen","Leg keuzes en afgewezen dekkingen vast."]],
  sjablonen:[
    {naam:"Klantbrief", onderwerp:"Drie risico's die ondernemers vaak onderschatten", tekst:`{aanhef},

Als ondernemer denkt u vaak aan uw klanten en omzet. Maar bent u goed beschermd als het misgaat? Drie risico's worden vaak onderschat:

## 1. Cyberaanvallen
Ook kleine bedrijven worden getroffen door ransomware, phishing en fraude. Een datalek moet u soms binnen 72 uur melden.

## 2. Aansprakelijkheid
Een fout in uw werk of schade bij een klant kan grote gevolgen hebben.

## 3. Bedrijfsschade
Na een brand of lekkage lopen de vaste kosten door, terwijl de omzet stilvalt.

Wij lopen graag samen met u een korte risicocheck door. Plan een gesprek via {tel}.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"Checklist risicogesprek", onderwerp:"Checklist", tekst:`Cyber
[ ] Worden er dagelijks back-ups gemaakt, ook offline?
[ ] Gebruikt iedereen tweestapsverificatie?
[ ] Wat gebeurt er als u een week niet bij uw systemen kunt?
[ ] Werkt u met persoonsgegevens van klanten?

Aansprakelijkheid
[ ] Komt u bij klanten over de vloer of werkt u met spullen van anderen?
[ ] Geeft u advies of maakt u ontwerpen waarop anderen vertrouwen?
[ ] Eisen opdrachtgevers een bepaalde dekking?

Bedrijfsschade
[ ] Hoe lang kunt u de vaste lasten betalen zonder omzet?
[ ] Bent u afhankelijk van één leverancier, pand of klant?
[ ] Is de waarde van inventaris en voorraad nog actueel?`},
    {naam:"Post: CEO-fraude", onderwerp:"Social", tekst:`Krijgt u een dringende mail van ‘de directeur’ om snel een betaling te doen? Bel altijd even na via een bekend nummer. CEO-fraude treft ook kleine bedrijven. Weet u of uw verzekering dit dekt?`}],
  links:[{label:"Digital Trust Center (overheid)", url:"https://www.digitaltrustcenter.nl/"},{label:"Autoriteit Persoonsgegevens", url:"https://www.autoriteitpersoonsgegevens.nl/"},{label:"Campagne: KvK en ondernemers", url:"#/item/campagne-kvk"}],
  tags:["zakelijk","mkb","ondernemer","cyber","cyberverzekering","datalek","ransomware","avb","aansprakelijkheid","beroepsaansprakelijkheid","bedrijfsschade","risicocheck"],
  compliance:"Doe geen toezeggingen over dekking zonder voorwaarden te controleren. Gebruik geen angstaanjagende of overdreven claims over cyberrisico's; noem bronnen bij cijfers. Leg het risicogesprek en de keuzes van de klant vast. Zakelijke schadeverzekeringen vallen onder de Wft; zorg voor de juiste vakbekwaamheid." },

{ id:"campagne-huurders-jongeren", geenPS:true, title:"Huurders en jongeren: inboedel en aansprakelijkheid", short:"Huurders en jongeren",
  summary:"Campagne voor huurders, jongeren die voor het eerst op zichzelf gaan wonen en samenwoners: waarom een inboedel- en aansprakelijkheidsverzekering ook voor huurders belangrijk is, wat huurdersbelang is en wat er verandert bij samenwonen.",
  waarom:["Jongeren en huurders zijn vaak niet of slecht verzekerd. Ze denken dat de verhuurder alles regelt, of dat ze nog meeverzekerd zijn bij hun ouders. Een eerste eigen verzekering is ook het begin van een klantrelatie: wie nu huurt, koopt later misschien een huis.",
    "Ouders zijn vaak je bestaande klanten. Via hen bereik je hun kinderen."],
  blokken:[["Wat moet een huurder regelen?",["Inboedelverzekering: eigen spullen, ook bij brand en inbraak","Aansprakelijkheid (AVP): schade aan anderen, ook aan het huurhuis","Huurdersbelang: zelf aangebrachte verbeteringen (vaak in de inboedelpolis)","Glas: meestal voor rekening van de verhuurder, check het huurcontract"]],["Bij ouders meeverzekerd?",["Thuiswonende kinderen meestal wel","Uitwonende studenten soms, onder voorwaarden","Na het afstuderen of samenwonen: niet meer"]]],
  doelgroep:["Huurders","Jongeren die op zichzelf gaan wonen","Kinderen van bestaande klanten","Samenwoners"],
  watDoen:"Stuur de brief aan klanten met kinderen van 18 tot 30 jaar met een tip voor hun kinderen, plaats de posts en verwijs naar de studentencheck.",
  stappen:[["Selectie","Klanten met kinderen van 18-30 jaar."],["Brief aan ouders","Met doorstuurtekst voor het kind."],["Posts","Gericht op huurders en jongeren."],["Gesprek","Korte check, ook online."]],
  sjablonen:[
    {naam:"Brief aan ouders", onderwerp:"Gaat uw kind op zichzelf wonen?", tekst:`{aanhef},

Gaat uw zoon of dochter op zichzelf wonen of samenwonen? Dan is het goed om te weten dat uw kind vaak niet meer via uw verzekeringen gedekt is.

## Wat moet uw kind regelen?
- Een inboedelverzekering voor de eigen spullen.
- Een aansprakelijkheidsverzekering voor schade aan anderen.
- Bij samenwonen: één inboedel- en aansprakelijkheidspolis voor beide.

Wilt u dat wij met uw kind meekijken? Geef het door via {tel} of stuur deze mail door.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"Post: huurder en verzekering", onderwerp:"Social", tekst:`Huurt u een woning? De verhuurder verzekert het gebouw, niet uw spullen. Brand, inbraak of waterschade aan uw inboedel is voor uw eigen rekening, tenzij u een inboedelverzekering hebt. En maakt u per ongeluk iets van de verhuurder kapot? Dan helpt een aansprakelijkheidsverzekering.`},
    {naam:"Post: eerste eigen plek", onderwerp:"Social", tekst:`Eerste eigen plek? Gefeliciteerd! Drie dingen om te regelen: inboedel, aansprakelijkheid en je zorgverzekering. Wij helpen je in een kwartier.`}],
  links:[{label:"Studerende kinderen: welke verzekeringen?", url:"#/item/campagne-studenten"},{label:"Campagne: aansprakelijkheid (AVP)", url:"#/item/campagne-avp"},{label:"Campagne: opstal en inboedel", url:"#/item/campagne-opstal-inboedel"}],
  tags:["huurder","huren","jongeren","op zichzelf","eerste woning","samenwonen","inboedel","avp","aansprakelijkheid","huurdersbelang","student"],
  compliance:"Doe geen toezeggingen over of een kind wel of niet meeverzekerd is: dat hangt af van de polisvoorwaarden. Commerciële mails alleen aan klanten of met toestemming. Bij jongeren: heldere taal, geen druk." },

{ id:"campagne-scheiding", geenPS:true, title:"Scheiding: hypotheek, woning en verzekeringen", short:"Scheiding",
  summary:"Een zorgvuldige campagne en gesprekshulp voor klanten die gaan scheiden: wat er gebeurt met de woning en de hypotheek, ontslag uit de hoofdelijke aansprakelijkheid, overnemen of verkopen, en welke verzekeringen aangepast moeten worden.",
  waarom:["Een scheiding is een van de ingrijpendste gebeurtenissen voor een klant, en vaak ook financieel. Wie de woning wil overnemen, moet de hypotheek alleen kunnen dragen. Wie vertrekt, blijft hoofdelijk aansprakelijk zolang de geldverstrekker geen ontslag verleent.",
    "Klanten zoeken in deze fase iemand die rustig uitlegt wat de mogelijkheden zijn. Een adviseur die dat goed doet, behoudt vaak beide ex-partners als klant."],
  blokken:[["Woning en hypotheek",["Overnemen: kan de achterblijvende partner de hypotheek alleen dragen?","Ontslag uit hoofdelijke aansprakelijkheid: aanvragen bij de geldverstrekker","Verkopen: overwaarde of restschuld verdelen","Tijdelijk samen eigenaar blijven: afspraken vastleggen","NHG: kan bij een restschuld na scheiding helpen, onder voorwaarden"]],["Verzekeringen aanpassen",["Overlijdensrisicoverzekering: wie is begunstigde?","Inboedel en aansprakelijkheid: twee huishoudens","Zorg en pensioen: partnerpensioen en verevening","Woonlastenverzekering"]],["Toon",["Neutraal, zonder partij te kiezen","Beide partners gelijk informeren","Rust en duidelijkheid over volgende stappen"]]],
  doelgroep:["Klanten die gaan scheiden of uit elkaar gaan","Mediators en advocaten (verwijzers)"],
  watDoen:"Gebruik de gesprekshulp in het eerste gesprek, geef de klantbrief mee en maak samen een stappenplan. Werk samen met een mediator of advocaat. Geen massale campagne: deze teksten zijn voor individuele klanten en voor je website.",
  stappen:[["Eerste gesprek","Luisteren, situatie in kaart brengen, beide partners informeren."],["Berekenen","Kan een partner de woning overnemen? Wat levert verkoop op?"],["Geldverstrekker","Vraag ontslag uit hoofdelijke aansprakelijkheid aan als de woning wordt overgenomen."],["Verzekeringen","Pas alle polissen aan."],["Vastleggen","Leg advies en afspraken zorgvuldig vast."]],
  sjablonen:[
    {naam:"Klantbrief (na eerste gesprek)", onderwerp:"Uw woning en hypotheek bij uw scheiding", tekst:`{aanhef},

Dank voor het gesprek. Hieronder zetten we de belangrijkste punten op een rij.

## Uw woning
U kunt de woning verkopen, of een van u neemt de woning over. In dat geval moet die partner de hypotheek alleen kunnen dragen. Wij rekenen dat voor u uit.

## Hoofdelijke aansprakelijkheid
Zolang u beiden op de hypotheek staat, bent u allebei aansprakelijk voor de hele schuld. Ook na de scheiding. Daarom vragen we bij de geldverstrekker ontslag aan voor de partner die vertrekt.

## Verzekeringen
Ook uw overlijdensrisicoverzekering, inboedel, aansprakelijkheid en eventuele woonlastenverzekering moeten worden aangepast.

## Volgende stappen
[stappen en data]

Heeft u vragen? Bel {tel}.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"Gesprekshulp", onderwerp:"Vragen", tekst:`1. Wat willen jullie met de woning: verkopen of overnemen?
2. Wie wil de woning overnemen? Wat is dan het inkomen en wat zijn de lasten?
3. Wat is de geschatte waarde en hoe hoog is de hypotheek? Overwaarde of restschuld?
4. Is er NHG?
5. Wat staat er in het huwelijkse voorwaarden of samenlevingscontract?
6. Is er een mediator of advocaat betrokken?
7. Welke verzekeringen moeten worden aangepast?
8. Hoe is het pensioen geregeld (verevening, partnerpensioen)?`},
    {naam:"Webtekst", onderwerp:"Voor je website", tekst:`Uit elkaar? Wij helpen u met de woning en hypotheek
Een scheiding brengt veel vragen met zich mee. Kan een van u in het huis blijven wonen? Wat gebeurt er met de hypotheek? En wie is waarvoor aansprakelijk? Wij zetten de mogelijkheden rustig en duidelijk voor u op een rij, voor u beiden. Bel {tel} voor een eerste gesprek.`}],
  links:[{label:"Mogelijke relaties in scheiding (selectie)", url:"#/item/sel-scheiding"},{label:"NHG: scheiding", url:"https://www.nhg.nl/"},{label:"Nibud", url:"https://www.nibud.nl/"}],
  tags:["scheiding","scheiden","uit elkaar","echtscheiding","hoofdelijke aansprakelijkheid","ontslag hoofdelijke aansprakelijkheid","overnemen","woning","mediator","alimentatie","verevening"],
  compliance:"⚠️ Let op: bij een scheiding heb je vaak twee klanten met tegengestelde belangen. Wees transparant over voor wie je werkt, informeer beide partners gelijk en voorkom belangenverstrengeling. Geef geen juridisch advies over verdeling of alimentatie: verwijs naar mediator of advocaat. Leg alles zorgvuldig vast. Geen actieve reclame gericht op mensen in een scheiding op basis van afgeleide gegevens." },

{ id:"campagne-advertentiesjablonen", geenPS:true, title:"Advertentiesjablonen voor Google en Meta (zonder rente)", short:"Advertenties Google en Meta",
  summary:"Kant-en-klare advertentieteksten voor Google Ads (zoekadvertenties) en Meta (Facebook en Instagram) voor hypotheekadvies, einde rentevast, verzekeringen en lokaal advies, zonder rentepercentages, met uitleg over budget, doelgroepen en de regels voor financiële advertenties.",
  waarom:["Met een klein budget kun je lokaal gevonden worden door mensen die nu zoeken naar een adviseur. Goede teksten maken het verschil.",
    "Financiële advertenties hebben extra regels: van de AFM, en van Google en Meta zelf. Deze sjablonen vermijden rente en kredietvoorwaarden, zodat je niet aan de uitgebreide informatieplicht hoeft te voldoen."],
  blokken:[["Google Ads",["Zoekwoorden: hypotheekadviseur [plaats], oversluiten hypotheek, rentevast aflopen","Koppen max. 30 tekens, beschrijvingen max. 90 tekens","Gebruik je locatie en een afspraaklink","Negatieve zoekwoorden: vacature, opleiding, gratis"]],["Meta",["Speciale advertentiecategorie ‘Financiële producten en diensten’ (verplicht in de EU): minder targeting op leeftijd en postcode","Gebruik een duidelijk beeld en een korte tekst","Link naar een landingspagina, niet naar je homepage"]],["Budget",["Begin met € 5 tot € 15 per dag","Meet aanvragen, niet alleen klikken","Gebruik UTM-codes"]]],
  doelgroep:["Mensen in je regio die zoeken naar hypotheekadvies of verzekeringen","Huiseigenaren met aflopende rentevaste periode"],
  watDoen:"Kies twee of drie campagnes, gebruik de teksten, stel een klein dagbudget in en meet een maand lang de aanvragen. Pas daarna aan.",
  stappen:[["Doel","Kies een doel: afspraken, telefoontjes of aanvragen."],["Landingspagina","Maak een pagina per onderwerp met duidelijke knop."],["Teksten","Gebruik de sjablonen en pas de plaatsnaam aan."],["Meten","Stel conversiemeting in en gebruik UTM-codes."],["Bijsturen","Na vier weken: stop wat niet werkt, verhoog wat werkt."]],
  sjablonen:[
    {naam:"Google: hypotheekadvies lokaal", onderwerp:"Zoekadvertentie", tekst:`Koppen (max. 30 tekens):
Hypotheekadviseur [plaats]
Persoonlijk hypotheekadvies
Vrijblijvend kennismaken
Onafhankelijk advies [plaats]
Vandaag nog een afspraak

Beschrijvingen (max. 90 tekens):
Van eerste berekening tot sleutel. Persoonlijk advies van een adviseur bij u in de buurt.
Vaste adviesvergoeding, vooraf duidelijk. Plan vandaag een vrijblijvende kennismaking.`},
    {naam:"Google: einde rentevast", onderwerp:"Zoekadvertentie", tekst:`Koppen:
Rentevaste periode loopt af?
Vergelijk voordat u tekent
Advies bij renteverlenging

Beschrijvingen:
Het voorstel van uw bank is niet altijd het beste. Wij vergelijken uw opties voor u.
Kijk ook naar een lagere risicoklasse en andere looptijden. Plan een gesprek.`},
    {naam:"Meta: starters", onderwerp:"Facebook/Instagram", tekst:`Tekst: Je eerste huis kopen in [regio]? Hoeveel kun je lenen, wat is NHG en wat kost een adviseur? Wij leggen het je in een vrijblijvend gesprek uit.
Kop: Je eerste huis kopen? Begin hier
Knop: Meer informatie`},
    {naam:"Meta: verzekeringen check", onderwerp:"Facebook/Instagram", tekst:`Tekst: Verhuisd, verbouwd of zonnepanelen gekregen? Dan klopt uw verzekering misschien niet meer. Laat het in een kwartier checken door een adviseur bij u in de buurt.
Kop: Klopt uw woonverzekering nog?
Knop: Afspraak maken`},
    {naam:"Landingspagina (opzet)", onderwerp:"Webpagina", tekst:`Kop: [Onderwerp] in [plaats]: persoonlijk advies
Subkop: Wij helpen u van eerste vraag tot oplossing.
3 punten: wat u krijgt
Wat kost het: [adviesvergoeding of ‘vooraf duidelijk’]
Knop: Plan een kennismaking
Vertrouwen: reviews, AFM-registratie, Kifid-aansluiting
Kleine lettertjes: algemene informatie, geen persoonlijk advies.`}],
  links:[{label:"Google Ads", url:"https://ads.google.com/"},{label:"Meta: speciale advertentiecategorieën", url:"https://www.facebook.com/business/help/298000447747885"},{label:"AFM: reclame voor financiële producten", url:"https://www.afm.nl/nl-nl/sector/themas/belangrijke-regelgeving/reclame"},{label:"UTM-linkbouwer", url:"#/item/utm-linkbouwer"}],
  tags:["advertenties","google ads","meta","facebook","instagram","sea","adverteren","online marketing","landingspagina","zoekwoorden","budget"],
  compliance:"⚠️ Let op: noem je in een advertentie een rente, kostenpercentage of een ander bedrag over het krediet, dan gelden de uitgebreide informatieplichten (inclusief representatief voorbeeld en de waarschuwingszin bij krediet). Deze sjablonen vermijden dat bewust. Geen claims als ‘goedkoopste’ of ‘beste’ zonder onderbouwing, en ‘onafhankelijk’ alleen als je aan de voorwaarden voldoet. Meta vereist voor financiële advertenties de speciale advertentiecategorie. Volg ook het advertentiebeleid van Google voor financiële diensten." }
];
CAMP4.forEach(c => { CAMP.push(c); ITEMS.push({ id:c.id, cat:"campagnes", kind:"campagne", model:"gratis", title:"Campagne: "+c.title, by:"Blinqx V&H", summary:c.summary, channels:["Eigen e-mail","Social","Eigen website","Word"], tags:["campagne",...c.tags], data:c }); });

/* ---------- Tool: UTM-linkbouwer (geen opslag) ---------- */
ITEMS.push({ id:"utm-linkbouwer", cat:"adviseurstools", kind:"utm", model:"gratis", title:"UTM-linkbouwer: meet waar je bezoekers vandaan komen", by:"Blinqx V&H",
  summary:"Maak in een paar seconden een link met UTM-code voor je Google Bedrijfsprofiel, nieuwsbrief, social post of advertentie. Zo zie je in je webstatistieken precies welk kanaal bezoekers en aanvragen oplevert.",
  channels:["Eigen website","Eigen e-mail","Social","Google Bedrijfsprofiel"],
  tags:["utm","utm-code","linkbouwer","campagne-url","analytics","ga4","matomo","meten","statistieken","tracking","google bedrijfsprofiel","nieuwsbrief"],
  compliance:"UTM-codes bevatten geen persoonsgegevens: zet er nooit namen, e-mailadressen of klantnummers in (AVG)." });
const UTM_PRESETS = [
  ["Google Bedrijfsprofiel","google","organic","bedrijfsprofiel"],
  ["Nieuwsbrief","nieuwsbrief","email",""],
  ["LinkedIn-post","linkedin","social",""],
  ["Facebook-post","facebook","social",""],
  ["Instagram (link in bio)","instagram","social","bio"],
  ["Google Ads","google","cpc",""],
  ["Meta-advertentie","meta","paid_social",""],
  ["QR-code op drukwerk","drukwerk","qr",""],
  ["E-mailhandtekening","handtekening","email","signature"]];
function viewUtm(item){
  setNav("adviseurstools");
  smallHero([`<a href="#/?cat=adviseurstools">Adviseurstools</a>`, `<b>${esc(item.title)}</b>`], `<div class="detail-head"><div>${badge(item.model)}<h1>${esc(item.title)}</h1><p>${esc(item.summary)}</p></div></div>`);
  const veld = (id,l,ph,hint) => `<label style="display:block;margin:0 0 12px"><b style="display:block;font-size:.85rem;margin-bottom:4px">${l}</b><input id="${id}" type="text" placeholder="${ph}" style="width:100%;padding:10px;border:1px solid #ccc;border-radius:8px;font:inherit">${hint?`<span class="hint" style="display:block">${hint}</span>`:""}</label>`;
  app.innerHTML = `<div class="wrap"><div class="layout">
    <aside class="sticky"><div class="panel cut"><h2>Snel kiezen</h2><div class="links">${UTM_PRESETS.map((p,i)=>`<a href="javascript:void 0" data-utm="${i}">${esc(p[0])}</a>`).join("")}</div></div>
      <div class="panel cut"><h2>Zo gebruik je het</h2><ul class="feat"><li>Bron: wie stuurt de bezoeker (google, linkedin, nieuwsbrief)</li><li>Medium: soort kanaal (organic, social, email, cpc)</li><li>Campagne: waarover (rentevast-2027, reviews)</li><li>Gebruik kleine letters en streepjes, altijd hetzelfde</li></ul></div></aside>
    <section><div class="panel cut"><h2>Link maken</h2>
      ${veld("u-url","Pagina op je website *","https://www.jouwkantoor.nl/hypotheekadvies","")}
      ${veld("u-src","Bron (utm_source) *","google","")}
      ${veld("u-med","Medium (utm_medium) *","organic","")}
      ${veld("u-cmp","Campagne (utm_campaign)","rentevast-2027","")}
      ${veld("u-cnt","Inhoud (utm_content, optioneel)","knop-boven","Om twee links in dezelfde mail of post te onderscheiden.")}
      <div class="code" id="u-out" style="word-break:break-all;min-height:2.4em">Vul de pagina, bron en medium in.</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn btn-k btn-sm" id="u-copy" type="button">Kopieer link</button><a class="btn btn-o btn-sm" id="u-test" href="#" target="_blank" rel="noopener">Link testen</a></div>
      <p class="hint" id="u-warn"></p></div>
      <div class="note"><strong>Let op, AVG:</strong> ${esc(item.compliance)} Er wordt niets opgeslagen: alles blijft in je browser.</div>
      <p class="hint">Meer weten over meten en vindbaarheid? Zie de <a href="#/item/training-seo-geo">training SEO en GEO</a> en de campagne <a href="#/item/campagne-google-bedrijfsprofiel">Google Bedrijfsprofiel</a>.</p>
    </section></div></div>`;
  const ids = ["u-url","u-src","u-med","u-cmp","u-cnt"], $v = id => $("#"+id).value.trim();
  const slug = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9_.-]+/g,"-").replace(/^-+|-+$/g,"");
  let link = "";
  function bouw(){
    const warn = [];
    let u = $v("u-url");
    if (u && !/^https?:\/\//i.test(u)) u = "https://" + u;
    link = "";
    if (u && $v("u-src") && $v("u-med")) {
      try {
        const url = new URL(u);
        [["utm_source","u-src"],["utm_medium","u-med"],["utm_campaign","u-cmp"],["utm_content","u-cnt"]].forEach(([k,id])=>{ const v=slug($v(id)); if (v) url.searchParams.set(k,v); else url.searchParams.delete(k); if ($v(id) && v!==$v(id)) warn.push(`‘${$v(id)}’ wordt ‘${v}’`); });
        link = url.toString();
        if (/@/.test(ids.slice(1).map($v).join(""))) warn.push("Het lijkt erop dat er een e-mailadres in staat: verwijder persoonsgegevens.");
      } catch(e){ warn.push("Dit is geen geldige webadres."); }
    }
    $("#u-out").textContent = link || "Vul de pagina, bron en medium in.";
    $("#u-test").href = link || "#";
    $("#u-warn").textContent = warn.join(" · ");
  }
  ids.forEach(id=>$("#"+id).addEventListener("input", bouw));
  document.querySelectorAll("[data-utm]").forEach(a=>a.addEventListener("click", ()=>{ const p=UTM_PRESETS[+a.dataset.utm]; $("#u-src").value=p[1]; $("#u-med").value=p[2]; $("#u-cmp").value=p[3]||$("#u-cmp").value; bouw(); }));
  $("#u-copy").addEventListener("click", async()=>toast(link ? (await copyText(link)?"Link gekopieerd":"Kopiëren lukte niet") : "Vul eerst pagina, bron en medium in"));
}
