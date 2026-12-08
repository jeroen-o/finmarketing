R='/home/user/finmarketing/bouw/'
def patch(fn, reps):
    s=open(R+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:60],s.count(a)); s=s.replace(a,b)
    open(R+fn,'w',encoding='utf-8').write(s)

GIDS_JS = r'''  /* ---------- gidsen: pijlerpagina's voor SEO en GEO (inhoud in bouw/gidsen.js) ---------- */
  const GIDSEN = require("./gidsen.js");
  const itemMap = Object.fromEntries(D.ITEMS.map(i => [i.id, i]));
  const mdg = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const ankerg = s => s.toLowerCase().replace(/^stap \d+\.\s*/, "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  for (const g of GIDSEN) {
    const rel = `${g.slug}/index.html`, url = SITE + g.slug + "/", img = `assets/og/gids-${g.slug}.jpg`;
    await ogPagina(img, g.kicker, g.h1, g.lead, "Gratis");
    const tegels = ids => `<div class="grid">${ids.map(id => { const i = itemMap[id]; if (!i) throw new Error("gids " + g.slug + ": onbekend item " + id);
      return `<a href="/item/${id}/">${esc(i.title)}<small>${esc(kort(i.summary, 95))}</small></a>`; }).join("")}</div>`;
    const gidsTegels = slugs => `<div class="grid">${slugs.map(s => { const x = GIDSEN.find(y => y.slug === s); return `<a href="/${s}/">${esc(x.h1)}<small>${esc(kort(x.desc, 110))}</small></a>`; }).join("")}</div>`;
    const body = `<div class="card"><h2>In het kort</h2><ul>${g.kort.map(k => `<li>${mdg(k)}</li>`).join("")}</ul></div>`
      + `<div class="card"><h2>Inhoud</h2><ol>${g.secties.map(s => `<li><a href="#${ankerg(s.h)}">${esc(s.h)}</a></li>`).join("")}<li><a href="#veelgestelde-vragen">Veelgestelde vragen</a></li></ol></div>`
      + g.secties.map(s => `<section class="card" id="${ankerg(s.h)}"><h2>${esc(s.h)}</h2>${(s.p || []).map(t => `<p>${mdg(t)}</p>`).join("")}${s.ul ? `<ul>${s.ul.map(t => `<li>${mdg(t)}</li>`).join("")}</ul>` : ""}`
        + `${s.gidsen ? gidsTegels(s.gidsen) : ""}${s.items && s.items.length ? `<h3>Gratis op Marketingbieb.nl</h3>${tegels(s.items)}` : ""}</section>`).join("")
      + `<section class="card" id="veelgestelde-vragen"><h2>Veelgestelde vragen</h2>${g.faq.map(f => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}</section>`
      + `<div class="card"><h2>Meer gidsen</h2>${gidsTegels(GIDSEN.filter(x => x.slug !== g.slug).map(x => x.slug))}</div>`
      + `<p class="note">Algemene informatie voor financieel adviseurs, geen juridisch of compliance-advies. Laat uitingen toetsen door je compliance officer. Bijgewerkt: ${VANDAAG}.</p>`;
    schrijf(rel, pagina({ rel, img, titel: g.titel, desc: g.desc, h1: g.h1, lead: g.lead, crumbs: [{ name: "Gidsen", item: SITE + "marketing-voor-financieel-adviseurs/" }, ...(g.slug === "marketing-voor-financieel-adviseurs" ? [] : [{ name: g.h1, item: url }])],
      badges: `<span class="badge">Gids</span><span class="badge">Gratis</span>`, cta: { href: "/#/", label: "Bekijk al het gratis materiaal" }, body,
      jsonld: [{ "@type": "Article", "@id": url + "#artikel", headline: g.h1, name: g.titel.replace(/ \| Marketingbieb\.nl$/, ""), description: g.desc, abstract: g.lead, url, mainEntityOfPage: url, inLanguage: "nl-NL", image: SITE + img,
          datePublished: "2026-12-08", dateModified: VANDAAG, author: { "@id": SITE + "#blinqx" }, publisher: { "@id": SITE + "#blinqx" }, isPartOf: { "@id": SITE + "#website" },
          about: g.over.map(n => ({ "@type": "Thing", name: n })), audience: { "@type": "Audience", audienceType: "Hypotheekadviseurs, assurantiekantoren en financieel adviseurs" },
          hasPart: g.secties.map(s => ({ "@type": "WebPageElement", name: s.h, url: url + "#" + ankerg(s.h) })) },
        { "@type": "FAQPage", "@id": url + "#faq", mainEntity: g.faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] }));
    sitemap.push({ loc: url, pri: "0.9" });
  }
  const gidsLinks = GIDSEN.map(g => `<a href="/${g.slug}/">${esc(g.h1)}</a>`).join(" · ");

  /* ---------- crawlbare inhoud in index.html'''

patch('seo.js', [
 ('''  /* ---------- crawlbare inhoud in index.html''', GIDS_JS),
 # sitebrede links in de footer van alle statische pagina's
 ('''<p>Alle materialen worden kosteloos en zonder garantie ter beschikking gesteld; gebruik is voor eigen rekening en risico.''',
  '''<p><b>Gidsen:</b> <a href="/marketing-voor-het-hypotheekkantoor/">Marketing voor het hypotheekkantoor</a> · <a href="/marketing-voor-assurantiekantoor/">Marketing voor het assurantiekantoor</a> · <a href="/marketing-voor-financieel-adviseurs/">Marketing voor financieel adviseurs</a></p><p>Alle materialen worden kosteloos en zonder garantie ter beschikking gesteld; gebruik is voor eigen rekening en risico.'''),
 # crawlbare startpagina
 ('''+ `<h2><a href="/kennisbank/">Hypotheek kennisbank</a></h2></div></main>`;''',
  '''+ `<h2><a href="/kennisbank/">Hypotheek kennisbank</a></h2><h2>Gidsen</h2><p>${gidsLinks}</p></div></main>`;'''),
 # llms.txt
 ('''    + D.CATS.map(c => `## ${c.title}''',
  '''    + `## Gidsen\\n\\n${GIDSEN.map(g => `- [${g.h1}](${SITE}${g.slug}/): ${g.desc}`).join("\\n")}\\n\\n`
    + D.CATS.map(c => `## ${c.title}'''),
])

# SPA-footer: sitebrede links naar de gidsen
patch('template.html', [
 ('''<div class="fbottom"><span>© 2026 Blinqx Verzekering &amp; Hypotheek</span>''',
  '''<p class="fgidsen" style="margin:0 0 12px;font-size:.88rem"><b>Gidsen:</b> <a href="/marketing-voor-het-hypotheekkantoor/">Marketing voor het hypotheekkantoor</a> · <a href="/marketing-voor-assurantiekantoor/">Marketing voor het assurantiekantoor</a> · <a href="/marketing-voor-financieel-adviseurs/">Marketing voor financieel adviseurs</a></p>
    <div class="fbottom"><span>© 2026 Blinqx Verzekering &amp; Hypotheek</span>'''),
])
print('ok')
