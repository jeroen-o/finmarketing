"""Delen via WhatsApp, Facebook en LinkedIn: deelteksten, deelplaatjes (ook per pagina), favicons en deelknoppen."""
import os, re
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def patch(rel, pairs):
    p = os.path.join(B, rel); s = open(p, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (rel, a[:70], s.count(a)); s = s.replace(a, b)
    open(p, 'w', encoding='utf-8').write(s)

TITEL = "Marketingbieb.nl: gratis marketing voor de financieel adviseur"
DESC = "Kant-en-klare campagnes, social posts voor elke maand, klanttools, nieuwsbrieven en een hypotheekkennisbank. Gratis en freemium, direct te gebruiken in je eigen huisstijl."
ICONS = ('<link rel="icon" href="/favicon.ico" sizes="32x32">\n<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n'
         '<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<link rel="manifest" href="/site.webmanifest">')

# ---------- index.html (template) ----------
p = os.path.join(B, 'template.html'); s = open(p, encoding='utf-8').read()
def rep(a, b):
    global s
    assert s.count(a) == 1, (a[:70], s.count(a)); s = s.replace(a, b)
rep('''<meta property="og:image" content="https://marketingbieb.nl/assets/og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">''',
'''<meta property="og:image" content="https://marketingbieb.nl/assets/og.jpg">
<meta property="og:image:secure_url" content="https://marketingbieb.nl/assets/og.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Marketingbieb.nl: campagnes, social posts, klanttools en nieuwsbrieven voor de financieel adviseur">''')
rep('<meta name="twitter:card" content="summary_large_image">', f'''<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{TITEL}">
<meta name="twitter:description" content="{DESC}">
<meta name="twitter:image" content="https://marketingbieb.nl/assets/og.jpg">''')
rep('<meta property="og:title" content="Marketingbieb.nl: de marketingbibliotheek voor de financieel adviseur">', f'<meta property="og:title" content="{TITEL}">')
rep('<meta property="og:description" content="Nieuwsbrieven, campagnes, klanttools en rekentools voor adviseurs. Gratis te gebruiken, in je eigen huisstijl.">', f'<meta property="og:description" content="{DESC}">')
rep('<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n', '')
s, n = re.subn(r'<link rel="icon" href="data:image/svg\+xml,[^"]*">', ICONS, s, count=1); assert n == 1

# deelknoppen op elke pagina met een kleine kop (items, kennisbank, selecties ...)
rep('''function smallHero(crumbs, inner){
  hero.innerHTML = `<section class="hero small"><div class="wrap">
    <div class="crumb"><a href="#/">Home</a>${crumbs.map(c=>` / ${c}`).join("")}</div>${inner}</div></section>`;
}''', '''/* Deel-link: de statische pagina (met eigen titel, tekst en plaatje voor WhatsApp, Facebook en LinkedIn) */
function deelInfo(){
  const h = location.hash, base = "https://marketingbieb.nl/";
  let m, url = base, titel = document.title;
  if ((m = h.match(/^#\\/item\\/([\\w-]+)/))) { url = base + "item/" + m[1] + "/"; const it = ITEMS.find(i=>i.id===m[1]); if (it) titel = it.title; }
  else if ((m = h.match(/^#\\/kennisbank\\?(?:.*&)?a=([\\w-]+)/))) { url = base + "kennisbank/" + m[1] + "/"; const a = KB.find(x=>x.u.replace(/\\/+$/,"").split("/").pop()===m[1]); if (a) titel = a.t; }
  else if (/^#\\/kennisbank/.test(h)) { url = base + "kennisbank/"; titel = "Hypotheek kennisbank"; }
  else if ((m = h.match(/[?&]cat=([\\w-]+)/))) { url = base + "categorie/" + m[1] + "/"; const c = CATS.find(x=>x.id===m[1]); if (c) titel = c.title; }
  return { url, titel };
}
function deelKnoppen(){
  const { url, titel } = deelInfo(), u = encodeURIComponent(url), t = encodeURIComponent(titel + " | Marketingbieb.nl");
  return `<div class="deelbalk" aria-label="Deel deze pagina"><span>Delen:</span>
    <a href="https://wa.me/?text=${t}%20${u}" target="_blank" rel="noopener" aria-label="Deel via WhatsApp">WhatsApp</a>
    <a href="https://www.linkedin.com/sharing/share-offsite/?url=${u}" target="_blank" rel="noopener" aria-label="Deel op LinkedIn">LinkedIn</a>
    <a href="https://www.facebook.com/sharer/sharer.php?u=${u}" target="_blank" rel="noopener" aria-label="Deel op Facebook">Facebook</a>
    <button type="button" data-deel-kopie="${url}" aria-label="Kopieer de link">Link kopiëren</button></div>`;
}
document.addEventListener("click", async e => { const b = e.target.closest("[data-deel-kopie]"); if (!b) return; toast(await copyText(b.dataset.deelKopie) ? "Link gekopieerd" : "Kopiëren lukte niet"); });
function smallHero(crumbs, inner){
  hero.innerHTML = `<section class="hero small"><div class="wrap">
    <div class="crumb-rij"><div class="crumb"><a href="#/">Home</a>${crumbs.map(c=>` / ${c}`).join("")}</div>${deelKnoppen()}</div>${inner}</div></section>`;
}''')
rep('  .partners{display:grid;', '''  .crumb-rij{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px 16px;margin-bottom:22px}
  .crumb-rij .crumb{margin-bottom:0}
  .deelbalk{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:.78rem}
  .deelbalk span{font-weight:800}
  .deelbalk a,.deelbalk button{background:rgba(255,255,255,.75);border:0;padding:4px 9px;font:inherit;font-weight:700;text-decoration:none;color:var(--k);cursor:pointer}
  .deelbalk a:hover,.deelbalk button:hover{background:#fff}
  body.embed .deelbalk{display:none}
  @media (max-width:560px){ .deelbalk{gap:4px;font-size:.72rem} .deelbalk a,.deelbalk button{padding:3px 7px} }
  .partners{display:grid;''')
open(p, 'w', encoding='utf-8').write(s)
print('template ok')
