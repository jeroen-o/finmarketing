R='/home/user/finmarketing/bouw/'
def patch(fn, reps):
    s=open(R+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:70],s.count(a)); s=s.replace(a,b)
    open(R+fn,'w',encoding='utf-8').write(s)

LAB = r'''/* ---------- InnovationLab (ook gebruikt door seo.js voor /innovationlab/) ---------- */
const INNOLAB = {
  naam: "Blinqx Verzekering & Hypotheek InnovationLab",
  datum: "10 december 2026",
  intro: "In het InnovationLab van Blinqx Verzekering & Hypotheek proberen we nieuwe ideeën uit: tools, rekenhulpen, koppelingen en toepassingen met AI voor financieel adviseurs. We bouwen snel, testen in de praktijk en leren van jouw ervaringen. Dat betekent ook: alles in het InnovationLab staat in een testomgeving.",
  secties: [
    { h: "Wat doen we in het InnovationLab?", p: ["We maken en testen dingen waarvan we willen weten of ze adviseurs écht helpen, voordat we besluiten of en hoe we ze verder ontwikkelen."],
      ul: ["Prototypes en bètaversies van tools en rekenhulpen.",
           "Nieuwe toepassingen van AI, zoals vertalen en teksten opstellen.",
           "Experimenten met content, campagnes en vindbaarheid.",
           "Ideeën die we samen met adviseurs verder uitwerken."] },
    { h: "Je werkt in een testomgeving", p: ["Onderdelen van het InnovationLab zijn experimenteel en nog in ontwikkeling. Wie ze gebruikt, weet dat en accepteert dat:"],
      ul: ["Onderdelen kunnen fouten bevatten, onvolledig zijn of anders werken dan je verwacht.",
           "Onderdelen kunnen zonder aankondiging veranderen, tijdelijk niet beschikbaar zijn of helemaal verdwijnen.",
           "Er is geen vaste beschikbaarheid, ondersteuning of reactietermijn.",
           "Uitkomsten zijn een indicatie en geen advies.",
           "Bij een onderdeel dat bij het InnovationLab hoort, staat het label InnovationLab."] },
    { h: "Geen garanties", p: ["Alles in het InnovationLab wordt kosteloos en zoals het is (“as is”) ter beschikking gesteld. Blinqx Verzekering & Hypotheek geeft geen garantie op juistheid, volledigheid, actualiteit, beschikbaarheid of geschiktheid voor een bepaald doel, en is niet aansprakelijk voor schade die ontstaat door het gebruik. Gebruik is volledig voor eigen rekening en risico. Daarnaast geldt de algemene disclaimer van Marketingbieb.nl."] },
    { h: "Jouw verantwoordelijkheid als adviseur", ul: [
      "Controleer elke uitkomst zelf voordat je die gebruikt.",
      "Gebruik een onderdeel uit het InnovationLab nooit als enige basis voor een advies aan een klant.",
      "Je blijft zelf verantwoordelijk voor alles wat je richting klanten communiceert en voor naleving van de Wft, de regels van de AFM en de AVG.",
      "Laat teksten en materialen toetsen door je compliance officer voordat je ze gebruikt."] },
    { h: "Persoonsgegevens", p: ["Gebruik in een testomgeving bij voorkeur geen echte klantgegevens, maar testgegevens of geanonimiseerde gegevens. Lees per onderdeel hoe er met gegevens wordt omgegaan. Twijfel je, gebruik het onderdeel dan niet met persoonsgegevens."] },
    { h: "Denk mee", p: ["Je ervaringen helpen ons om te bepalen wat we verder ontwikkelen en wat we stoppen. Werkt iets niet, mis je iets of heb je een idee? Laat het ons weten via het formulier Vraag of wens indienen."] }
  ]
};
function viewInnovationLab(){
  setNav("innovationlab");
  smallHero([`<b>InnovationLab</b>`], `<div class="detail-head"><div><img src="assets/innovationlab/logo.svg" alt="Blinqx Verzekering &amp; Hypotheek InnovationLab" width="390" height="150" style="display:block;width:min(360px,100%);height:auto;background:#fff;padding:10px 12px;margin:0 0 14px"><h1>InnovationLab: hier testen we nieuwe ideeën</h1><p>${esc(INNOLAB.intro)}</p></div></div>`);
  app.innerHTML = `<div class="wrap"><div class="panel cut" style="max-width:860px">
    ${INNOLAB.secties.map(s => `<h2>${esc(s.h)}</h2>${(s.p||[]).map(t=>`<p>${esc(t).replace("algemene disclaimer van Marketingbieb.nl",'<a href="#/disclaimer">algemene disclaimer van Marketingbieb.nl</a>').replace("Vraag of wens indienen",'<a href="#/vraag">Vraag of wens indienen</a>')}</p>`).join("")}${s.ul?`<ul>${s.ul.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`:""}`).join("")}
    <p class="hint">Bijgewerkt op ${INNOLAB.datum}.</p></div></div>`;
}
/* label bij items die tot het InnovationLab horen (zet lab:true bij het item) */
function labLabel(item){
  if (!item || !item.lab) return; const h = document.querySelector("#hero h1"); if (!h || document.querySelector("#hero .badge.lab")) return;
  h.insertAdjacentHTML("beforebegin", `<a class="badge lab" href="#/innovationlab" title="Dit onderdeel staat in een testomgeving. Lees wat dat betekent.">InnovationLab · testomgeving</a> `);
}
function viewDisclaimer(){'''

patch('template.html', [
 ('''function viewDisclaimer(){''', LAB),
 ('''  else if (path==="/toegankelijkheid"){''', '''  else if (path==="/innovationlab"){ viewInnovationLab(); document.title="InnovationLab · Marketingbieb.nl"; window.scrollTo(0,0); }
  else if (path==="/toegankelijkheid"){'''),
 ('''    socialKnopInHero(item);''', '''    socialKnopInHero(item); labLabel(item);'''),
 ('''<div class="meta">${badge(i.model)}<span class="badge cat">${esc(catOf(i.cat).title)}</span></div>''',
  '''<div class="meta">${badge(i.model)}<span class="badge cat">${esc(catOf(i.cat).title)}</span>${i.lab?'<span class="badge lab">InnovationLab</span>':""}</div>'''),
 ('''<a href="#/toegankelijkheid">Toegankelijkheid</a></div>''', '''<a href="#/toegankelijkheid">Toegankelijkheid</a><a href="#/innovationlab">InnovationLab</a></div>'''),
 ('''  :focus-visible{outline:3px solid var(--k);outline-offset:2px}''', '''  :focus-visible{outline:3px solid var(--k);outline-offset:2px}
  .badge.lab{background:#000;color:var(--y);text-decoration:none}'''),
])

patch('seo.js', [
 ('''NB: { title: NB.title, intro: NB.intro, sections: NB.sections }, TOEG,''', '''NB: { title: NB.title, intro: NB.intro, sections: NB.sections }, TOEG, INNOLAB,'''),
 ('''<a href="/toegankelijkheid/">Toegankelijkheid</a> · Laatst bijgewerkt''', '''<a href="/toegankelijkheid/">Toegankelijkheid</a> · <a href="/innovationlab/">InnovationLab</a> · Laatst bijgewerkt'''),
 ('''  /* ---------- gidsen: pijlerpagina's''', '''  /* ---------- InnovationLab ---------- */
  { const L = D.INNOLAB, url = SITE + "innovationlab/";
    const link = t => esc(t).replace("algemene disclaimer van Marketingbieb.nl", '<a href="/#/disclaimer">algemene disclaimer van Marketingbieb.nl</a>').replace("Vraag of wens indienen", '<a href="/#/vraag">Vraag of wens indienen</a>');
    schrijf("innovationlab/index.html", pagina({ rel: "innovationlab/index.html", titel: "InnovationLab van Blinqx Verzekering & Hypotheek | Marketingbieb.nl", desc: "In het InnovationLab van Blinqx Verzekering & Hypotheek testen we nieuwe tools en ideeën voor financieel adviseurs, in een testomgeving en zonder garanties.", h1: "InnovationLab: hier testen we nieuwe ideeën", lead: L.intro,
      crumbs: [{ name: "InnovationLab", item: url }], cta: { href: "/#/vraag", label: "Denk mee: deel je idee" },
      body: `<div class="card"><img src="/assets/innovationlab/logo.svg" alt="${esc(L.naam)}" width="390" height="150" style="display:block;width:min(360px,100%);height:auto;margin:0 0 8px"></div><div class="card">${L.secties.map(s => `<h2>${esc(s.h)}</h2>${(s.p || []).map(t => `<p>${link(t)}</p>`).join("")}${s.ul ? `<ul>${s.ul.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}`).join("")}<p class="note">Bijgewerkt op ${L.datum}.</p></div>`,
      jsonld: [{ "@type": "WebPage", "@id": url, url, name: L.naam, description: L.intro, inLanguage: "nl-NL", isPartOf: { "@id": SITE + "#website" }, publisher: { "@id": SITE + "#blinqx" } }] }));
    sitemap.push({ loc: url, pri: "0.4" }); }

  /* ---------- gidsen: pijlerpagina's'''),
])
print('ok')
