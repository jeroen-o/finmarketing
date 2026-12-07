p='/home/user/finmarketing/bouw/data/artikelbank.js'; s=open(p,encoding='utf-8').read()
EDITIE = r'''  const EDITIES = { december: {
    naam:"December 2026",
    sel:["vorst-huis","babbeltruc","extra-verzekering-aankoop","inboedel-vastleggen"],
    onderwerp:{ je:"Klaar voor de feestdagen, en voor 2027", u:"Klaar voor de feestdagen, en voor 2027" },
    preheader:{ je:"Vijf dingen die je vóór 31 december regelt, plus tips voor een veilige winter.", u:"Vijf zaken die u vóór 31 december regelt, plus tips voor een veilige winter." },
    intro:{ je:["Hoi,","Het jaar zit er bijna op. Tijd voor gezelligheid, maar ook een goed moment om je geldzaken af te ronden. Sommige dingen kunnen namelijk alleen nog dit jaar. In deze nieuwsbrief vind je een korte checklist en tips om de winter veilig door te komen."],
            u:["Beste lezer,","Het jaar zit er bijna op. Tijd voor gezelligheid, maar ook een goed moment om uw geldzaken af te ronden. Sommige zaken kunnen namelijk alleen nog dit jaar. In deze nieuwsbrief vindt u een korte checklist en tips om de winter veilig door te komen."] },
    lijstKop:"Vóór 31 december regelen",
    lijst:{ je:[
      "**Extra aflossen.** Het boetevrije deel van je hypotheek geldt vaak per kalenderjaar. Wat je dit jaar niet gebruikt, vervalt meestal.",
      "**Schenken.** De jaarlijkse schenkvrijstelling geldt per kalenderjaar. Wil je dit jaar nog schenken, regel het dan vóór 1 januari.",
      "**Pensioen aanvullen.** Een lijfrentepremie die je vóór 31 december betaalt, kun je onder voorwaarden nog over dit jaar aftrekken. Laat je jaarruimte berekenen.",
      "**Zorgverzekering.** Wil je overstappen? Zeg uiterlijk 31 december op. Daarna heb je tot 1 februari om een nieuwe af te sluiten.",
      "**Post van je verzekeraar.** Veranderen premies of voorwaarden per 1 januari? Lees de brief en kijk of je dekking nog past."],
      u:[
      "**Extra aflossen.** Het boetevrije deel van uw hypotheek geldt vaak per kalenderjaar. Wat u dit jaar niet gebruikt, vervalt meestal.",
      "**Schenken.** De jaarlijkse schenkvrijstelling geldt per kalenderjaar. Wilt u dit jaar nog schenken, regel het dan vóór 1 januari.",
      "**Pensioen aanvullen.** Een lijfrentepremie die u vóór 31 december betaalt, kunt u onder voorwaarden nog over dit jaar aftrekken. Laat uw jaarruimte berekenen.",
      "**Zorgverzekering.** Wilt u overstappen? Zeg uiterlijk 31 december op. Daarna heeft u tot 1 februari om een nieuwe af te sluiten.",
      "**Post van uw verzekeraar.** Veranderen premies of voorwaarden per 1 januari? Lees de brief en kijk of uw dekking nog past."] },
    slot:{ je:"Fijne feestdagen en een gezond en goed 2027 gewenst!", u:"Wij wensen u fijne feestdagen en een gezond en goed 2027." },
    post:{ je:"Het jaar is bijna om. Extra aflossen, schenken of je pensioen aanvullen? Dat moet vaak vóór 31 december. In onze decembernieuwsbrief staat een korte checklist, plus tips voor een veilige winter.",
           u:"Het jaar is bijna om. Extra aflossen, schenken of uw pensioen aanvullen? Dat moet vaak vóór 31 december. In onze decembernieuwsbrief staat een korte checklist, plus tips voor een veilige winter." } } };
  const ed = () => EDITIES[ab.editie] || null;
  const vk = () => u() ? "u" : "je";
  const md = t => esc(t).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>");
'''
R=[
('  const aankondiging = l => {', EDITIE + '  const aankondiging = l => {'),
# aankondiging: editie-variant
('''  const aankondiging = l => { const lijst = l.map(a=>`• ${a.t}`).join("\\n");
    return u()''',
'''  const aankondiging = l => { const e=ed(); let lijst = l.map(a=>`• ${a.t}`).join("\\n");
    if(e) return `${e.post[vk()]}\\n\\n${e.lijstKop}, en verder:\\n${lijst}\\n\\n${u()?"Nog geen abonnee? Meld u aan via":"Nog niet aangemeld? Dat kan via"} ${link()}.\\n\\n${kn()}`;
    return u()'''),
# tekstversie
('''  const nbTekst = l => `${u()?"Beste lezer,":"Hoi,"}\\n\\n${u()?"In deze nieuwsbrief leest u":"In deze nieuwsbrief lees je"} meer over:\\n\\n` + l.map(''',
'''  const nbTekst = l => { const e=ed(); return (e ? `${e.intro[vk()].join("\\n\\n")}\\n\\n${e.lijstKop.toUpperCase()}\\n${e.lijst[vk()].map(x=>"• "+x.replace(/\\*\\*/g,"")).join("\\n")}\\n\\n` : `${u()?"Beste lezer,":"Hoi,"}\\n\\n${u()?"In deze nieuwsbrief leest u":"In deze nieuwsbrief lees je"} meer over:\\n\\n`) + l.map('''),
('''.join("\\n\\n") + `\\n\\n${cta()}\\n\\nAlgemene informatie, stand van zaken december 2026. Geen persoonlijk advies.`;
  const nbHtml''',
'''.join("\\n\\n") + `\\n\\n${e?e.slot[vk()]+"\\n\\n":""}${cta()}\\n\\nAlgemene informatie, stand van zaken december 2026. Geen persoonlijk advies.`; };
  const nbHtml'''),
# html: intro + checklist
('''  const nbHtml = l => `<table role="presentation"''',
'''  const nbHtml = l => { const e=ed(); return `${e?`<div style="display:none;max-height:0;overflow:hidden">${esc(e.preheader[vk()])}</div>`:""}<table role="presentation"'''),
('''<tr><td style="padding:0 28px 8px;font-size:15px;line-height:1.5">${u()?"Beste lezer, in deze nieuwsbrief leest u meer over de volgende onderwerpen.":"Hoi, in deze nieuwsbrief lees je meer over de volgende onderwerpen."}</td></tr>
`''',
'''${e ? `<tr><td style="padding:0 28px 8px;font-size:15px;line-height:1.5">${e.intro[vk()].map(x=>`<p style="margin:0 0 10px">${esc(x)}</p>`).join("")}</td></tr>
<tr><td style="padding:4px 28px 16px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f3ea"><tr><td style="padding:16px 18px">
<h2 style="margin:0 0 8px;font-size:18px;line-height:1.3">${esc(e.lijstKop)}</h2>
<ul style="margin:0;padding-left:20px;font-size:15px;line-height:1.5">${e.lijst[vk()].map(x=>`<li style="margin:0 0 6px">${md(x)}</li>`).join("")}</ul></td></tr></table></td></tr>` : `<tr><td style="padding:0 28px 8px;font-size:15px;line-height:1.5">${u()?"Beste lezer, in deze nieuwsbrief leest u meer over de volgende onderwerpen.":"Hoi, in deze nieuwsbrief lees je meer over de volgende onderwerpen."}</td></tr>`}
`'''),
('''<tr><td style="padding:18px 28px;border-top:1px solid #e5e5e5;font-size:15px;line-height:1.5">${esc(cta())}</td></tr>''',
'''<tr><td style="padding:18px 28px;border-top:1px solid #e5e5e5;font-size:15px;line-height:1.5">${e?`<p style="margin:0 0 10px;font-weight:bold">${esc(e.slot[vk()])}</p>`:""}${esc(cta())}</td></tr>'''),
('''</table></td></tr></table>`;
  const nb = () =>''', '''</table></td></tr></table>`; };
  const nb = () =>'''),
# knop in lege staat
('''Dan maak je hier in één keer de nieuwsbrief, een aankondigingspost en social posts per kanaal.</p>`; return; }''',
'''Dan maak je hier in één keer de nieuwsbrief, een aankondigingspost en social posts per kanaal.</p><div style="margin-top:10px"><button class="btn btn-y btn-sm" id="ab-nb-dec">Kant-en-klaar: nieuwsbrief december 2026</button></div>`; $("#ab-nb-dec").onclick=kies; return; }'''),
('''    const T = {}; let socialHtml = "";
    T.html = nbHtml(l);''',
'''    const T = {}; let socialHtml = ""; const e = ed();
    if(e){ T.ond = e.onderwerp[vk()]; T.pre = e.preheader[vk()]; }
    T.html = nbHtml(l);'''),
('''    el.innerHTML = `<h2>Nieuwsbrief en social posts <span class="badge cat">${l.length} artikel${l.length>1?"en":""}</span></h2>''',
'''    el.innerHTML = `<h2>Nieuwsbrief en social posts <span class="badge cat">${l.length} artikel${l.length>1?"en":""}</span>${e?` <span class="badge cat">Editie ${esc(e.naam)}</span>`:""}</h2>
      ${e?`<p class="hint">Kant-en-klare editie met intro, checklist ‘${esc(e.lijstKop)}’ en vier winterartikelen. Vink gerust artikelen aan of uit.</p>${blok("Onderwerpregel","ond",T.ond)}${blok("Preheader (voorbeeldtekst in de inbox)","pre",T.pre)}`:""}'''),
('''<button class="btn btn-o btn-sm" id="ab-nb-leeg">Selectie wissen</button></div>''',
'''<button class="btn btn-o btn-sm" id="ab-nb-leeg">Selectie wissen</button>${e?"":`<button class="btn btn-y btn-sm" id="ab-nb-dec">Kant-en-klaar: december 2026</button>`}</div>'''),
('''    $("#ab-nb-leeg").onclick=()=>{ ab.sel=[]; draw(); };''',
'''    $("#ab-nb-leeg").onclick=()=>{ ab.sel=[]; ab.editie=null; draw(); };
    if($("#ab-nb-dec")) $("#ab-nb-dec").onclick=kies;'''),
('''  const nb = () => { const l = gekozen(), el = $("#ab-nb");''',
'''  const kies = () => { ab.editie="december"; ab.sel=[...EDITIES.december.sel]; ab.thema="Alle"; $$("#ab-f [data-th]").forEach(x=>{x.classList.toggle("btn-k",x.dataset.th==="Alle");x.classList.toggle("btn-o",x.dataset.th!=="Alle");}); draw(); $("#ab-nb").scrollIntoView({behavior:"smooth"}); };
  const nb = () => { const l = gekozen(), el = $("#ab-nb");'''),
('tags:["artikelen","nieuws",','tags:["artikelen","nieuws","nieuwsbrief december","decembernieuwsbrief","jaareinde","checklist 31 december",'),
]
for a,b in R:
    assert s.count(a)==1,a[:70]; s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s)
print('ok')
# nagekomen: zin in aankondigingspost aangepast met sed ("Ook in deze editie:")
