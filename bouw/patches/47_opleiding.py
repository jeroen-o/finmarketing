"""Opleidingen: item-kind 'opleiding' met modules, voortgang (in het geheugen), toetsvragen, eindquiz en certificaat."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(B, 'template.html'); s = open(p, encoding='utf-8').read()
def rep(a, b):
    global s
    assert s.count(a) == 1, (a[:80], s.count(a)); s = s.replace(a, b)

rep('/*__EXTRA2__*/', '/*__EXTRA2__*/\n/*__OPL__*/')
rep('kalender:viewKalender, social:viewSocial}[item.kind]', 'kalender:viewKalender, social:viewSocial, opleiding:viewOpleiding}[item.kind]')

rep('''function viewChecklist(item){''', r'''/* ---------- Opleiding: modules, voortgang, toetsvragen en eindquiz (alles in het geheugen, geen opslag) ---------- */
const OPL_STAAT = {};
function viewOpleiding(item, params){
  setNav("home");
  const O = item.opl, M = O.modules, st = OPL_STAAT[item.id] ||= { gelezen:new Set(), check:{}, quiz:null };
  let k = Math.max(0, M.findIndex(m => m.id === params.get("m")));
  const totaalMin = M.reduce((a,m)=>a+(m.min||0),0);
  smallHero([`<a href="#/?cat=kantoor">Kantoor, compliance &amp; opleiding</a>`, `<b>${esc(item.title)}</b>`], `
    <div class="detail-head"><div>${badge(item.model)} <span class="badge cat">Opleiding</span><h1>${esc(item.title)}</h1><p>${esc(item.summary)}</p>
      <div class="opl-meta"><span>${M.length} modules</span><span>± ${Math.round(totaalMin/60*2)/2} uur</span><span>Afsluitende quiz</span><span>Niveau: basis</span></div></div></div>`);
  const teken = () => {
    const m = M[k]; st.gelezen.add(m.id);
    const pct = Math.round(st.gelezen.size / M.length * 100);
    const lijst = M.map((x,j)=>`<a href="#/item/${item.id}?m=${x.id}" class="opl-mod${j===k?" actief":""}${st.gelezen.has(x.id)?" klaar":""}"><span class="opl-n">${j+1}</span><span>${esc(x.titel)}</span></a>`).join("");
    const chk = m.check ? (()=>{ const a = st.check[m.id]; return `<div class="opl-check"><h3>Toets jezelf</h3><p><b>${esc(m.check.v)}</b></p>
        <div class="opl-opties">${m.check.o.map((o,j)=>`<button type="button" class="opl-optie${a!=null?(j===m.check.g?" goed":j===a?" fout":""):""}" data-a="${j}"${a!=null?" disabled":""}>${esc(o)}</button>`).join("")}</div>
        ${a!=null?`<p class="opl-uitleg">${a===m.check.g?"<b>Goed.</b> ":"<b>Niet helemaal.</b> "}${esc(m.check.u)}</p>`:""}</div>`; })() : "";
    app.innerHTML = `<div class="wrap">${DISC_SHORT}<div class="layout">
      <aside class="sticky"><div class="panel cut opl-zij">
        <h2>Voortgang</h2><div class="progress"><i style="width:${pct}%"></i></div><p class="opl-pct">${st.gelezen.size} van ${M.length} modules bekeken</p>
        <nav class="opl-lijst">${lijst}</nav>
        <p class="hint">Je voortgang blijft bewaard zolang je deze pagina open hebt. Er wordt niets opgeslagen.</p></div></aside>
      <section>
        <article class="panel cut opl-art">
          <p class="opl-kicker">Module ${k+1} van ${M.length}${m.min?` · ± ${m.min} min`:""}</p>
          <h2 class="opl-h">${esc(m.titel)}</h2>
          ${m.doelen?`<div class="opl-doelen"><b>Na deze module kun je:</b><ul>${m.doelen.map(d=>`<li>${esc(d)}</li>`).join("")}</ul></div>`:""}
          <div class="opl-tekst">${m.html||""}</div>
          ${m.quiz?quizHtml(O.quiz, st):""}
          ${m.begrippen?`<div class="opl-begr"><h3>Begrippen</h3><dl>${m.begrippen.map(([t,u])=>`<dt>${esc(t)}</dt><dd>${esc(u)}</dd>`).join("")}</dl></div>`:""}
          ${chk}
          <div class="opl-nav">${k>0?`<a class="btn btn-o" href="#/item/${item.id}?m=${M[k-1].id}">← ${esc(M[k-1].titel)}</a>`:"<span></span>"}${k<M.length-1?`<a class="btn btn-k" href="#/item/${item.id}?m=${M[k+1].id}">${esc(M[k+1].titel)} →</a>`:""}</div>
        </article>
        ${O.compliance?`<div class="note"><strong>Let op:</strong> ${esc(O.compliance)}</div>`:""}
      </section></div></div>`;
    app.querySelectorAll(".opl-optie").forEach(b=>b.onclick=()=>{ st.check[m.id] = +b.dataset.a; teken(); });
    bindQuiz(item, O.quiz, st, teken);
  };
  teken();
}
function quizHtml(Q, st){
  const r = st.quiz;
  return `<form class="opl-quiz" id="opl-quiz">${Q.map((q,j)=>`<fieldset class="opl-qv${r?(r.a[j]===q.g?" goed":" fout"):""}"><legend><span class="opl-n">${j+1}</span>${esc(q.v)}</legend>
      ${q.o.map((o,n)=>`<label class="opl-ql${r&&n===q.g?" juist":""}"><input type="radio" name="q${j}" value="${n}"${r&&r.a[j]===n?" checked":""}${r?" disabled":""}> <span>${esc(o)}</span></label>`).join("")}
      ${r?`<p class="opl-uitleg">${r.a[j]===q.g?"<b>Goed.</b> ":r.a[j]==null?"<b>Niet beantwoord.</b> ":"<b>Fout.</b> "}${esc(q.u)}</p>`:""}</fieldset>`).join("")}
    ${r?`<div class="opl-score${r.goed/Q.length>=.7?" gehaald":""}"><b>${r.goed} van ${Q.length} goed (${Math.round(r.goed/Q.length*100)}%)</b>
        <span>${r.goed/Q.length>=.7?"Gehaald: je beheerst de basis van de hypotheekmarkt.":"Nog niet gehaald (minimaal 70% nodig). Lees de modules met foute antwoorden nog eens en probeer opnieuw."}</span>
        <div class="opl-acties">${r.goed/Q.length>=.7?`<input class="i" id="opl-naam" placeholder="Je naam voor het certificaat" maxlength="80"><button type="button" class="btn btn-y" id="opl-cert">${icon("print",16)} Certificaat printen</button>`:""}<button type="button" class="btn btn-o" id="opl-opnieuw">Opnieuw maken</button></div></div>`
      :`<button type="submit" class="btn btn-k">Quiz nakijken</button><p class="hint" id="opl-mis"></p>`}</form>`;
}
function bindQuiz(item, Q, st, teken){
  const f = $("#opl-quiz"); if (!f) return;
  f.onsubmit = e => { e.preventDefault();
    const a = Q.map((q,j)=>{ const x = f.querySelector(`input[name=q${j}]:checked`); return x ? +x.value : null; });
    const open = a.filter(x=>x==null).length;
    if (open && !confirm(`${open} vraag${open>1?"en zijn":" is"} nog niet beantwoord. Toch nakijken?`)) return;
    st.quiz = { a, goed: a.filter((x,j)=>x===Q[j].g).length }; teken(); $("#opl-quiz").scrollIntoView({behavior:"smooth"}); };
  $("#opl-opnieuw")?.addEventListener("click", ()=>{ st.quiz = null; teken(); $("#opl-quiz").scrollIntoView({behavior:"smooth"}); });
  $("#opl-cert")?.addEventListener("click", ()=>{
    const naam = ($("#opl-naam").value||"").trim(); if (!naam){ $("#opl-naam").focus(); toast("Vul eerst je naam in"); return; }
    const d = new Date().toLocaleDateString("nl-NL",{day:"numeric",month:"long",year:"numeric"});
    const w = window.open("", "_blank"); if (!w){ toast("Sta pop-ups toe om te printen"); return; }
    w.document.write(`<!doctype html><html lang="nl"><head><meta charset="utf-8"><title>Certificaat ${esc(item.title)}</title><style>
      @page{size:A4 landscape;margin:0}body{margin:0;font-family:"Segoe UI",Helvetica,Arial,sans-serif;color:#001023}
      .c{box-sizing:border-box;width:297mm;height:210mm;padding:22mm 26mm;background:#fff;border:14px solid #FFCD00;position:relative}
      .k{font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#7a6000}h1{font-size:40px;margin:10mm 0 4mm}
      .n{font-size:34px;font-weight:800;border-bottom:3px solid #000;display:inline-block;padding-bottom:2mm;margin:6mm 0}
      p{font-size:16px;line-height:1.6;max-width:200mm}.v{position:absolute;left:26mm;right:26mm;bottom:18mm;display:flex;justify-content:space-between;font-size:13px;color:#56677c}
      .hex{position:absolute;right:26mm;top:22mm;width:34mm;height:38mm;background:#000;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)}
      .hex:after{content:"";position:absolute;inset:7mm 6mm;background:#FFCD00;clip-path:inherit}
      @media print{.c{border-width:14px}}</style></head><body><div class="c"><div class="hex"></div>
      <div class="k">Bewijs van deelname · Marketingbieb.nl</div><h1>${esc(item.title)}</h1>
      <p>Hierbij verklaren wij dat</p><div class="n">${esc(naam)}</div>
      <p>de online opleiding <b>${esc(item.title)}</b> (${Q.length ? `${st.quiz.goed} van ${Q.length} quizvragen goed` : ""}) heeft afgerond op ${d}.</p>
      <p style="font-size:12px;color:#56677c">Dit is een bewijs van deelname aan een kennismodule van Marketingbieb.nl. Het is geen Wft-diploma en levert geen erkende PE-punten op.</p>
      <div class="v"><span>Marketingbieb.nl · een activiteit van Blinqx Verzekering &amp; Hypotheek</span><span>${d}</span></div></div>
      <script>window.onload=()=>setTimeout(()=>window.print(),250)<\/script></body></html>`);
    w.document.close();
  });
}
function viewChecklist(item){''')

rep('''  .leeg h3{margin:2px 0 0;font-size:1.35rem;line-height:1.25;overflow-wrap:anywhere}''', '''  .leeg h3{margin:2px 0 0;font-size:1.35rem;line-height:1.25;overflow-wrap:anywhere}
  .opl-meta{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
  .opl-meta span{background:var(--k);color:#fff;font-size:.78rem;font-weight:800;padding:5px 10px}
  .opl-pct{font-weight:800;margin:8px 0 12px}
  .opl-lijst{display:flex;flex-direction:column;gap:2px;max-height:calc(100vh - 260px);overflow:auto;margin:0 -6px;padding:0 6px}
  .opl-mod{display:flex;gap:10px;align-items:flex-start;padding:7px 8px;text-decoration:none;font-size:.86rem;line-height:1.3;border-left:4px solid transparent}
  .opl-mod:hover{background:var(--bg-2)}
  .opl-mod.actief{background:var(--y-soft);border-left-color:var(--y);font-weight:800}
  .opl-n{flex:none;display:inline-grid;place-items:center;width:22px;height:24px;background:var(--bg-2);font-size:.72rem;font-weight:800;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)}
  .opl-mod.klaar .opl-n{background:var(--k);color:var(--y)}
  .opl-mod.actief .opl-n{background:var(--y);color:var(--k)}
  .opl-art{padding:clamp(20px,3vw,34px)}
  .opl-kicker{font-size:.78rem;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--y-ink);margin:0 0 6px}
  .opl-h{font-size:clamp(1.5rem,2.6vw,2rem)!important;margin:0 0 16px!important;display:block!important}
  .opl-doelen{background:var(--bg-2);border-left:6px solid var(--k);padding:12px 16px;margin:0 0 20px;font-size:.92rem}
  .opl-doelen ul{margin:6px 0 0;padding-left:1.1rem}
  .opl-tekst{font-size:1rem;line-height:1.7}
  .opl-tekst h3{font-size:1.12rem;margin:24px 0 8px}
  .opl-tekst ul,.opl-tekst ol{padding-left:1.2rem}.opl-tekst li{margin:4px 0}
  .opl-tekst table{width:100%;border-collapse:collapse;margin:12px 0 16px;font-size:.9rem}
  .opl-tekst th,.opl-tekst td{border-bottom:1px solid var(--line-2);padding:8px 10px;text-align:left;vertical-align:top}
  .opl-tekst th{background:var(--k);color:#fff;font-weight:800}
  .opl-tekst .tabel{overflow-x:auto}
  .opl-tekst .vb{background:var(--y-soft);padding:12px 16px;margin:14px 0;border-left:6px solid var(--y)}
  .opl-tekst .afm{background:#fff4e5;border-left:6px solid #c25e00;padding:12px 16px;margin:14px 0;font-size:.92rem}
  .opl-tekst .afm b:first-child{color:#8a4300}
  .opl-tekst .bron{font-size:.8rem;color:var(--muted)}
  .opl-tekst .flow{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0;padding:0;list-style:none;counter-reset:f}
  .opl-tekst .flow li{counter-increment:f;background:var(--bg-2);padding:8px 12px;font-size:.86rem;font-weight:700;margin:0}
  .opl-tekst .flow li::before{content:counter(f) ". ";color:var(--y-ink)}
  .opl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin:12px 0}
  .opl-grid>div{background:var(--bg-2);padding:12px 14px;font-size:.88rem}
  .opl-grid>div b{display:block;margin-bottom:2px}
  .opl-begr{margin-top:26px;border-top:1px solid var(--line-2);padding-top:16px}
  .opl-begr dl{display:grid;grid-template-columns:minmax(120px,190px) 1fr;gap:6px 16px;margin:8px 0 0;font-size:.9rem}
  .opl-begr dt{font-weight:800}.opl-begr dd{margin:0;color:var(--ink-2)}
  .opl-check{margin-top:24px;background:var(--bg-2);padding:16px 18px}
  .opl-check h3{margin:0 0 6px;font-size:.8rem;text-transform:uppercase;letter-spacing:.06em;color:var(--y-ink)}
  .opl-opties{display:flex;flex-direction:column;gap:6px}
  .opl-optie{text-align:left;background:#fff;border:2px solid var(--line);padding:10px 12px;font:inherit;font-size:.92rem;cursor:pointer}
  .opl-optie:hover:not([disabled]){border-color:var(--k)}
  .opl-optie.goed{border-color:var(--ok);background:var(--ok-soft);font-weight:700}
  .opl-optie.fout{border-color:var(--red);background:#fbe9ec}
  .opl-optie[disabled]{cursor:default;color:var(--ink)}
  .opl-uitleg{margin:10px 0 0;font-size:.9rem}
  .opl-nav{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:28px;border-top:1px solid var(--line-2);padding-top:18px}
  .opl-nav .btn{max-width:100%;white-space:normal;text-align:left}
  .opl-quiz fieldset{border:0;border-bottom:1px solid var(--line-2);margin:0;padding:16px 0}
  .opl-quiz legend{font-weight:800;display:flex;gap:10px;align-items:flex-start;padding:0;margin-bottom:8px;line-height:1.35}
  .opl-ql{display:flex;gap:10px;align-items:flex-start;padding:7px 10px;margin-left:32px;cursor:pointer;font-size:.93rem}
  .opl-ql:hover{background:var(--bg-2)}
  .opl-ql input{accent-color:var(--k);margin-top:4px}
  .opl-ql.juist{background:var(--ok-soft);font-weight:700}
  .opl-qv.fout legend .opl-n{background:var(--red);color:#fff}.opl-qv.goed legend .opl-n{background:var(--ok);color:#fff}
  .opl-qv .opl-uitleg{margin-left:32px}
  .opl-quiz>.btn{margin-top:18px}
  .opl-score{margin-top:20px;background:#fbe9ec;border-left:6px solid var(--red);padding:16px 18px;display:flex;flex-direction:column;gap:6px}
  .opl-score.gehaald{background:var(--ok-soft);border-left-color:var(--ok)}
  .opl-score>b{font-size:1.3rem}
  .opl-acties{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
  .opl-acties .i{max-width:280px}
  @media (max-width:860px){.opl-lijst{max-height:none}.opl-begr dl{grid-template-columns:1fr}.opl-begr dd{margin-bottom:8px}.opl-ql,.opl-qv .opl-uitleg{margin-left:0}}''')
open(p, 'w', encoding='utf-8').write(s)

p = os.path.join(B, 'build.py'); s = open(p, encoding='utf-8').read()
rep("('/*__EXTRA2__*/', 'extra2.js'), ", "('/*__EXTRA2__*/', 'extra2.js'), ('/*__OPL__*/', 'opleiding.js'), ")
open(p, 'w', encoding='utf-8').write(s)

# statische pagina: alle modules als tekst (vindbaar)
p = os.path.join(B, 'seo.js'); s = open(p, encoding='utf-8').read()
rep('''    const body = waarschuwing + lijst("Wat zit erin?", i.contents)''', '''    if (i.opl) extra += i.opl.modules.filter(m => m.html && !m.quiz).map((m, k) => `<div class="card"><h2>${k + 1}. ${esc(m.titel)}</h2>${m.html}</div>`).join("");
    const body = waarschuwing + lijst("Wat zit erin?", i.contents)''')
open(p, 'w', encoding='utf-8').write(s)
print('patch 47 ok')
