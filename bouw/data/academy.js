/* ============ Blinqx Academy: trainingen, webinars en opnamen (bron: verzekeringhypotheek.blinqx.tech, peildatum 6 december 2026) ============ */
const ACAD_BASE = "https://verzekeringhypotheek.blinqx.tech";
const ACAD_TRAININGEN = [
  // [titel, niveau, duur, locatie, propositie, pad, korte omschrijving]
  ["Demonstratie eBlinqx Hypotheekadvies (Fastlane)","Kennismaking","90 minuten","Online","eBlinqx Hypotheek","/academy/demonstratie-eblinqx-hypotheekadvies-fastlane","Een trainer laat online in vogelvlucht zien hoe je van eerste oriëntatie tot adviesrapport komt."],
  ["Demonstratie eBlinqx Verzekering (Connect)","Kennismaking","20 minuten","Online","eBlinqx Verzekering","/academy/demonstratie-eblinqx-verzekering-connect","Van dashboard tot klantdossier: verzekeringen registreren en verwerken, van offerteaanvraag tot polis."],
  ["eBlinqx Hypotheekadvies & VCN Partner in de praktijk","Basis","75 minuten","Online","eBlinqx Hypotheek","/academy/eblinqx-hypotheekadvies-vcn-partner-in-de-praktijk","Webinar: advies, bemiddeling en klantportaal in één systeem, met VCN Partner als loket voor aanvragen."],
  ["Basistraining eBlinqx Hypotheekadvies","Basis","Volledige dag","Diverse locaties","eBlinqx Hypotheek","/academy/basistraining-eblinqx-hypotheekadvies","Dagtraining: zelfstandig werken met eBlinqx Hypotheek & Bemiddeling Start, van import tot HDN-aanvraag."],
  ["Basistraining eBlinqx CRM & Hypotheek","Basis","3 uur","Amersfoort","eBlinqx Hypotheek","/academy/basistraining-eblinqx-crm-hypotheek","Dagdeel over eBlinqx CRM voor wie hypotheekadvies ondersteunt; maximaal 12 deelnemers."],
  ["Basistraining eBlinqx CRM & Verzekering","Basis","3 uur","Amersfoort","eBlinqx Verzekering","/academy/basistraining-eblinqx-crm-verzekering","Dagdeel over eBlinqx CRM voor wie vooral met verzekeringen werkt; maximaal 12 deelnemers."],
  ["Starttraining Adviesbox","Basis","2 uur","Online","Adviesbox","/academy/starttraining-adviesbox","Voor adviseurs die net met Adviesbox (desktop) werken: zoveel mogelijk functies in twee uur."],
  ["Financiële Planner training voor beginnende gebruikers","Basis","2 uur","Online","Financiële Planner","/academy/financiele-planner-training-voor-beginnende-gebruikers","Inzicht geven in de financiële situatie bij pensioen, overlijden en arbeidsongeschiktheid."],
  ["Combinatietraining: Advieskwaliteit & Fastlane","Expert","Volledige dag","Diverse locaties","eBlinqx Hypotheek · via Impact","/academy/combinatietraining-advieskwaliteit-fastlane","Met Impact Financiële Opleidingen: klantbehoefte, compliant adviesrapport en sneller werken in Fastlane. 6 PE-punten volgens de Academy."],
  ["Impact Opleidingen & Trainingen","Basis","Variërend","Verschillende locaties","Via partner","/academy/training-bij-impact","Vakbekwaamheid en maatwerk bij Impact; Blinqx-relaties krijgen korting (zie de Academy)."],
  ["Opleidingen Bureau DFO","Basis","Variërend","Verschillende locaties","Via partner","/academy/training-bij-dfo","Bovenwettelijke opleidingen voor advieskantoren, waaronder de Leergang Hypothecair Planner; korting voor Blinqx-relaties."]
];
const ACAD_WEBINARS = [
  // [titel, datum (ISO of ""), sprekers, pad, status-override, omschrijving]
  ["Quinn Mail: nooit meer tijd verspillen aan handmatig mails koppelen?","2026-12-09","Kees-Jan Evers en Melle Smit","/webinar-quinn-mail-nooit-meer-tijd-verspillen-aan-handmatig-mails-koppelen","","Hoe de AI-mailassistent in eBlinqx mail koppelt aan klant en dossier en conceptantwoorden klaarzet."],
  ["AOV's vergelijken en onderhouden: ontdek de AOV-vergelijker in 15 minuten","","Rick Mulderij","/webinar-ontdek-de-aov-vergelijker-in-15-minuten","ondemand","De AOV-vergelijker in eBlinqx Premievergelijk: vergelijken, onderhoudsstraat en onderbouwing vastleggen."],
  ["Lijfrenteadvies: wat moet, wat mag niet en waar het misgaat","2026-11-25","Daniel Lourenço (NNEK) en Kees-Jan Evers","/lijfrenteadvies-wat-moet-wat-mag-niet-en-waar-het-misgaat","opname","Lijfrenteadvies dat jaren meegaat: regels, valkuilen en vastlegging."],
  ["Box 3 onder druk: wordt lijfrente weer de logische keuze?","2026-11-04","Danny Kuik (Evi van Lanschot) en Kees-Jan Evers","/webinar-box-3-onder-druk-wordt-lijfrente-weer-de-logische-keuze","opname","Box 1, 2 of 3: rekenvoorbeelden voor je volgende klantgesprek."],
  ["Prinsjesdag: wat is de impact voor de adviseur?","2026-09-17","Nationale-Nederlanden, Bureau DFO en Blinqx","/prinsjesdag-webinar-blinqx-nationale-nederlanden","","Wat de Prinsjesdagplannen betekenen voor je adviesgesprekken."],
  ["Haal het maximale uit Quinn Mail","2026-08-13","Joost Heijligers","/webinar-haal-het-maximale-uit-quinn-mail","","Praktische tips voor de AI-mailassistent in eBlinqx."],
  ["Ontdek Quinn Mail: bespaar 2 tot 5 uur per dag","2026-07-16","Joost Heijligers en Melle Smit","/webinar-ontdek-quinn-mail-bespaar-2-tot-5-uur-per-dag","","Introductie van Quinn Mail."],
  ["Automatisch actief klantbeheer zonder extra werk","2025-10-16","Kees-Jan Evers","/webinar-actief-klantbeheer-zonder-extra-werk-zo-doe-je-dat","","Actief klantbeheer laten inrichten en automatiseren, los van je CRM."],
  ["Het advieskantoor van de toekomst","","Dirk van Haarlem en Erik Berends","/het-advieskantoor-van-de-toekomst","","Trends als AI, personeelstekort en klantverwachtingen omzetten in commercieel voordeel."]
];
const ACAD_PODCAST = [
  ["Aflevering 3: Dennes Roes over eBlinqx Hypotheekadvies","So-c2HhdrFM","https://open.spotify.com/episode/3Djkn4eclsYNo8EZ45R6l7","Dubbel werk, systemen die niet praten en een nuchtere kijk op AI in advies."],
  ["Aflevering 2: Jesse van Ekeren (Van Ekeren Hypotheken en Verzekeren)","CBOUNgz-j3A","https://open.spotify.com/episode/1Xa2gtbswC2o3A5SrnFo5C","Groeien met mensen, merk en data; BI-dashboards en geautomatiseerde zorgplicht."],
  ["Aflevering 1: Milan Verzijlbergh (Yellow Hive)","iDbXwU6gEiA","https://open.spotify.com/episode/2grahVp9gXzV1BpzTy4Sqr","Digitalisering, AI en dataontsluiting bij een snelgroeiende verzekeringsgroep."]
];
ITEMS.push({ id:"blinqx-academy", cat:"kantoor", kind:"academy", model:"gratis",
  title:"Blinqx Academy: trainingen, webinars en opnamen", by:"Blinqx V&H",
  summary:"Alle trainingen van de Blinqx Academy op een rij (eBlinqx, Adviesbox, Financiële Planner en partners), de webinars met opnamen om terug te kijken, en de video's van Business Boost – De Podcast. Plus de gratis kennistrainingen van Marketingbieb.",
  channels:["Eigen gebruik","Inwerkprogramma","Teamoverleg"],
  tags:["blinqx academy","academy","training","trainingen","webinar","webinars","opname","terugkijken","video","podcast","business boost","eblinqx","adviesbox","financiële planner","quinn mail","fastlane","lijfrente","box 3","prinsjesdag","pe-punten","impact","dfo"],
  compliance:"Data, duur en locaties komen van de Academy-pagina van Blinqx (peildatum 6 december 2026) en kunnen wijzigen. Aanmelden en prijzen via de Academy; prijzen op aanvraag." });

function viewAcademy(item, params){
  setNav("home");
  smallHero([`<a href="#/?cat=kantoor">${esc(catOf("kantoor").title)}</a>`, `<b>${esc(item.title)}</b>`],
    `<div class="detail-head"><div>${badge(item.model)}<h1>${esc(item.title)}</h1><p>${esc(item.summary)}</p></div>
     <div class="btns"><a class="btn btn-k" href="${ACAD_BASE}/academy" target="_blank" rel="noopener">Naar de Blinqx Academy</a></div></div>`);
  const vandaag = new Date().toISOString().slice(0,10);
  const fmtD = d => d ? new Date(d+"T12:00:00").toLocaleDateString("nl-NL",{day:"numeric",month:"long",year:"numeric"}) : "";
  const status = w => w[4]==="ondemand" ? ["Direct terugkijken","ok"] : (w[1] && w[1] >= vandaag) ? ["Aankomend · aanmelden","new"] : w[4]==="opname" ? ["Opname terugkijken na aanmelding","ok"] : ["Afgelopen · opname op aanvraag",""];
  const niveaus = ["Alle niveaus", ...new Set(ACAD_TRAININGEN.map(t=>t[1]))];
  const css = `<style>.ac-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}.ac-k{background:#fff;border:1px solid var(--line,#e3e3e3);padding:14px;display:flex;flex-direction:column;gap:6px}.ac-k h3{font-size:1rem;margin:0}.ac-k p{margin:0;font-size:.88rem}.ac-meta{display:flex;flex-wrap:wrap;gap:6px;font-size:.75rem}.ac-meta span{background:var(--bg-2,#f2f2f2);padding:2px 7px}.ac-st{font-size:.75rem;font-weight:800;text-transform:uppercase;letter-spacing:.04em}.ac-st.ok{color:#137333}.ac-st.new{color:#000;background:var(--y);padding:2px 6px;align-self:flex-start}.ac-k .go{margin-top:auto;font-weight:700}.ac-vid{position:relative;aspect-ratio:16/9;background:#000;cursor:pointer;border:0;padding:0;width:100%}.ac-vid img{width:100%;height:100%;object-fit:cover;opacity:.85}.ac-vid b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-size:2.4rem;text-shadow:0 2px 8px #000}.ac-vid iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.ac-f{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}.ac-f button{border:1px solid #000;background:#fff;padding:5px 10px;cursor:pointer;font:inherit;font-size:.85rem}.ac-f button.on{background:#000;color:#fff}</style>`;
  const trCard = t => `<div class="ac-k" data-niv="${esc(t[1])}"><div class="ac-meta"><span>${esc(t[1])}</span><span>${esc(t[2])}</span><span>${esc(t[3])}</span></div><h3>${esc(t[0])}</h3><p>${esc(t[6])}</p><p class="hint" style="margin:0">${esc(t[4])}</p><a class="go" href="${ACAD_BASE}${t[5]}" target="_blank" rel="noopener">Bekijk en meld je aan →</a></div>`;
  const wbCard = w => { const [st,cl]=status(w); return `<div class="ac-k"><span class="ac-st ${cl}">${st}</span><h3>${esc(w[0])}</h3><div class="ac-meta">${w[1]?`<span>${fmtD(w[1])}</span>`:""}<span>${esc(w[2])}</span></div><p>${esc(w[5])}</p><a class="go" href="${ACAD_BASE}${w[3]}" target="_blank" rel="noopener">${cl==="ok"||cl==="new"?"Aanmelden en (terug)kijken":"Bekijk de webinarpagina"} →</a></div>`; };
  const pdCard = p => `<div class="ac-k"><button class="ac-vid" type="button" data-yt="${p[1]}" aria-label="Video afspelen: ${esc(p[0])}"><img src="https://i.ytimg.com/vi/${p[1]}/hqdefault.jpg" alt="" loading="lazy"><b>▶</b></button><h3>${esc(p[0])}</h3><p>${esc(p[3])}</p><div class="ac-meta"><a href="https://www.youtube.com/watch?v=${p[1]}" target="_blank" rel="noopener">YouTube</a> · <a href="${p[2]}" target="_blank" rel="noopener">Spotify</a></div></div>`;
  const eigen = ["training-basis-hypotheekmarkt","masterclass-hypotheekbranche","training-seo-geo"].map(id=>ITEMS.find(i=>i.id===id)).filter(Boolean);
  app.innerHTML = `${css}<div class="wrap">
    <div class="panel cut"><h2>Trainingen van de Blinqx Academy</h2>
      <div class="ac-f" id="ac-f">${niveaus.map((n,i)=>`<button type="button" class="${i?"":"on"}" data-n="${esc(n)}">${esc(n)}</button>`).join("")}</div>
      <div class="ac-grid" id="ac-tr">${ACAD_TRAININGEN.map(trCard).join("")}</div>
      <p class="hint" style="margin-top:12px">Data, prijzen en aanmelden via de Academy; prijzen op aanvraag. Alleen de combinatietraining met Impact vermeldt PE-punten.</p></div>
    <div class="panel cut"><h2>Webinars en opnamen</h2><p style="margin:0 0 12px">Meld je aan via de webinarpagina. Bij webinars met een opname krijg je na aanmelding de link om terug te kijken.</p>
      <div class="ac-grid">${ACAD_WEBINARS.map(wbCard).join("")}</div></div>
    <div class="panel cut"><h2>Business Boost – De Podcast (video)</h2><p style="margin:0 0 12px">Gesprekken met klanten en experts over de ontwikkelingen in de sector. De video laadt pas als je op afspelen klikt.</p>
      <div class="ac-grid">${ACAD_PODCAST.map(pdCard).join("")}</div>
      <p class="hint" style="margin-top:12px">Alle afleveringen: <a href="${ACAD_BASE}/business-boost-de-podcast" target="_blank" rel="noopener">Business Boost – De Podcast</a>.</p></div>
    <div class="panel cut"><h2>Gratis kennistrainingen op Marketingbieb</h2><div class="ac-grid">${eigen.map(i=>`<div class="ac-k"><span class="ac-st ok">Gratis · online · eigen tempo</span><h3>${esc(i.title)}</h3><p>${esc(i.summary)}</p><a class="go" href="#/item/${i.id}">Start de training →</a></div>`).join("")}</div></div>
    <div class="note"><strong>Let op:</strong> ${esc(item.compliance)} De kennistrainingen van Marketingbieb zijn geen erkende PE-activiteit.</div>
  </div>`;
  $("#ac-f").addEventListener("click", e=>{ const b=e.target.closest("button"); if(!b) return; $("#ac-f").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b)); const n=b.dataset.n; $("#ac-tr").querySelectorAll(".ac-k").forEach(k=>k.style.display=(n==="Alle niveaus"||k.dataset.niv===n)?"":"none"); });
  app.querySelectorAll(".ac-vid").forEach(b=>b.addEventListener("click",()=>{ b.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`; }, {once:true}));
}
