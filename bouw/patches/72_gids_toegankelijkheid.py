R='/home/user/finmarketing/bouw/'
def patch(fn, reps):
    s=open(R+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:60],s.count(a)); s=s.replace(a,b)
    open(R+fn,'w',encoding='utf-8').write(s)

# renderer: sjabloon-blok en bronnenlijst
patch('seo.js', [
 ('''+ `${s.gidsen ? gidsTegels(s.gidsen) : ""}''',
  '''+ `${s.sjabloon ? `<pre style="white-space:pre-wrap;background:#f6f8fb;border:1px solid var(--line);padding:14px;font:inherit;font-size:.92rem">${esc(s.sjabloon.join("\\n"))}</pre>` : ""}${s.gidsen ? gidsTegels(s.gidsen) : ""}'''),
 ('''      + `<div class="card"><h2>Meer gidsen</h2>''',
  '''      + (g.bronnen ? `<div class="card"><h2>Bronnen</h2><ul>${g.bronnen.map(b => `<li><a href="${esc(b.u)}" rel="noopener">${esc(b.t)}</a></li>`).join("")}</ul></div>` : "")
      + `<div class="card"><h2>Meer gidsen</h2>'''),
])

GIDS = r'''{
  slug: "toegankelijkheidsverklaring-advieskantoor",
  kicker: "Gids",
  titel: "Toegankelijkheidsverklaring voor het advieskantoor: wat moet erin? | Marketingbieb.nl",
  desc: "Moet je als hypotheek- of verzekeringsadviseur een toegankelijkheidsverklaring op je website zetten? Wat de European Accessibility Act vraagt, wat erin moet en een sjabloon.",
  h1: "Toegankelijkheidsverklaring voor het advieskantoor",
  lead: "Een toegankelijkheidsverklaring is een openbare pagina waarin je laat zien in hoeverre je website of online dienst bruikbaar is voor mensen met een beperking, wat nog niet goed werkt en hoe iemand toch geholpen wordt. Sinds 28 juni 2025 geldt de European Accessibility Act (EAA) ook voor een deel van de financiële dienstverlening aan consumenten, onder toezicht van de AFM. Of jouw kantoor eronder valt, hangt af van je diensten en je omvang. Deze gids helpt je dat te bepalen en geeft een sjabloon.",
  over: ["Digitale toegankelijkheid", "European Accessibility Act", "WCAG", "Toegankelijkheidsverklaring", "Financieel advies"],
  kort: [
    "De EAA geldt sinds 28 juni 2025 voor bankdiensten aan consumenten (waaronder kredietovereenkomsten) en voor financiële e-commerce, zoals online advies- en bemiddelingsdiensten. De AFM houdt toezicht.",
    "Micro-ondernemingen (minder dan 10 medewerkers én een jaaromzet of balanstotaal van maximaal € 2 miljoen) zijn vrijgesteld voor diensten. De AFM moedigt ook hen aan om toegankelijk te werken.",
    "Val je eronder, dan moet je een toegankelijkheidsverklaring publiceren: wat je dienst is, hoe die werkt en hoe die aan de toegankelijkheidseisen voldoet. Houd haar actueel.",
    "De technische norm is EN 301 549, die voor websites aansluit op WCAG (niveau A en AA).",
    "Ook als je niet verplicht bent, is een toegankelijke site en een eerlijke verklaring klantvriendelijk en goed voor je vindbaarheid."
  ],
  secties: [
    { h: "Wat is een toegankelijkheidsverklaring?",
      p: ["Een toegankelijkheidsverklaring is een pagina op je website waarin je verantwoording aflegt over de digitale toegankelijkheid van je site, app of online dienst. Een bezoeker met bijvoorbeeld een visuele, auditieve of motorische beperking ziet daarin direct of de dienst voor hem of haar bruikbaar is, welke onderdelen nog niet goed werken en waar hij of zij terechtkan voor hulp of een alternatief.",
          "De verklaring is geen technische checklist, maar een document waarvoor de directie verantwoordelijk is. Ze laat zien dat je toegankelijkheid serieus neemt en wat je eraan doet."] },
    { h: "Ben je als advieskantoor verplicht?",
      p: ["Voor de overheid is een toegankelijkheidsverklaring al langer verplicht. Voor bedrijven geldt sinds 28 juni 2025 de European Accessibility Act, in Nederland ingevoerd via onder meer de Wft en de Wet handhaving consumentenbescherming. Voor financiële diensten is de AFM de toezichthouder. Loop deze vragen langs:"],
      ul: ["**Lever je diensten aan consumenten?** Diensten aan bedrijven (B2B) vallen buiten de EAA. Let op: een zzp'er die als consument een product afneemt, telt wel mee.",
           "**Gaat het om een dienst die onder de EAA valt?** Volgens de AFM zijn dat bankdiensten aan consumenten, zoals kredietovereenkomsten, betaaldiensten en beleggingsdiensten, en financiële e-commerce: diensten die je op afstand en digitaal aanbiedt om een consumentenovereenkomst te sluiten, zoals online advies- en bemiddelingsdiensten en online verzekeren.",
           "**Ben je een micro-onderneming?** Met minder dan 10 medewerkers én een jaaromzet of balanstotaal van maximaal € 2 miljoen ben je voor diensten vrijgesteld. Beide grenzen moeten gelden.",
           "**Twijfel je?** Leg je afweging vast en vraag het na bij je compliance officer, je brancheorganisatie of de AFM. De AFM noemt niet elke vorm van advies en bemiddeling afzonderlijk; of jouw dienstverlening eronder valt, hangt af van hoe je die aanbiedt."] },
    { h: "Wat moet erin staan?",
      p: ["Voor bedrijven onder de EAA schrijft de wet geen vast format voor, maar wel de inhoud: een algemene beschrijving van de dienst, uitleg over hoe de dienst werkt en hoe die voldoet aan de toegankelijkheidseisen. Het model dat de overheid gebruikt, is een goed voorbeeld voor de opbouw:"],
      ul: ["**Wat de verklaring dekt**: welke website, app of online dienst, en de datum.",
           "**De status**: voldoet de dienst volledig, gedeeltelijk, of zijn de eerste maatregelen genomen? De overheid werkt met statussen A tot en met E.",
           "**Onderbouwing**: het onderzoek waarop de verklaring is gebaseerd, zoals een audit door een onafhankelijke partij of een zorgvuldige zelfevaluatie, met datum.",
           "**Wat nog niet toegankelijk is**: een eerlijke lijst van knelpunten, de reden en wanneer ze worden opgelost. Een beroep op 'onevenredige last' kan alleen op legitieme gronden; gebrek aan tijd of kennis telt volgens de AFM niet.",
           "**Alternatieven**: hoe iemand de informatie of dienst toch kan krijgen, bijvoorbeeld telefonisch, per e-mail of in een gesprek.",
           "**Contact en klachten**: hoe iemand een probleem meldt, binnen welke termijn je reageert en waar iemand terechtkan als het niet wordt opgelost."] },
    { h: "Eisen aan je website en klantinformatie",
      p: ["De technische norm onder de EAA is EN 301 549. Voor websites en apps sluit die aan op de WCAG-richtlijnen, niveau A en AA. Werk je je site toch bij, neem dan WCAG 2.2 als uitgangspunt."],
      ul: ["Informatie over de dienst moet via meer dan één zintuig beschikbaar zijn, bijvoorbeeld tekst die ook door een schermlezer wordt voorgelezen.",
           "Bij bankdiensten moet de tekst begrijpelijk zijn, maximaal op taalniveau B2. Voor klantcommunicatie is B1 aan te raden.",
           "Ook pdf's, zoals een dienstverleningsdocument of offerte die als duurzame drager dient, moeten toegankelijk zijn.",
           "Formulieren, rekentools en ingesloten widgets op je site horen er ook bij. Vraag je leveranciers hoe toegankelijk hun onderdelen zijn.",
           "De verklaring zelf moet toegankelijk zijn: een gewone HTML-pagina, geen gescande pdf."],
      items: ["insluitcodes", "training-seo-geo"] },
    { h: "Veelgemaakte fouten",
      ul: ["**Verstopt**: de link hoort in de footer van elke pagina, naast de privacyverklaring en de klachtenregeling.",
           "**Verouderd**: werk de verklaring bij na elke grote wijziging van je site en minstens één keer per jaar.",
           "**Te mooi**: 'onze website is volledig toegankelijk' zonder onderzoek is een claim die je niet kunt onderbouwen. Wees eerlijk over knelpunten.",
           "**Geen alternatief**: noem altijd een manier om toch geholpen te worden.",
           "**Alleen tekst, geen actie**: koppel de verklaring aan een plan om knelpunten op te lossen."] },
    { h: "Zo pak je het aan in vijf stappen",
      ul: ["**1. Bepaal of de EAA voor je geldt** met de vragen hierboven en leg je afweging vast.",
           "**2. Laat je site onderzoeken** op WCAG niveau A en AA, door een specialist of met een gedegen zelfevaluatie.",
           "**3. Los de grootste knelpunten op**: contrast, alt-teksten bij afbeeldingen, bediening met het toetsenbord, labels bij formuliervelden, toegankelijke pdf's.",
           "**4. Schrijf de verklaring** met het sjabloon hieronder en zet de link in de footer.",
           "**5. Plan een jaarlijkse controle** en werk de verklaring bij."] },
    { h: "Sjabloon toegankelijkheidsverklaring",
      p: ["Gebruik dit sjabloon als opzet. Vul de velden tussen [haken] in en laat de tekst controleren door je compliance officer. Overheidsorganisaties gebruiken de officiële invulassistent van Logius."],
      sjabloon: [
        "Toegankelijkheidsverklaring [kantoornaam]",
        "",
        "[Kantoornaam] wil dat iedereen onze website en online diensten kan gebruiken, ook mensen met een beperking. In deze verklaring lees je hoe toegankelijk [website-adres] is, wat nog niet goed werkt en hoe we je toch kunnen helpen.",
        "",
        "Waar gaat deze verklaring over?",
        "Deze verklaring geldt voor [website-adres] en [eventuele app, klantportaal of online dienst]. Via deze kanalen [korte beschrijving van de dienst, bijvoorbeeld: informeren we over hypotheek- en verzekeringsadvies, kun je een afspraak maken en documenten aanleveren].",
        "",
        "Hoe werkt de dienst?",
        "[Korte uitleg in eenvoudige woorden: wat de klant online kan doen, welke stappen er zijn en wat er daarna gebeurt.]",
        "",
        "Status",
        "[Kies: Onze website voldoet volledig / gedeeltelijk aan de toegankelijkheidseisen (WCAG 2.1 niveau A en AA, EN 301 549). / We hebben de eerste maatregelen genomen om onze website toegankelijk te maken.]",
        "",
        "Onderbouwing",
        "Deze verklaring is gebaseerd op een onderzoek door [naam onderzoeker of: een eigen evaluatie] op [datum]. [Link naar het rapport, als je dat openbaar maakt.]",
        "",
        "Wat nog niet toegankelijk is",
        "- [Onderdeel, bijvoorbeeld: sommige pdf-documenten zijn nog niet geschikt voor schermlezers.] We lossen dit op vóór [datum].",
        "- [Onderdeel] Reden: [reden]. Gepland: [datum].",
        "",
        "Toch hulp nodig?",
        "Lukt iets niet via de website? Bel ons op [telefoonnummer kantoor] of mail naar [e-mailadres kantoor]. We helpen je dan op een andere manier, bijvoorbeeld telefonisch of in een persoonlijk gesprek.",
        "",
        "Probleem melden",
        "Loop je tegen een probleem aan? Meld het via [e-mailadres of formulier]. We reageren binnen [aantal] werkdagen en laten je weten wat we eraan doen.",
        "",
        "Niet tevreden?",
        "Ben je niet tevreden over hoe we je melding hebben afgehandeld, dan kun je een klacht indienen via onze klachtenregeling [link]. Je kunt een melding over de toegankelijkheid van financiële diensten ook doen bij de Autoriteit Financiële Markten (AFM).",
        "",
        "Deze verklaring is opgesteld op [datum] en voor het laatst bijgewerkt op [datum]."
      ] },
    { h: "Wat levert het je op?",
      p: ["Een toegankelijke website is niet alleen een plicht. Veel mensen hebben een visuele, auditieve, motorische of cognitieve beperking, en je klanten worden ouder. Een site met duidelijke koppen, goede contrasten, beschreven afbeeldingen en eenvoudige taal werkt voor iedereen beter. Zoekmachines en AI-assistenten lezen zo'n site ook makkelijker, wat helpt bij je vindbaarheid."],
      items: ["checklist-publicatie", "klanttekst-52"] }
  ],
  faq: [
    { q: "Moet een hypotheekadviseur een toegankelijkheidsverklaring hebben?", a: "Dat hangt af van je dienstverlening en je omvang. Sinds 28 juni 2025 geldt de European Accessibility Act voor bankdiensten aan consumenten en financiële e-commerce, zoals online advies- en bemiddelingsdiensten. Micro-ondernemingen met minder dan 10 medewerkers én een jaaromzet of balanstotaal van maximaal € 2 miljoen zijn voor diensten vrijgesteld. Leg je afweging vast en vraag bij twijfel je compliance officer of de AFM." },
    { q: "Wat moet er in een toegankelijkheidsverklaring staan?", a: "Een beschrijving van de dienst, hoe die werkt en in hoeverre die voldoet aan de toegankelijkheidseisen, het onderzoek waarop dat is gebaseerd, de onderdelen die nog niet toegankelijk zijn met een planning, een alternatief om toch geholpen te worden en hoe iemand een probleem of klacht meldt." },
    { q: "Welke norm geldt voor de toegankelijkheid van een website?", a: "Onder de European Accessibility Act is EN 301 549 de technische norm. Voor websites en apps sluit die aan op de WCAG-richtlijnen, niveau A en AA. Wie de site toch aanpast, kan het beste WCAG 2.2 als uitgangspunt nemen." },
    { q: "Wie houdt toezicht op de toegankelijkheid van financiële diensten?", a: "De Autoriteit Financiële Markten (AFM) is de toezichthouder voor bankdiensten en financiële e-commercediensten onder de European Accessibility Act. Consumenten kunnen bij de AFM een melding doen." },
    { q: "Waar zet ik de toegankelijkheidsverklaring op mijn website?", a: "Op een eigen HTML-pagina, met een link in de footer van elke pagina, naast de privacyverklaring en de klachtenregeling. Werk de verklaring minstens één keer per jaar bij." }
  ],
  bronnen: [
    { t: "AFM: Toegankelijkheid van (digitale) financiële diensten", u: "https://www.afm.nl/en/sector/themas/dienstverlening-aan-consumenten/toegankelijkheid" },
    { t: "Richtlijn (EU) 2019/882 (European Accessibility Act)", u: "https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32019L0882" },
    { t: "Toegankelijkheidsverklaring.nl (register en invulassistent voor de overheid)", u: "https://www.toegankelijkheidsverklaring.nl/" },
    { t: "Logius: invulassistent toegankelijkheidsverklaring", u: "https://www.logius.nl/actueel/invulassistent-helpt-bij-opstellen-toegankelijkheidsverklaring" }
  ]
},
{
  slug: "marketing-voor-financieel-adviseurs",'''

patch('gidsen.js', [
 ('''{
  slug: "marketing-voor-financieel-adviseurs",''', GIDS),
 ('''gidsen: ["marketing-voor-de-hypotheekadviseur", "marketing-voor-de-assurantieadviseur", "marketing-voor-het-hypotheekkantoor", "marketing-voor-assurantiekantoor"] },''',
  '''gidsen: ["marketing-voor-de-hypotheekadviseur", "marketing-voor-de-assurantieadviseur", "marketing-voor-het-hypotheekkantoor", "marketing-voor-assurantiekantoor", "toegankelijkheidsverklaring-advieskantoor"] },'''),
])
print('ok')
