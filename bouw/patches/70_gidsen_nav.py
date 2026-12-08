p='/home/user/finmarketing/bouw/seo.js'; s=open(p,encoding='utf-8').read()
a='''<a href="/kennisbank/">Kennisbank</a></nav>'''
assert s.count(a)==1; s=s.replace(a,'''<a href="/kennisbank/">Kennisbank</a><a href="/marketing-voor-financieel-adviseurs/">Gidsen</a></nav>''')
open(p,'w',encoding='utf-8').write(s); print('ok')
