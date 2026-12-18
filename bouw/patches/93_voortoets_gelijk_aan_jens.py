# Voortoets zelfstandig inkomen: rekenregels één op één gelijk aan de testversie van de Jens-voortoets (eigen code en teksten);
# het toolbestand zelf is herschreven (tools/voortoets-zelfstandig/index.html). Hier alleen de itemteksten.
B='/home/user/finmarketing/'
def patch(fn, reps):
    s=open(B+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:70],s.count(a)); s=s.replace(a,b)
    open(B+fn,'w',encoding='utf-8').write(s)
s=open(B+'bouw/data/extra2.js',encoding='utf-8').read()
i=s.index('ITEMS.push({ id:"voortoets-zelfstandig"'); j=s.index('  useCases:',i); k=s.index('  free:',i)
patch('bouw/data/extra2.js',[(s[k:j], '''  free:["Dezelfde rekenregels als de voortoets van Jens (testversie december 2026): LTV, totale LTV bij 2e in rang, eigen kring, LTI, dekking eigen middelen, looptijd, BKR, herfinanciering, passeerdatum en maximale verstrekking","Knock-outs en de twee positieve regels, met eindoordeel Kansrijk, Uitdagend of Niet kansrijk","Plussen en minnen, verbeterpunten met bedragen en een kostenindicatie","Uitdraai of PDF voor het dossier","In je eigen huisstijl op je eigen website, met automatische updates","Geen account, geen opslag: alles blijft in je browser"],
''')])
patch('bouw/data/extra2.js',[('Check in twee minuten of een aanvraag bij Jens kansrijk is,','Check met dezelfde rekenregels als de voortoets van Jens of een aanvraag kansrijk is,')])
print('ok')
