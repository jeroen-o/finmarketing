p='/home/user/finmarketing/bouw/seo.js'; s=open(p,encoding='utf-8').read()
a=s.index('      body: `<div class="card"><h2>Geplande data DFO Opleidingen</h2>'); b=s.index('      jsonld: [{ "@type": "CollectionPage"',a)
NEW=r'''      body: `<style>.og{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px;margin:12px 0 28px}.ok{display:flex;flex-direction:column;background:#fff;border:1px solid #dfe5ec;box-shadow:0 2px 10px rgba(0,16,35,.06)}.okop{position:relative;color:#fff;padding:16px 18px 18px;min-height:118px;display:flex;flex-direction:column;gap:6px;background:linear-gradient(135deg,#001023,#1d3557)}.okop.Impact{background:linear-gradient(135deg,#2b0a1e,#6b1239)}.okop.NVHP{background:linear-gradient(135deg,#0b2a4a,#155e75)}.okick{font-size:.7rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#FFCD00;padding-right:60px}.okt{font-size:1.05rem;font-weight:800;line-height:1.25;margin:0;color:#fff}.opill{position:absolute;top:12px;right:12px;background:#FFCD00;color:#000;font-size:.66rem;font-weight:800;text-transform:uppercase;padding:3px 7px}.odat{font-weight:800}.odat b{font-size:1.5rem}.obody{padding:12px 18px;flex:1;font-size:.88rem;color:#3d4a5a;display:flex;flex-direction:column;gap:4px}.ovoet{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 18px 16px}.ovoet b{color:#001023}.obtn{background:#FFCD00;color:#000!important;font-weight:800;padding:9px 14px;text-decoration:none;white-space:nowrap}.obtn:hover{background:#000;color:#fff!important}.oh{margin:28px 0 4px}</style>`
        + (() => { const MA = ["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"];
            const kaart = o => `<article class="ok"><div class="okop ${o.a}"><span class="opill">${o.a}</span>${o.dat ? `<span class="odat">${o.dat}</span>` : ""}<span class="okick">${esc(o.kick || "")}</span><h3 class="okt">${esc(o.t)}</h3></div><div class="obody">${o.meta.filter(Boolean).map(m => `<span>${m}</span>`).join("")}</div><div class="ovoet"><b>${esc(o.prijs || "op aanvraag")}</b><a class="obtn" href="${esc(o.u)}" rel="noopener" aria-label="${o.knop}: ${esc(o.t)} (${o.a})">${o.knop}</a></div></article>`;
            let h = `<h2 class="oh">Geplande data</h2><p>DFO Opleidingen, stand ${esc(A.stand)}. De NVHP-masterclasses met live vrije plekken staan in de <a href="/#/opleidingsagenda">agenda met filters</a>.</p>`, maand = "", groep = [];
            const sluit = () => { if (groep.length) { h += `<div class="og">${groep.join("")}</div>`; groep = []; } };
            dagen.forEach(x => { const [y, m, d] = x.d.split("-").map(Number), k = MA[m - 1] + " " + y;
              if (k !== maand) { sluit(); h += `<h3 class="oh">${k.charAt(0).toUpperCase() + k.slice(1)}</h3>`; maand = k; }
              groep.push(kaart({ a: "DFO", t: x.t, u: x.u || "https://www.dfo-opleidingen.nl/", prijs: x.prijs, knop: "Inschrijven", dat: `<b>${d}</b> ${MA[m - 1]}`, kick: x.g || "Opleiding", meta: [x.l ? `📍 ${esc(x.l)}` : "", x.p > 0 ? `${x.p} plekken (stand ${esc(A.stand)})` : ""] })); });
            sluit();
            h += `<h2 class="oh">NVHP-masterclasses</h2><div class="og">${kaart({ a: "NVHP", t: "Masterclasses voor hypotheekadviseurs", u: "https://mc.hypothecairplanner.nl/", prijs: "Zie NVHP", knop: "Bekijk", kick: "Masterclass", meta: ["Data, locaties en vrije plekken live in de <a href=\"/#/opleidingsagenda?a=NVHP\">opleidingsagenda</a>"] })}</div>`;
            const alle = [...(A.impact || []).map(x => ({ ...x, a: "Impact" })), ...A.dfo.cursussen.map(x => ({ ...x, a: "DFO" }))];
            h += `<h2 class="oh">Alle opleidingen</h2><p>${alle.length} opleidingen van Impact en DFO, ook zonder vaste datum. Prijzen zoals de aanbieder ze vermeldt.</p><div class="og">${alle.map(x => kaart({ a: x.a, t: x.t, u: x.u, prijs: x.prijs, knop: "Meer info", kick: x.k || x.g || "Opleiding", meta: [x.vorm || x.type ? `🎓 ${esc([x.vorm || x.type, x.duur].filter(Boolean).join(" | "))}` : "", x.g && x.k ? `🏷️ ${esc(x.g)}` : "", x.pe ? `⭐ ${esc(x.pe)}` : ""] })).join("")}</div>`;
            return h; })()
        + `<p class="note">Data, plekken en prijzen veranderen; de actuele stand, PE-punten en voorwaarden staan bij de aanbieder. Inschrijven doe je bij de aanbieder.</p>`,
'''
s=s[:a]+NEW+s[b:]
for o,n in [('van DFO Opleidingen en de NVHP, plus een link naar Impact. DFO-gegevens','van DFO Opleidingen, de NVHP en Impact. DFO- en Impact-gegevens')]:
    assert s.count(o)==1,o; s=s.replace(o,n)
# logo-downloads op statische InnovationLab-pagina
LOGO=r'''<div class="card"><h2>Logo downloaden</h2><p>Het logo van het InnovationLab, voor presentaties, mails en drukwerk. Gebruik voor drukwerk de PNG.</p><ul><li><a href="/assets/innovationlab/logo.svg" download>Logo, lichte achtergrond (SVG)</a> · <a href="/assets/innovationlab/logo.png" download>PNG</a></li><li><a href="/assets/innovationlab/logo-wit.svg" download>Logo, donkere achtergrond (SVG)</a> · <a href="/assets/innovationlab/logo-wit.png" download>PNG</a></li><li><a href="/assets/innovationlab/beeldmerk.svg" download>Beeldmerk (SVG)</a> · <a href="/assets/innovationlab/beeldmerk.png" download>PNG</a></li></ul></div>'''
o='height="172" style="display:block;width:min(360px,100%);height:auto;margin:0 0 8px"></div>'
assert s.count(o)==1; s=s.replace(o,o+LOGO)
open(p,'w',encoding='utf-8').write(s)

t='/home/user/finmarketing/bouw/template.html'; s=open(t,encoding='utf-8').read()
o='''    <p class="hint">Bijgewerkt op ${INNOLAB.datum}.</p></div></div>`;
}
/* label bij items'''
assert s.count(o)==1
s=s.replace(o,'''    <h2>Logo downloaden</h2><p>Het logo van het InnovationLab, voor presentaties, mails en drukwerk. Gebruik voor drukwerk de PNG.</p>
    <div class="lab-logos">${[["logo","Lichte achtergrond","#fff"],["logo-wit","Donkere achtergrond","#000"],["beeldmerk","Beeldmerk","#fff"]].map(([f,n,bg])=>`<figure><div style="background:${bg};border:1px solid var(--line-2);padding:14px;display:flex;align-items:center;justify-content:center;height:130px"><img src="assets/innovationlab/${f}.svg" alt="" style="max-width:100%;max-height:100%"></div><figcaption><b>${n}</b><br><a href="assets/innovationlab/${f}.svg" download>SVG</a> · <a href="assets/innovationlab/${f}.png" download>PNG</a></figcaption></figure>`).join("")}</div>
    <style>.lab-logos{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:16px;margin:10px 0 20px}.lab-logos figure{margin:0}.lab-logos figcaption{margin-top:6px;font-size:.9rem}</style>
    <p class="hint">Bijgewerkt op ${INNOLAB.datum}.</p></div></div>`;
}
/* label bij items''')
open(t,'w',encoding='utf-8').write(s); print('ok')
