# Route #/masterclasses: overzicht van alle NVHP-masterclasses.
import pathlib
p = pathlib.Path(__file__).resolve().parents[1] / 'template.html'
s = p.read_text()
a = '''  else if (path==="/disclaimer"){'''
assert s.count(a) == 1
s = s.replace(a, '''  else if (path==="/masterclasses"){ viewMasterclasses(params); document.title="Alle NVHP-masterclasses · Marketingbieb.nl"; window.scrollTo(0,0); }
''' + a)
p.write_text(s); print('ok')
