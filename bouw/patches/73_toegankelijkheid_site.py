R='/home/user/finmarketing/bouw/'
def patch(fn, reps):
    s=open(R+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:70],s.count(a)); s=s.replace(a,b)
    open(R+fn,'w',encoding='utf-8').write(s)

TOEG = r'''/* ---------- Toegankelijkheidsverklaring van Marketingbieb.nl (ook gebruikt door seo.js voor /toegankelijkheid/) ---------- */
const TOEG = {
  datum: "8 december 2026",
  intro: "Blinqx Verzekering & Hypotheek wil dat iedereen Marketingbieb.nl kan gebruiken, ook mensen met een beperking. In deze verklaring lees je hoe toegankelijk de site is, wat nog niet goed werkt en hoe we je toch kunnen helpen.",
  secties: [
    { h: "Waar gaat deze verklaring over?", p: ["Deze verklaring geldt voor marketingbieb.nl: de bibliotheek met campagnes, klanttools, nieuwsbrieven, social posts en de kennisbank, de gidsen en de tool Dossier vertalen. Marketingbieb.nl is een gratis kennis- en marketingbibliotheek voor financieel adviseurs. Je kunt er materialen bekijken, kopiëren en downloaden en klanttools op je eigen site insluiten."] },
    { h: "Status", p: ["Marketingbieb.nl voldoet gedeeltelijk aan de toegankelijkheidseisen van WCAG 2.1, niveau A en AA (de basis van de Europese norm EN 301 549). De onderdelen die nog niet voldoen, staan hieronder."] },
    { h: "Onderbouwing", p: ["Deze verklaring is gebaseerd op een eigen evaluatie op 8 december 2026. Dit is geen onderzoek door een onafhankelijke partij. De evaluatie bestond uit:"],
      ul: ["een geautomatiseerde test met axe-core op alle pagina's van de bibliotheek en een steekproef van de vaste pagina's, op WCAG 2.0, 2.1 en 2.2 niveau A en AA; gevonden problemen zijn hersteld;",
           "een handmatige controle op bediening met het toetsenbord, een zichtbare focus, een link naar de inhoud, paginatitels, koppen en labels;",
           "een controle op een smal scherm van 320 pixels breed, zonder horizontaal scrollen."] },
    { h: "Wat nog niet (volledig) toegankelijk is", ul: [
      "Pdf-bestanden van derden, zoals de stukken van het Nibud en de Staatscourant bij de leennormen, en de pdf-voorbeelden bij campagnes zijn niet op toegankelijkheid getoetst. De inhoud staat ook als tekst op de pagina; lukt dat niet, vraag de inhoud dan bij ons op.",
      "Ingesloten tools en video's van partners, zoals het woningwaarderapport en video's via YouTube, vallen onder de verantwoordelijkheid van die aanbieders. We hebben ze niet zelf getoetst.",
      "Bij de interactieve tools en checks is vooral het beginscherm geautomatiseerd getest. Vervolgstappen zijn steekproefsgewijs gecontroleerd.",
      "Materialen die je via de site maakt en zelf verstuurt of publiceert, zoals nieuwsbrieven, mailsjablonen en ingesloten klanttools, moet je zelf op toegankelijkheid controleren in je eigen mailprogramma of website.",
      "De deelafbeeldingen voor LinkedIn, Facebook en WhatsApp bevatten tekst in een afbeelding. Dezelfde tekst staat altijd ook op de pagina zelf."],
      p2: "We willen de bekende knelpunten oplossen of een alternatief bieden vóór 1 juli 2027, en evalueren de site minstens één keer per jaar opnieuw." },
    { h: "Toch hulp nodig?", p: ["Lukt iets niet op deze site, of heb je een materiaal in een andere vorm nodig? Mail naar jeroen.oversteegen@blinqx.tech of bel Blinqx Verzekering & Hypotheek op 020 - 758 21 11. We helpen je dan op een andere manier, bijvoorbeeld per e-mail of telefonisch."] },
    { h: "Probleem melden", p: ["Loop je tegen een toegankelijkheidsprobleem aan? Meld het via jeroen.oversteegen@blinqx.tech. Vermeld de pagina en wat er niet werkte. We reageren binnen vijf werkdagen en laten je weten wat we eraan doen."] },
    { h: "Niet tevreden?", p: ["Ben je niet tevreden over hoe we je melding hebben afgehandeld, neem dan contact op met Blinqx Verzekering & Hypotheek, Hullenbergweg 109, 1101 CL Amsterdam."] },
    { h: "Geldt de European Accessibility Act voor deze site?", p: ["Marketingbieb.nl richt zich op professionals (financieel adviseurs) en levert geen financiële diensten aan consumenten. Naar onze inschatting valt de site daarom niet onder de European Accessibility Act. We volgen de toegankelijkheidseisen vrijwillig, omdat we willen dat iedereen de site kan gebruiken. Wil je weten wat de regels voor jouw kantoor betekenen? Lees de gids Toegankelijkheidsverklaring voor het advieskantoor."] }
  ]
};
function viewToegankelijkheid(){
  setNav("toegankelijkheid");
  smallHero([`<b>Toegankelijkheid</b>`], `<div class="detail-head"><div><h1>Toegankelijkheidsverklaring</h1><p>${esc(TOEG.intro)}</p></div></div>`);
  app.innerHTML = `<div class="wrap"><div class="panel cut" style="max-width:860px">
    ${TOEG.secties.map(s => `<h2>${esc(s.h)}</h2>${(s.p||[]).map(t=>`<p>${esc(t).replace("jeroen.oversteegen@blinqx.tech",'<a href="mailto:jeroen.oversteegen@blinqx.tech">jeroen.oversteegen@blinqx.tech</a>').replace("020 - 758 21 11",'<a href="tel:+31207582111">020 - 758 21 11</a>').replace("Toegankelijkheidsverklaring voor het advieskantoor",'<a href="/toegankelijkheidsverklaring-advieskantoor/">Toegankelijkheidsverklaring voor het advieskantoor</a>')}</p>`).join("")}${s.ul?`<ul>${s.ul.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`:""}${s.p2?`<p>${esc(s.p2)}</p>`:""}`).join("")}
    <p class="hint">Deze verklaring is opgesteld op ${TOEG.datum} en voor het laatst bijgewerkt op ${TOEG.datum}.</p></div></div>`;
}
function viewDisclaimer(){'''

patch('template.html', [
 # 1. verklaring + view
 ('''function viewDisclaimer(){''', TOEG),
 # 2. route
 ('''  else if (path==="/disclaimer"){ viewDisclaimer(); document.title="Disclaimer · Marketingbieb.nl"; window.scrollTo(0,0); }''',
  '''  else if (path==="/disclaimer"){ viewDisclaimer(); document.title="Disclaimer · Marketingbieb.nl"; window.scrollTo(0,0); }
  else if (path==="/toegankelijkheid"){ viewToegankelijkheid(); document.title="Toegankelijkheidsverklaring · Marketingbieb.nl"; window.scrollTo(0,0); }'''),
 # 3. focus naar de nieuwe pagina bij navigatie (schermlezers horen de nieuwe kop)
 ('''window.addEventListener("hashchange",route);''',
  '''let vorigPad = (location.hash.split("?")[0]) || "#/";
window.addEventListener("hashchange",()=>{ route(); const pad = (location.hash.split("?")[0]) || "#/";
  if (pad !== vorigPad){ const h = document.querySelector("main h1, #app h1, h1"); if (h){ if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex","-1"); h.focus({preventScroll:true}); } }
  vorigPad = pad; });'''),
 # 4. globale focusstijl en minder beweging
 ('''  .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}''',
  '''  .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
  :focus-visible{outline:3px solid var(--k);outline-offset:2px}
  footer.site :focus-visible,.btn-k:focus-visible{outline-color:var(--y)}
  h1[tabindex="-1"]:focus{outline:none}
  @media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}'''),
 # 5. scrollbare voorbeeldteksten bereikbaar met toetsenbord
 ('''<div class="promo" style="white-space:normal;max-height:340px;overflow:auto" data-prev="${i}">''',
  '''<div class="promo" style="white-space:normal;max-height:340px;overflow:auto" data-prev="${i}" tabindex="0" role="region" aria-label="Voorbeeldtekst ${i+1}">'''),
 # 6. contrast startknop woontoekomst-check
 ('''.bm-card .btn-k{background:var(--bm-gold);color:#fff}''', '''.bm-card .btn-k{background:var(--bm-gold-text);color:#fff}'''),
 # 7. contrast bronvermelding nieuwsbrief
 ('''margin:0;font-size:11px;line-height:1.5;color:#7a8a9c;">${esc(NB.sources)}''', '''margin:0;font-size:11px;line-height:1.5;color:#5c6b7c;">${esc(NB.sources)}'''),
 # 8. label woningwaarde-code
 ('''<textarea class="i" id="ww-code" rows="3" readonly''', '''<textarea class="i" id="ww-code" rows="3" readonly aria-label="Insluitcode woningwaarderapport"'''),
 # 9. footerlink
 ('''<a href="#/disclaimer">Disclaimer</a></div>''', '''<a href="#/disclaimer">Disclaimer</a><a href="#/toegankelijkheid">Toegankelijkheid</a></div>'''),
])

# selects zonder naam (aflossingsvrij-check)
s=open(R+'template.html',encoding='utf-8').read()
for k,lab in [('inkPer','Periode inkomen'),('pensPer','Periode pensioen')]:
    a=f'<select class="i" style="width:auto" data-a="{k}"'
    assert s.count(a)==1,(k,s.count(a)); s=s.replace(a,f'<select class="i" style="width:auto" data-a="{k}" aria-label="{lab}"')
open(R+'template.html','w',encoding='utf-8').write(s)

patch('data/huisstijl.js', [
 ('''<textarea class="i" id="in-code" rows="7" readonly''', '''<textarea class="i" id="in-code" rows="7" readonly aria-label="Insluitcode"'''),
])

# ---------- statische pagina's ----------
patch('seo.js', [
 ('''NB: { title: NB.title, intro: NB.intro, sections: NB.sections },''', '''NB: { title: NB.title, intro: NB.intro, sections: NB.sections }, TOEG,'''),
 ('''<header><div class="w"><a href="/" aria-label="Marketingbieb.nl home">''', '''<a class="skip" href="#inhoud">Naar de inhoud</a><header><div class="w"><a href="/" aria-label="Marketingbieb.nl home">'''),
 ('''<main class="w">${body}</main>''', '''<main class="w" id="inhoud" tabindex="-1">${body}</main>'''),
 ('''.grid small{display:block;color:var(--muted);font-weight:400}''',
  '''.grid small{display:block;color:var(--muted);font-weight:400}.skip{position:absolute;left:-9999px;top:0}.skip:focus{left:12px;top:12px;z-index:9;background:#000;color:#fff;padding:10px 14px;font-weight:800}:focus-visible{outline:3px solid #000;outline-offset:2px}footer :focus-visible{outline-color:var(--y)}main:focus{outline:none}@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}'''),
 ('''<a href="/#/disclaimer">Disclaimer</a> · Laatst bijgewerkt''', '''<a href="/#/disclaimer">Disclaimer</a> · <a href="/toegankelijkheid/">Toegankelijkheid</a> · Laatst bijgewerkt'''),
 ('''  /* ---------- gidsen: pijlerpagina's''',
  '''  /* ---------- toegankelijkheidsverklaring van de site ---------- */
  { const T = D.TOEG, url = SITE + "toegankelijkheid/";
    const link = t => esc(t).replace("jeroen.oversteegen@blinqx.tech", '<a href="mailto:jeroen.oversteegen@blinqx.tech">jeroen.oversteegen@blinqx.tech</a>').replace("020 - 758 21 11", '<a href="tel:+31207582111">020 - 758 21 11</a>').replace("Toegankelijkheidsverklaring voor het advieskantoor", '<a href="/toegankelijkheidsverklaring-advieskantoor/">Toegankelijkheidsverklaring voor het advieskantoor</a>');
    schrijf("toegankelijkheid/index.html", pagina({ rel: "toegankelijkheid/index.html", titel: "Toegankelijkheidsverklaring | Marketingbieb.nl", desc: "Hoe toegankelijk is Marketingbieb.nl, wat werkt nog niet en hoe krijg je toch hulp? Status, onderbouwing, knelpunten en contact.", h1: "Toegankelijkheidsverklaring", lead: T.intro,
      crumbs: [{ name: "Toegankelijkheid", item: url }],
      body: `<div class="card">${T.secties.map(s => `<h2>${esc(s.h)}</h2>${(s.p || []).map(t => `<p>${link(t)}</p>`).join("")}${s.ul ? `<ul>${s.ul.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}${s.p2 ? `<p>${esc(s.p2)}</p>` : ""}`).join("")}<p class="note">Deze verklaring is opgesteld op ${T.datum} en voor het laatst bijgewerkt op ${T.datum}.</p></div>`,
      jsonld: [{ "@type": "WebPage", "@id": url, url, name: "Toegankelijkheidsverklaring Marketingbieb.nl", inLanguage: "nl-NL", isPartOf: { "@id": SITE + "#website" }, publisher: { "@id": SITE + "#blinqx" } }] }));
    sitemap.push({ loc: url, pri: "0.3" }); }

  /* ---------- gidsen: pijlerpagina's'''),
])
print('ok')
