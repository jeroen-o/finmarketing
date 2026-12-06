/* ============================================================
   CAMPAGNES 3: reviews en reputatie, starters 2027, expats (Engelstalig)
   Peildatum december 2026.
   ============================================================ */
const CAMP3 = [
{ id:"campagne-reviews", geenPS:true, title:"Reviews: laat je klanten vertellen hoe het ging", short:"Reviews en reputatie",
  summary:"Een vaste routine om alle klanten na afronding om een review te vragen, met mail-, WhatsApp- en kaartjesteksten, antwoorden op positieve en negatieve reviews, en de tekst die de ACM verwacht over hoe je reviews verzamelt en controleert.",
  waarom:["Wie een adviseur zoekt, kijkt eerst naar reviews op Google en reviewplatforms. Een kantoor met veel recente, echte reviews wordt vaker gevonden en vaker gebeld. De meeste tevreden klanten schrijven alleen een review als je erom vraagt, en het beste moment is kort na het passeren of na een afgerond nazorggesprek.",
    "Sinds 28 mei 2022 gelden strengere regels (Omnibus-richtlijn). Nepreviews zijn verboden. Wie reviews toont, moet vertellen of en hoe wordt gecontroleerd dat ze van echte klanten komen, en de weergave moet eerlijk en evenwichtig zijn. Google staat bovendien niet toe dat je alleen tevreden klanten om een review vraagt."],
  blokken:[["Vragen",["Alle klanten na afronding, niet alleen tevreden klanten","2 tot 6 weken na passeren of na een nazorggesprek","Eén herinnering, daarna niet meer","Geen beloning in ruil voor een (positieve) review"]],["Reageren",["Binnen een paar werkdagen, altijd vriendelijk","Nooit klantgegevens of details van het dossier noemen","Bij kritiek: excuses waar terecht en uitnodigen tot contact","Bij een nepreview: melden bij het platform"]],["Tonen",["Op je website alleen echte reviews, geen selectie van alleen de beste","Vermeld hoe je reviews verzamelt en controleert","Link naar het platform zelf","Datum zichtbaar houden"]]],
  doelgroep:["Alle klanten van wie het dossier is afgerond (passeren, oversluiting, nazorggesprek, schadeafhandeling)","Niet selecteren op tevredenheid","Niet benaderen als er een klacht in behandeling is: eerst de klacht afhandelen"],
  watDoen:"Maak het vragen om een review een vaste stap in je afrondingsproces. Stuur de mail of WhatsApp, geef bij het passeren het kaartje met QR-code mee, reageer op elke review en zet de tekst over je reviewbeleid op je website.",
  stappen:[["Link klaarzetten","Maak in je Google Bedrijfsprofiel (of op je reviewplatform) de link om een review te schrijven en maak er een QR-code van."],["Vragen","Stuur 2 tot 6 weken na afronding de reviewmail of het WhatsApp-bericht aan elke klant."],["Herinneren","Stuur na twee weken één keer een korte herinnering."],["Reageren","Reageer binnen een paar werkdagen op elke review met de antwoordsjablonen."],["Transparant zijn","Zet de tekst ‘Zo gaan wij om met reviews’ op je website."],["Vastleggen","Leg in het dossier vast dat de vraag is verstuurd; nooit de inhoud van de review koppelen aan het advies."]],
  sjablonen:[
    {naam:"Mail: vraag om een review", onderwerp:"Hoe heeft u onze dienstverlening ervaren?", tekst:`{aanhef},

Onlangs hebben we uw hypotheek afgerond. Wij vinden het belangrijk om te horen hoe u onze dienstverlening heeft ervaren, of dat nu goed was of beter kan.

## Wilt u een review schrijven?
Het kost u maar twee minuten: [link naar de reviewpagina]. Uw ervaring helpt andere mensen die een adviseur zoeken, en het helpt ons om beter te worden.

Heeft u liever direct contact? Bel ons op {tel} of reageer op deze mail.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"Mail: herinnering (één keer)", onderwerp:"Nog even over uw ervaring met ons", tekst:`{aanhef},

Twee weken geleden vroegen we u naar uw ervaring met onze dienstverlening. Heeft u er nog geen tijd voor gehad? Dan kan het hier, in twee minuten: [link naar de reviewpagina].

Heeft u al een review geschreven of wilt u liever niet? Dan kunt u deze mail negeren. We sturen geen nieuwe herinnering.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"WhatsApp of sms", onderwerp:"Kort bericht", tekst:`Hallo [naam], fijn dat we uw hypotheek hebben kunnen regelen. Wilt u in twee minuten vertellen hoe u het heeft ervaren? [link] Alvast bedankt! Groet, {adviseur} ({kantoor})`},
    {naam:"Kaartje bij het passeren (A6, met QR-code)", onderwerp:"Tekst voor het kaartje", tekst:`Gefeliciteerd met uw nieuwe woning!

Hoe heeft u onze begeleiding ervaren? Scan de code en vertel het ons. Uw review helpt anderen bij het kiezen van een adviseur.

[QR-code naar de reviewpagina]

{kantoor} · {tel}`},
    {naam:"Antwoord op een positieve review", onderwerp:"Reactie", tekst:`Hartelijk dank voor uw mooie woorden! Fijn om te lezen dat u tevreden bent. Veel woonplezier gewenst, en weet dat u altijd bij ons terechtkunt. Groet, {adviseur} ({kantoor})`},
    {naam:"Antwoord op een negatieve review", onderwerp:"Reactie", tekst:`Dank voor uw reactie. Het spijt ons dat u niet tevreden bent. Op deze plek gaan we niet in op persoonlijke situaties, maar we willen graag met u in gesprek om te horen wat er beter had gekund. Wilt u contact opnemen via {tel} of {email}? Met vriendelijke groet, {adviseur} ({kantoor})`},
    {naam:"Website: zo gaan wij om met reviews", onderwerp:"Tekst voor je website", tekst:`## Zo gaan wij om met reviews
Na afronding van een dossier vragen wij al onze klanten om een review, ongeacht hun ervaring. Wij bieden geen beloning voor een review.

Reviews worden geplaatst op [platform]. [Beschrijf hier hoe het platform controleert dat een review van een echte klant komt, bijvoorbeeld met een persoonlijke uitnodigingslink, of vermeld dat er geen controle plaatsvindt.]

Wij tonen alle reviews, positief en negatief, en verwijderen geen reviews, behalve als een platform ze verwijdert omdat ze in strijd zijn met de regels. Op elke review reageren wij zonder persoonlijke gegevens te noemen.`}],
  links:[{label:"ACM: reviews en beoordelingen gebruiken", url:"https://www.acm.nl/nl/verkoop-aan-consumenten/reclame-en-verleiden/online-beinvloeden/reviews-en-beoordelingen-gebruiken"},{label:"ACM: strengere regels voor online verkopers", url:"https://www.acm.nl/nl/publicaties/acm-strengere-regels-voor-online-verkopers"},{label:"Google Bedrijfsprofiel", url:"https://www.google.com/business/"},{label:"Kifid (klachten)", url:"https://www.kifid.nl/"}],
  tags:["reviews","review","reputatie","google","google bedrijfsprofiel","beoordeling","sterren","klantervaring","qr-code","acm","omnibus","nepreviews","klanttevredenheid"],
  compliance:"Geen nepreviews en geen reviews van jezelf, collega's of familie. Vraag álle klanten, niet alleen tevreden klanten, en bied geen beloning voor een (positieve) review: dat is reclame, geen review. Vermeld op je website of en hoe je controleert dat reviews echt zijn (ACM, Omnibus-richtlijn). Noem in een reactie nooit klantgegevens of details van het advies, ook niet als de klant dat zelf doet (AVG, geheimhouding). Gebruik reviews in reclame alleen als ze echt, actueel en representatief zijn." },

{ id:"campagne-starters-2027", geenPS:true, title:"Kopen in 2027: wat verandert er voor starters?", short:"Starters 2027",
  summary:"Campagne voor koopstarters rond de nieuwe regels voor 2027: iets meer leenruimte, een hogere NHG-grens en een voorgestelde hogere grens voor de startersvrijstelling. Met mail, social post, nieuwsbriefblok, uitnodiging voor een startersavond en een checklist, en de nuances die het Nibud en de AFM verwachten.",
  waarom:["Per 1 januari 2027 gelden nieuwe leennormen. Volgens het Nibud kunnen bijna alle huishoudens iets meer lenen: bij een gelijk inkomen en een gelijke rente tot ongeveer € 10.000, en met een loonstijging van 3,7% ongeveer € 10.000 tot € 35.000. De NHG-grens gaat van € 470.000 naar € 500.000, en naar € 530.000 met energiebesparende maatregelen. Het kabinet stelt daarnaast voor om de woningwaardegrens van de startersvrijstelling te verhogen van € 555.000 naar € 615.000; dat voorstel moet nog door het parlement.",
    "Tegelijk waarschuwt het Nibud dat een koopwoning daarmee niet vanzelf dichterbij komt: een halve procentpunt hogere rente kan de extra ruimte al tenietdoen, en starters zonder eigen geld hebben het het moeilijkst. Starters zoeken daarom vooral eerlijke uitleg en een realistisch beeld. Precies daar kan een adviseur het verschil maken."],
  blokken:[["Wat verandert er in 2027",["Nieuwe leennormen: meestal iets meer leenruimte","NHG-grens € 500.000 (€ 530.000 met energiebesparende maatregelen)","Voorstel: startersvrijstelling tot € 615.000 (nog niet aangenomen)","Hogere DUO-rente: studieschuld telt zwaarder mee"]],["Wat blijft hetzelfde",["Lenen tot maximaal 100% van de woningwaarde","Kosten koper betaal je zelf","Rente en huizenprijzen bepalen of je echt meer kunt kopen","Eigen geld en buffer blijven belangrijk"]],["Wat de adviseur doet",["Realistische maximale hypotheek én verantwoorde maandlast","Studieschuld en lopende kredieten goed meenemen","Startersvrijstelling en NHG toetsen","Plan voor eigen geld: sparen, schenking, starterslening"]]],
  doelgroep:["Prospects en websitebezoekers die willen kopen","Kinderen van bestaande klanten (benader via de ouders, met hun toestemming)","Huurders onder je schade- of verzekeringsklanten","Starten in december en januari; opnieuw in het voorjaar"],
  watDoen:"Plaats de social post en het nieuwsbriefblok in december, stuur in januari de mail aan prospects en relaties en organiseer een startersavond. Gebruik de checklist als download of bijlage, en reken in het eerste gesprek zowel de maximale hypotheek als een maandlast door die bij het uitgavenpatroon past.",
  stappen:[["Content plaatsen","Social post en nieuwsbriefblok in december."],["Mail","In januari de mail aan prospects en relaties met kinderen in de startersleeftijd (alleen met toestemming)."],["Startersavond","Organiseer een (online) avond met uitleg en ruimte voor vragen."],["Eerste gesprek","Reken maximale hypotheek en een verantwoorde maandlast door; neem studieschuld en lopende kredieten mee."],["Opvolgen","Stuur na het gesprek de checklist en plan een vervolg zodra er een woning in beeld is."]],
  sjablonen:[
    {naam:"Mail: kopen in 2027", onderwerp:"Een huis kopen in 2027? Dit verandert er", tekst:`{aanhef},

Wilt u in 2027 een huis kopen? Per 1 januari veranderen een paar regels. Een kort overzicht:

## Iets meer leenruimte
Door de nieuwe leennormen kunnen de meeste mensen in 2027 iets meer lenen dan in 2026. Hoeveel precies, hangt af van uw inkomen en de rente. Let op: stijgt de rente, dan kan dat voordeel snel verdwijnen.

## Hogere NHG-grens
Met Nationale Hypotheek Garantie kunt u in 2027 lenen tot € 500.000, of € 530.000 als u energiebesparende maatregelen meefinanciert.

## Startersvrijstelling
Bent u tussen 18 en 35 jaar en koopt u voor het eerst een woning om zelf in te wonen? Dan betaalt u onder voorwaarden geen overdrachtsbelasting. Het kabinet wil de grens in 2027 verhogen naar € 615.000. Dat voorstel moet nog worden aangenomen.

## Meer lenen is niet altijd verstandig
Wij rekenen niet alleen uit hoeveel u maximaal kunt lenen, maar ook wat u comfortabel per maand kunt betalen. Ook een studieschuld en andere leningen nemen we mee.

Wilt u weten wat er voor u mogelijk is? Bel ons op {tel} of reageer op deze mail voor een vrijblijvend kennismakingsgesprek.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"Social post", onderwerp:"LinkedIn, Facebook of Instagram", tekst:`Een huis kopen in 2027? 🏠

✔ Nieuwe leennormen: meestal iets meer leenruimte
✔ NHG-grens naar € 500.000 (€ 530.000 met energiebesparende maatregelen)
✔ Voorstel: startersvrijstelling tot € 615.000 (nog niet definitief)

Maar: meer lenen betekent niet automatisch dat u meer kunt kopen. Rente, huizenprijzen en uw eigen uitgaven bepalen wat verstandig is.

Wij rekenen het eerlijk voor u door. Plan een kennismaking via {tel}.

#starters #huiskopen #hypotheek #2027`},
    {naam:"Nieuwsbriefblok", onderwerp:"Blok voor je nieuwsbrief", tekst:`## Starters: wat verandert er in 2027?
Per 1 januari 2027 gelden nieuwe leennormen. De meeste mensen kunnen iets meer lenen, de NHG-grens stijgt naar € 500.000 en het kabinet wil de startersvrijstelling verruimen tot € 615.000 (nog niet aangenomen). Het Nibud waarschuwt wel: als de rente of de huizenprijzen stijgen, komt een koopwoning niet vanzelf dichterbij. Kent u iemand die wil kopen? Wij denken graag mee: {tel}.`},
    {naam:"Uitnodiging startersavond", onderwerp:"Uitnodiging: startersavond ‘Kopen in 2027’", tekst:`{aanhef},

Wilt u een huis kopen, of kent u iemand die dat wil? Op [datum] om [tijd] organiseren wij een startersavond [locatie / online].

## Wat u leert
- Hoeveel u kunt lenen in 2027, en wat verstandig is
- Hoe NHG en de startersvrijstelling werken
- Hoe een studieschuld meetelt
- Hoe u zich voorbereidt op bezichtigen en bieden

Deelname is gratis. Aanmelden kan via {email} of {tel}. Neem gerust iemand mee.

Met vriendelijke groet,

{adviseur}
{kantoor}`},
    {naam:"Checklist voor de starter", onderwerp:"Bijlage of download", tekst:`## Checklist: klaar om te kopen?
- Werkgeversverklaring of loonstroomgegevens en recente salarisstroken
- Overzicht studieschuld uit Mijn DUO (schuld, rente en maandbedrag)
- Overzicht van andere leningen en abonnementen (zoals private lease)
- Eigen geld voor kosten koper: taxatie, notaris, advies en eventueel overdrachtsbelasting
- Een buffer voor onverwachte uitgaven
- Geldig identiteitsbewijs
- Eventueel een schenking of lening van ouders: leg die schriftelijk vast

Twijfelt u over iets? Bel ons op {tel}.`}],
  links:[{label:"Training: het Nibud en de leennormen", url:"#/item/training-basis-hypotheekmarkt?m=nibud"},{label:"Training: studieschuld", url:"#/item/training-basis-hypotheekmarkt?m=studieschuld"},{label:"Nibud: hogere hypotheek in 2027", url:"https://www.nibud.nl/nieuws/hogere-hypotheek-in-2027-maar-daarmee-koopwoning-nog-niet-dichterbij/"},{label:"Belastingdienst: startersvrijstelling", url:"https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/woning/overdrachtsbelasting/startersvrijstelling"},{label:"NHG", url:"https://www.nhg.nl/"}],
  tags:["starters","koopstarters","starter","huis kopen","2027","leennormen","leenruimte","nhg","startersvrijstelling","overdrachtsbelasting","studieschuld","startersavond","nibud","doorstromers"],
  compliance:"Presenteer meer leenruimte niet als voordeel of reden om meer te lenen: noem altijd de betaalbaarheid en het renterisico (AFM, zorgplicht; Nibud). De startersvrijstelling tot € 615.000 is een voorstel uit het Belastingplan 2027 en nog niet aangenomen: vermeld dat zolang het zo is, en pas de teksten aan na de stemming. Noem geen rente in deze teksten; doe je dat wel, dan gelden de verplichte standaardinformatie en een representatief voorbeeld. Benader kinderen van klanten alleen via de ouders en met toestemming (AVG)." },

{ id:"campagne-expats", geenPS:true, title:"Expats and international clients: mortgage advice in English", short:"Expats en Engelstalig",
  summary:"Engelstalige teksten voor expats en internationale klanten: een mail, social post, landingspaginatekst, documentenchecklist en uitleg over de nieuwe 27%-regeling. Gekoppeld aan Dossier vertalen, zodat je je adviesrapport in het Engels kunt meegeven.",
  waarom:["In Nederland werken en wonen veel internationale werknemers die een huis willen kopen. Ze zoeken een adviseur die het Nederlandse systeem in hun taal uitlegt: NHG, hypotheekrenteaftrek, kosten koper, de rol van de notaris. Veel kantoren hebben die informatie alleen in het Nederlands, terwijl Engelstalige content goed gevonden wordt.",
    "Voor 2027 is er een concrete aanleiding: de 30%-regeling wordt per 1 januari 2027 een 27%-regeling voor wie in 2024 of later is gestart. Wie vóór 2024 begon, houdt 30% tot het einde van de looptijd. Ook de salarisnorm gaat omhoog, naar € 50.436. Dat heeft gevolgen voor het netto-inkomen en dus voor de betaalbaarheid. Hoe geldverstrekkers de regeling in het toetsinkomen meenemen, verschilt per verstrekker."],
  blokken:[["Wat expats willen weten",["How much can I borrow, and what is affordable?","Do I need a residence permit or a permanent contract?","What does the 27% ruling mean for me?","What are the buying costs (kosten koper)?"]],["Wat jij levert",["Uitleg in begrijpelijk Engels","Adviesrapport met Engelse vertaling (Dossier vertalen)","Documentenchecklist in het Engels","Afspraak over de voertaal, vastgelegd in het dossier"]],["Let op",["De Nederlandse tekst van advies en offerte blijft leidend","Bij de notaris moet de klant de akte begrijpen: tolk of vertaling regelen","Acceptatiebeleid voor verblijfsstatus en buitenlands inkomen verschilt per geldverstrekker","Niet selecteren op nationaliteit"]]],
  doelgroep:["Klanten en prospects die zelf hebben aangegeven liever in het Engels te communiceren","Werknemers van internationale bedrijven in je regio (via HR of relocation-bureaus)","Bestaande klanten met een internationale partner","Niet selecteren op nationaliteit of afkomst, wel op opgegeven taalvoorkeur"],
  watDoen:"Zet de landingspaginatekst op je website, deel de social post en stuur de mail aan relaties en partners zoals HR-afdelingen en relocation-bureaus. Lever na het advies een Engelse vertaling van het rapport mee met Dossier vertalen.",
  stappen:[["Website","Plaats de Engelse landingspaginatekst en vermeld dat je in het Engels adviseert."],["Partners","Stuur de mail aan HR-afdelingen, relocation-bureaus en makelaars met internationale klanten (let op het provisieverbod bij doorverwijzen)."],["Gesprek","Leg vast in welke taal je communiceert en controleer dat de klant de informatie begrijpt."],["Rapport","Vertaal het adviesrapport met Dossier vertalen en laat de vertaling controleren."],["Notaris","Stem met de notaris af of een tolk of een Engelse vertaling van de akte nodig is."]],
  sjablonen:[
    {naam:"Mail (English): buying a home in the Netherlands", onderwerp:"Buying a home in the Netherlands? We can help, in English", tekst:`Dear [name],

Buying a home in the Netherlands can be confusing: mortgage rules, the National Mortgage Guarantee (NHG), tax relief and the role of the civil-law notary all work differently than in many other countries.

## What changes in 2027
- The 30% ruling becomes a 27% ruling for employees who started in 2024 or later. If you started before 2024, you keep 30% until the end of your term.
- The NHG limit rises to € 500,000 (€ 530,000 with energy-saving measures).
- New lending standards: most households can borrow slightly more, depending on income and interest rates.

## How we help
We explain every step in English, calculate what you can borrow and what is affordable for you, and give you an English translation of our advice report.

Would you like to know your options? Call us at {tel} or reply to this e-mail.

Kind regards,

{adviseur}
{kantoor}`},
    {naam:"Social post (English)", onderwerp:"LinkedIn", tekst:`Thinking about buying a home in the Netherlands? 🇳🇱🏠

From 2027:
✔ The 30% ruling becomes 27% for those who started in 2024 or later
✔ NHG limit up to € 500,000 (€ 530,000 with energy-saving measures)
✔ New lending standards

We explain the Dutch mortgage system in plain English, from the first calculation to the notary. Get in touch: {tel}

#expats #mortgage #Netherlands #housing`},
    {naam:"Landing page text (English)", onderwerp:"Tekst voor je website", tekst:`## Mortgage advice in English
Buying a home in the Netherlands as an international employee? We guide you through every step, in English.

## How it works
1. Introduction: we discuss your situation, your plans and your income, including the 30% or 27% ruling.
2. Calculation: we calculate how much you can borrow and, more importantly, what is affordable for you.
3. Advice: you receive our advice report, with an English translation.
4. Purchase: we arrange the mortgage and work with the notary so that you understand the deed.

## Good to know
- Lenders have different rules for residence permits, temporary contracts and income from abroad.
- Buying costs (such as valuation, notary and advice fees) are usually not included in the mortgage.
- The Dutch version of official documents is legally binding; translations are for your understanding.

Contact {kantoor}: {tel} · {email}`},
    {naam:"Document checklist (English)", onderwerp:"Bijlage of download", tekst:`## Documents checklist
- Valid passport or ID card, and your residence permit (if applicable)
- BSN (citizen service number)
- Employer's statement (werkgeversverklaring) and recent payslips
- Employment contract, including the 30% / 27% ruling decision (if applicable)
- Bank statements showing your savings for the buying costs
- Overview of other loans, including loans abroad
- If you have a partner: the same documents for your partner

Questions? Call {tel}.`},
    {naam:"Mail aan HR of relocation-bureau", onderwerp:"Hypotheekadvies in het Engels voor uw internationale medewerkers", tekst:`{aanhef},

Veel internationale medewerkers willen na verloop van tijd een huis kopen in Nederland. Wij helpen hen daarbij in het Engels: van de eerste berekening tot de notaris, met een Engelse vertaling van het adviesrapport.

Per 1 januari 2027 verandert de 30%-regeling in een 27%-regeling voor wie in 2024 of later is gestart. Dat roept vragen op over de betaalbaarheid van een woning. Wij geven graag een (online) informatiesessie voor uw medewerkers.

Mogen we daarover contact opnemen? U bereikt ons op {tel}.

Met vriendelijke groet,

{adviseur}
{kantoor}`}],
  links:[{label:"Dossier vertalen: adviesrapport naar het Engels", url:"#/item/dossier-vertalen"},{label:"Ondernemersplein: 30%-regeling wordt 27%", url:"https://ondernemersplein.overheid.nl/vergoeding-30-procent-regeling-expats-wordt-27-procent"},{label:"Business.gov.nl: 30 percent ruling down to 27 percent", url:"https://business.gov.nl/amendments/30-percent-ruling-compensation-down-to-27-percent/"},{label:"Rijksoverheid: belastingvoordeel buitenlandse werknemers", url:"https://www.rijksoverheid.nl/onderwerpen/inkomstenbelasting/belastingvoordeel-buitenlandse-werknemers"},{label:"NHG", url:"https://www.nhg.nl/"}],
  tags:["expats","expat","english","engels","engelstalig","international","internationale klanten","30%-regeling","27%-regeling","30% ruling","expatregeling","kennismigrant","relocation","vertalen","dossier vertalen"],
  compliance:"Spreek met de klant af in welke taal je communiceert en leg dat vast; de klant moet de informatie, het advies en de offerte begrijpen (zorgplicht). De Nederlandse tekst van advies, offerte en akte blijft juridisch leidend: vermeld dat bij een vertaling en laat vertalingen controleren. Bij de notaris moet de klant de akte begrijpen; stem af of een tolk nodig is. Selecteer en benader niet op nationaliteit of afkomst (AVG, gelijke behandeling), alleen op opgegeven taalvoorkeur. Een vergoeding aan HR, relocation-bureaus of makelaars voor het aanbrengen van klanten kan onder het provisieverbod vallen: laat dat toetsen. Hoe de 27%-regeling meetelt in het toetsinkomen verschilt per geldverstrekker." }
];
CAMP3.forEach(c => { CAMP.push(c); ITEMS.push({ id:c.id, cat:"campagnes", kind:"campagne", model:"gratis", title:"Campagne: "+c.title, by:"Blinqx V&H",
  summary:c.summary, channels:["Eigen e-mail","Social","Eigen website","Word"], tags:["campagne",...c.tags], data:c }); });
