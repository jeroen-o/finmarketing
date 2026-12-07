p='/home/user/finmarketing/bouw/data/artikelbank.js'; s=open(p,encoding='utf-8').read()
R=[
('thema:"Alle", vorm:"je"});', 'thema:"Alle", vorm:"je"});\n  if(!ab.sel) ab.sel = [];'),
('''    <div class="grid" id="ab-grid"></div>''',
'''    <div class="panel cut" id="ab-nb"></div>
    <div class="grid" id="ab-grid"></div>'''),
('''<button class="btn btn-y btn-sm" data-ab="p:${a.id}">Kopieer social post</button></div></article>`).join("");''',
'''<button class="btn btn-y btn-sm" data-ab="p:${a.id}">Kopieer social post</button></div>
      <label style="display:flex;gap:6px;align-items:center;font-size:.85rem;margin-top:8px;cursor:pointer"><input type="checkbox" data-sel="${a.id}" ${ab.sel.includes(a.id)?"checked":""}> In nieuwsbrief</label></article>`).join("");
    $$("[data-sel]").forEach(c=>c.onchange=()=>{ const id=c.dataset.sel; ab.sel = c.checked ? [...ab.sel.filter(x=>x!==id), id] : ab.sel.filter(x=>x!==id); nb(); });
    nb();'''),
('''  [["ab-k","kantoor"],''',
r'''  const TAGS = {"Hypotheek":"#hypotheek #wonen","Wonen":"#wonen #woning","Verzekeren":"#verzekeren #schadeverzekering","Erven & nalaten":"#erven #nalaten","Geld & veiligheid":"#fraude #veiligbankieren","Pensioen":"#pensioen #financieleplanning","Advies":"#financieeladvies","Zakelijk":"#ondernemen #mkb"};
  const link = () => ab.web.trim() || "[link naar artikel]";
  const kn = () => ab.kantoor.trim() || "[kantoornaam]";
  const u = () => ab.vorm==="u";
  const gekozen = () => ab.sel.map(id=>ARTIKELEN.find(x=>x.id===id)).filter(Boolean).map(V);
  const socials = a => {
    const tg = `${TAGS[a.thema]||""} #financieeladvies`.trim();
    return {
      LinkedIn: `${a.t}\n\n${a.intro}\n\n${a.post}\n\n📖 ${u()?"Lees het hele artikel":"Lees het hele artikel"}: ${link()}\n\n${tg}`,
      Facebook: `${a.post}\n\n👉 ${link()}`,
      Instagram: `${a.t}\n\n${a.post}\n\n🔗 Link in bio\n\n${tg} #geldzaken`
    };
  };
  const aankondiging = l => { const lijst = l.map(a=>`• ${a.t}`).join("\n");
    return u()
      ? `Onze nieuwe nieuwsbrief is verschenen. Dit keer onder meer:\n\n${lijst}\n\nNog geen abonnee? Meld u aan via ${link()}.\n\n${kn()}`
      : `Onze nieuwe nieuwsbrief staat klaar. Dit keer onder andere:\n\n${lijst}\n\nNog niet aangemeld? Dat kan via ${link()}.\n\n${kn()}`; };
  const nbTekst = l => `${u()?"Beste lezer,":"Hoi,"}\n\n${u()?"In deze nieuwsbrief leest u":"In deze nieuwsbrief lees je"} meer over:\n\n` + l.map(a=>`${a.t.toUpperCase()}\n${a.intro}\n${u()?"Lees verder":"Lees verder"}: ${link()}`).join("\n\n") + `\n\n${cta()}\n\nAlgemene informatie, stand van zaken december 2026. Geen persoonlijk advies.`;
  const nbHtml = l => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4"><tr><td align="center" style="padding:20px 10px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#222222">
<tr><td style="padding:24px 28px 8px;font-size:20px;font-weight:bold">${esc(kn())}</td></tr>
<tr><td style="padding:0 28px 8px;font-size:15px;line-height:1.5">${u()?"Beste lezer, in deze nieuwsbrief leest u meer over de volgende onderwerpen.":"Hoi, in deze nieuwsbrief lees je meer over de volgende onderwerpen."}</td></tr>
` + l.map(a=>`<tr><td style="padding:16px 28px;border-top:1px solid #e5e5e5">
<p style="margin:0 0 4px;font-size:12px;text-transform:uppercase;color:#777777">${esc(a.thema)}</p>
<h2 style="margin:0 0 8px;font-size:18px;line-height:1.3">${esc(a.t)}</h2>
<p style="margin:0 0 10px;font-size:15px;line-height:1.5">${esc(a.intro)}</p>
<a href="${esc(link())}" style="font-size:15px;font-weight:bold;color:#0b5cad">Lees verder &rarr;</a></td></tr>`).join("\n") + `
<tr><td style="padding:18px 28px;border-top:1px solid #e5e5e5;font-size:15px;line-height:1.5">${esc(cta())}</td></tr>
<tr><td style="padding:0 28px 24px;font-size:12px;color:#777777">Algemene informatie, stand van zaken december 2026. Geen persoonlijk advies.</td></tr>
</table></td></tr></table>`;
  const nb = () => { const l = gekozen(), el = $("#ab-nb");
    if(!l.length){ el.innerHTML = `<h2>Nieuwsbrief en social posts</h2><p class="hint" style="margin:0">Vink bij de artikelen hieronder <b>In nieuwsbrief</b> aan (3 tot 5 werkt goed). Dan maak je hier in één keer de nieuwsbrief, een aankondigingspost en social posts per kanaal.</p>`; return; }
    const blok = (titel, key, tekst) => `<div style="border:1px solid var(--line,#ddd);padding:10px 12px;margin:8px 0"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap"><b style="font-size:.9rem">${esc(titel)}</b><button class="btn btn-o btn-sm" data-nb="${key}">Kopieer</button></div><pre style="white-space:pre-wrap;font:inherit;font-size:.85rem;margin:8px 0 0;max-height:220px;overflow:auto">${esc(tekst)}</pre></div>`;
    const T = {}; let socialHtml = "";
    T.html = nbHtml(l); T.txt = nbTekst(l); T.aank = aankondiging(l);
    l.forEach((a,i)=>{ const sp = socials(a); socialHtml += `<details ${i===0?"open":""} style="margin:6px 0"><summary style="cursor:pointer;font-weight:700">${esc(a.t)}</summary>` + Object.entries(sp).map(([k,v])=>{ T[`${k}-${i}`]=v; return blok(k, `${k}-${i}`, v); }).join("") + `</details>`; });
    el.innerHTML = `<h2>Nieuwsbrief en social posts <span class="badge cat">${l.length} artikel${l.length>1?"en":""}</span></h2>
      <p class="hint">Volgorde = volgorde van aanvinken. Vul hierboven je website in; vervang daarna <b>[link naar artikel]</b> door de link naar het artikel op je eigen site.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 10px"><button class="btn btn-k btn-sm" data-nb="html">Kopieer nieuwsbrief (HTML)</button><button class="btn btn-o btn-sm" data-nb="txt">Kopieer nieuwsbrief (tekst)</button><button class="btn btn-o btn-sm" id="ab-nb-voorbeeld">Voorbeeld</button><button class="btn btn-o btn-sm" id="ab-nb-leeg">Selectie wissen</button></div>
      ${blok("Aankondigingspost: nieuwe nieuwsbrief (LinkedIn/Facebook)", "aank", T.aank)}
      <h3 style="margin:14px 0 4px">Social posts per artikel</h3>${socialHtml}
      <p class="hint" style="margin-top:8px">Instagram toont geen klikbare links in posts; zet de link in je bio. Plaats posts gespreid, bijvoorbeeld één per werkdag na verzending van de nieuwsbrief.</p>`;
    $$("[data-nb]",el).forEach(b=>b.onclick=async()=>toast(await copyText(T[b.dataset.nb])?"Gekopieerd":"Kopiëren lukte niet"));
    $("#ab-nb-leeg").onclick=()=>{ ab.sel=[]; draw(); };
    $("#ab-nb-voorbeeld").onclick=()=>{ const w=window.open("","_blank"); if(!w){ toast("Pop-up geblokkeerd"); return; } w.document.write(`<!doctype html><meta charset="utf-8"><title>Voorbeeld nieuwsbrief</title><body style="margin:0">${T.html}</body>`); w.document.close(); };
  };
  [["ab-k","kantoor"],'''),
('tags:["artikelen","nieuws",','tags:["artikelen","nieuws","social posts","linkedin","instagram","facebook","nieuwsbrief samenstellen",'),
]
for a,b in R:
    assert s.count(a)==1,a[:60]; s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s)
print('ok')
s=open(p,encoding='utf-8').read()
a='summary:"Ruim twintig korte, actuele artikelen voor je klanten over hypotheek, wonen, verzekeren, pensioen, erven en veilig bankieren. In je- of u-vorm, met je kantoornaam en contactgegevens, kopieerbaar als tekst of HTML voor je website, en met een social post per artikel.",'
b='summary:"Ruim dertig korte, actuele artikelen voor je klanten over hypotheek, wonen, verzekeren, pensioen, erven, veilig bankieren en ondernemen. Gebruik ze zoals ze zijn of als inspiratie voor eigen teksten. In je- of u-vorm, met je kantoornaam en contactgegevens, kopieerbaar als tekst of HTML voor je website. Stel er in één keer een nieuwsbrief mee samen, met social posts voor LinkedIn, Facebook en Instagram.",'
assert s.count(a)==1; s=s.replace(a,b)
a='<p class="hint">Kopieer als tekst voor je mailprogramma'
b='<p class="hint">Gebruik de artikelen zoals ze zijn, of als inspiratie voor een eigen versie. Kopieer als tekst voor je mailprogramma'
assert s.count(a)==1; s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s); print('ok2')
