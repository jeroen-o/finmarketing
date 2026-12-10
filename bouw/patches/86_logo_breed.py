R='/home/user/finmarketing/'
HEX='<g transform="translate(0,1) scale(1.72)"><path d="M16 0l16 9v18l-16 9L0 27V9z" fill="#FFCD00"/><path d="M16 5.5l11.5 6.5v13L16 31.5 4.5 25V12z" fill="#000"/><path d="M14 10.5h4M14.6 10.5v5.2l-4.3 7.4c-.6 1 .1 2.2 1.3 2.2h8.8c1.2 0 1.9-1.2 1.3-2.2l-4.3-7.4v-5.2" fill="none" stroke="#FFCD00" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.2 20.2h7.6l1.6 2.8c.3.6-.1 1.2-.7 1.2h-9.4c-.6 0-1-.6-.7-1.2z" fill="#FFCD00"/><circle cx="17.4" cy="13" r=".7" fill="#FFCD00"/><circle cx="15.6" cy="17.6" r=".55" fill="#FFCD00"/></g>'
def svg(tekst, sub, extra=''):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 418 64"'+extra+'>'+HEX+
      '<g font-family="Inter,\'Segoe UI\',Helvetica,Arial,sans-serif">'
      '<text x="68" y="31" font-size="29" font-weight="800" letter-spacing="-.6" fill="'+tekst+'">Blinqx</text>'
      '<text x="69" y="52" font-size="13.5" font-weight="600" fill="'+sub+'">Verzekering &amp; Hypotheek</text>'
      '<rect x="248" y="6" width="2" height="52" fill="'+sub+'" opacity=".35"/>'
      '<rect x="262" y="5" width="156" height="30" fill="#000"/><text x="271" y="27" font-size="18.5" font-weight="800" fill="#FFCD00" letter-spacing=".2">InnovationLab</text>'
      '<text x="263" y="56" font-size="15.5" font-weight="700" fill="'+tekst+'">Marketingbieb.nl</text></g></svg>')
open(R+'assets/innovationlab/logo-breed.svg','w').write(svg('#000','#26364a',' role="img" aria-label="Blinqx Verzekering &amp; Hypotheek InnovationLab, Marketingbieb.nl"'))
open(R+'assets/innovationlab/logo-breed-wit.svg','w').write(svg('#fff','#d6dee8',' role="img" aria-label="Blinqx Verzekering &amp; Hypotheek InnovationLab, Marketingbieb.nl"'))
INL=svg('currentColor','currentColor',' class="logo-lab" aria-hidden="true" focusable="false"')

def patch(fn, reps):
    s=open(R+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:70],s.count(a)); s=s.replace(a,b)
    open(R+fn,'w',encoding='utf-8').write(s)
CSS='''
  .logo-lab{display:block;height:46px;width:auto;flex:none;color:#000}
  .top .brand .logo{display:none}
  body.hs-donker .logo-lab{color:#fff}
  @media (max-width:1180px){ .logo-lab{height:40px} }
  @media (min-width:901px) and (max-width:1080px){ .logo-lab{height:34px} }
  @media (max-width:560px){ .logo-lab{height:34px} }
  @media (max-width:360px){ .logo-lab{height:28px} }
'''
patch('bouw/template.html',[
 ('<a class="brand" href="#/" aria-label="Marketingbieb.nl, de marketingbibliotheek voor de financieel adviseur, home"><i class="logo" aria-hidden="true"></i><span><b class="bieb">Marketingbieb.nl</b><i class="tag"> – de marketing bibliotheek<br>voor de financieel adviseur</i></span></a>',
  '<a class="brand" href="#/" aria-label="Marketingbieb.nl, Blinqx Verzekering &amp; Hypotheek InnovationLab, home"><i class="logo" aria-hidden="true"></i>'+INL+'</a>'),
 ('  .logo{display:block;width:150px;height:51px;', CSS+'  .logo{display:block;width:150px;height:51px;'),
])
patch('bouw/seo.js',[
 ('<a href="/" aria-label="Marketingbieb.nl home"><img src="/assets/logo.png" alt="Blinqx Verzekering &amp; Hypotheek"></a><b>Marketingbieb.nl<br><span style="font-weight:600;font-size:.8rem">de marketingbibliotheek voor de financieel adviseur</span></b>',
  '<a href="/" aria-label="Marketingbieb.nl, Blinqx Verzekering &amp; Hypotheek InnovationLab, home" style="color:#000">'+INL.replace('"','\\"') if False else '<a href="/" aria-label="Marketingbieb.nl, Blinqx Verzekering &amp; Hypotheek InnovationLab, home" style="color:#000;display:block">'+INL+'</a>'),
 ('header img{height:40px}','header img{height:40px}header .logo-lab{display:block;height:44px;width:auto;max-width:100%}@media (max-width:560px){header .logo-lab{height:34px}}'),
])
print('ok')
