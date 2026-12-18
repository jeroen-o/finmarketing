# Voortoets zelfstandig inkomen: handleiding (tools/voortoets-zelfstandig/handleiding.html) en links ernaartoe
B='/home/user/finmarketing/'
def patch(fn, reps):
    s=open(B+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:70],s.count(a)); s=s.replace(a,b)
    open(B+fn,'w',encoding='utf-8').write(s)
T='tools/voortoets-zelfstandig/index.html'
patch(T,[
 ('<span>Gratis tool voor adviseurs · niets wordt opgeslagen</span>', '<span><a href="handleiding.html">Handleiding</a> · gratis tool voor adviseurs · niets wordt opgeslagen</span>'),
 ('<button type="button" class="btn ghost" id="wis">Opnieuw beginnen</button>\n    </div>', '<button type="button" class="btn ghost" id="wis">Opnieuw beginnen</button>\n    </div>\n    <p style="margin:12px 0 0"><a href="https://marketingbieb.nl/tools/voortoets-zelfstandig/handleiding.html" target="_blank" rel="noopener">Handleiding: invullen, berekeningen en toetsen</a></p>'),
])
patch('bouw/data/extra2.js',[('{label:"Op je eigen website, in je eigen huisstijl", url:"#/item/insluitcodes?tool=voortoets-zelfstandig"},',
 '{label:"Handleiding", url:"https://marketingbieb.nl/tools/voortoets-zelfstandig/handleiding.html"},{label:"Op je eigen website, in je eigen huisstijl", url:"#/item/insluitcodes?tool=voortoets-zelfstandig"},')])
patch('bouw/seo.js',[('{ loc: SITE + "tools/voortoets-zelfstandig/", pri: "0.6" }]','{ loc: SITE + "tools/voortoets-zelfstandig/", pri: "0.6" }, { loc: SITE + "tools/voortoets-zelfstandig/handleiding.html", pri: "0.5" }]')])
print('ok')
