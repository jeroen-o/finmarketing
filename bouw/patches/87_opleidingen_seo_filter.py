R='/home/user/finmarketing/bouw/'
import re
p=R+'seo.js'; s=open(p,encoding='utf-8').read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(a[:80],s.count(a)); s=s.replace(a,b)
# 1. NVHP-data bij de build ophalen en samenvoegen
rep('''    const dagen = A.dfo.dagen.filter(x => x.d >= nu).sort((a, b) => (a.d + a.t).localeCompare(b.d + b.t));''',
'''    const dagen = A.dfo.dagen.filter(x => x.d >= nu).sort((a, b) => (a.d + a.t).localeCompare(b.d + b.t));
    let nvhp = [];
    try { const t = require("child_process").execSync("curl -s --max-time 25 https://finrecht.nl/assets/mc-banner-data.js", { encoding: "utf8" });
      nvhp = JSON.parse(t.slice(t.indexOf("["), t.lastIndexOf("]") + 1)).filter(x => x.d >= nu); } catch (e) { nvhp = []; }
    const ev = [...dagen.map(x => ({ ...x, a: "DFO" })), ...nvhp.map(x => ({ t: x.t, d: x.d, l: x.l, p: x.p, u: x.u, a: "NVHP", b: x.b, e: x.e, g: "Hypotheken" }))]
      .sort((a, b) => (a.d + (a.b || "") + a.t).localeCompare(b.d + (b.b || "") + b.t));
    const ORG = { DFO: { "@type": "Organization", name: "DFO Opleidingen", url: "https://www.dfo-opleidingen.nl/" }, NVHP: { "@type": "Organization", name: "NVHP (Nederlandse Vereniging van Hypothecair Planners)", url: "https://mc.hypothecairplanner.nl/" }, Impact: { "@type": "Organization", name: "Impact Opleiding & Training", url: "https://www.impact.nu/" } };
    const bedrag = t => { const m = String(t || "").match(/([\\d.]+,\\d{2})/); return m ? Number(m[1].replace(/\\./g, "").replace(",", ".")) : null; };
    const alleOpl = [...(A.impact || []).map(x => ({ ...x, a: "Impact" })), ...A.dfo.cursussen.map(x => ({ ...x, a: "DFO" }))];
    const FAQ = [
      { q: "Waar vind ik PE-opleidingen Wft voor hypotheek- en verzekeringsadviseurs?", a: "In deze opleidingsagenda staan de examentrajecten, examentrainingen en zelfstudiepakketten PE Wft van Impact, de trainingen en webinars van DFO Opleidingen en de masterclasses van de NVHP, met datum, locatie en prijs. Inschrijven doe je bij de aanbieder." },
      { q: "Wat is het verschil tussen PE Wft en PE-punten voor SEH of CFP?", a: "Voor Wft-diploma's geldt een verplichte permanente educatie, met PE-examens per periode (nu 2025 - 2028). PE-punten van de Stichting Erkenning Hypotheekadviseurs (SEH) of voor de CFP-titel horen bij een vrijwillige registratie of titel. Bij elke opleiding staat welke punten de aanbieder vermeldt." },
      { q: "Welke opleidingen zijn er voor de hypotheekadviseur?", a: "Onder meer de Opleiding tot Hypotheekadviseur, de Leergang Hypothecair Planner, examentrainingen Wft Hypothecair Krediet, PE-examentrajecten en masterclasses van de NVHP over onderwerpen als box 3, senioren en overwaarde en inkomensbepaling van ondernemers. Filter in de agenda op het werkgebied Hypotheken." },
      { q: "Wat kost een opleiding voor financieel adviseurs?", a: "Dat verschilt sterk: van een korte e-learning tot een meerdaagse opleiding of een CFP-traject. Bij elke opleiding staat de prijs zoals de aanbieder die vermeldt. Controleer bij de aanbieder of btw en examenkosten zijn inbegrepen; ontbreekt een prijs, dan staat er op aanvraag." },
      { q: "Hoe actueel is de opleidingsagenda?", a: "De gegevens van DFO en Impact hebben een vaste stand, die op de pagina staat. De data en vrije plekken van de NVHP-masterclasses worden bij elke publicatie en in de agenda met filters live bijgewerkt. Data, plekken en prijzen kunnen veranderen: de actuele stand staat bij de aanbieder." }];''')
# 2. kaarten: ev i.p.v. dagen, NVHP-kaart alleen als fallback
rep('''<h2 class="oh">Geplande data</h2><p>DFO Opleidingen, stand ${esc(A.stand)}. De NVHP-masterclasses met live vrije plekken staan in de <a href="/#/opleidingsagenda">agenda met filters</a>.</p>`''',
    '''<p>Op deze pagina vind je opleidingen, trainingen, PE-examentrajecten, webinars en masterclasses voor hypotheekadviseurs, verzekeringsadviseurs (schade, inkomen, pensioen) en financieel planners: PE Wft, SEH- en CFP-punten, examentrainingen en vakinhoudelijke verdieping. ${ev.length} geplande data en ${alleOpl.length} opleidingen van DFO Opleidingen, de NVHP en Impact.</p><h2 class="oh">Geplande data</h2><p>DFO: stand ${esc(A.stand)}. NVHP: bijgewerkt op ${VANDAAG.split("-").reverse().join("-")}; live vrije plekken staan in de <a href="/#/opleidingsagenda">agenda met filters</a>.</p>`''')
rep('''            dagen.forEach(x => {''','''            ev.forEach(x => {''')
a=s.index('              groep.push(kaart({ a: "DFO", t: x.t, u: x.u || "https://www.dfo-opleidingen.nl/"'); b=s.index('\n',a)
s=s[:a]+'''              groep.push(kaart({ a: x.a, t: x.t, u: x.u || (x.a === "NVHP" ? "https://mc.hypothecairplanner.nl/" : "https://www.dfo-opleidingen.nl/"), prijs: x.prijs || (x.a === "NVHP" ? "Zie NVHP" : ""), knop: x.p > 0 ? "Inschrijven" : "Bekijk", dat: `<b>${d}</b> ${MA[m - 1]}`, kick: x.a === "NVHP" ? "Masterclass" : (x.g || "Opleiding"), meta: [x.b ? `🕒 ${esc(x.b)}–${esc(x.e)}` : "", x.l ? `📍 ${esc(x.l)}` : "", x.p > 0 ? `${x.p} ${x.p === 1 ? "plek" : "plekken"} (stand ${x.a === "NVHP" ? VANDAAG.split("-").reverse().join("-") : esc(A.stand)})` : "Vol"] })); });'''+s[b:]
rep('''            h += `<h2 class="oh">NVHP-masterclasses</h2>''','''            if (!nvhp.length) h += `<h2 class="oh">NVHP-masterclasses</h2>''')
rep('''        + `<p class="note">Data, plekken en prijzen veranderen; de actuele stand, PE-punten en voorwaarden staan bij de aanbieder. Inschrijven doe je bij de aanbieder.</p>`,''',
'''        + `<h2 class="oh">Veelgestelde vragen</h2>${FAQ.map(f => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}`
        + `<p class="note">Data, plekken en prijzen veranderen; de actuele stand, PE-punten en voorwaarden staan bij de aanbieder. Inschrijven doe je bij de aanbieder. Zie ook de <a href="/marketing-voor-financieel-adviseurs/">gidsen voor de financieel adviseur</a>.</p>`,''')
# 3. titel, desc, lead
rep('titel: "Opleidingsagenda voor financieel adviseurs: DFO, NVHP en Impact | Marketingbieb.nl"','titel: "Opleidingsagenda financieel adviseur: PE Wft, hypotheek- en schadeopleidingen | Marketingbieb.nl"')
rep('desc: "Alle geplande opleidingen, trainingen, webinars en masterclasses voor hypotheek- en verzekeringsadviseurs van DFO, de NVHP en Impact op één plek, met datum, locatie en prijs."',
    'desc: "Alle opleidingen, PE Wft-examentrajecten, trainingen, webinars en masterclasses voor hypotheekadviseurs, verzekeringsadviseurs en financieel planners van DFO, de NVHP en Impact: met datum, locatie, PE-punten en prijs."')
# 4. structured data
a=s.index('      jsonld: [{ "@type": "CollectionPage", "@id": url, url, name: "Opleidingsagenda voor financieel adviseurs"'); b=s.index('    sitemap.push({ loc: url, pri: "0.7" }); }',a)
s=s[:a]+'''      jsonld: [{ "@type": "CollectionPage", "@id": url, url, name: "Opleidingsagenda voor financieel adviseurs", description: "Opleidingen, PE Wft, trainingen en masterclasses voor hypotheek- en verzekeringsadviseurs.", inLanguage: "nl-NL", isPartOf: { "@id": SITE + "#website" }, dateModified: VANDAAG,
          mainEntity: { "@type": "ItemList", numberOfItems: alleOpl.length, itemListElement: alleOpl.map((x, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Course", name: x.t, description: [x.k || x.type, x.g, x.vorm, x.duur, x.pe].filter(Boolean).join(" · ") || x.t, url: x.u, inLanguage: "nl", provider: ORG[x.a],
            ...(bedrag(x.prijs) ? { offers: { "@type": "Offer", price: bedrag(x.prijs), priceCurrency: "EUR", url: x.u, category: "Paid" } } : {}),
            ...(x.vorm ? { hasCourseInstance: { "@type": "CourseInstance", courseMode: /online/i.test(x.vorm) ? "Online" : "Onsite", ...(x.duur ? { courseWorkload: "PT" + parseInt(x.duur) + "H" } : {}) } } : {}) } })) } },
        ...ev.map(x => ({ "@type": "EducationEvent", name: x.t, startDate: x.b ? `${x.d}T${x.b}:00+01:00` : x.d, ...(x.e ? { endDate: `${x.d}T${x.e}:00+01:00` } : {}), eventStatus: "https://schema.org/EventScheduled", inLanguage: "nl",
          eventAttendanceMode: /online/i.test(x.l || "") ? "https://schema.org/OnlineEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode",
          location: /online/i.test(x.l || "") ? { "@type": "VirtualLocation", url: x.u || ORG[x.a].url } : { "@type": "Place", name: x.l, address: { "@type": "PostalAddress", addressLocality: String(x.l || "").split(" ")[0], addressCountry: "NL" } },
          organizer: ORG[x.a], url: x.u || ORG[x.a].url, educationalLevel: "Professional", audience: { "@type": "Audience", audienceType: "Financieel adviseurs" },
          offers: { "@type": "Offer", url: x.u || ORG[x.a].url, availability: x.p > 0 ? "https://schema.org/InStock" : "https://schema.org/SoldOut", priceCurrency: "EUR", ...(bedrag(x.prijs) ? { price: bedrag(x.prijs) } : {}) } })),
        { "@type": "FAQPage", "@id": url + "#faq", mainEntity: FAQ.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] }));
'''+s[b:]
# 5. llms.txt
rep('''    + `## Gidsen\\n\\n''','''    + `## Opleidingsagenda\\n\\n- [Opleidingsagenda voor financieel adviseurs](${SITE}opleidingsagenda/): opleidingen, PE Wft-examentrajecten, examentrainingen, webinars en masterclasses voor hypotheekadviseurs, verzekeringsadviseurs en financieel planners van DFO Opleidingen, de NVHP en Impact, met datum, locatie, PE-punten (SEH, CFP) en prijs. Inschrijven gaat via de aanbieder.\\n${["Impact", "DFO"].map(a => `- ${a}: ${(a === "Impact" ? D.OAG.impact : D.OAG.dfo.cursussen).length} opleidingen, waaronder ${(a === "Impact" ? D.OAG.impact : D.OAG.dfo.cursussen).slice(0, 6).map(x => x.t).join("; ")}`).join("\\n")}\\n- NVHP: masterclasses voor hypotheekadviseurs, met live data en vrije plekken in de agenda\\n\\n`
    + `## Gidsen\\n\\n''')
open(p,'w',encoding='utf-8').write(s)

# --- template: filter blijft in beeld + filterstand in de URL
t=R+'template.html'; s=open(t,encoding='utf-8').read()
rep('''    .mcl-filter{display:flex;flex-wrap:wrap;gap:14px 20px;align-items:flex-end}''',
    '''    .mcl-filter{display:flex;flex-wrap:wrap;gap:14px 20px;align-items:flex-end}
    #oag-filter{position:sticky;top:0;z-index:30;box-shadow:0 6px 18px rgba(0,16,35,.10)}
    @media (max-width:760px){ #oag-filter{gap:8px 12px;padding:12px} #oag-filter label{flex:1 1 140px;font-size:.78rem} }''')
rep('''<div class="panel cut mcl-filter" role="search" aria-label="Filter de opleidingsagenda">''','''<div class="panel cut mcl-filter" id="oag-filter" role="search" aria-label="Filter de opleidingsagenda">''')
rep('''  $("#oag-a").value = ["DFO","NVHP"].includes(params.get("a")) ? params.get("a") : "";''',
'''  $("#oag-a").value = ["DFO","NVHP","Impact"].includes(params.get("a")) ? params.get("a") : "";
  if (gebieden.includes(params.get("g"))) $("#oag-g").value = params.get("g");
  $("#oag-vrij").checked = params.get("vrij") === "1";
  const bewaar = () => { const u = new URLSearchParams(); const q = $("#oag-q").value.trim(); if (q) u.set("q", q); if ($("#oag-a").value) u.set("a", $("#oag-a").value); if ($("#oag-g").value) u.set("g", $("#oag-g").value); if ($("#oag-vrij").checked) u.set("vrij", "1");
    try { history.replaceState(null, "", "#/opleidingsagenda" + (u.toString() ? "?" + u : "")); } catch (e) {} };''')
rep('''  ["oag-q","oag-a","oag-g","oag-vrij"].forEach(id => document.getElementById(id).addEventListener("input", teken));''',
    '''  ["oag-q","oag-a","oag-g","oag-vrij"].forEach(id => document.getElementById(id).addEventListener("input", () => { teken(); bewaar(); }));''')
open(t,'w',encoding='utf-8').write(s); print('ok')
