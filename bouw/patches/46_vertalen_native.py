"""Dossier vertalen als echte pagina-onderdeel (geen iframe): site-panelen, knoppen en velden; rekenkern lazy via motor.js."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(B, 'template.html'); s = open(p, encoding='utf-8').read()
def rep(a, b):
    global s
    assert s.count(a) == 1, (a[:80], s.count(a)); s = s.replace(a, b)

rep('''${item.toolFrame?`<div class="toolframe" id="tool">
      <div class="tf-kop"><span>Werkt volledig in je browser: het rapport wordt nergens naartoe gestuurd.</span><a href="${esc(item.toolFrame)}">Open op volledig scherm ↗</a></div>
      <iframe src="${esc(item.toolFrame)}" title="${esc(item.title)}"></iframe></div>`:""}''', '''${item.toolMotor?vertaalTool():""}''')

rep('''  if (item.toolFrame){
    const f = $("#tool iframe"); let ro = null;
    const pas = () => { try { const d = f.contentDocument; if (d && d.body) f.style.height = Math.max(400, Math.ceil(d.body.getBoundingClientRect().height)) + "px"; } catch(e){} };
    f.addEventListener("load", () => { pas(); try { ro = new ResizeObserver(pas); ro.observe(f.contentDocument.body); } catch(e){} });
  }''', '''  if (item.toolMotor) startVertaalTool(item.toolMotor);''')

rep('''const DISC_SHORT = "";''', '''const DISC_SHORT = "";
/* ---------- Dossier vertalen: tool als onderdeel van de pagina ---------- */
function vertaalTool(){
  return `<div class="vt" id="tool">
  <div class="vt-top">
    <div class="panel cut">
      <h2><span class="vt-nr">1</span>Upload het adviesrapport</h2>
      <div class="vt-drop" id="drop" tabindex="0" role="button" aria-label="Kies een PDF-bestand">
        <span class="vt-drop-ic">${icon("document",28)}</span>
        <strong>Sleep de PDF hierheen of klik om te kiezen</strong>
        <small id="fileName">Het bestand verlaat je computer niet</small>
      </div>
      <input type="file" id="fileInput" accept="application/pdf,.pdf" hidden>
      <div id="progress" class="vt-progress" hidden><div class="vt-bar"><div id="bar"></div></div><div id="progressText" class="hint"></div></div>
      <div id="error" class="vt-err" hidden></div>
      <p class="vt-privacy">${icon("check",14)} 100% lokaal in je browser · geen upload, geen API · afgestemd op Blinqx-adviesrapporten</p>
    </div>
    <div class="panel cut">
      <h2>Instellingen</h2>
      <label class="f" for="entities">Namen die niet vertaald worden</label>
      <textarea class="i vt-ta" id="entities" rows="4" placeholder="Wordt automatisch gevuld na upload (klanten en adviseur)"></textarea>
      <div class="hint">Eén volledige naam per regel. Varianten zoals “Case, J.” worden automatisch herkend.</div>
      <label class="f" for="skipPages">Pagina’s niet vertalen (optioneel)</label>
      <input class="i" type="text" id="skipPages" placeholder="bijv. 72-79 (renteblad en voorwaarden)">
      <div class="hint">Handig voor bijlagen van derden. Komma’s en streepjes: 3, 10-12.</div>
      <label class="vt-chk"><input type="checkbox" id="addNote" checked> <span>Vermelding op pagina 1: <em>“English translation for information purposes only. The Dutch original is legally binding.”</em></span></label>
      <button type="button" class="btn btn-o btn-sm" id="btnRebuild" style="margin-top:12px">Opnieuw vertalen</button>
    </div>
  </div>
  <div id="results" hidden>
    <div class="panel cut">
      <div class="vt-kop"><h2><span class="vt-nr">2</span>Resultaat</h2><button type="button" class="btn btn-y" id="btnDownload">${icon("download",16)} Download Engelse PDF</button></div>
      <div class="vt-stats">
        <div><b id="statPages">–</b><span>pagina’s</span></div>
        <div><b id="statBlocks">–</b><span>tekstblokken</span></div>
        <div><b id="statDone">–</b><span>automatisch vertaald</span></div>
        <div><b id="statMissing">–</b><span>zinnen te controleren</span></div>
      </div>
    </div>
    <div class="panel cut" id="previewCard">
      <div class="vt-kop"><h2>Voorvertoning</h2>
        <div class="vt-nav"><button type="button" class="btn btn-o btn-sm" id="prev">‹ Vorige</button><span id="pageNo"></span><button type="button" class="btn btn-o btn-sm" id="next">Volgende ›</button></div></div>
      <div class="vt-pv">
        <figure><figcaption>Origineel (NL)</figcaption><div class="vt-cw"><canvas id="cvSrc"></canvas></div></figure>
        <figure><figcaption>Vertaling (EN)</figcaption><div class="vt-cw"><canvas id="cvOut"></canvas></div></figure>
      </div>
    </div>
    <div class="panel cut">
      <h2><span class="vt-nr">3</span>Niet automatisch vertaalde zinnen</h2>
      <p class="hint" style="margin-top:0">Deze zinnen staan (nog) niet in het vertaalgeheugen en blijven Nederlands. Vul een vertaling in en klik op <b>Toepassen</b>. Variaties met andere bedragen of namen worden daarna ook herkend.</p>
      <p id="missingEmpty" class="vt-ok" hidden>Alles is vertaald.</p>
      <div id="missingList"></div>
      <div class="vt-acties">
        <button type="button" class="btn btn-k btn-sm" id="btnApply">Toepassen</button>
        <button type="button" class="btn btn-o btn-sm" id="btnCopy">Kopieer als prompt</button>
        <button type="button" class="btn btn-o btn-sm" id="btnImport">Importeer JSON</button>
        <button type="button" class="btn btn-o btn-sm" id="btnExport">Exporteer eigen vertalingen</button>
        <span id="importMsg" class="hint" style="margin:0"></span>
      </div>
      <input type="file" id="importInput" accept=".json,application/json" hidden>
    </div>
  </div>
</div>`;
}
let VT_MOTOR = null;
function startVertaalTool(src){
  const drop = $("#drop"); if (!drop) return;
  const klaar = () => { if ($("#drop") === drop && window.VertaalStart) window.VertaalStart(); };
  if (window.VertaalStart) return klaar();
  drop.classList.add("laden"); $("#fileName").textContent = "Tool wordt geladen…";
  VT_MOTOR = VT_MOTOR || new Promise((ok, nee) => { const sc = document.createElement("script"); sc.src = src; sc.onload = ok; sc.onerror = nee; document.head.appendChild(sc); });
  const fn = $("#fileName");
  VT_MOTOR.then(() => { drop.classList.remove("laden"); fn.textContent = "Het bestand verlaat je computer niet"; klaar(); })
    .catch(() => { VT_MOTOR = null; fn.textContent = "Laden mislukt. Herlaad de pagina en probeer het opnieuw."; });
}''')

rep('''  .toolframe{margin:0 0 26px}
  .toolframe .tf-kop{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between;margin:0 0 10px;font-size:.88rem;color:var(--ink-2);font-weight:600}
  .toolframe .tf-kop span{display:inline-flex;align-items:center;gap:6px}
  .toolframe .tf-kop a{font-weight:800;color:var(--k)}
  .toolframe iframe{display:block;width:100%;height:900px;border:0;background:transparent}''',
'''  .vt{margin:0 0 30px}
  .vt-top{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:18px;align-items:stretch}
  .vt-top>.panel{margin-bottom:18px}
  .vt-nr{display:inline-grid;place-items:center;width:26px;height:26px;background:var(--k);color:var(--y);font-size:.85rem;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)}
  .vt-drop{border:2px dashed var(--k);background:var(--bg-2);padding:38px 16px;text-align:center;cursor:pointer;transition:background .15s;display:flex;flex-direction:column;align-items:center;gap:4px}
  .vt-drop:hover,.vt-drop.over,.vt-drop:focus{background:var(--y-soft);outline:none}
  .vt-drop.laden{opacity:.6;cursor:progress}
  .vt-drop-ic{display:grid;place-items:center;width:58px;height:64px;background:var(--y);clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);margin-bottom:8px}
  .vt-drop strong{font-size:1.05rem}
  .vt-drop small{color:var(--muted);font-size:.85rem}
  .vt-privacy{display:flex;align-items:center;gap:6px;margin:12px 0 0;font-size:.8rem;font-weight:700;color:var(--ink-2)}
  .vt-progress{margin-top:14px}
  .vt-bar{height:10px;background:var(--line-2);overflow:hidden}
  .vt-bar #bar{height:100%;width:0;background:var(--y);transition:width .2s}
  .vt-err{border-left:6px solid var(--red);background:#fbe9ec;padding:10px 14px;margin-top:14px;font-size:.9rem}
  .vt-ok{background:var(--ok-soft);border-left:6px solid var(--ok);padding:10px 14px;font-weight:700}
  .vt-ta{min-height:96px}
  .vt-chk{display:flex;gap:8px;align-items:flex-start;font-size:.88rem;margin-top:14px}
  .vt-chk input{accent-color:var(--k);margin-top:4px}
  .vt-kop{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between;margin-bottom:14px}
  .vt-kop h2{margin:0}
  .vt-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
  .vt-stats>div{background:var(--bg-2);padding:14px}
  .vt-stats b{display:block;font-size:1.6rem;line-height:1.1}
  .vt-stats span{font-size:.8rem;color:var(--muted);font-weight:700}
  .vt-nav{display:flex;gap:8px;align-items:center}
  .vt-nav span{min-width:120px;text-align:center;font-size:.85rem;font-weight:700}
  .vt-pv{display:grid;grid-template-columns:1fr 1fr;gap:16px}
  .vt-pv figure{margin:0}
  .vt-pv figcaption{font-size:.78rem;font-weight:800;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px}
  .vt-cw{border:1px solid var(--line);background:#fff}
  .vt-cw canvas{width:100%;height:auto;display:block}
  #missingList{max-height:520px;overflow:auto;margin:8px 0 14px}
  #missingList .mrow{border-top:1px solid var(--line-2);padding:10px 0;display:grid;grid-template-columns:1fr 1fr;gap:12px}
  #missingList .msrc{font-size:.88rem}
  #missingList .mpg{display:inline-block;background:var(--y-soft);color:var(--y-ink);padding:1px 7px;font-size:.72rem;font-weight:800;margin-right:6px;cursor:pointer}
  #missingList textarea{width:100%;padding:8px 10px;border:1px solid var(--line);font:inherit;font-size:.88rem}
  #missingList textarea:focus{outline:2px solid var(--k)}
  .vt-acties{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  @media (max-width:860px){.vt-top,.vt-pv,#missingList .mrow{grid-template-columns:1fr}.vt-stats{grid-template-columns:1fr 1fr}}''')

rep('''${mainUrl?(item.toolFrame?''', '''${mainUrl?(item.toolMotor?''')
open(p, 'w', encoding='utf-8').write(s)

# itemdata: iframe-veld en link naar de losse versie eruit
p = os.path.join(B, 'data', 'extra2.js'); d = open(p, encoding='utf-8').read()
import re
d2 = re.sub(r', toolFrame:"tools/dossier-vertalen/\?v=[0-9a-f]+"', '', d)
a = '{label:"Open Dossier vertalen", url:"https://marketingbieb.nl/tools/dossier-vertalen/"},'
assert d2 != d and d2.count(a) == 1
open(p, 'w', encoding='utf-8').write(d2.replace(a, ''))

# statische itempagina: geen iframe, knop naar de tool
p = os.path.join(B, 'seo.js'); s = open(p, encoding='utf-8').read()
rep('''    if (i.toolFrame) extra += `<div class="card" id="tool"><h2>Start de tool</h2><p><a href="/${esc(i.toolFrame)}">Open op volledig scherm</a></p><iframe src="/${esc(i.toolFrame)}" title="${esc(i.title)}" loading="lazy" style="width:100%;height:1500px;border:1px solid #dde4ec;background:#fff"></iframe></div>`;
''', '')
rep('''"kansen", "insluiten"].includes(i.kind) ? "Open de tool"''', '''"kansen", "insluiten"].includes(i.kind) || i.toolMotor ? "Open de tool"''')
open(p, 'w', encoding='utf-8').write(s)
print('patch 46 ok')
