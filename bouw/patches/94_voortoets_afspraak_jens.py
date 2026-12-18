# Voortoets zelfstandig inkomen: er is een afspraak met Jens Onderlinge Hypotheken (bevestigd door de gebruiker, 18-12-2026);
# "geen officiële tool van Jens" vervangen door "in afstemming met Jens".
B='/home/user/finmarketing/'
def patch(fn, reps):
    s=open(B+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:70],s.count(a)); s=s.replace(a,b)
    open(B+fn,'w',encoding='utf-8').write(s)
T='tools/voortoets-zelfstandig/index.html'
patch(T,[
 ('Het is geen officiële tool van Jens: de criteria volgen', 'Gemaakt in afstemming met Jens. De criteria volgen'),
 ('alleen voor aanvragen bij Jens Onderlinge Hypotheken; geen officiële tool van Jens.', 'alleen voor aanvragen bij Jens Onderlinge Hypotheken; gemaakt in afstemming met Jens.'),
 ('Geen officiële tool van Jens Onderlinge Hypotheken.', 'In afstemming met Jens Onderlinge Hypotheken.'),
 ('en is geen officiële tool van Jens.', 'en is gemaakt in afstemming met Jens.'),
])
s=open(B+'bouw/data/extra2.js',encoding='utf-8').read()
patch('bouw/data/extra2.js',[
 ('deze tool werkt alleen voor aanvragen bij Jens Onderlinge Hypotheken en is geen officiële tool van Jens.', 'deze tool werkt alleen voor aanvragen bij Jens Onderlinge Hypotheken en is gemaakt in afstemming met Jens.'),
 ('Het is geen officiële tool van Jens.', 'De tool is gemaakt in afstemming met Jens.'),
])
patch('bouw/data/huisstijl.js',[('het is geen officiële tool van Jens.', 'gemaakt in afstemming met Jens.')])
print('ok')
