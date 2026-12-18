/* SEO/GEO-bouwstap: maakt statische, crawlbare pagina's naast de app.
   Gebruik: node bouw/seo.js   (na python3 bouw/build.py; vereist Playwright)
   Maakt: item/<id>/index.html, kennisbank/<slug>/index.html, kennisbank/index.html,
          categorie/<id>/index.html, sitemap.xml, robots.txt, llms.txt, assets/logo.png,
          deelplaatjes assets/og.jpg en assets/og/*.jpg, favicon.svg/.ico, apple-touch-icon.png, site.webmanifest */
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const R = path.resolve(__dirname, ".."), SITE = "https://marketingbieb.nl/";
const VANDAAG = new Date().toISOString().slice(0, 10);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const kort = (s, n = 158) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)).replace(/[,;:.\s]+$/, "") + "…"; };
const schrijf = (rel, inhoud) => { const f = path.join(R, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, inhoud); };
const MODEL = { gratis: "Gratis", freemium: "Freemium", betaald: "Betaald", aanvraag: "Op aanvraag" };

(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto("file://" + path.join(R, "index.html") + "#/");
  const D = await p.evaluate(() => ({
    ITEMS: ITEMS.map(i => ({ ...i, data: undefined, dataId: i.data?.id })), CATS, KB,
    CAMP: CAMP.map(c => ({ id: c.id, waarom: c.waarom, blokken: c.blokken, doelgroep: c.doelgroep, watDoen: c.watDoen, stappen: c.stappen, sjablonen: c.sjablonen, compliance: c.compliance })),
    SEL: SEL.map(s => ({ id: s.id, tekst: s.tekst, punten: s.punten, extra: s.extra, tip: s.tip, voorbeeld: s.voorbeeld, compliance: s.compliance })),
    CHECKS: Object.fromEntries(Object.entries(CHECKS).map(([k, c]) => [k, { h1: c.h1, intro: c.intro, secties: c.secties.map(s => ({ titel: s.titel, items: s.items.map(i => i.q) })) }])),
    FORMS: FORMS.map(f => ({ id: f.id, titel: f.titel, intro: f.intro, stappen: f.stappen.map(s => ({ titel: s.titel, vragen: s.vragen.map(q => q.v) })) })),
    NB: { title: NB.title, intro: NB.intro, sections: NB.sections }, TOEG, INNOLAB, OAG: OPL_AGENDA, REKENTOOLS: typeof REKENTOOLS !== "undefined" ? REKENTOOLS : [], LOGO: getComputedStyle(document.querySelector(".logo")).backgroundImage
  }));
  const kbSlug = a => a.u.replace(/\/+$/, "").split("/").pop();

  /* ---------- assets ---------- */
  const logoB64 = (D.LOGO.match(/base64,([^")]+)/) || [])[1];
  if (logoB64) schrijf("assets/logo.png", Buffer.from(logoB64, "base64"));
  schrijf("favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 36"><path d="M16 0l16 9v18l-16 9L0 27V9z" fill="#FFCD00"/><path d="M16 7l9 5v12l-9 5-9-5V12z" fill="#000"/></svg>`);
  /* ---------- favicons ---------- */
  const HEX = (k, bin) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 36"><path d="M16 0l16 9v18l-16 9L0 27V9z" fill="${k}"/><path d="M16 7l9 5v12l-9 5-9-5V12z" fill="${bin}"/></svg>`;
  const icoon = async (maat, achter) => {
    await p.setViewportSize({ width: maat, height: maat });
    await p.setContent(`<html><body style="margin:0;width:${maat}px;height:${maat}px;display:grid;place-items:center;background:${achter || "transparent"}"><div style="width:${achter ? 66 : 100}%;height:${achter ? 66 : 100}%;display:grid;place-items:center">${HEX("#FFCD00", "#000").replace("<svg ", `<svg style="height:100%;width:auto" `)}</div></body></html>`);
    return p.screenshot({ omitBackground: !achter });
  };
  const fav32 = await icoon(32);
  schrijf("favicon-32.png", fav32);
  schrijf("apple-touch-icon.png", await icoon(180, "#000"));
  schrijf("assets/icon-192.png", await icoon(192, "#000"));
  schrijf("assets/icon-512.png", await icoon(512, "#000"));
  { const kop = Buffer.alloc(22); kop.writeUInt16LE(0, 0); kop.writeUInt16LE(1, 2); kop.writeUInt16LE(1, 4);
    kop.writeUInt8(32, 6); kop.writeUInt8(32, 7); kop.writeUInt16LE(1, 10); kop.writeUInt16LE(32, 12); kop.writeUInt32LE(fav32.length, 14); kop.writeUInt32LE(22, 18);
    schrijf("favicon.ico", Buffer.concat([kop, fav32])); }
  schrijf("site.webmanifest", JSON.stringify({ name: "Marketingbieb.nl", short_name: "Marketingbieb", description: "De marketingbibliotheek voor de financieel adviseur", start_url: "/", display: "standalone", background_color: "#E4EAF1", theme_color: "#FFCD00", lang: "nl",
    icons: [{ src: "/assets/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/assets/icon-512.png", sizes: "512x512", type: "image/png" }] }, null, 1));

  /* ---------- deelplaatjes (WhatsApp, Facebook, LinkedIn): 1200 x 630, jpg ---------- */
  const LOGO_IMG = `<img src="data:image/png;base64,${logoB64}" style="height:56px;display:block">`;
  const plaatje = async (rel, html) => { await p.setViewportSize({ width: 1200, height: 630 }); await p.setContent(html); await p.waitForTimeout(60); schrijf(rel, await p.screenshot({ type: "jpeg", quality: 84 })); };
  const BASIS = `margin:0;width:1200px;height:630px;background:#FFCD00;font-family:Inter,'Segoe UI',Helvetica,Arial,sans-serif;color:#000;position:relative;overflow:hidden`;
  const VOET = `<div style="position:absolute;left:0;right:0;bottom:0;height:64px;background:#000;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 80px;font-size:23px"><b style="color:#FFCD00">marketingbieb.nl</b><span>de marketingbibliotheek voor de financieel adviseur</span></div>`;
  const kaart = (x, y, r, kop, tekst, w = 400) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;transform:rotate(${r}deg);background:#fff;padding:22px 24px;box-shadow:0 18px 40px rgba(0,0,0,.18);clip-path:polygon(18px 0,100% 0,100% 100%,0 100%,0 18px)"><div style="font-size:15px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:#7a6000">${kop}</div><div style="font-size:24px;font-weight:800;line-height:1.2;margin-top:8px">${tekst}</div></div>`;
  await plaatje("assets/og.jpg", `<html><body style="${BASIS}">
    <svg style="position:absolute;right:-90px;top:-70px" width="560" height="630" viewBox="0 0 32 36"><path d="M16 0l16 9v18l-16 9L0 27V9z" fill="#FFE066"/></svg>
    <div style="position:absolute;left:80px;top:62px;width:600px">${LOGO_IMG}
      <div style="font-size:72px;font-weight:800;line-height:1.02;margin-top:38px;letter-spacing:-.02em">Marketingbieb.nl</div>
      <div style="font-size:36px;font-weight:800;line-height:1.2;margin-top:16px">Gratis marketing voor je adviespraktijk</div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:28px">${["Campagnes", "Social posts", "Klanttools", "Nieuwsbrieven", "Kennisbank"].map(t => `<span style="background:#000;color:#fff;font-size:21px;font-weight:700;padding:8px 14px">${t}</span>`).join("")}</div>
      <div style="font-size:23px;margin-top:22px;color:#26364a">${D.ITEMS.length}+ items, direct te gebruiken in je eigen huisstijl</div></div>
    ${kaart(770, 70, 4, "Social post · maart", "Klopt je WOZ-waarde wel?", 360)}
    ${kaart(720, 230, -3, "Klantcheck", "Woontoekomst: blijven of gaan?", 380)}
    ${kaart(790, 392, 2, "Nieuwsbrief", "Hypotheekbeleid 2027", 340)}
    ${VOET}</body></html>`);
  const fsz = t => t.length > 90 ? 40 : t.length > 64 ? 48 : t.length > 40 ? 56 : 64;
  const ogPagina = (rel, kicker, titel, sub, badge) => plaatje(rel, `<html><body style="${BASIS}">
    <svg style="position:absolute;right:-120px;top:-80px" width="520" height="590" viewBox="0 0 32 36"><path d="M16 0l16 9v18l-16 9L0 27V9z" fill="#FFE066"/></svg>
    <svg style="position:absolute;right:70px;top:70px" width="150" height="170" viewBox="0 0 32 36"><path d="M16 0l16 9v18l-16 9L0 27V9z" fill="#000"/><path d="M16 7l9 5v12l-9 5-9-5V12z" fill="#FFCD00"/></svg>
    <div style="position:absolute;left:80px;top:58px;width:860px">${LOGO_IMG}
      <div style="display:flex;gap:10px;margin-top:40px">${[kicker, badge].filter(Boolean).map((t, k) => `<span style="background:${k ? "#fff" : "#000"};color:${k ? "#000" : "#fff"};font-size:20px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;padding:7px 12px">${esc(t)}</span>`).join("")}</div>
      <div style="font-size:${fsz(titel)}px;font-weight:800;line-height:1.08;margin-top:22px;letter-spacing:-.01em">${esc(titel)}</div>
      ${sub ? `<div style="font-size:25px;line-height:1.4;margin-top:18px;color:#26364a;max-width:820px">${esc(kort(sub, 150))}</div>` : ""}</div>
    ${VOET}</body></html>`);


  /* ---------- sjabloon ---------- */
  const CSS = `:root{--y:#FFCD00;--k:#000;--ink:#001023;--muted:#56677c;--bg:#E4EAF1;--line:#dbe3ec}*{box-sizing:border-box}body{margin:0;font-family:Inter,"Segoe UI",Helvetica,Arial,sans-serif;color:var(--ink);background:var(--bg);line-height:1.6}a{color:inherit}header{background:var(--y)}header .w{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:14px 16px}header img{height:40px}header .logo-lab{display:block;height:44px;width:auto;max-width:100%}@media (max-width:560px){header .logo-lab{height:34px}}header b{font-size:.95rem}header nav{margin-left:auto;display:flex;gap:6px;flex-wrap:wrap}header nav a{text-decoration:none;font-weight:700;font-size:.9rem;padding:6px 8px}.w{max-width:960px;margin:0 auto;padding:0 16px}.hero{background:var(--y);padding:10px 0 34px}.crumb{font-size:.82rem;margin-bottom:10px}.crumb a{text-decoration:none}h1{font-size:clamp(1.6rem,4vw,2.3rem);line-height:1.15;margin:6px 0 10px}h2{font-size:1.25rem;margin:0 0 10px}.lead{font-size:1.08rem;max-width:760px}.badge{display:inline-block;font-size:.72rem;font-weight:800;text-transform:uppercase;letter-spacing:.05em;padding:4px 8px;background:#fff;margin-right:4px}.cta{display:inline-block;background:var(--k);color:#fff;font-weight:800;text-decoration:none;padding:12px 18px;margin-top:8px}.card{background:#fff;padding:20px 22px;margin:18px 0;clip-path:polygon(18px 0,100% 0,100% 100%,0 100%,0 18px)}ul{padding-left:20px}li{margin:4px 0}.links a{display:block;padding:8px 10px;background:#F4F7F9;margin:6px 0;text-decoration:none;font-weight:700}.note{background:#FFF0B3;border-left:6px solid var(--y);padding:12px 14px;font-size:.9rem}.tpl{background:#F4F7F9;padding:12px 14px;white-space:pre-wrap;font-size:.92rem}footer{background:#000;color:#fff;padding:28px 0;margin-top:30px;font-size:.88rem}footer a{color:var(--y)}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}.grid a{background:#fff;padding:14px;text-decoration:none;display:block}.grid small{display:block;color:var(--muted);font-weight:400}.skip{position:absolute;left:-9999px;top:0}.skip:focus{left:12px;top:12px;z-index:9;background:#000;color:#fff;padding:10px 14px;font-weight:800}:focus-visible{outline:3px solid #000;outline-offset:2px}footer :focus-visible{outline-color:var(--y)}main:focus{outline:none}@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}.deel{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:.8rem;margin:0 0 12px}.deel b{font-weight:800}.deel a,.deel button{background:rgba(255,255,255,.75);border:0;padding:4px 9px;font:inherit;font-weight:700;text-decoration:none;color:var(--k);cursor:pointer}.deel a:hover,.deel button:hover{background:#fff}main,h1,.crumb,.lead,li,p,.links a{overflow-wrap:break-word;word-break:break-word}header nav a{padding:6px 5px}@media(max-width:420px){header b{font-size:.85rem}header img{height:32px}}`;
  const ORG = { "@type": "Organization", "@id": SITE + "#blinqx", name: "Blinqx Verzekering & Hypotheek", url: "https://verzekeringhypotheek.blinqx.tech/", logo: SITE + "assets/logo.png", address: { "@type": "PostalAddress", streetAddress: "Hullenbergweg 109", postalCode: "1101 CL", addressLocality: "Amsterdam", addressCountry: "NL" }, telephone: "+31207582111" };
  const WEBSITE = { "@type": "WebSite", "@id": SITE + "#website", name: "Marketingbieb.nl", alternateName: "Marketingbieb", url: SITE, inLanguage: "nl-NL", description: "De marketingbibliotheek voor de financieel adviseur: gratis en freemium campagnes, klanttools, nieuwsbrieven en een hypotheekkennisbank.", publisher: { "@id": SITE + "#blinqx" } };
  const deel = (url, t) => { const u = encodeURIComponent(url), tt = encodeURIComponent(t + " | Marketingbieb.nl"), mb = encodeURIComponent(t + "\n\n" + url);
    return `<div class="deel" aria-label="Deel deze pagina"><b>Delen:</b><a href="https://www.linkedin.com/sharing/share-offsite/?url=${u}" target="_blank" rel="noopener">LinkedIn</a><a href="https://www.facebook.com/sharer/sharer.php?u=${u}" target="_blank" rel="noopener">Facebook</a><a href="mailto:?subject=${tt}&amp;body=${mb}">E-mail</a><a href="https://wa.me/?text=${tt}%20${u}" target="_blank" rel="noopener">WhatsApp</a><button type="button" onclick="navigator.clipboard&&navigator.clipboard.writeText('${url}').then(()=>{this.textContent='Gekopieerd'})">Link kopiëren</button></div>`; };
  const pagina = ({ rel, titel, desc, h1, crumbs, badges = "", lead = "", body, cta, jsonld = [], noindex = false, canonical, modified = VANDAAG, img = "assets/og.jpg" }) => {
    const url = SITE + rel.replace(/index\.html$/, "");
    const ld = { "@context": "https://schema.org", "@graph": [ORG, WEBSITE, { "@type": "BreadcrumbList", itemListElement: [{ name: "Home", item: SITE }, ...crumbs].map((c, k) => ({ "@type": "ListItem", position: k + 1, name: c.name, item: c.item })) }, ...jsonld] };
    return `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titel)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(canonical || url)}">${noindex ? `<meta name="robots" content="noindex,follow">` : ""}
<meta property="og:type" content="article"><meta property="og:site_name" content="Marketingbieb.nl"><meta property="og:title" content="${esc(h1)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(url)}"><meta property="og:image" content="${SITE}${img}"><meta property="og:image:secure_url" content="${SITE}${img}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(h1)}"><meta name="twitter:title" content="${esc(h1)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${SITE}${img}"><meta property="og:locale" content="nl_NL"><meta name="twitter:card" content="summary_large_image">
<meta property="article:modified_time" content="${modified}"><link rel="icon" href="/favicon.ico" sizes="32x32"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest"><meta name="theme-color" content="#FFCD00">
<script type="application/ld+json">${JSON.stringify(ld)}</script><style>${CSS}</style></head><body>
<a class="skip" href="#inhoud">Naar de inhoud</a><header><div class="w"><a href="/" aria-label="Marketingbieb.nl, Blinqx Verzekering &amp; Hypotheek InnovationLab, home" style="color:#000;display:block"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 418 64" class="logo-lab" aria-hidden="true" focusable="false"><g transform="translate(0,1) scale(1.72)"><path d="M16 0l16 9v18l-16 9L0 27V9z" fill="#FFCD00"/><path d="M16 5.5l11.5 6.5v13L16 31.5 4.5 25V12z" fill="#000"/><path d="M14 10.5h4M14.6 10.5v5.2l-4.3 7.4c-.6 1 .1 2.2 1.3 2.2h8.8c1.2 0 1.9-1.2 1.3-2.2l-4.3-7.4v-5.2" fill="none" stroke="#FFCD00" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.2 20.2h7.6l1.6 2.8c.3.6-.1 1.2-.7 1.2h-9.4c-.6 0-1-.6-.7-1.2z" fill="#FFCD00"/><circle cx="17.4" cy="13" r=".7" fill="#FFCD00"/><circle cx="15.6" cy="17.6" r=".55" fill="#FFCD00"/></g><g font-family="Inter,'Segoe UI',Helvetica,Arial,sans-serif"><text x="68" y="31" font-size="29" font-weight="800" letter-spacing="-.6" fill="currentColor">Blinqx</text><text x="69" y="52" font-size="13.5" font-weight="600" fill="currentColor">Verzekering &amp; Hypotheek</text><rect x="248" y="6" width="2" height="52" fill="currentColor" opacity=".35"/><rect x="262" y="5" width="156" height="30" fill="#000"/><text x="271" y="27" font-size="18.5" font-weight="800" fill="#FFCD00" letter-spacing=".2">InnovationLab</text><text x="263" y="56" font-size="15.5" font-weight="700" fill="currentColor">Marketingbieb.nl</text></g></svg></a>
<nav><a href="/">Home</a><a href="/categorie/content/">Content</a><a href="/categorie/campagnes/">Campagnes</a><a href="/categorie/klanttools/">Klanttools</a><a href="/kennisbank/">Kennisbank</a><a href="/marketing-voor-financieel-adviseurs/">Gidsen</a></nav></div></header>
<section class="hero" aria-label="Paginakop"><div class="w"><div class="crumb"><a href="/">Home</a>${crumbs.map(c => ` / <a href="${esc(c.item.replace(SITE, "/"))}">${esc(c.name)}</a>`).join("")}</div>${deel(url, h1)}${badges}<h1>${esc(h1)}</h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ""}${cta ? `<a class="cta" href="${esc(cta.href)}">${esc(cta.label)} →</a>` : ""}</div></section>
<main class="w" id="inhoud" tabindex="-1">${body}</main>
<footer><div class="w"><p><img src="/assets/blinqx-vh-wit.png" width="900" height="155" alt="Blinqx Verzekering &amp; Hypotheek" style="display:block;width:200px;height:auto;margin-bottom:12px"></p><p><b>Marketingbieb.nl</b> is een activiteit van Blinqx Verzekering &amp; Hypotheek, Hullenbergweg 109, 1101 CL Amsterdam. Vragen of wensen: <a href="mailto:jeroen.oversteegen@blinqx.tech">Jeroen Oversteegen</a>.</p>
<p><b>Gidsen:</b> <a href="/marketing-voor-het-hypotheekkantoor/">Marketing voor het hypotheekkantoor</a> · <a href="/marketing-voor-assurantiekantoor/">Marketing voor het assurantiekantoor</a> · <a href="/marketing-voor-de-hypotheekadviseur/">Marketing voor de hypotheekadviseur</a> · <a href="/marketing-voor-de-assurantieadviseur/">Marketing voor de assurantieadviseur</a> · <a href="/marketing-voor-financieel-adviseurs/">Marketing voor de financieel adviseur</a></p><p>Alle materialen worden kosteloos en zonder garantie ter beschikking gesteld; gebruik is voor eigen rekening en risico. De inhoud is algemene informatie en geen (financieel) advies. <a href="/#/disclaimer">Disclaimer</a> · <a href="/toegankelijkheid/">Toegankelijkheid</a> · <a href="/innovationlab/">InnovationLab</a> · Laatst bijgewerkt: ${modified}</p></div></footer></body></html>`;
  };
  const lijst = (titel, a) => a && a.length ? `<div class="card"><h2>${esc(titel)}</h2><ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : "";
  const sitemap = [{ loc: SITE, pri: "1.0" }, { loc: SITE + "kennisbank/", pri: "0.8" }, { loc: SITE + "tools/dossier-vertalen/", pri: "0.6" }, { loc: SITE + "tools/voortoets-zelfstandig/", pri: "0.6" }, { loc: SITE + "tools/voortoets-zelfstandig/handleiding.html", pri: "0.5" }];

  /* ---------- categorie-pagina's ---------- */
  for (const c of D.CATS) {
    const items = D.ITEMS.filter(i => i.cat === c.id);
    const rel = `categorie/${c.id}/index.html`;
    await ogPagina(`assets/og/categorie-${c.id}.jpg`, "Categorie", c.title, c.desc, `${items.length} items`);
    schrijf(rel, pagina({ rel, img: `assets/og/categorie-${c.id}.jpg`, titel: `${c.title} voor financieel adviseurs | Marketingbieb.nl`, desc: kort(c.desc + " " + items.length + " items, gratis of freemium."), h1: c.title, lead: c.desc, crumbs: [{ name: c.title, item: SITE + `categorie/${c.id}/` }],
      cta: { href: `/#/?cat=${c.id}`, label: "Open deze categorie in de bibliotheek" },
      body: `<div class="grid" style="margin-top:18px">${items.map(i => `<a href="/item/${i.id}/"><b>${esc(i.title)}</b><small>${esc(MODEL[i.model] || "")} · ${esc(kort(i.summary, 120))}</small></a>`).join("")}</div>`,
      jsonld: [{ "@type": "CollectionPage", name: c.title, description: c.desc, url: SITE + `categorie/${c.id}/`, isPartOf: { "@id": SITE + "#website" }, hasPart: items.map(i => ({ "@type": "WebPage", name: i.title, url: SITE + `item/${i.id}/` })) }] }));
    sitemap.push({ loc: SITE + `categorie/${c.id}/`, pri: "0.7" });
  }

  /* ---------- item-pagina's ---------- */
  for (const i of D.ITEMS) {
    const c = D.CATS.find(x => x.id === i.cat) || { id: i.cat, title: i.cat };
    let extra = "";
    const camp = D.CAMP.find(x => x.id === i.id), sel = D.SEL.find(x => x.id === i.id), chk = D.CHECKS[i.id], frm = D.FORMS.find(x => x.id === i.id);
    if (camp) extra += `<div class="card"><h2>Waarom deze campagne?</h2>${(camp.waarom || []).map(x => `<p>${esc(x)}</p>`).join("")}</div>`
      + (camp.blokken || []).map(([h, l]) => lijst(h, l)).join("") + lijst("Doelgroep", camp.doelgroep)
      + (camp.stappen ? `<div class="card"><h2>Zo pak je het aan</h2><ol>${camp.stappen.map(([h, d]) => `<li><b>${esc(h)}.</b> ${esc(d)}</li>`).join("")}</ol></div>` : "")
      + (camp.sjablonen || []).map(s => `<div class="card"><h2>${esc(s.naam)}</h2><p><b>Onderwerp:</b> ${esc(s.onderwerp.replace(/\{[a-z]+\}/g, "…"))}</p><div class="tpl">${esc(s.tekst.replace(/\{aanhef\}/g, "Beste [naam]").replace(/\{(kantoor|adviseur|tel|email|web)\}/g, "[$1]").replace(/^## /gm, "").replace(/^- /gm, "• "))}</div></div>`).join("")
      + (camp.compliance ? `<p class="note"><b>Let op, AFM/compliance:</b> ${esc(camp.compliance)}</p>` : "");
    if (sel) extra += `<div class="card"><h2>Over deze selectie</h2>${(sel.tekst || []).map(x => `<p>${esc(x)}</p>`).join("")}${sel.punten ? `<ul>${sel.punten.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}${sel.extra ? `<p>${esc(sel.extra)}</p>` : ""}${sel.tip ? `<p><b>Tip:</b> ${esc(sel.tip)}</p>` : ""}</div>` + (sel.compliance ? `<p class="note"><b>Let op, AFM/compliance:</b> ${esc(sel.compliance)}</p>` : "");
    if (chk) extra += `<div class="card"><h2>${esc(chk.h1)}</h2><p>${esc(chk.intro)}</p>${chk.secties.map(s => `<h3>${esc(s.titel)}</h3><ul>${s.items.map(q => `<li>${esc(q)}</li>`).join("")}</ul>`).join("")}</div>`;
    if (frm) extra += `<div class="card"><h2>${esc(frm.titel)}</h2>${frm.intro ? `<p>${esc(frm.intro)}</p>` : ""}${frm.stappen.map((s, k) => `<h3>${k + 1}. ${esc(s.titel)}</h3><ul>${s.vragen.map(q => `<li>${esc(q)}</li>`).join("")}</ul>`).join("")}</div>`;
    if (i.rekentools) extra += `<div class="card links"><h2>Rekentools (openen in een apart tabblad)</h2>${D.REKENTOOLS.map(g => `<h3>${esc(g.g)}</h3>${g.t.map(([n, u]) => `<a href="${esc(u)}" rel="noopener" target="_blank">${esc(n)}</a>`).join("")}`).join("")}<p><small>Indicatieve uitkomsten, geen financieel advies. De tools worden geleverd door Hypotheekbond.</small></p></div>`;
    if (i.kind === "nieuwsbrief") extra += D.NB.sections.map(s => `<div class="card"><h2>${esc(s.title)}</h2>${s.paras.map(x => `<p>${esc(x)}</p>`).join("")}${s.bullets.length ? `<ul>${s.bullets.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>`).join("");
    const waarschuwing = i.compliance && !(camp && camp.compliance === i.compliance) ? `<p class="note"><b>Let op, AFM/compliance:</b> ${esc(i.compliance)}</p>` : "";
    if (i.opl) extra += i.opl.modules.filter(m => m.html && !m.quiz).map((m, k) => `<div class="card"><h2>${k + 1}. ${esc(m.titel)}</h2>${m.html}</div>`).join("");
    const body = waarschuwing + lijst("Wat zit erin?", i.contents) + lijst("Gratis", i.free) + (i.premium ? lijst(`${i.priceLabel || "Premium"}: ${i.price || "op aanvraag"}`, i.premium) : "") + lijst("Zo zet je het in", i.useCases) + extra
      + (i.links ? `<div class="card links"><h2>Links</h2>${i.links.map(l => { const intern = l.url.startsWith("#"); const href = intern ? "/" + l.url : (/^https?:|^mailto:/.test(l.url) ? l.url : "/" + l.url); return `<a href="${esc(href)}"${intern || !/^https?:/.test(href) ? "" : ' rel="noopener" target="_blank"'}>${esc(l.label)}</a>`; }).join("")}</div>` : "")
      + `<div class="card"><h2>Inzetbaar via</h2><p>${esc((i.channels || []).join(" · "))}</p><p><small>Aanbieder: ${esc(i.by)}</small></p></div>`
      + `<div class="card"><h2>Meer in ${esc(c.title)}</h2><div class="grid">${D.ITEMS.filter(x => x.cat === i.cat && x.id !== i.id).slice(0, 6).map(x => `<a href="/item/${x.id}/"><b>${esc(x.title)}</b></a>`).join("")}</div></div>`;
    const rel = `item/${i.id}/index.html`, url = SITE + `item/${i.id}/`;
    await ogPagina(`assets/og/${i.id}.jpg`, c.title, i.title, i.summary, MODEL[i.model] || "");
    schrijf(rel, pagina({ rel, img: `assets/og/${i.id}.jpg`, titel: `${i.title} | Marketingbieb.nl`, desc: kort(i.summary), h1: i.title, lead: i.summary,
      badges: `<span class="badge">${esc(MODEL[i.model] || "")}</span><span class="badge">${esc(c.title)}</span>`,
      crumbs: [{ name: c.title, item: SITE + `categorie/${c.id}/` }, { name: i.title, item: url }],
      cta: { href: `/#/item/${i.id}`, label: ["check", "verzekeringscheck", "woontoekomst", "aflossingsvrij", "vhr", "form", "lijfrente", "box3", "woningwaarde", "kansen", "insluiten"].includes(i.kind) || i.toolMotor ? "Open de tool" : "Open in de bibliotheek" },
      body, jsonld: [{ "@type": "WebPage", "@id": url, url, name: i.title, description: kort(i.summary, 300), inLanguage: "nl-NL", isPartOf: { "@id": SITE + "#website" }, about: (i.tags || []).slice(0, 8), dateModified: VANDAAG, publisher: { "@id": SITE + "#blinqx" }, audience: { "@type": "Audience", audienceType: "Financieel adviseurs en hypotheekadviseurs" } }] }));
    sitemap.push({ loc: url, pri: "0.6" });
  }

  /* ---------- kennisbank ---------- */
  const kbIdx = [];
  for (const a of D.KB) {
    if (!a.b) continue;
    const slug = kbSlug(a), rel = `kennisbank/${slug}/index.html`, url = SITE + `kennisbank/${slug}/`;
    const eigen = a.s === "bijgewerkt" || a.s === "historisch", noindex = a.s === "controleren";
    const html = a.b.split("\n").map(l => l.startsWith("• ") ? `<li>${esc(l.slice(2))}</li>` : `<p>${esc(l)}</p>`).join("").replace(/(<li>.*?<\/li>)+/g, m => `<ul>${m}</ul>`);
    const label = a.s === "bijgewerkt" ? "Bijgewerkt november 2026" : a.s === "historisch" ? "Historisch" : a.s === "controleren" ? "Nog te controleren" : "";
    schrijf(rel, pagina({ rel, img: "assets/og/kennisbank.jpg", titel: `${a.t} | Kennisbank Marketingbieb.nl`, desc: kort(a.b), h1: a.t, crumbs: [{ name: "Kennisbank", item: SITE + "kennisbank/" }, { name: a.t, item: url }],
      badges: `<span class="badge">${esc(a.th)}</span>${label ? `<span class="badge">${label}</span>` : ""}`,
      canonical: eigen ? url : a.u, noindex,
      cta: { href: `/#/kennisbank?a=${slug}`, label: "Bekijk in de kennisbank" },
      body: `<div class="card">${html}</div><p class="note">Bron: <a href="${esc(a.u)}" rel="noopener">Hypotheekbond-kennisbank</a>${eigen ? "; tekst gecontroleerd en bijgewerkt door Marketingbieb.nl (november 2026)" : ""}. Algemene informatie, geen persoonlijk advies.</p>${a.q && a.q.length ? `<p class="note"><b>Gecontroleerd met:</b> <br>${a.q.map(u => `<a href="${esc(u)}" rel="noopener">${esc(u.replace(/^https?:\/\/(www\.)?/, ""))}</a>`).join("<br>")}</p>` : ""}`,
      jsonld: [{ "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: a.t, acceptedAnswer: { "@type": "Answer", text: a.b.replace(/\n/g, " ") } }] }] }));
    kbIdx.push({ a, slug, label, noindex });
    if (!noindex && eigen) sitemap.push({ loc: url, pri: "0.5" });
  }
  const themas = [...new Set(kbIdx.map(x => x.a.th))];
  await ogPagina("assets/og/kennisbank.jpg", "Kennisbank", "Hypotheek kennisbank", `${kbIdx.length} korte uitlegartikelen over hypotheken, NHG, fiscaliteit, rente en kopen. Gecontroleerd en met bronnen.`, "Gratis");
  schrijf("kennisbank/index.html", pagina({ rel: "kennisbank/index.html", img: "assets/og/kennisbank.jpg", titel: "Hypotheek kennisbank voor adviseurs en klanten | Marketingbieb.nl", desc: `${kbIdx.length} korte uitlegartikelen over hypotheken, NHG, fiscaliteit, rente en kopen, gecontroleerd op de regels van 2027.`, h1: "Hypotheek kennisbank", lead: `${kbIdx.length} korte uitlegartikelen over hypotheken, wonen en fiscaliteit. Gecontroleerd in november 2026 op de regels voor 2027.`,
    crumbs: [{ name: "Kennisbank", item: SITE + "kennisbank/" }], cta: { href: "/#/kennisbank", label: "Zoeken in de kennisbank" },
    body: themas.map(th => `<div class="card"><h2>${esc(th)}</h2><ul>${kbIdx.filter(x => x.a.th === th).map(x => `<li><a href="/kennisbank/${x.slug}/">${esc(x.a.t)}</a>${x.label ? ` <small>(${x.label})</small>` : ""}</li>`).join("")}</ul></div>`).join(""),
    jsonld: [{ "@type": "CollectionPage", name: "Hypotheek kennisbank", url: SITE + "kennisbank/" }] }));

  /* ---------- toegankelijkheidsverklaring van de site ---------- */
  { const T = D.TOEG, url = SITE + "toegankelijkheid/";
    const link = t => esc(t).replace("jeroen.oversteegen@blinqx.tech", '<a href="mailto:jeroen.oversteegen@blinqx.tech">jeroen.oversteegen@blinqx.tech</a>').replace("020 - 758 21 11", '<a href="tel:+31207582111">020 - 758 21 11</a>').replace("Toegankelijkheidsverklaring voor het advieskantoor", '<a href="/toegankelijkheidsverklaring-advieskantoor/">Toegankelijkheidsverklaring voor het advieskantoor</a>');
    schrijf("toegankelijkheid/index.html", pagina({ rel: "toegankelijkheid/index.html", titel: "Toegankelijkheidsverklaring | Marketingbieb.nl", desc: "Hoe toegankelijk is Marketingbieb.nl, wat werkt nog niet en hoe krijg je toch hulp? Status, onderbouwing, knelpunten en contact.", h1: "Toegankelijkheidsverklaring", lead: T.intro,
      crumbs: [{ name: "Toegankelijkheid", item: url }],
      body: `<div class="card">${T.secties.map(s => `<h2>${esc(s.h)}</h2>${(s.p || []).map(t => `<p>${link(t)}</p>`).join("")}${s.ul ? `<ul>${s.ul.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}${s.p2 ? `<p>${esc(s.p2)}</p>` : ""}`).join("")}<p class="note">Deze verklaring is opgesteld op ${T.datum} en voor het laatst bijgewerkt op ${T.datum}.</p></div>`,
      jsonld: [{ "@type": "WebPage", "@id": url, url, name: "Toegankelijkheidsverklaring Marketingbieb.nl", inLanguage: "nl-NL", isPartOf: { "@id": SITE + "#website" }, publisher: { "@id": SITE + "#blinqx" } }] }));
    sitemap.push({ loc: url, pri: "0.3" }); }

  /* ---------- Opleidingsagenda ---------- */
  { const A = D.OAG, url = SITE + "opleidingsagenda/", nu = VANDAAG;
    const dagen = A.dfo.dagen.filter(x => x.d >= nu).sort((a, b) => (a.d + a.t).localeCompare(b.d + b.t));
    let nvhp = [];
    try { const t = require("child_process").execSync("curl -s --max-time 25 https://finrecht.nl/assets/mc-banner-data.js", { encoding: "utf8" });
      nvhp = JSON.parse(t.slice(t.indexOf("["), t.lastIndexOf("]") + 1)).filter(x => x.d >= nu); } catch (e) { nvhp = []; }
    const ev = [...dagen.map(x => ({ ...x, a: "DFO" })), ...nvhp.map(x => ({ t: x.t, d: x.d, l: x.l, p: x.p, u: x.u, a: "NVHP", b: x.b, e: x.e, g: "Hypotheken" }))]
      .sort((a, b) => (a.d + (a.b || "") + a.t).localeCompare(b.d + (b.b || "") + b.t));
    const ORG = { DFO: { "@type": "Organization", name: "DFO Opleidingen", url: "https://www.dfo-opleidingen.nl/" }, NVHP: { "@type": "Organization", name: "NVHP (Nederlandse Vereniging van Hypothecair Planners)", url: "https://mc.hypothecairplanner.nl/" }, Impact: { "@type": "Organization", name: "Impact Opleiding & Training", url: "https://www.impact.nu/" } };
    const bedrag = t => { const m = String(t || "").match(/([\d.]+,\d{2})/); return m ? Number(m[1].replace(/\./g, "").replace(",", ".")) : null; };
    const alleOpl = [...(A.impact || []).map(x => ({ ...x, a: "Impact" })), ...A.dfo.cursussen.map(x => ({ ...x, a: "DFO" }))];
    const FAQ = [
      { q: "Waar vind ik PE-opleidingen Wft voor hypotheek- en verzekeringsadviseurs?", a: "In deze opleidingsagenda staan de examentrajecten, examentrainingen en zelfstudiepakketten PE Wft van Impact, de trainingen en webinars van DFO Opleidingen en de masterclasses van de NVHP, met datum, locatie en prijs. Inschrijven doe je bij de aanbieder." },
      { q: "Wat is het verschil tussen PE Wft en PE-punten voor SEH of CFP?", a: "Voor Wft-diploma's geldt een verplichte permanente educatie, met PE-examens per periode (nu 2025 - 2028). PE-punten van de Stichting Erkenning Hypotheekadviseurs (SEH) of voor de CFP-titel horen bij een vrijwillige registratie of titel. Bij elke opleiding staat welke punten de aanbieder vermeldt." },
      { q: "Welke opleidingen zijn er voor de hypotheekadviseur?", a: "Onder meer de Opleiding tot Hypotheekadviseur, de Leergang Hypothecair Planner, examentrainingen Wft Hypothecair Krediet, PE-examentrajecten en masterclasses van de NVHP over onderwerpen als box 3, senioren en overwaarde en inkomensbepaling van ondernemers. Filter in de agenda op het werkgebied Hypotheken." },
      { q: "Wat kost een opleiding voor financieel adviseurs?", a: "Dat verschilt sterk: van een korte e-learning tot een meerdaagse opleiding of een CFP-traject. Bij elke opleiding staat de prijs zoals de aanbieder die vermeldt. Controleer bij de aanbieder of btw en examenkosten zijn inbegrepen; ontbreekt een prijs, dan staat er op aanvraag." },
      { q: "Hoe actueel is de opleidingsagenda?", a: "De gegevens van DFO en Impact hebben een vaste stand, die op de pagina staat. De data en vrije plekken van de NVHP-masterclasses worden bij elke publicatie en in de agenda met filters live bijgewerkt. Data, plekken en prijzen kunnen veranderen: de actuele stand staat bij de aanbieder." }];
    const dt = d => { const [y, m, dd] = d.split("-"); return `${+dd}-${+m}-${y}`; };
    schrijf("opleidingsagenda/index.html", pagina({ rel: "opleidingsagenda/index.html", titel: "Opleidingsagenda financieel adviseur: PE Wft, hypotheek- en schadeopleidingen | Marketingbieb.nl", desc: "Alle opleidingen, PE Wft-examentrajecten, trainingen, webinars en masterclasses voor hypotheekadviseurs, verzekeringsadviseurs en financieel planners van DFO, de NVHP en Impact: met datum, locatie, PE-punten en prijs.",
      h1: "Opleidingsagenda voor financieel adviseurs", lead: `Geplande opleidingen, trainingen, webinars en masterclasses van DFO Opleidingen, de NVHP en Impact. DFO- en Impact-gegevens: stand ${A.stand}. Inschrijven gaat via de aanbieder.`,
      crumbs: [{ name: "Opleidingsagenda", item: url }], cta: { href: "/#/opleidingsagenda", label: "Open de agenda met filters en live NVHP-plekken" },
      body: `<style>.og{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px;margin:12px 0 28px}.ok{display:flex;flex-direction:column;background:#fff;border:1px solid #dfe5ec;box-shadow:0 2px 10px rgba(0,16,35,.06)}.okop{position:relative;color:#fff;padding:16px 18px 18px;min-height:118px;display:flex;flex-direction:column;gap:6px;background:linear-gradient(135deg,#001023,#1d3557)}.okop.Impact{background:linear-gradient(135deg,#2b0a1e,#6b1239)}.okop.NVHP{background:linear-gradient(135deg,#0b2a4a,#155e75)}.okick{font-size:.7rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#FFCD00;padding-right:60px}.okt{font-size:1.05rem;font-weight:800;line-height:1.25;margin:0;color:#fff}.opill{position:absolute;top:12px;right:12px;background:#FFCD00;color:#000;font-size:.66rem;font-weight:800;text-transform:uppercase;padding:3px 7px}.odat{font-weight:800}.odat b{font-size:1.5rem}.obody{padding:12px 18px;flex:1;font-size:.88rem;color:#3d4a5a;display:flex;flex-direction:column;gap:4px}.ovoet{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 18px 16px}.ovoet b{color:#001023}.obtn{background:#FFCD00;color:#000!important;font-weight:800;padding:9px 14px;text-decoration:none;white-space:nowrap}.obtn:hover{background:#000;color:#fff!important}.oh{margin:28px 0 4px}</style>`
        + (() => { const MA = ["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"];
            const kaart = o => `<article class="ok"><div class="okop ${o.a}"><span class="opill">${o.a}</span>${o.dat ? `<span class="odat">${o.dat}</span>` : ""}<span class="okick">${esc(o.kick || "")}</span><h3 class="okt">${esc(o.t)}</h3></div><div class="obody">${o.meta.filter(Boolean).map(m => `<span>${m}</span>`).join("")}</div><div class="ovoet"><b>${esc(o.prijs || "op aanvraag")}</b><a class="obtn" href="${esc(o.u)}" rel="noopener" aria-label="${o.knop}: ${esc(o.t)} (${o.a})">${o.knop}</a></div></article>`;
            let h = `<p>Op deze pagina vind je opleidingen, trainingen, PE-examentrajecten, webinars en masterclasses voor hypotheekadviseurs, verzekeringsadviseurs (schade, inkomen, pensioen) en financieel planners: PE Wft, SEH- en CFP-punten, examentrainingen en vakinhoudelijke verdieping. ${ev.length} geplande data en ${alleOpl.length} opleidingen van DFO Opleidingen, de NVHP en Impact.</p><h2 class="oh">Geplande data</h2><p>DFO: stand ${esc(A.stand)}. NVHP: bijgewerkt op ${VANDAAG.split("-").reverse().join("-")}; live vrije plekken staan in de <a href="/#/opleidingsagenda">agenda met filters</a>.</p>`, maand = "", groep = [];
            const sluit = () => { if (groep.length) { h += `<div class="og">${groep.join("")}</div>`; groep = []; } };
            ev.forEach(x => { const [y, m, d] = x.d.split("-").map(Number), k = MA[m - 1] + " " + y;
              if (k !== maand) { sluit(); h += `<h3 class="oh">${k.charAt(0).toUpperCase() + k.slice(1)}</h3>`; maand = k; }
              groep.push(kaart({ a: x.a, t: x.t, u: x.u || (x.a === "NVHP" ? "https://mc.hypothecairplanner.nl/" : "https://www.dfo-opleidingen.nl/"), prijs: x.prijs || (x.a === "NVHP" ? "Zie NVHP" : ""), knop: x.p > 0 ? "Inschrijven" : "Bekijk", dat: `<b>${d}</b> ${MA[m - 1]}`, kick: x.a === "NVHP" ? "Masterclass" : (x.g || "Opleiding"), meta: [x.b ? `🕒 ${esc(x.b)}–${esc(x.e)}` : "", x.l ? `📍 ${esc(x.l)}` : "", x.p > 0 ? `${x.p} ${x.p === 1 ? "plek" : "plekken"} (stand ${x.a === "NVHP" ? VANDAAG.split("-").reverse().join("-") : esc(A.stand)})` : "Vol"] })); });
            sluit();
            if (!nvhp.length) h += `<h2 class="oh">NVHP-masterclasses</h2><div class="og">${kaart({ a: "NVHP", t: "Masterclasses voor hypotheekadviseurs", u: "https://mc.hypothecairplanner.nl/", prijs: "Zie NVHP", knop: "Bekijk", kick: "Masterclass", meta: ["Data, locaties en vrije plekken live in de <a href=\"/#/opleidingsagenda?a=NVHP\">opleidingsagenda</a>"] })}</div>`;
            const alle = [...(A.impact || []).map(x => ({ ...x, a: "Impact" })), ...A.dfo.cursussen.map(x => ({ ...x, a: "DFO" }))];
            h += `<h2 class="oh">Alle opleidingen</h2><p>${alle.length} opleidingen van Impact en DFO, ook zonder vaste datum. Prijzen zoals de aanbieder ze vermeldt.</p><div class="og">${alle.map(x => kaart({ a: x.a, t: x.t, u: x.u, prijs: x.prijs, knop: "Meer info", kick: x.k || x.g || "Opleiding", meta: [x.vorm || x.type ? `🎓 ${esc([x.vorm || x.type, x.duur].filter(Boolean).join(" | "))}` : "", x.g && x.k ? `🏷️ ${esc(x.g)}` : "", x.pe ? `⭐ ${esc(x.pe)}` : ""] })).join("")}</div>`;
            return h; })()
        + `<h2 class="oh">Veelgestelde vragen</h2>${FAQ.map(f => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}`
        + `<p class="note">Data, plekken en prijzen veranderen; de actuele stand, PE-punten en voorwaarden staan bij de aanbieder. Inschrijven doe je bij de aanbieder. Zie ook de <a href="/marketing-voor-financieel-adviseurs/">gidsen voor de financieel adviseur</a>.</p>`,
      jsonld: [{ "@type": "CollectionPage", "@id": url, url, name: "Opleidingsagenda voor financieel adviseurs", description: "Opleidingen, PE Wft, trainingen en masterclasses voor hypotheek- en verzekeringsadviseurs.", inLanguage: "nl-NL", isPartOf: { "@id": SITE + "#website" }, dateModified: VANDAAG,
          mainEntity: { "@type": "ItemList", numberOfItems: alleOpl.length, itemListElement: alleOpl.map((x, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Course", name: x.t, description: [x.k || x.type, x.g, x.vorm, x.duur, x.pe].filter(Boolean).join(" · ") || x.t, url: x.u, inLanguage: "nl", provider: ORG[x.a],
            ...(bedrag(x.prijs) ? { offers: { "@type": "Offer", price: bedrag(x.prijs), priceCurrency: "EUR", url: x.u, category: "Paid" } } : {}),
            ...(x.vorm ? { hasCourseInstance: { "@type": "CourseInstance", courseMode: /online/i.test(x.vorm) ? "Online" : "Onsite", ...(x.duur ? { courseWorkload: "PT" + parseInt(x.duur) + "H" } : {}) } } : {}) } })) } },
        ...ev.map(x => ({ "@type": "EducationEvent", name: x.t, startDate: x.b ? `${x.d}T${x.b}:00+01:00` : x.d, ...(x.e ? { endDate: `${x.d}T${x.e}:00+01:00` } : {}), eventStatus: "https://schema.org/EventScheduled", inLanguage: "nl",
          eventAttendanceMode: /online/i.test(x.l || "") ? "https://schema.org/OnlineEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode",
          location: /online/i.test(x.l || "") ? { "@type": "VirtualLocation", url: x.u || ORG[x.a].url } : { "@type": "Place", name: x.l, address: { "@type": "PostalAddress", addressLocality: String(x.l || "").split(" ")[0], addressCountry: "NL" } },
          organizer: ORG[x.a], url: x.u || ORG[x.a].url, educationalLevel: "Professional", audience: { "@type": "Audience", audienceType: "Financieel adviseurs" },
          offers: { "@type": "Offer", url: x.u || ORG[x.a].url, availability: x.p > 0 ? "https://schema.org/InStock" : "https://schema.org/SoldOut", priceCurrency: "EUR", ...(bedrag(x.prijs) ? { price: bedrag(x.prijs) } : {}) } })),
        { "@type": "FAQPage", "@id": url + "#faq", mainEntity: FAQ.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] }));
    sitemap.push({ loc: url, pri: "0.7" }); }

  /* ---------- InnovationLab ---------- */
  { const L = D.INNOLAB, url = SITE + "innovationlab/";
    const link = t => esc(t).replace("algemene disclaimer van Marketingbieb.nl", '<a href="/#/disclaimer">algemene disclaimer van Marketingbieb.nl</a>').replace("Vraag of wens indienen", '<a href="/#/vraag">Vraag of wens indienen</a>');
    schrijf("innovationlab/index.html", pagina({ rel: "innovationlab/index.html", titel: "InnovationLab van Blinqx Verzekering & Hypotheek | Marketingbieb.nl", desc: "In het InnovationLab van Blinqx Verzekering & Hypotheek testen we nieuwe tools en ideeën voor financieel adviseurs, in een testomgeving en zonder garanties.", h1: "InnovationLab: hier testen we nieuwe ideeën", lead: L.intro,
      crumbs: [{ name: "InnovationLab", item: url }], cta: { href: "/#/vraag", label: "Denk mee: deel je idee" },
      body: `<div class="card"><img src="/assets/innovationlab/logo.svg" alt="${esc(L.naam)}" width="390" height="172" style="display:block;width:min(360px,100%);height:auto;margin:0 0 8px"></div><div class="card"><h2>Logo downloaden</h2><p>Het logo van het InnovationLab, voor presentaties, mails en drukwerk. Gebruik voor drukwerk de PNG.</p><ul><li><a href="/assets/innovationlab/logo.svg" download>Logo, lichte achtergrond (SVG)</a> · <a href="/assets/innovationlab/logo.png" download>PNG</a></li><li><a href="/assets/innovationlab/logo-wit.svg" download>Logo, donkere achtergrond (SVG)</a> · <a href="/assets/innovationlab/logo-wit.png" download>PNG</a></li><li><a href="/assets/innovationlab/beeldmerk.svg" download>Beeldmerk (SVG)</a> · <a href="/assets/innovationlab/beeldmerk.png" download>PNG</a></li></ul></div><div class="card">${L.secties.map(s => `<h2>${esc(s.h)}</h2>${(s.p || []).map(t => `<p>${link(t)}</p>`).join("")}${s.ul ? `<ul>${s.ul.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}`).join("")}<p class="note">Bijgewerkt op ${L.datum}.</p></div>`,
      jsonld: [{ "@type": "WebPage", "@id": url, url, name: L.naam, description: L.intro, inLanguage: "nl-NL", isPartOf: { "@id": SITE + "#website" }, publisher: { "@id": SITE + "#blinqx" } }] }));
    sitemap.push({ loc: url, pri: "0.4" }); }

  /* ---------- gidsen: pijlerpagina's voor SEO en GEO (inhoud in bouw/gidsen.js) ---------- */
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
        + `${s.sjabloon ? `<pre style="white-space:pre-wrap;background:#f6f8fb;border:1px solid var(--line);padding:14px;font:inherit;font-size:.92rem">${esc(s.sjabloon.join("\n"))}</pre>` : ""}${s.gidsen ? gidsTegels(s.gidsen) : ""}${s.items && s.items.length ? `<h3>Gratis op Marketingbieb.nl</h3>${tegels(s.items)}` : ""}</section>`).join("")
      + `<section class="card" id="veelgestelde-vragen"><h2>Veelgestelde vragen</h2>${g.faq.map(f => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}</section>`
      + (g.bronnen ? `<div class="card"><h2>Bronnen</h2><ul>${g.bronnen.map(b => `<li><a href="${esc(b.u)}" rel="noopener">${esc(b.t)}</a></li>`).join("")}</ul></div>` : "")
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

  /* ---------- crawlbare inhoud in index.html (wordt door de app direct vervangen) ---------- */
  { const f = path.join(R, "index.html"); let h = fs.readFileSync(f, "utf8");
    const fb = `<main id="app" tabindex="-1"><div class="wrap seo-fb" style="padding:24px 16px"><h1>Marketingbieb.nl: de marketingbibliotheek voor de financieel adviseur</h1><p>Gratis en freemium campagnes, klanttools, nieuwsbrieven, social posts en een hypotheekkennisbank voor hypotheek- en verzekeringsadviseurs. Een activiteit van Blinqx Verzekering &amp; Hypotheek.</p>`
      + D.CATS.map(c => `<h2><a href="/categorie/${c.id}/">${esc(c.title)}</a></h2><p>${esc(c.desc)}</p><ul>${D.ITEMS.filter(i => i.cat === c.id).map(i => `<li><a href="/item/${i.id}/">${esc(i.title)}</a></li>`).join("")}</ul>`).join("")
      + `<h2><a href="/kennisbank/">Hypotheek kennisbank</a></h2><h2>Gidsen</h2><p>${gidsLinks}</p></div></main>`;
    h = h.replace(/<main id="app" tabindex="-1">[\s\S]*?<\/main>/, fb); fs.writeFileSync(f, h); }

  /* ---------- sitemap, robots, llms ---------- */
  schrijf("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.map(u => `  <url><loc>${esc(u.loc)}</loc><lastmod>${VANDAAG}</lastmod><priority>${u.pri}</priority></url>`).join("\n")}\n</urlset>\n`);
  schrijf("robots.txt", `# Marketingbieb.nl\nUser-agent: *\nAllow: /\n\n# AI-zoekmachines en assistenten zijn welkom\nUser-agent: GPTBot\nAllow: /\nUser-agent: OAI-SearchBot\nAllow: /\nUser-agent: ChatGPT-User\nAllow: /\nUser-agent: ClaudeBot\nAllow: /\nUser-agent: Claude-SearchBot\nAllow: /\nUser-agent: PerplexityBot\nAllow: /\nUser-agent: Google-Extended\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
  const cl = id => D.ITEMS.filter(i => i.cat === id);
  schrijf("llms.txt", `# Marketingbieb.nl\n\n> De marketingbibliotheek voor de financieel adviseur, een activiteit van Blinqx Verzekering & Hypotheek (Amsterdam). Gratis en freemium marketingmateriaal voor hypotheek- en verzekeringsadviseurs: campagnes met mailsjablonen, klanttools en klantchecks, nieuwsbrieven, social posts, selecties voor PortefeuilleSignalen en een hypotheekkennisbank (gecontroleerd op de regels van 2027). Alle materialen zijn te gebruiken in de eigen huisstijl van het advieskantoor.\n\nGebruik is voor eigen rekening en risico; de inhoud is algemene informatie en geen financieel advies. Contact: Jeroen Oversteegen, jeroen.oversteegen@blinqx.tech.\n\n`
    + `## Opleidingsagenda\n\n- [Opleidingsagenda voor financieel adviseurs](${SITE}opleidingsagenda/): opleidingen, PE Wft-examentrajecten, examentrainingen, webinars en masterclasses voor hypotheekadviseurs, verzekeringsadviseurs en financieel planners van DFO Opleidingen, de NVHP en Impact, met datum, locatie, PE-punten (SEH, CFP) en prijs. Inschrijven gaat via de aanbieder.\n${["Impact", "DFO"].map(a => `- ${a}: ${(a === "Impact" ? D.OAG.impact : D.OAG.dfo.cursussen).length} opleidingen, waaronder ${(a === "Impact" ? D.OAG.impact : D.OAG.dfo.cursussen).slice(0, 6).map(x => x.t).join("; ")}`).join("\n")}\n- NVHP: masterclasses voor hypotheekadviseurs, met live data en vrije plekken in de agenda\n\n`
    + `## Gidsen\n\n${GIDSEN.map(g => `- [${g.h1}](${SITE}${g.slug}/): ${g.desc}`).join("\n")}\n\n`
    + D.CATS.map(c => `## ${c.title}\n\n${c.desc}\n\n${cl(c.id).map(i => `- [${i.title}](${SITE}item/${i.id}/): ${kort(i.summary, 180)}`).join("\n")}`).join("\n\n")
    + `\n\n## Kennisbank\n\n- [Hypotheek kennisbank](${SITE}kennisbank/): ${kbIdx.length} uitlegartikelen over hypotheken, NHG, fiscaliteit, rente en kopen.\n\n## Bronnen leennormen 2027\n\n- [Leennormen en NHG 2027](${SITE}item/leennormen-2027/): Nibud-advies, Staatscourant 2026, 38415 en NHG Voorwaarden en normen 2027.\n`);
  await b.close();
  console.log(`seo: ${D.ITEMS.length} items, ${kbIdx.length} kennisbank, ${D.CATS.length} categorieën, sitemap ${sitemap.length} url's`);
})();
