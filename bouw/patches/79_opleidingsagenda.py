R='/home/user/finmarketing/bouw/'
def patch(fn, reps):
    s=open(R+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:70],s.count(a)); s=s.replace(a,b)
    open(R+fn,'w',encoding='utf-8').write(s)

patch('build.py', [("('/*__ARTB2__*/', 'artikelbank2.js')", "('/*__ARTB2__*/', 'artikelbank2.js'), ('/*__OAG__*/', 'opleidingsagenda.js')")])

VIEW = r'''/*__OAG__*/
ITEMS.push({ id:"opleidingsagenda", cat:"kantoor", kind:"item", model:"gratis",
  title:"Opleidingsagenda: opleidingen en masterclasses voor adviseurs", by:"Marketingbieb.nl (aanbod van DFO, NVHP en Impact)",
  summary:"Alle geplande opleidingen, trainingen, webinars en masterclasses van DFO Opleidingen en de NVHP op één plek, met datum, locatie, vrije plekken en prijs. Plus het volledige DFO-aanbod en een link naar Impact.",
  contents:["Geplande data van DFO en de NVHP, per maand","Filter op onderwerp, aanbieder, werkgebied en vrije plekken","Het volledige DFO-aanbod, ook zonder vaste datum","Inschrijven gaat altijd via de aanbieder"],
  links:[{label:"Open de opleidingsagenda", url:"#/opleidingsagenda"},{label:"DFO Opleidingen", url:"https://www.dfo-opleidingen.nl/"},{label:"NVHP-masterclasses", url:"https://mc.hypothecairplanner.nl/"},{label:"Impact opleidingen", url:"https://www.impact.nu/opleidingen"}],
  free:["Overzicht van alle opleiders op één plek","Live NVHP-plekken"], premium:["Opleidingen zelf: prijs per opleiding, zie de aanbieder"],
  channels:["Opleiding","PE"], tags:["opleidingsagenda","opleidingen","opleiding","masterclass","masterclasses","training","webinar","pe","permanente educatie","dfo","nvhp","impact","agenda","cursus","cursussen","wwft","schade","hypotheken","ai"] });
function viewOpleidingsagenda(params){
  setNav("");
  smallHero([`<a href="#/?cat=kantoor">Kantoor, compliance &amp; training</a>`, `<b>Opleidingsagenda</b>`], `
    <div class="detail-head"><div><span class="badge cat">Opleidingsagenda</span><h1>Opleidingen en masterclasses voor adviseurs</h1>
      <p>Alle geplande opleidingen, trainingen, webinars en masterclasses van DFO Opleidingen en de NVHP op één plek. Inschrijven gaat via de aanbieder.</p></div>
      <div class="btns"><a class="btn btn-o" href="#/item/opleidingsagenda">Over deze agenda</a></div></div>`);
  const A = OPL_AGENDA, gebieden = [...new Set(A.dfo.cursussen.map(c=>c.g).filter(Boolean))].sort();
  app.innerHTML = `<div class="wrap"><div class="panel cut mcl-filter" role="search" aria-label="Filter de opleidingsagenda">
      <label>Zoek op onderwerp<input class="i" id="oag-q" type="search" placeholder="Bijv. Wwft, AI, schade, senioren" value="${esc(params.get("q")||"")}"></label>
      <label>Aanbieder<select class="i" id="oag-a"><option value="">Alle aanbieders</option><option>DFO</option><option>NVHP</option></select></label>
      <label>Werkgebied<select class="i" id="oag-g"><option value="">Alle werkgebieden</option>${gebieden.map(g=>`<option>${esc(g)}</option>`).join("")}</select></label>
      <label class="mcl-chk"><input type="checkbox" id="oag-vrij"> Alleen met vrije plekken</label></div>
    <h2 class="mcl-maand" style="font-size:1.4rem">Geplande data</h2><div id="oag-lijst" aria-live="polite"><p class="hint">Agenda laden…</p></div>
    <h2 class="mcl-maand" style="font-size:1.4rem">Alle opleidingen van DFO</h2><p class="hint">Ook opleidingen zonder vaste datum, webinars en incompany. Prijzen zoals DFO ze vermeldt.</p><div id="oag-dfo"></div>
    <h2 class="mcl-maand" style="font-size:1.4rem">Impact</h2>
    <div class="panel cut"><p>Impact biedt opleidingen, trainingen en PE voor financieel adviseurs. Hun agenda kunnen we nog niet automatisch tonen. Bekijk het actuele aanbod, de data en de prijzen direct op <a href="https://www.impact.nu/opleidingen" target="_blank" rel="noopener">impact.nu/opleidingen ↗</a>.</p></div>
    <div class="note"><strong>Let op:</strong> data, plekken en prijzen veranderen. DFO-gegevens: stand ${esc(A.stand)}. NVHP-plekken worden live geladen. De actuele stand, PE-punten en voorwaarden staan bij de aanbieder; inschrijven doe je zelf bij de aanbieder. Tarief NVHP-masterclass: zie de NVHP.</div></div>`;
  if (!document.getElementById("oag-css")) { const st=document.createElement("style"); st.id="oag-css"; st.textContent=`
    .mcl-filter{display:flex;flex-wrap:wrap;gap:14px 20px;align-items:flex-end}
    .mcl-filter label{display:flex;flex-direction:column;gap:4px;font-weight:700;font-size:.85rem;flex:1 1 200px}
    .mcl-filter .mcl-chk{flex-direction:row;align-items:center;gap:8px;flex:0 0 auto}
    .mcl-maand{margin:26px 0 10px;font-size:1.15rem}
    .mcl-rij{display:flex;align-items:center;gap:16px;background:#fff;border:1px solid var(--line-2);padding:12px 16px;margin-bottom:8px}
    .mcl-rij .mcb-txt{flex:1;min-width:0}.mcl-rij .mcb-t{white-space:normal}
    .oag-aanb{font-size:.7rem;font-weight:800;text-transform:uppercase;letter-spacing:.05em;background:var(--k);color:#fff;padding:2px 7px;margin-right:6px}
    .oag-prijs{font-weight:700;white-space:nowrap;font-size:.9rem}
    .oag-tab{width:100%;border-collapse:collapse;background:#fff;font-size:.9rem}.oag-tab th,.oag-tab td{text-align:left;padding:9px 12px;border-bottom:1px solid var(--line-2);vertical-align:top}.oag-tab th{font-size:.78rem;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}
    @media (max-width:760px){.mcl-rij{flex-wrap:wrap;gap:8px 12px}.mcl-rij .mcb-txt{flex-basis:calc(100% - 54px)}.oag-tab thead{display:none}.oag-tab tr{display:block;border-bottom:1px solid var(--line-2);padding:8px 0}.oag-tab td{display:block;border:0;padding:2px 12px}}`; document.head.appendChild(st); }
  laadMcBanner.css && laadMcBanner.css();
  const DAG=["zo","ma","di","wo","do","vr","za"], MND=["jan","feb","mrt","apr","mei","jun","jul","aug","sep","okt","nov","dec"], MAAND=["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"];
  const plek = p => p <= 0 ? "Vol" : p <= 3 ? "Nog " + p + (p === 1 ? " plek" : " plekken") : p + " plekken";
  const teken = () => {
    const nu = new Date(); nu.setHours(0,0,0,0);
    const q = $("#oag-q").value.trim().toLowerCase(), aan = $("#oag-a").value, g = $("#oag-g").value, vrij = $("#oag-vrij").checked;
    const dfo = A.dfo.dagen.map(x => ({ ...x, a:"DFO", tijd:"" }));
    const nvhp = (window.FR_MC||[]).map(m => ({ t:m.t, d:m.d, l:m.l, p:m.p, u:m.u, a:"NVHP", g:"Hypotheken", tijd:`${m.b}–${m.e}`, prijs:"" }));
    const alle = [...dfo, ...nvhp].filter(x => new Date(x.d+"T00:00:00") >= nu).sort((a,b) => (a.d+a.t).localeCompare(b.d+b.t));
    const lijst = alle.filter(x => (!q || x.t.toLowerCase().includes(q)) && (!aan || x.a === aan) && (!g || x.g === g || (x.a==="NVHP" && /hypothe/i.test(g))) && (!vrij || x.p > 0));
    let html = "", vorige = "";
    lijst.forEach(x => { const d = new Date(x.d+"T00:00:00"), k = MAAND[d.getMonth()] + " " + d.getFullYear();
      if (k !== vorige) { html += `<h3 class="mcl-maand">${k.charAt(0).toUpperCase()+k.slice(1)}</h3>`; vorige = k; }
      const url = x.u || (x.a==="DFO" ? "https://www.dfo-opleidingen.nl/alle-cursus-evenementen/overzicht" : "https://mc.hypothecairplanner.nl/");
      html += `<div class="mcl-rij"><span class="mcb-dat"><b>${d.getDate()}</b>${MND[d.getMonth()]}</span>
        <span class="mcb-txt"><a class="mcb-t" href="${esc(url)}" target="_blank" rel="noopener">${esc(x.t)}</a><span class="mcb-m"><span class="oag-aanb">${x.a}</span>${DAG[d.getDay()]}${x.tijd?" "+esc(x.tijd):""} · ${esc(x.l||"")}${x.g&&x.a==="DFO"?" · "+esc(x.g):""}</span></span>
        ${x.prijs?`<span class="oag-prijs">${esc(x.prijs)}</span>`:""}<span class="mcb-p${x.p<=0?" vol":x.p<=3?" bijna":""}">${plek(x.p)}</span>
        <a class="mcb-btn" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${x.p>0?"Inschrijven":"Bekijk"}: ${esc(x.t)} (${esc(x.a)})"${x.p>0?"":` style="background:#fff;color:var(--ink);border:1px solid var(--line-2)"`}>${x.p>0?"Inschrijven":"Bekijk"}</a></div>`; });
    $("#oag-lijst").innerHTML = lijst.length ? `<p class="hint">${lijst.length} van ${alle.length} geplande data${window.FR_MC?"":" (NVHP-data laden nog of zijn niet beschikbaar)"}</p>${html}` : `<div class="panel cut"><p>Geen geplande data gevonden met deze filters.</p></div>`;
    const c = A.dfo.cursussen.filter(x => (!q || x.t.toLowerCase().includes(q)) && (!g || x.g === g) && aan !== "NVHP");
    $("#oag-dfo").innerHTML = aan === "NVHP" ? `<p class="hint">Filter staat op NVHP.</p>` : c.length ? `<table class="oag-tab"><caption class="sr">Alle opleidingen van DFO</caption><thead><tr><th scope="col">Opleiding</th><th scope="col">Soort</th><th scope="col">Werkgebied</th><th scope="col">Prijs</th></tr></thead><tbody>${c.map(x=>`<tr><td><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a></td><td>${esc(x.type||"")}</td><td>${esc(x.g||"")}</td><td class="oag-prijs">${esc(x.prijs||"op aanvraag")}</td></tr>`).join("")}</tbody></table>` : `<p class="hint">Geen DFO-opleidingen met deze filters.</p>`;
  };
  $("#oag-a").value = ["DFO","NVHP"].includes(params.get("a")) ? params.get("a") : "";
  ["oag-q","oag-a","oag-g","oag-vrij"].forEach(id => document.getElementById(id).addEventListener("input", teken));
  teken(); mcData(teken, () => teken());
}'''

patch('template.html', [
 ('''/*__ARTB2__*/''', '''/*__ARTB2__*/
'''),
])
# placeholder plaatsen ná partners (mcData/laadMcBanner) is niet nodig: functies worden pas bij aanroep gebruikt.
s=open(R+'template.html',encoding='utf-8').read()
s=s.replace('''/*__ARTB2__*/
''','''/*__ARTB2__*/
'''+VIEW+'\n',1)
open(R+'template.html','w',encoding='utf-8').write(s)

patch('template.html', [
 ('''  else if (path==="/innovationlab"){''', '''  else if (path==="/opleidingsagenda"){ viewOpleidingsagenda(params); document.title="Opleidingsagenda · Marketingbieb.nl"; window.scrollTo(0,0); }
  else if (path==="/innovationlab"){'''),
])
patch('data/partners.js', [
 ('''links:[{label:"Alle masterclasses op een rij (data en plekken)", url:"#/masterclasses"},''', '''links:[{label:"Alle masterclasses op een rij (data en plekken)", url:"#/masterclasses"},{label:"Opleidingsagenda: DFO, NVHP en Impact", url:"#/opleidingsagenda"},'''),
 ('''<div class="btns"><a class="btn btn-o" href="#/item/nvhp-masterclasses">Over de NVHP-masterclasses</a></div>''', '''<div class="btns"><a class="btn btn-o" href="#/item/nvhp-masterclasses">Over de NVHP-masterclasses</a><a class="btn btn-o" href="#/opleidingsagenda">Alle opleiders</a></div>'''),
])

# statische, crawlbare pagina /opleidingsagenda/
patch('seo.js', [
 ('''TOEG, INNOLAB,''', '''TOEG, INNOLAB, OAG: OPL_AGENDA,'''),
 ('''  /* ---------- InnovationLab ---------- */''', '''  /* ---------- Opleidingsagenda ---------- */
  { const A = D.OAG, url = SITE + "opleidingsagenda/", nu = VANDAAG;
    const dagen = A.dfo.dagen.filter(x => x.d >= nu).sort((a, b) => (a.d + a.t).localeCompare(b.d + b.t));
    const dt = d => { const [y, m, dd] = d.split("-"); return `${+dd}-${+m}-${y}`; };
    schrijf("opleidingsagenda/index.html", pagina({ rel: "opleidingsagenda/index.html", titel: "Opleidingsagenda voor financieel adviseurs: DFO, NVHP en Impact | Marketingbieb.nl", desc: "Alle geplande opleidingen, trainingen, webinars en masterclasses voor hypotheek- en verzekeringsadviseurs van DFO, de NVHP en Impact op één plek, met datum, locatie en prijs.",
      h1: "Opleidingsagenda voor financieel adviseurs", lead: `Geplande opleidingen, trainingen, webinars en masterclasses van DFO Opleidingen en de NVHP, plus een link naar Impact. DFO-gegevens: stand ${A.stand}. Inschrijven gaat via de aanbieder.`,
      crumbs: [{ name: "Opleidingsagenda", item: url }], cta: { href: "/#/opleidingsagenda", label: "Open de agenda met filters en live NVHP-plekken" },
      body: `<div class="card"><h2>Geplande data DFO Opleidingen</h2><ul>${dagen.map(x => `<li>${dt(x.d)} · <a href="${esc(x.u || "https://www.dfo-opleidingen.nl/")}" rel="noopener">${esc(x.t)}</a> · ${esc(x.l)} · ${esc(x.prijs)}</li>`).join("")}</ul></div>`
        + `<div class="card"><h2>NVHP-masterclasses</h2><p>De masterclasses van de Nederlandse Vereniging van Hypothecair Planners, met data, locaties en vrije plekken, staan live in de <a href="/#/opleidingsagenda?a=NVHP">opleidingsagenda</a> en op <a href="https://mc.hypothecairplanner.nl/" rel="noopener">mc.hypothecairplanner.nl</a>.</p></div>`
        + `<div class="card"><h2>Impact</h2><p>Bekijk het aanbod van Impact op <a href="https://www.impact.nu/opleidingen" rel="noopener">impact.nu/opleidingen</a>.</p></div>`
        + `<div class="card"><h2>Alle opleidingen van DFO</h2><ul>${A.dfo.cursussen.map(x => `<li><a href="${esc(x.u)}" rel="noopener">${esc(x.t)}</a> · ${esc(x.type || "")} · ${esc(x.g || "")} · ${esc(x.prijs || "op aanvraag")}</li>`).join("")}</ul></div>`
        + `<p class="note">Data, plekken en prijzen veranderen; de actuele stand, PE-punten en voorwaarden staan bij de aanbieder.</p>`,
      jsonld: [{ "@type": "CollectionPage", "@id": url, url, name: "Opleidingsagenda voor financieel adviseurs", inLanguage: "nl-NL", isPartOf: { "@id": SITE + "#website" } },
        ...dagen.slice(0, 40).map(x => ({ "@type": "EducationEvent", name: x.t, startDate: x.d, eventAttendanceMode: /online/i.test(x.l) ? "https://schema.org/OnlineEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode", location: /online/i.test(x.l) ? { "@type": "VirtualLocation", url: x.u || "https://www.dfo-opleidingen.nl/" } : { "@type": "Place", name: x.l, address: { "@type": "PostalAddress", addressLocality: x.l.split(" ")[0], addressCountry: "NL" } }, organizer: { "@type": "Organization", name: "DFO Opleidingen", url: "https://www.dfo-opleidingen.nl/" }, url: x.u || undefined })) ] }));
    sitemap.push({ loc: url, pri: "0.7" }); }

  /* ---------- InnovationLab ---------- */'''),
])
print('ok')
