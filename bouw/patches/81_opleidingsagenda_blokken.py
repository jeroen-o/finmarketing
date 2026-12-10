R='/home/user/finmarketing/bouw/'
def patch(fn, reps):
    s=open(R+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:70],s.count(a)); s=s.replace(a,b)
    open(R+fn,'w',encoding='utf-8').write(s)
IMP = r''',"impact":[
 {"t":"Zelfstudiepakket PE Wft Schade Zakelijk (inclusief examen)","k":"(PE) Wft 2025 - 2028","g":"Schadeverzekeringen zakelijk","vorm":"Online","duur":"12 uur","pe":"Geen PE-punten","prijs":"€ 270,00","u":"https://www.impact.nu/opleidingen/"},
 {"t":"Zelfstudiepakket PE Wft Vermogen (inclusief examen)","k":"(PE) Wft 2025 - 2028","g":"Vermogen","vorm":"Online","duur":"14 uur","pe":"Geen PE-punten","prijs":"€ 270,00","u":"https://www.impact.nu/opleidingen/"},
 {"t":"Zelfstudiepakket PE Wft Hypothecair krediet","k":"(PE) Wft 2025 - 2028","g":"Hypotheken","vorm":"Online","duur":"","pe":"","prijs":"op aanvraag","u":"https://www.impact.nu/opleiding/zelfstudie-pe-wft-hypothecair-krediet"},
 {"t":"Gecertificeerd aankoopbegeleider","k":"Financiële opleidingen","g":"Wonen & aankoopbegeleiding","vorm":"Klassikaal","duur":"20 uur","pe":"SEH (6 B-punten)","prijs":"€ 875,00","u":"https://www.impact.nu/opleiding/gecertificeerd-aankoopbegeleider"}]}'''
s=open(R+'data/opleidingsagenda.js',encoding='utf-8').read().rstrip()
assert s.endswith('};'),s[-20:]
s=s[:-2]+IMP+';\n'
open(R+'data/opleidingsagenda.js','w',encoding='utf-8').write(s)

T='template.html'
patch(T,[
 ('<option>DFO</option><option>NVHP</option></select>','<option>DFO</option><option>NVHP</option><option>Impact</option></select>'),
 ('const A = OPL_AGENDA, gebieden = [...new Set(A.dfo.cursussen.map(c=>c.g).filter(Boolean))].sort();',
  'const A = OPL_AGENDA, IMP = A.impact || [], gebieden = [...new Set([...A.dfo.cursussen, ...IMP].map(c=>c.g).filter(Boolean))].sort();'),
 ('''<h2 class="mcl-maand" style="font-size:1.4rem">Alle opleidingen van DFO</h2><p class="hint">Ook opleidingen zonder vaste datum, webinars en incompany. Prijzen zoals DFO ze vermeldt.</p><div id="oag-dfo"></div>
    <h2 class="mcl-maand" style="font-size:1.4rem">Impact</h2>
    <div class="panel cut"><p>Impact biedt opleidingen, trainingen en PE voor financieel adviseurs. Hun agenda kunnen we nog niet automatisch tonen. Bekijk het actuele aanbod, de data en de prijzen direct op <a href="https://www.impact.nu/opleidingen" target="_blank" rel="noopener">impact.nu/opleidingen ↗</a>.</p></div>''',
  '''<h2 class="mcl-maand" style="font-size:1.4rem">Alle opleidingen</h2><p class="hint">Het aanbod van DFO en Impact, ook opleidingen zonder vaste datum, zelfstudie, webinars en incompany. Prijzen zoals de aanbieder ze vermeldt. Van Impact staat een selectie; het volledige aanbod vind je op <a href="https://www.impact.nu/opleidingen" target="_blank" rel="noopener">impact.nu/opleidingen ↗</a>.</p><div id="oag-dfo"></div>'''),
 ('.oag-prijs{font-weight:700;white-space:nowrap;font-size:.9rem}', '''.oag-prijs{font-weight:700;white-space:nowrap;font-size:.9rem}
    .oag-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:18px;margin-bottom:8px}
    .oag-k{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line-2);box-shadow:0 2px 10px rgba(0,16,35,.06);transition:box-shadow .15s,transform .15s}
    .oag-k:hover{box-shadow:0 8px 24px rgba(0,16,35,.12);transform:translateY(-2px)}
    .oag-kop{position:relative;background:var(--ink);color:#fff;padding:18px 20px 20px;min-height:132px;display:flex;flex-direction:column;gap:8px}
    .oag-kop.a-DFO{background:linear-gradient(135deg,#001023,#1d3557)}.oag-kop.a-NVHP{background:linear-gradient(135deg,#0b2a4a,#155e75)}.oag-kop.a-Impact{background:linear-gradient(135deg,#2b0a1e,#6b1239)}
    .oag-kick{font-size:.72rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--y);padding-right:64px}
    .oag-kt{font-size:1.12rem;font-weight:800;line-height:1.25;margin:0;color:#fff}
    .oag-pill{position:absolute;top:14px;right:14px;background:var(--y);color:#000;font-size:.68rem;font-weight:800;text-transform:uppercase;letter-spacing:.05em;padding:3px 8px}
    .oag-dat{display:inline-flex;align-items:baseline;gap:6px;font-weight:800;color:#fff}.oag-dat b{font-size:1.6rem;line-height:1}
    .oag-body{padding:14px 20px;flex:1;display:flex;flex-direction:column;gap:6px;font-size:.88rem;color:#3d4a5a}
    .oag-voet{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 20px 18px}
    .oag-voet .oag-prijs{font-size:1.05rem;color:var(--ink)}
    .oag-btn{background:var(--y);color:#000;font-weight:800;padding:10px 16px;text-decoration:none;white-space:nowrap}.oag-btn:hover{background:#000;color:#fff}
    .oag-btn.vol{background:#fff;color:var(--ink);border:1px solid var(--line-2)}
    .oag-plek{font-weight:700;font-size:.8rem}.oag-plek.bijna{color:#a4370a}.oag-plek.vol{color:#5c6b7c}'''),
])
s=open(R+T,encoding='utf-8').read()
i=s.index('    let html = "", vorige = "";\n    lijst.forEach(x =>'); j=s.index('    $("#oag-lijst").innerHTML', i)
s=s[:i]+r'''    const kaart = o => `<article class="oag-k"><div class="oag-kop a-${o.a}"><span class="oag-pill">${o.a}</span>${o.dat?`<span class="oag-dat">${o.dat}</span>`:""}<span class="oag-kick">${esc(o.kick||"")}</span><h4 class="oag-kt">${esc(o.t)}</h4></div>
      <div class="oag-body">${o.meta.filter(Boolean).map(m=>`<span>${m}</span>`).join("")}</div>
      <div class="oag-voet"><span class="oag-prijs">${esc(o.prijs||"op aanvraag")}</span><a class="oag-btn${o.vol?" vol":""}" href="${esc(o.u)}" target="_blank" rel="noopener" aria-label="${o.knop}: ${esc(o.t)} (${o.a})">${o.knop}</a></div></article>`;
    let html = "", vorige = "", groep = [];
    const sluit = () => { if (groep.length) { html += `<div class="oag-grid">${groep.join("")}</div>`; groep = []; } };
    lijst.forEach(x => { const d = new Date(x.d+"T00:00:00"), k = MAAND[d.getMonth()] + " " + d.getFullYear();
      if (k !== vorige) { sluit(); html += `<h3 class="mcl-maand">${k.charAt(0).toUpperCase()+k.slice(1)}</h3>`; vorige = k; }
      const url = x.u || (x.a==="DFO" ? "https://www.dfo-opleidingen.nl/alle-cursus-evenementen/overzicht" : "https://mc.hypothecairplanner.nl/");
      groep.push(kaart({ a:x.a, t:x.t, u:url, prijs:x.prijs || (x.a==="NVHP" ? "Zie NVHP" : ""), vol:x.p<=0, knop:x.p>0?"Inschrijven":"Bekijk",
        dat:`<b>${d.getDate()}</b>${MAAND[d.getMonth()]}`, kick:x.a==="NVHP"?"Masterclass":(x.g||"Opleiding"),
        meta:[`📅 ${DAG[d.getDay()]}${x.tijd?" "+esc(x.tijd):""}`, x.l?`📍 ${esc(x.l)}`:"", `<span class="oag-plek${x.p<=0?" vol":x.p<=3?" bijna":""}">${plek(x.p)}</span>`] })); });
    sluit();
'''+s[j:]
a=s.index('    const c = A.dfo.cursussen.filter('); b=s.index('\n',s.index('    $("#oag-dfo").innerHTML',a))
s=s[:a]+r'''    const c = [...A.dfo.cursussen.map(x => ({ ...x, a:"DFO" })), ...IMP.map(x => ({ ...x, a:"Impact" }))].filter(x => (!q || x.t.toLowerCase().includes(q)) && (!g || x.g === g) && (!aan || x.a === aan));
    $("#oag-dfo").innerHTML = aan === "NVHP" ? `<p class="hint">De NVHP-masterclasses staan hierboven bij de geplande data.</p>` : c.length ? `<p class="hint">${c.length} opleidingen</p><div class="oag-grid">${c.map(x => kaart({ a:x.a, t:x.t, u:x.u, prijs:x.prijs, knop:"Meer info", kick:x.k || x.g || "Opleiding",
      meta:[x.vorm||x.type?`🎓 ${esc([x.vorm||x.type, x.duur].filter(Boolean).join(" | "))}`:"", x.g&&x.k?`🏷️ ${esc(x.g)}`:"", x.pe?`⭐ ${esc(x.pe)}`:""] })).join("")}</div>` : `<p class="hint">Geen opleidingen met deze filters.</p>`;'''+s[b:]
s=s.replace('''Tarief NVHP-masterclass: zie de NVHP.</div>''','''Tarief NVHP-masterclass: zie de NVHP. Impact: selectie, stand ${esc(A.stand)}.</div>''',1)
open(R+T,'w',encoding='utf-8').write(s)

patch('seo.js',[('''<p>Bekijk het aanbod van Impact op <a href="https://www.impact.nu/opleidingen" rel="noopener">impact.nu/opleidingen</a>.</p>''',
 '''<ul>${(A.impact||[]).map(x => `<li><a href="${esc(x.u)}" rel="noopener">${esc(x.t)}</a> · ${esc([x.vorm, x.duur, x.pe].filter(Boolean).join(" · "))} · ${esc(x.prijs || "op aanvraag")}</li>`).join("")}</ul><p>Het volledige aanbod van Impact staat op <a href="https://www.impact.nu/opleidingen" rel="noopener">impact.nu/opleidingen</a>.</p>''')])
print('ok')
