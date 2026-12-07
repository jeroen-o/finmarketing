R='/home/user/finmarketing/bouw/'
def patch(fn, reps):
    s=open(R+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:60],s.count(a)); s=s.replace(a,b)
    open(R+fn,'w',encoding='utf-8').write(s)

# ---------- SPA ----------
patch('template.html',[
('''  return `<div class="deelbalk" aria-label="Deel deze pagina"><span>Delen:</span>
    <a href="https://wa.me/?text=${t}%20${u}" target="_blank" rel="noopener" aria-label="Deel via WhatsApp">WhatsApp</a>
    <a href="https://www.linkedin.com/sharing/share-offsite/?url=${u}" target="_blank" rel="noopener" aria-label="Deel op LinkedIn">LinkedIn</a>
    <a href="https://www.facebook.com/sharer/sharer.php?u=${u}" target="_blank" rel="noopener" aria-label="Deel op Facebook">Facebook</a>
    <button type="button" data-deel-kopie="${url}" aria-label="Kopieer de link">Link kopiëren</button></div>`;''',
'''  const mailBody = encodeURIComponent(titel + "\\n\\n" + url);
  return `<div class="deelbalk" aria-label="Deel deze pagina"><span>Delen:</span>
    <a href="https://www.linkedin.com/sharing/share-offsite/?url=${u}" target="_blank" rel="noopener" aria-label="Deel op LinkedIn">LinkedIn</a>
    <a href="https://www.facebook.com/sharer/sharer.php?u=${u}" target="_blank" rel="noopener" aria-label="Deel op Facebook">Facebook</a>
    <a href="mailto:?subject=${t}&amp;body=${mailBody}" aria-label="Deel via e-mail">E-mail</a>
    <a href="https://wa.me/?text=${t}%20${u}" target="_blank" rel="noopener" aria-label="Deel via WhatsApp">WhatsApp</a>
    <button type="button" data-deel-kopie="${url}" aria-label="Kopieer de link">Link kopiëren</button></div>`;'''),
('''    <div class="crumb"><a href="#/">Home</a> / <b>Marketingbieb.nl: de marketingbibliotheek voor de financieel adviseur</b></div>
    <div class="hero-grid">''',
'''    <div class="crumb-rij"><div class="crumb"><a href="#/">Home</a> / <b>Marketingbieb.nl: de marketingbibliotheek voor de financieel adviseur</b></div>${deelKnoppen()}</div>
    <div class="hero-grid">'''),
])

# ---------- statische pagina's (item, categorie, kennisbank) ----------
patch('seo.js',[
('''.grid small{display:block;color:var(--muted);font-weight:400}''',
'''.grid small{display:block;color:var(--muted);font-weight:400}.deel{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:.8rem;margin:0 0 12px}.deel b{font-weight:800}.deel a,.deel button{background:rgba(255,255,255,.75);border:0;padding:4px 9px;font:inherit;font-weight:700;text-decoration:none;color:var(--k);cursor:pointer}.deel a:hover,.deel button:hover{background:#fff}'''),
('''<div class="hero"><div class="w"><div class="crumb"><a href="/">Home</a>${crumbs.map(c => ` / <a href="${esc(c.item.replace(SITE, "/"))}">${esc(c.name)}</a>`).join("")}</div>''',
'''<div class="hero"><div class="w"><div class="crumb"><a href="/">Home</a>${crumbs.map(c => ` / <a href="${esc(c.item.replace(SITE, "/"))}">${esc(c.name)}</a>`).join("")}</div>${deel(url, h1)}'''),
('''  const pagina = ({ rel,''','''  const deel = (url, t) => { const u = encodeURIComponent(url), tt = encodeURIComponent(t + " | Marketingbieb.nl"), mb = encodeURIComponent(t + "\\n\\n" + url);
    return `<div class="deel" aria-label="Deel deze pagina"><b>Delen:</b><a href="https://www.linkedin.com/sharing/share-offsite/?url=${u}" target="_blank" rel="noopener">LinkedIn</a><a href="https://www.facebook.com/sharer/sharer.php?u=${u}" target="_blank" rel="noopener">Facebook</a><a href="mailto:?subject=${tt}&amp;body=${mb}">E-mail</a><a href="https://wa.me/?text=${tt}%20${u}" target="_blank" rel="noopener">WhatsApp</a><button type="button" onclick="navigator.clipboard&&navigator.clipboard.writeText('${url}').then(()=>{this.textContent='Gekopieerd'})">Link kopiëren</button></div>`; };
  const pagina = ({ rel,'''),
])
print('ok')
