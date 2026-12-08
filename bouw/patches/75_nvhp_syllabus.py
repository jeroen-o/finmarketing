p='/home/user/finmarketing/bouw/data/partners.js'; s=open(p,encoding='utf-8').read()
a='''{ id:"nvhp-marketing-generator",'''
assert s.count(a)==1
NEW='''{ id:"nvhp-syllabus", cat:"kantoor", kind:"item", model:"gratis", logo:"nvhp",
  title:"Syllabus Leergang Hypothecaire Planning (NVHP)", by:"NVHP-syllabus.nl (met toestemming van de NVHP)", url:"https://nvhp-syllabus.nl/index.html",
  summary:"De vier NVHP-leerboeken van de Leergang Hypothecaire Planning, de opleiding tot Erkend Hypothecair Planner (EHP), digitaal en doorzoekbaar. Handig als naslag bij recht, fiscaliteit, planning, financieren en klantgesprekken.",
  contents:["Boek 1: Recht en fiscaliteit, waaronder de fiscaliteit van de eigen woning","Boek 2: Planning, waaronder estate planning en toekomstvoorzieningen","Boek 3: Financieren, waaronder financieren en beleggen, de IB-ondernemer en de dga","Boek 4: De klant in beeld, waaronder cliëntgesprekken, gezin, vermogen, wonen en de financieringsaanvraag van een ondernemer","Bijlagen, masterclasses en een wijzigingenlog","Stand: 1 maart 2025. Een beperkte set kerncijfers is buiten de NVHP om bijgewerkt naar 2026 (zie het wijzigingenlog); de officiële, actuele examenstof is die van de NVHP. Uitsluitend voor eigen studiegebruik."],
  links:[{label:"Open de syllabus", url:"https://nvhp-syllabus.nl/index.html"},{label:"Masterclasses NVHP", url:"#/item/nvhp-masterclasses"},{label:"Hypothecairplanner.nl", url:HP}],
  free:["Online lezen en doorzoeken, zonder account","Alle vier de leerboeken (editie 2025)"],
  premium:["Gedrukt boek via het NVHP-opleidingsportaal (inloggen met NVHP-account); prijs op aanvraag"],
  channels:["Opleiding","Naslag"], tags:["nvhp","syllabus","leergang","hypothecaire planning","erkend hypothecair planner","ehp","leerboek","studie","examen","fiscaliteit","estate planning","dga","ib-ondernemer","opleiding","pe","naslag","hypothecairplanner"] },
'''
s=s.replace(a,NEW+a); open(p,'w',encoding='utf-8').write(s); print('ok')
