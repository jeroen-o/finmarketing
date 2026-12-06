# 'Opleiding' heet voortaan 'Training'; oude item-id stuurt door.
import pathlib
p = pathlib.Path(__file__).resolve().parents[1] / 'template.html'
s = p.read_text()
def rep(a, b):
    global s
    assert s.count(a) == 1, a[:60]
    s = s.replace(a, b)
rep('title:"Kantoor, compliance & opleiding"', 'title:"Kantoor, compliance & training"')
rep('<a href="#/?cat=kantoor">Kantoor, compliance &amp; opleiding</a>', '<a href="#/?cat=kantoor">Kantoor, compliance &amp; training</a>')
rep('<span class="badge cat">Opleiding</span>', '<span class="badge cat">${item.opl&&item.opl.niveau==="management"?"Masterclass":"Training"}</span>')
rep('<p>de online opleiding <b>', '<p>de online training <b>')
rep('''    const item=ITEMS.find(i=>i.id===path.slice(6));
    if (!item){''', '''    const OUD={"opleiding-basis-hypotheekmarkt":"training-basis-hypotheekmarkt","masterclass-hypotheekindustrie":"masterclass-hypotheekbranche"}[path.slice(6)];
    if (OUD){ location.replace("#/item/"+OUD+(qs?"?"+qs:"")); return; }
    const item=ITEMS.find(i=>i.id===path.slice(6));
    if (!item){''')
p.write_text(s)
print('ok')
