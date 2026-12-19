# Link naar Familiehypotheekmanager.nl als klanttool (na woningverzilveraar).
p='bouw/data/partners.js'; s=open(p,encoding='utf-8').read()
a='{ id:"nvhp-themas", cat:"bronnen"'
assert s.count(a)==1 and 'familiehypotheekmanager' not in s
F='https://familiehypotheekmanager.nl/'
item='''{ id:"familiehypotheekmanager", cat:"klanttools", kind:"item", model:"gratis",
  title:"Familiehypotheekmanager: familiehypotheek berekenen en vastleggen", by:"Familiehypotheekmanager.nl", url:"@@",
  summary:"Combineer een banklening met een lening van familie. Reken indicatief de bruto en netto maandlast door, inclusief hypotheekrenteaftrek en terugschenking, en zet de afspraken om in modelovereenkomsten voor lening en schenking tussen ouder en kind.",
  contents:["Berekenen: bank- en familielening naast elkaar, meerdere leningdelen, annuïtair, lineair of aflossingsvrij","Box 1 en Box 3, resterende jaren renteaftrek, terugschenking en extra aflossing, met grafieken en een afdrukbaar rapport","Overeenkomsten: leningsovereenkomst familielening en eenmalige of periodieke schenking, met clausules zoals koude uitsluiting, inbreng en kwijtschelding","Kosten voor de uitlener: renteopbrengst, Box 3 en het effect van terugschenking","Tarieven en vrijstellingen 2026"],
  links:[{label:"Open Familiehypotheekmanager", url:"@@"},{label:"Berekenen", url:"@@berekenen.html"},{label:"Overeenkomsten maken", url:"@@overeenkomsten.html"},{label:"Kosten voor de uitlener", url:"@@kosten-uitlener.html"},{label:"Thema Familiehypotheek (NVHP)", url:HP+"/themas/familiehypotheek"}],
  free:["Online rekenen en overeenkomsten opstellen, zonder account","Draait in de browser: geen gegevens verstuurd of opgeslagen"],
  compliance:"Uitkomsten zijn indicatief en volgens de site deels met AI berekend; geen aanbod of advies. Een familielening moet zakelijk zijn (marktconforme rente, schriftelijke overeenkomst, daadwerkelijke naleving). Laat berekening en modelovereenkomst controleren door adviseur, fiscalist of notaris voordat de klant beslist.",
  channels:["Klantgesprek","Eigen website (link)"], tags:["familiehypotheek","familielening","familiebank","lenen van ouders","schenking","terugschenking","schenkingsvrijstelling","modelovereenkomst","leningsovereenkomst","box 1","box 3","hypotheekrenteaftrek","ouder en kind","familiehypotheekmanager","calculator"] },
'''.replace('"@@','"'+F)
s=s.replace(a,item+a); open(p,'w',encoding='utf-8').write(s); print('ok')
