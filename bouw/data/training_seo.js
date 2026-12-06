/* ============ Training SEO en GEO voor advieskantoren. Peildatum december 2026. ============ */
const OPL_SEO_MODULES = [
{ id:"welkom", titel:"Welkom: waarom vindbaarheid nu verandert", min:10,
  doelen:["uitleggen wat SEO en GEO zijn","benoemen waarom vindbaarheid voor een advieskantoor geld oplevert","de opbouw van de training kennen"],
  html:`<p>Bijna elke klantreis begint met een zoekvraag: ‘hypotheekadviseur Utrecht’, ‘rentevaste periode loopt af wat nu’, ‘is mijn zonnepaneel verzekerd’. Lange tijd betekende vindbaarheid vooral: hoog in Google staan. Dat verandert. Steeds meer mensen krijgen hun antwoord direct in een AI-samenvatting in Google, of stellen de vraag aan ChatGPT, Copilot, Gemini of Perplexity. Die geven een antwoord en noemen soms een paar bronnen of bedrijven.</p>
<div class="opl-grid">
<div><b>SEO</b>Search Engine Optimization: je website zo inrichten dat zoekmachines hem begrijpen, vertrouwen en hoog tonen.</div>
<div><b>Lokale SEO</b>Gevonden worden in de kaart en de lokale resultaten, vooral via Google Bedrijfsprofiel en reviews.</div>
<div><b>GEO</b>Generative Engine Optimization: zorgen dat AI-assistenten jouw kantoor en jouw content kennen, begrijpen en noemen.</div>
</div>
<h3>Waarom dit geld oplevert</h3>
<p>Een bezoeker die zelf zoekt, heeft een concrete vraag en vaak haast: zijn rentevaste periode loopt af, of hij heeft een bod gedaan. Dat zijn de meest waardevolle contacten die een kantoor kan krijgen. Ze kosten geen advertentiebudget per klik, maar wel aandacht voor je website.</p>
<div class="vb"><b>Rekenvoorbeeld:</b> 600 bezoekers per maand uit Google, 2% vraagt een gesprek aan = 12 gesprekken. Als een op de drie klant wordt bij een gemiddelde adviesvergoeding van € 3.000, is dat € 12.000 per maand. Een verbetering van 600 naar 900 bezoekers is dan € 6.000 per maand extra. Pas de getallen aan op je eigen kantoor.</div>
<h3>Opbouw</h3>
<ol class="flow"><li>Hoe zoekmachines werken</li><li>Lokale vindbaarheid en Google Bedrijfsprofiel</li><li>Content en E-E-A-T</li><li>Techniek</li><li>Gestructureerde gegevens</li><li>GEO: gevonden worden in AI-antwoorden</li><li>Meten</li><li>Compliance voor online content</li><li>Actieplan</li></ol>
<div class="afm"><b>Let op:</b> zoekmachines en AI-diensten veranderen voortdurend. Deze training geeft de stand van zaken in december 2026 en algemene principes; er zijn geen garanties op posities of vermeldingen.</div>` },

{ id:"zoekmachines", titel:"Hoe zoekmachines werken", min:20,
  doelen:["crawlen, indexeren en rangschikken uitleggen","zoekintentie herkennen","weten waarom ‘YMYL’ voor financiële sites zwaarder weegt"],
  html:`<h3>Drie stappen</h3>
<ol class="flow"><li><b>Crawlen:</b> de zoekmachine volgt links en ontdekt pagina's.</li><li><b>Indexeren:</b> de inhoud wordt opgeslagen en begrepen: waar gaat de pagina over, voor wie, waar?</li><li><b>Rangschikken:</b> bij een zoekvraag kiest de zoekmachine de pagina's die het beste antwoord geven, op basis van honderden signalen.</li></ol>
<h3>Zoekintentie</h3>
<div class="tabel"><table><tr><th>Intentie</th><th>Voorbeeld</th><th>Welke pagina</th></tr>
<tr><td>Informatief</td><td>wat is nhg</td><td>Uitlegartikel</td></tr>
<tr><td>Vergelijkend</td><td>hypotheekadviseur of bank</td><td>Pagina over je werkwijze en kosten</td></tr>
<tr><td>Lokaal / transactioneel</td><td>hypotheekadviseur amersfoort</td><td>Dienstenpagina met plaats, Google Bedrijfsprofiel</td></tr>
<tr><td>Navigatie</td><td>[kantoornaam] contact</td><td>Contactpagina</td></tr></table></div>
<h3>YMYL: extra strenge maatstaf</h3>
<p>Google noemt onderwerpen die iemands geld, gezondheid of veiligheid kunnen raken ‘Your Money or Your Life’ (YMYL). Hypotheken, verzekeringen en pensioen horen daarbij. Voor zulke pagina's weegt betrouwbaarheid extra zwaar: wie heeft het geschreven, klopt het, is het actueel?</p>
<div class="hint">Veelgemaakte fout: één pagina ‘Diensten’ met alles erop. Een zoekmachine kan die pagina niet goed koppelen aan specifieke vragen. Maak per hoofddienst een eigen pagina.</div>`,
  begrippen:[["Crawlen","Het ontdekken van pagina's door links te volgen.","https://developers.google.com/search/docs/fundamentals/how-search-works"],["Indexeren","Het opslaan en begrijpen van pagina's.","https://developers.google.com/search/docs/fundamentals/how-search-works"],["YMYL","Your Money or Your Life: onderwerpen waarbij fouten mensen financieel of anders kunnen schaden.","https://developers.google.com/search/docs/fundamentals/creating-helpful-content"]],
  bronnen:[["Google Search Central: zo werkt Google Zoeken","https://developers.google.com/search/docs/fundamentals/how-search-works"],["Google: SEO-startersgids","https://developers.google.com/search/docs/fundamentals/seo-starter-guide"]],
  check:{ v:"Waarom wegen betrouwbaarheidssignalen extra zwaar bij een hypotheeksite?", o:["Omdat hypotheeksites meer bezoekers hebben","Omdat financiële onderwerpen vallen onder YMYL: fouten kunnen mensen schaden","Omdat de AFM Google controleert","Dat doen ze niet"], g:1, u:"Financiële onderwerpen vallen onder YMYL; Google legt daar een hogere lat voor betrouwbaarheid." } },

{ id:"lokaal", titel:"Lokale vindbaarheid en Google Bedrijfsprofiel", min:20,
  doelen:["de drie lokale rankingfactoren noemen","een Google Bedrijfsprofiel goed inrichten","NAP-consistentie uitleggen"],
  html:`<p>Bij zoekvragen met een plaats, of met ‘in de buurt’, toont Google een kaart met drie bedrijven (het ‘local pack’). Google noemt zelf drie factoren:</p>
<div class="opl-grid"><div><b>Relevantie</b>Past je profiel bij de zoekvraag? Categorie, diensten, omschrijving.</div><div><b>Afstand</b>Hoe ver ben je van de zoeker of de genoemde plaats?</div><div><b>Bekendheid</b>Hoe bekend en gewaardeerd ben je? Reviews, links, vermeldingen, je website.</div></div>
<h3>Checklist Google Bedrijfsprofiel</h3>
<ul><li>Juiste hoofdcategorie (bijvoorbeeld Hypotheekadviseur) en aanvullende categorieën</li><li>Naam zoals op gevel en in KvK, zonder extra zoekwoorden</li><li>Adres of servicegebied, openingstijden, telefoon, website met UTM-code</li><li>Diensten, omschrijving, foto's</li><li>Elke maand een of twee posts</li><li>Reviews actief vragen en allemaal beantwoorden</li></ul>
<h3>NAP-consistentie</h3>
<p>NAP staat voor Name, Address, Phone. Zorg dat naam, adres en telefoonnummer overal hetzelfde zijn: website, Bedrijfsprofiel, KvK, AFM-register, branchesites, Facebook, LinkedIn. Verschillen maken het voor zoekmachines (en AI) lastiger om te zien dat het om hetzelfde bedrijf gaat.</p>
<div class="vb"><b>Praktijk:</b> een kantoor verhuisde en paste website en Bedrijfsprofiel aan, maar niet de vermeldingen op vijf andere sites. Klanten belden het oude nummer en de AI-assistent noemde het oude adres. Maak bij een verhuizing een lijst van alle vermeldingen.</div>
<p>De volledige stap-voor-stap uitleg staat in de campagne <a href="#/item/campagne-google-bedrijfsprofiel">Google Bedrijfsprofiel</a>; reviews vragen staat in de <a href="#/item/campagne-reviews">reviewcampagne</a>.</p>`,
  begrippen:[["Local pack","Het kaartblok met drie bedrijven in de zoekresultaten.","https://support.google.com/business/answer/7091"],["NAP","Name, Address, Phone: bedrijfsgegevens die overal gelijk moeten zijn."]],
  bronnen:[["Google: tips om je lokale positie te verbeteren","https://support.google.com/business/answer/7091"],["Google Bedrijfsprofiel","https://www.google.com/business/"]],
  check:{ v:"Welke drie factoren noemt Google voor lokale resultaten?", o:["Prijs, snelheid, leeftijd","Relevantie, afstand en bekendheid","Aantal pagina's, zoekwoorden, advertenties","Alleen het aantal reviews"], g:1, u:"Google noemt relevantie, afstand en bekendheid (prominence)." } },

{ id:"content", titel:"Content en E-E-A-T", min:25,
  doelen:["E-E-A-T uitleggen","een goede dienstpagina en een goed uitlegartikel opbouwen","betrouwbaarheidssignalen op je site zetten"],
  html:`<h3>E-E-A-T</h3>
<div class="opl-grid"><div><b>Experience</b>Ervaring: laat zien dat je het in de praktijk doet (cases, voorbeelden).</div><div><b>Expertise</b>Deskundigheid: wie schrijft het, welke diploma's en registraties?</div><div><b>Authoritativeness</b>Gezag: wordt je genoemd en gelinkt door anderen?</div><div><b>Trust</b>Betrouwbaarheid: de belangrijkste. Juist, actueel, transparant over wie je bent en wat het kost.</div></div>
<h3>Betrouwbaarheidssignalen voor een advieskantoor</h3>
<ul><li>Over ons met echte namen, foto's en vakbekwaamheid</li><li>AFM-vergunningnummer, KvK-nummer, aansluiting Kifid</li><li>Dienstverleningsdocument en heldere kosten</li><li>Auteur en datum bij artikelen (‘bijgewerkt op’)</li><li>Bronnen bij cijfers en regels</li><li>Reviews met link naar de bron</li></ul>
<h3>Opbouw van een dienstpagina</h3>
<ol class="flow"><li>Kop met dienst en plaats: ‘Hypotheekadvies in Zwolle’</li><li>Voor wie en welk probleem je oplost</li><li>Hoe het werkt, in stappen</li><li>Wat het kost</li><li>Veelgestelde vragen</li><li>Een duidelijke knop: afspraak maken</li></ol>
<h3>Uitlegartikelen</h3>
<p>Schrijf over de vragen die klanten echt stellen. Begin met een kort, direct antwoord in twee of drie zinnen en werk het daarna uit. Dat helpt lezers, zoekmachines én AI-assistenten (zie module GEO).</p>
<div class="hint">AI-teksten: je mag AI gebruiken om te schrijven, maar Google beoordeelt de kwaliteit en het nut, niet hoe de tekst gemaakt is. Massaal teksten genereren zonder toegevoegde waarde werkt niet, en bij financiële onderwerpen is elke fout een risico. Laat elke tekst inhoudelijk controleren door een adviseur.</div>`,
  begrippen:[["E-E-A-T","Experience, Expertise, Authoritativeness, Trust: kwaliteitsbegrippen uit de richtlijnen van Google.","https://developers.google.com/search/docs/fundamentals/creating-helpful-content"],["Helpful content","Content die primair gemaakt is om mensen te helpen, niet om zoekmachines te manipuleren.","https://developers.google.com/search/docs/fundamentals/creating-helpful-content"]],
  bronnen:[["Google: nuttige, betrouwbare content maken","https://developers.google.com/search/docs/fundamentals/creating-helpful-content"],["Google: AI-gegenereerde content","https://developers.google.com/search/docs/fundamentals/using-gen-ai-content"]],
  check:{ v:"Welke van de vier E-E-A-T-begrippen noemt Google het belangrijkst?", o:["Experience","Expertise","Authoritativeness","Trust"], g:3, u:"Google noemt Trust (betrouwbaarheid) het belangrijkste onderdeel." } },

{ id:"techniek", titel:"Technische basis", min:20,
  doelen:["de belangrijkste technische onderdelen benoemen","Core Web Vitals uitleggen","Google Search Console gebruiken"],
  html:`<div class="tabel"><table><tr><th>Onderdeel</th><th>Wat</th><th>Check</th></tr>
<tr><td>Mobiel</td><td>Google kijkt vooral naar de mobiele versie</td><td>Open je site op je telefoon</td></tr>
<tr><td>HTTPS</td><td>Beveiligde verbinding</td><td>Slotje in de browser</td></tr>
<tr><td>Snelheid</td><td>Core Web Vitals: LCP (laden), INP (reageren), CLS (verspringen)</td><td>PageSpeed Insights</td></tr>
<tr><td>Titel en beschrijving</td><td>Unieke title en meta description per pagina</td><td>Search Console</td></tr>
<tr><td>Structuur</td><td>Eén H1 per pagina, logische koppen, interne links</td><td>Handmatig</td></tr>
<tr><td>Sitemap en robots.txt</td><td>Helpen bij crawlen, sluiten ongewenste delen uit</td><td>/sitemap.xml en /robots.txt</td></tr>
<tr><td>Canonical</td><td>Geeft de hoofdversie van dubbele pagina's aan</td><td>Broncode</td></tr></table></div>
<h3>Rekentools en iframes</h3>
<p>Een rekentool in een iframe is voor de bezoeker nuttig, maar de inhoud telt meestal mee voor de site waar de tool staat, niet voor jouw pagina. Zet daarom altijd uitleg in gewone tekst om de tool heen: wat rekent hij uit, voor wie, wat zijn de aannames.</p>
<h3>Google Search Console</h3>
<p>Gratis en onmisbaar. Je ziet op welke zoekvragen je wordt getoond, hoe vaak erop geklikt wordt, welke pagina's in de index staan en welke fouten er zijn. Meld je sitemap aan. Doe hetzelfde in Bing Webmaster Tools: Bing levert ook zoekresultaten aan andere diensten, waaronder AI-assistenten.</p>`,
  begrippen:[["Core Web Vitals","Drie meetwaarden voor gebruikservaring: LCP, INP en CLS.","https://developers.google.com/search/docs/appearance/core-web-vitals"],["Canonical","Aanwijzing welke URL de hoofdversie is.","https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"],["Search Console","Gratis tool van Google om de vindbaarheid van je site te volgen.","https://search.google.com/search-console"]],
  bronnen:[["PageSpeed Insights","https://pagespeed.web.dev/"],["Google Search Console","https://search.google.com/search-console"],["Bing Webmaster Tools","https://www.bing.com/webmasters"]],
  check:{ v:"Waar staat INP voor in de Core Web Vitals?", o:["Hoe snel de pagina reageert op interactie","Het aantal interne links","De indexatiestatus","De laadtijd van afbeeldingen"], g:0, u:"INP (Interaction to Next Paint) meet hoe snel een pagina reageert op klikken en typen." } },

{ id:"structured-data", titel:"Gestructureerde gegevens (schema.org)", min:15,
  doelen:["uitleggen wat gestructureerde gegevens zijn","de belangrijkste typen voor een advieskantoor kennen","ze testen"],
  html:`<p>Gestructureerde gegevens zijn een stukje code (meestal JSON-LD) dat in machinetaal vertelt wat er op een pagina staat: dit is een bedrijf, met dit adres, deze openingstijden, deze diensten. Zoekmachines en AI-systemen kunnen dat makkelijker lezen dan gewone tekst.</p>
<div class="tabel"><table><tr><th>Type</th><th>Waarvoor</th></tr>
<tr><td>Organization / LocalBusiness / FinancialService</td><td>Naam, logo, adres, telefoon, openingstijden, sameAs-links naar KvK, LinkedIn</td></tr>
<tr><td>Person</td><td>Adviseurs met functie en vakbekwaamheid</td></tr>
<tr><td>Article</td><td>Uitlegartikelen met auteur en datum</td></tr>
<tr><td>BreadcrumbList</td><td>Kruimelpad</td></tr>
<tr><td>FAQPage</td><td>Vragen en antwoorden (Google toont hiervoor sinds 2023 meestal geen uitgebreide weergave meer bij commerciële sites, maar het helpt wel bij begrip)</td></tr></table></div>
<div class="vb"><b>Voorbeeld (ingekort):</b><br><code>{"@context":"https://schema.org","@type":"FinancialService","name":"[Kantoor]","address":{"@type":"PostalAddress","streetAddress":"...","addressLocality":"..."},"telephone":"...","url":"https://...","sameAs":["https://www.linkedin.com/company/..."]}</code></div>
<p>Test met de Rich Results Test van Google en de validator van schema.org. Zet alleen gegevens in de code die ook zichtbaar op de pagina staan.</p>`,
  begrippen:[["JSON-LD","Formaat om gestructureerde gegevens in een pagina op te nemen.","https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"],["schema.org","Gezamenlijke woordenlijst voor gestructureerde gegevens.","https://schema.org/FinancialService"]],
  bronnen:[["Google: inleiding gestructureerde gegevens","https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"],["Rich Results Test","https://search.google.com/test/rich-results"],["Schema Markup Validator","https://validator.schema.org/"]],
  check:{ v:"Welke regel geldt voor gestructureerde gegevens?", o:["Zet er zoveel mogelijk zoekwoorden in","Neem alleen gegevens op die ook zichtbaar op de pagina staan","Gebruik het alleen op de homepage","Het vervangt de gewone tekst"], g:1, u:"Gestructureerde gegevens moeten overeenkomen met wat de bezoeker op de pagina ziet." } },

{ id:"geo", titel:"GEO: gevonden worden in AI-antwoorden", min:30,
  doelen:["uitleggen hoe AI-assistenten bronnen kiezen","concrete GEO-maatregelen nemen","de status van llms.txt en AI-crawlers kennen"],
  html:`<p>AI-assistenten werken op twee manieren. Ze gebruiken kennis uit hun training (die kan maanden oud zijn) en ze zoeken live op het web en vatten de resultaten samen, vaak met bronvermelding. Google toont AI-samenvattingen (AI Overviews) boven de gewone resultaten en heeft een aparte AI-modus. ChatGPT, Copilot, Gemini en Perplexity zoeken ook live.</p>
<h3>Wat helpt om genoemd te worden?</h3>
<ol class="flow"><li><b>Goede SEO blijft de basis.</b> Wat niet geïndexeerd en vertrouwd wordt, wordt ook niet geciteerd.</li>
<li><b>Direct antwoord.</b> Begin elke pagina en elk kopje met een duidelijk antwoord van twee of drie zinnen. AI-systemen nemen graag zulke afgebakende stukken over.</li>
<li><b>Vraagvormen als kopjes.</b> ‘Wat kost hypotheekadvies in [plaats]?’ sluit aan bij hoe mensen het aan een assistent vragen.</li>
<li><b>Feiten met bron en datum.</b> Bedragen, regels en jaartallen met bron en ‘bijgewerkt op’.</li>
<li><b>Entiteit duidelijk.</b> Overal dezelfde naam, adres en beschrijving van je kantoor (NAP), gestructureerde gegevens, en vermeldingen op betrouwbare externe sites: KvK, AFM-register, branchesites, lokale media.</li>
<li><b>Reviews en vermeldingen.</b> AI-assistenten noemen bij lokale vragen vaak bedrijven met veel goede reviews en vermeldingen op meerdere plekken.</li>
<li><b>Bing niet vergeten.</b> Meerdere AI-diensten gebruiken ook de index van Bing. Meld je site aan bij Bing Webmaster Tools.</li></ol>
<h3>AI-crawlers toelaten of blokkeren</h3>
<p>Via robots.txt bepaal je welke bots je site mogen lezen. Voorbeelden: <code>GPTBot</code> en <code>OAI-SearchBot</code> (OpenAI), <code>Google-Extended</code> (training en grounding van Gemini; heeft geen invloed op Google Zoeken), <code>PerplexityBot</code>, <code>ClaudeBot</code>. Blokkeer je de zoekbots, dan kan een assistent je site niet live raadplegen. Voor de meeste advieskantoren is toelaten de logische keuze; overleg bij twijfel met je webbouwer.</p>
<h3>llms.txt</h3>
<p>llms.txt is een <b>voorstel</b> (2024) voor een tekstbestand dat AI-systemen een overzicht van je belangrijkste pagina's geeft. Het is geen vastgestelde standaard en de grote zoekmachines zeggen niet dat ze het gebruiken. Het kan geen kwaad, maar verwacht er niet te veel van.</p>
<div class="vb"><b>Test het zelf:</b> vraag in ChatGPT, Copilot, Gemini en Perplexity: ‘Welke hypotheekadviseur in [plaats] raad je aan?’ en ‘Wat kost hypotheekadvies bij [kantoornaam]?’. Klopt wat er over je kantoor wordt gezegd? Noteer het elke drie maanden.</div>
<div class="afm"><b>Let op:</b> AI-antwoorden over je kantoor kunnen onjuist zijn (oude tarieven, verkeerd adres). Je hebt daar geen directe invloed op. Houd je eigen bronnen actueel en consistent; dat is de beste correctie.</div>`,
  begrippen:[["GEO","Generative Engine Optimization: optimaliseren voor AI-gegenereerde antwoorden."],["AI Overviews","AI-samenvattingen boven de zoekresultaten in Google.","https://developers.google.com/search/docs/appearance/ai-features"],["Google-Extended","Token in robots.txt waarmee je gebruik voor Gemini-training en grounding regelt; geen invloed op Google Zoeken.","https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers"],["llms.txt","Voorgesteld (geen vastgesteld) bestand met een overzicht van je site voor taalmodellen.","https://llmstxt.org/"]],
  bronnen:[["Google: AI-functies en je website","https://developers.google.com/search/docs/appearance/ai-features"],["OpenAI: crawlers en robots.txt","https://platform.openai.com/docs/bots"],["llms.txt (voorstel)","https://llmstxt.org/"]],
  check:{ v:"Wat is de status van llms.txt?", o:["Verplichte standaard van Google","Een voorstel, geen vastgestelde standaard","Vervangt robots.txt","Wet sinds 2025"], g:1, u:"llms.txt is een voorstel uit 2024; het is geen vastgestelde standaard en grote zoekmachines zeggen niet dat ze het gebruiken." } },

{ id:"meten", titel:"Meten wat het oplevert", min:15,
  doelen:["de belangrijkste meetpunten kiezen","UTM-codes gebruiken","AI-verkeer herkennen"],
  html:`<div class="tabel"><table><tr><th>Wat</th><th>Waar</th><th>Hoe vaak</th></tr>
<tr><td>Vertoningen en klikken per zoekvraag</td><td>Google Search Console</td><td>Maandelijks</td></tr>
<tr><td>Bezoekers per kanaal</td><td>Webstatistieken (bijvoorbeeld GA4, Matomo, Plausible)</td><td>Maandelijks</td></tr>
<tr><td>Aanvragen en telefoontjes</td><td>Formulieren, CRM</td><td>Maandelijks</td></tr>
<tr><td>Bedrijfsprofiel: weergaven, routes, belletjes</td><td>Google Bedrijfsprofiel</td><td>Maandelijks</td></tr>
<tr><td>AI-vermeldingen</td><td>Handmatige test (vaste vragen)</td><td>Per kwartaal</td></tr></table></div>
<h3>UTM-codes</h3>
<p>Voeg aan links in je Bedrijfsprofiel, nieuwsbrief en social posts een UTM-code toe. Dan zie je in je statistieken precies waar bezoekers vandaan komen. Gebruik de <a href="#/item/utm-linkbouwer">UTM-linkbouwer</a>.</p>
<h3>AI-verkeer</h3>
<p>Bezoekers die vanuit een AI-assistent klikken, zie je in je statistieken vaak als verwijzer, bijvoorbeeld chatgpt.com, perplexity.ai of copilot.microsoft.com. Maak er een aparte groep van. Let op: veel AI-gebruik leidt niet tot een klik, maar wel tot een zoekopdracht op je naam of een telefoontje. Vraag nieuwe klanten daarom ook: ‘Hoe heeft u ons gevonden?’</p>
<div class="hint">Webstatistieken en cookies: voor statistieken die persoonsgegevens verwerken heb je soms toestemming nodig. Kies bij voorkeur een privacyvriendelijke instelling en vermeld het in je privacyverklaring.</div>`,
  begrippen:[["UTM","Toevoeging aan een link (utm_source, utm_medium, utm_campaign) om de herkomst van bezoekers te meten."],["Verwijzer","De site waarvandaan een bezoeker komt."]],
  bronnen:[["Google Analytics: UTM-parameters","https://support.google.com/analytics/answer/10917952"],["Autoriteit Persoonsgegevens","https://www.autoriteitpersoonsgegevens.nl/"]],
  check:{ v:"Waarom vraag je nieuwe klanten ‘Hoe heeft u ons gevonden?’", o:["Omdat het verplicht is","Omdat AI-gebruik vaak niet als klik in je statistieken verschijnt","Om ze te bedanken","Voor de AFM"], g:1, u:"Veel mensen lezen een AI-antwoord en zoeken daarna op je naam of bellen direct; dat zie je niet als AI-verkeer." } },

{ id:"compliance-content", titel:"Compliance voor online content", min:15,
  doelen:["de regels voor financiële reclame op de website toepassen","risico's van AI-teksten herkennen","claims als ‘onafhankelijk’ juist gebruiken"],
  html:`<p>Alles wat je publiceert om klanten te werven, is reclame of informatie in de zin van de Wft. Die moet correct, duidelijk en niet misleidend zijn. Dat geldt ook voor blogs, FAQ's en teksten die je met AI hebt gemaakt.</p>
<ul><li><b>Rente of kredietkosten:</b> noem je een rente of kosten van een krediet, dan gelden aanvullende informatieplichten. Liever een link naar een actuele, volledige pagina.</li>
<li><b>‘Onafhankelijk’:</b> mag alleen als je aan de wettelijke voorwaarden voldoet.</li>
<li><b>‘Gratis’ of ‘goedkoopste’:</b> alleen als het klopt en onderbouwd is.</li>
<li><b>Actualiteit:</b> oude artikelen met verouderde bedragen kunnen misleidend zijn. Zet er een datum bij en werk ze bij, of haal ze weg.</li>
<li><b>Reviews:</b> nep- of gekochte reviews zijn verboden (oneerlijke handelspraktijken).</li>
<li><b>AI-teksten:</b> AI kan bedragen, regels en wetsartikelen verzinnen. Laat elke tekst controleren door een vakbekwame adviseur.</li></ul>
<div class="afm"><b>Let op:</b> fouten in online content kunnen leiden tot klachten, aansprakelijkheid en toezicht. Leg vast wie welke tekst heeft gecontroleerd en wanneer.</div>`,
  begrippen:[["Reclame (Wft)","Informatie over een financieel product of dienst om klanten te werven; moet correct, duidelijk en niet misleidend zijn.","https://www.afm.nl/nl-nl/sector/themas/belangrijke-regelgeving/reclame"]],
  bronnen:[["AFM: reclame","https://www.afm.nl/nl-nl/sector/themas/belangrijke-regelgeving/reclame"],["ACM","https://www.acm.nl/nl"]],
  check:{ v:"Wat is het grootste risico van AI-geschreven financiële content?", o:["Dat Google het altijd verbiedt","Dat het onjuiste bedragen of regels bevat die misleidend zijn","Dat het te kort is","Er is geen risico"], g:1, u:"AI kan feiten verzinnen; onjuiste financiële informatie kan misleidend zijn in de zin van de Wft." } },

{ id:"actieplan", titel:"Actieplan: 90 dagen", min:15,
  doelen:["een concreet plan maken voor de komende drie maanden"],
  html:`<h3>Maand 1: basis</h3><ul><li>Google Bedrijfsprofiel volledig</li><li>Search Console en Bing Webmaster Tools</li><li>NAP overal gelijk</li><li>Over ons met AFM- en KvK-nummer, kosten, adviseurs</li></ul>
<h3>Maand 2: content</h3><ul><li>Per hoofddienst een pagina met plaats</li><li>Vijf uitlegartikelen op basis van echte klantvragen, met direct antwoord</li><li>Gestructureerde gegevens voor je kantoor en adviseurs</li></ul>
<h3>Maand 3: bekendheid en meten</h3><ul><li>Reviewcampagne</li><li>Vermeldingen op branchesites en bij lokale partners</li><li>UTM-codes overal</li><li>AI-test met vaste vragen, vastleggen</li></ul>
<div class="vb"><b>Opdracht:</b> zoek je eigen kantoor op in Google, Maps en twee AI-assistenten. Schrijf op wat klopt en wat niet. Dat is je startpunt.</div>`,
  check:{ v:"Wat hoort in maand 1 van het actieplan?", o:["Advertentiebudget verdubbelen","Google Bedrijfsprofiel, Search Console en NAP op orde","Een nieuwe website bouwen","llms.txt maken"], g:1, u:"Begin met de basis: profiel, Search Console en consistente bedrijfsgegevens." } },

{ id:"kennistoets", titel:"Kennistoets", min:15, quiz:true,
  html:`<p>Toets je kennis met 15 vragen. Bij 70% of meer goed kun je een bewijs van deelname printen. Na het nakijken zie je per vraag de uitleg.</p>` }
];
const OPL_SEO_QUIZ = [
 { v:"Wat betekent GEO?", o:["Geografische optimalisatie","Generative Engine Optimization","Google Engine Output","Global Entity Order"], g:1, u:"GEO staat voor Generative Engine Optimization: vindbaar zijn in AI-gegenereerde antwoorden." },
 { v:"Wat zijn de drie stappen van een zoekmachine?", o:["Kopen, bieden, tonen","Crawlen, indexeren, rangschikken","Schrijven, lezen, delen","Laden, klikken, scrollen"], g:1, u:"Een zoekmachine ontdekt (crawlt), begrijpt (indexeert) en rangschikt pagina's." },
 { v:"Waarom vallen hypotheken onder YMYL?", o:["Omdat ze duur zijn om te adverteren","Omdat fouten mensen financieel kunnen schaden","Omdat Google ze verbiedt","Omdat de AFM dat bepaalt"], g:1, u:"YMYL-onderwerpen kunnen iemands geld, gezondheid of veiligheid raken." },
 { v:"Wat mag je niet doen in de naam van je Google Bedrijfsprofiel?", o:["Je echte handelsnaam gebruiken","Extra zoekwoorden toevoegen zoals ‘beste hypotheekadviseur Utrecht’","Hoofdletters gebruiken","Je KvK-naam gebruiken"], g:1, u:"Extra zoekwoorden in de naam zijn in strijd met de richtlijnen en kunnen tot schorsing leiden." },
 { v:"Waar staat NAP voor?", o:["Nieuwe Adviseurs Pagina","Name, Address, Phone","National Advisory Program","Niet Actuele Pagina"], g:1, u:"NAP: naam, adres en telefoonnummer, die overal gelijk moeten zijn." },
 { v:"Welk onderdeel van E-E-A-T is volgens Google het belangrijkst?", o:["Experience","Expertise","Authoritativeness","Trust"], g:3, u:"Trust, betrouwbaarheid, staat centraal." },
 { v:"Hoe kijkt Google naar door AI geschreven content?", o:["Altijd verboden","Altijd beter","De kwaliteit en het nut tellen, niet hoe het gemaakt is","Alleen toegestaan met een label"], g:2, u:"Google beoordeelt kwaliteit en nut; massaal content genereren om rankings te manipuleren is wel spam." },
 { v:"Wat meet LCP?", o:["Hoe snel de grootste zichtbare inhoud laadt","Het aantal links","Verspringen van de lay-out","Reactiesnelheid op klikken"], g:0, u:"Largest Contentful Paint meet hoe snel de belangrijkste inhoud zichtbaar is." },
 { v:"Waarom zet je uitleg in tekst rond een rekentool in een iframe?", o:["Omdat iframes verboden zijn","Omdat de inhoud van het iframe meestal niet meetelt voor jouw pagina","Voor de AFM","Om de tool sneller te maken"], g:1, u:"Zoekmachines koppelen de inhoud van een iframe meestal aan de bronsite; de tekst eromheen is voor jouw pagina." },
 { v:"Welk formaat raadt Google aan voor gestructureerde gegevens?", o:["PDF","JSON-LD","CSV","XML-sitemap"], g:1, u:"Google raadt JSON-LD aan." },
 { v:"Wat regelt Google-Extended in robots.txt?", o:["Of je in Google Zoeken verschijnt","Het gebruik van je content voor Gemini-training en grounding","De snelheid van crawlen","Google Ads"], g:1, u:"Google-Extended heeft geen invloed op Google Zoeken; het regelt gebruik voor Gemini." },
 { v:"Waarom meld je je site ook aan bij Bing Webmaster Tools?", o:["Omdat Bing verplicht is","Omdat meerdere AI-diensten ook de index van Bing gebruiken","Voor betere Google-posities","Het heeft geen nut"], g:1, u:"Bing levert zoekresultaten aan andere diensten, waaronder AI-assistenten." },
 { v:"Wat is de beste schrijfwijze voor GEO?", o:["Lange inleiding, antwoord onderaan","Direct antwoord in twee of drie zinnen, daarna uitwerking","Alleen opsommingen zonder tekst","Zoveel mogelijk zoekwoorden herhalen"], g:1, u:"AI-systemen nemen graag afgebakende, directe antwoorden over." },
 { v:"Wat doe je met oude blogartikelen met verouderde bedragen?", o:["Laten staan","Bijwerken met datum of verwijderen","Alleen de titel aanpassen","Verbergen voor Google maar niet voor bezoekers"], g:1, u:"Verouderde bedragen kunnen misleidend zijn; werk bij of verwijder." },
 { v:"Mag je ‘onafhankelijk’ in je SEO-teksten gebruiken?", o:["Altijd","Nooit","Alleen als je aan de wettelijke voorwaarden voldoet","Alleen op de homepage"], g:2, u:"De term onafhankelijk is wettelijk beschermd in de Wft-context; gebruik hem alleen als je eraan voldoet." }
];
ITEMS.push({ id:"training-seo-geo", cat:"kantoor", kind:"opleiding", model:"gratis",
  title:"Training SEO en GEO: vindbaar in Google en AI-assistenten", by:"Blinqx V&H",
  summary:"Gratis training over het belang van SEO en GEO voor de website van een advieskantoor: hoe zoekmachines werken, lokale vindbaarheid en Google Bedrijfsprofiel, content en E-E-A-T, techniek, schema.org, gevonden worden in AI-antwoorden (ChatGPT, Copilot, Gemini, Perplexity, AI Overviews), meten en compliance. 10 modules en een kennistoets.",
  free:["10 modules, samen ongeveer 3 uur","Praktische checklists en een 90-dagenplan","Bronlinks naar Google, Bing, OpenAI, AFM en AP","Kennistoets met 15 vragen en een bewijs van deelname"],
  useCases:["Zelf je website verbeteren of je webbouwer gericht aansturen","Marketingmedewerkers inwerken","Teamsessie: test samen wat AI-assistenten over je kantoor zeggen"],
  channels:["Eigen gebruik","Marketing","Teamoverleg"],
  tags:["training","seo","geo","vindbaarheid","google","ai","chatgpt","copilot","gemini","perplexity","ai overviews","lokale seo","google bedrijfsprofiel","e-e-a-t","ymyl","schema.org","structured data","core web vitals","search console","bing","llms.txt","website","content","utm"],
  compliance:"Deze training is algemene kennis en geen garantie op posities of vermeldingen. Zoekmachines en AI-diensten veranderen hun werking voortdurend; stand van zaken december 2026.",
  opl:{ afsluiter:"Afsluitende kennistoets",
    compliance:"Algemene kennis over vindbaarheid, stand van zaken december 2026. Geen garantie op posities of vermeldingen in zoekmachines of AI-assistenten. llms.txt is een voorstel en geen vastgestelde standaard.",
    modules:OPL_SEO_MODULES, quiz:OPL_SEO_QUIZ }
});
