"""Dossier vertalen: nieuwe versie (woordenlijst, lettertype, NL-tekst verwijderen, onvertaald markeren, AI-promptronde)."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(B, 'template.html'); s = open(p, encoding='utf-8').read()
def rep(a, b):
    global s
    assert s.count(a) == 1, (a[:80], s.count(a)); s = s.replace(a, b)

rep('''      <div class="hint">Eén volledige naam per regel. Varianten zoals “Case, J.” worden automatisch herkend.</div>
      <label class="f" for="skipPages">Pagina’s niet vertalen (optioneel)</label>
      <input class="i" type="text" id="skipPages" placeholder="bijv. 72-79 (renteblad en voorwaarden)">
      <div class="hint">Handig voor bijlagen van derden. Komma’s en streepjes: 3, 10-12.</div>
      <label class="vt-chk"><input type="checkbox" id="addNote" checked>''', '''      <div class="hint">Eén volledige naam per regel. Varianten zoals “Case, J.” worden automatisch herkend.</div>
      <label class="f" for="glossary">Woordenlijst: eigen voorkeurstermen (optioneel)</label>
      <textarea class="i vt-ta" id="glossary" rows="3" placeholder="assessed charge = housing cost test&#10;responsible mortgage amount = maximum responsible mortgage"></textarea>
      <div class="hint">Eén term per regel: <em>standaard Engelse term = jouw voorkeur</em>. Geldt voor de hele vertaling en gaat mee in de prompt.</div>
      <label class="f" for="skipPages">Pagina’s niet vertalen (optioneel)</label>
      <input class="i" type="text" id="skipPages" placeholder="bijv. 72-79 (renteblad en voorwaarden)">
      <div class="hint">Handig voor bijlagen van derden. Komma’s en streepjes: 3, 10-12.</div>
      <label class="f" for="fontSel">Lettertype van de vertaling</label>
      <select class="i" id="fontSel"><option value="auto">Automatisch (Open Sans als het rapport dat gebruikt, anders Helvetica)</option><option value="opensans">Altijd Open Sans</option><option value="helvetica">Altijd Helvetica</option></select>
      <label class="vt-chk"><input type="checkbox" id="stripNl" checked> <span>Nederlandse tekst ook uit het PDF-bestand verwijderen (zoeken en kopiëren geeft dan alleen Engels)</span></label>
      <label class="vt-chk"><input type="checkbox" id="addNote" checked>''')

rep('''        <div class="vt-nav"><button type="button" class="btn btn-o btn-sm" id="prev">‹ Vorige</button><span id="pageNo"></span><button type="button" class="btn btn-o btn-sm" id="next">Volgende ›</button></div></div>''',
'''        <div class="vt-nav"><button type="button" class="btn btn-o btn-sm" id="prev">‹ Vorige</button><span id="pageNo"></span><button type="button" class="btn btn-o btn-sm" id="next">Volgende ›</button></div></div>
      <div class="vt-pvtools"><label class="vt-chk"><input type="checkbox" id="markOpen" checked> <span>Onvertaalde tekst oranje markeren</span></label><span id="pageInfo" class="hint" style="margin:0"></span>
        <div class="vt-nav"><button type="button" class="btn btn-o btn-sm" id="prevOpen" title="Vorige pagina met onvertaalde tekst">‹ Onvertaald</button><button type="button" class="btn btn-o btn-sm" id="nextOpen" title="Volgende pagina met onvertaalde tekst">Onvertaald ›</button></div></div>''')

rep('''      <div class="vt-acties">
        <button type="button" class="btn btn-k btn-sm" id="btnApply">Toepassen</button>
        <button type="button" class="btn btn-o btn-sm" id="btnCopy">Kopieer als prompt</button>
        <button type="button" class="btn btn-o btn-sm" id="btnImport">Importeer JSON</button>
        <button type="button" class="btn btn-o btn-sm" id="btnExport">Exporteer eigen vertalingen</button>
        <span id="importMsg" class="hint" style="margin:0"></span>
      </div>
      <input type="file" id="importInput" accept=".json,application/json" hidden>''',
'''      <div class="vt-acties">
        <button type="button" class="btn btn-k btn-sm" id="btnApply">Toepassen</button>
        <button type="button" class="btn btn-o btn-sm" id="btnImport" title="Een of meer vertaalgeheugen-bestanden (.json) inlezen, bijv. van collega’s">Importeer vertaalgeheugen</button>
        <button type="button" class="btn btn-o btn-sm" id="btnExport" title="Alle eigen vertalingen opslaan als bestand, geanonimiseerd">Exporteer vertaalgeheugen</button>
        <span id="importMsg" class="hint" style="margin:0"></span>
      </div>
      <input type="file" id="importInput" accept=".json,application/json" multiple hidden>
      <div class="vt-steps">
        <div>
          <h3>Snel alles laten vertalen door een AI-assistent</h3>
          <p class="hint" style="margin-top:0">1. Kopieer de prompt. Namen, bedragen en data worden vervangen door {0}, {1}… zodat ze het rapport niet verlaten. Controleer wel op andere persoonsgegevens (werkgever, adres) en gebruik alleen een AI-dienst die je organisatie heeft goedgekeurd.</p>
          <button type="button" class="btn btn-o btn-sm" id="btnCopy">Kopieer prompt</button>
          <div id="promptBox" hidden style="margin-top:10px"><textarea id="promptOut" class="i vt-mono" rows="6" readonly></textarea></div>
        </div>
        <div>
          <h3>Antwoord terugzetten</h3>
          <p class="hint" style="margin-top:0">2. Plak het antwoord (JSON) hieronder. De vertalingen worden direct toegepast en tellen mee in de export.</p>
          <textarea id="answerIn" class="i vt-mono" rows="6" placeholder='{ "Nederlandse zin {0}": "English sentence {0}" }'></textarea>
          <div class="vt-acties" style="margin-top:8px"><button type="button" class="btn btn-k btn-sm" id="btnAnswer">Verwerk antwoord</button><span id="answerMsg" class="hint" style="margin:0"></span></div>
        </div>
      </div>''')

rep('''  .vt-acties{display:flex;flex-wrap:wrap;gap:8px;align-items:center}''', '''  .vt-acties{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  .vt-pvtools{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between;margin:-4px 0 12px}
  .vt-pvtools .vt-chk{margin:0}
  .vt-steps{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:18px;border-top:1px solid var(--line-2);padding-top:16px}
  .vt-steps h3{margin:0 0 6px;font-size:.98rem}
  .vt-mono{font:12px/1.45 ui-monospace,SFMono-Regular,Consolas,monospace!important;min-height:120px}''')
rep('''  @media (max-width:860px){.vt-top,.vt-pv,#missingList .mrow{grid-template-columns:1fr}''', '''  @media (max-width:860px){.vt-top,.vt-pv,.vt-steps,#missingList .mrow{grid-template-columns:1fr}''')
open(p, 'w', encoding='utf-8').write(s)
print('patch 48 ok')
