R='/home/user/finmarketing/bouw/'
def patch(fn, reps):
    s=open(R+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:70],s.count(a)); s=s.replace(a,b)
    open(R+fn,'w',encoding='utf-8').write(s)

patch('template.html', [
 # datumvelden: focus zit in het veld zelf
 ('''  h1[tabindex="-1"]:focus{outline:none}''', '''  h1[tabindex="-1"]:focus{outline:none}
  input.i:focus-within{outline:2px solid var(--k);outline-offset:0}'''),
 # sleepvak dossier vertalen: zichtbare focusrand
 ('''.vt-drop:hover,.vt-drop.over,.vt-drop:focus{background:var(--y-soft);outline:none}''', '''.vt-drop:hover,.vt-drop.over,.vt-drop:focus{background:var(--y-soft)}.vt-drop:focus-visible{outline:3px solid var(--k);outline-offset:2px}'''),
 # paginakop als herkenbaar gebied
 ('''  hero.innerHTML = `<section class="hero small"><div class="wrap">''', '''  hero.innerHTML = `<section class="hero small" aria-label="Paginakop"><div class="wrap">'''),
 ('''  hero.innerHTML = `<section class="hero"><div class="wrap">''', '''  hero.innerHTML = `<section class="hero" aria-label="Paginakop"><div class="wrap">'''),
])
patch('data/artikelbank.js', [
 ('''<pre style="white-space:pre-wrap;font:inherit;font-size:.85rem;margin:8px 0 0;max-height:220px;overflow:auto">''',
  '''<pre style="white-space:pre-wrap;font:inherit;font-size:.85rem;margin:8px 0 0;max-height:220px;overflow:auto" tabindex="0" aria-label="${titel}">'''),
])
patch('seo.js', [
 ('''<div class="hero"><div class="w">''', '''<section class="hero" aria-label="Paginakop"><div class="w">'''),
 ('''${cta ? `<a class="cta" href="${esc(cta.href)}">${esc(cta.label)} →</a>` : ""}</div></div>''', '''${cta ? `<a class="cta" href="${esc(cta.href)}">${esc(cta.label)} →</a>` : ""}</div></section>'''),
])
print('ok')
