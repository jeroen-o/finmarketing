p='/home/user/finmarketing/bouw/data/artikelbank.js'; s=open(p,encoding='utf-8').read()
JAN = r'''veilige winter." } },
    januari: {
    naam:"Januari 2027",
    sel:["administratie","pensioengat","onderverzekering","auto-winter"],
    onderwerp:{ je:"Een goed begin van 2027", u:"Een goed begin van 2027" },
    preheader:{ je:"Vijf kleine dingen waarmee je het jaar goed begint, plus tips bij gladheid.", u:"Vijf kleine zaken waarmee u het jaar goed begint, plus tips bij gladheid." },
    intro:{ je:["Hoi,","De beste wensen voor 2027! Een nieuw jaar is een mooi moment om je geldzaken op een rij te zetten. Geen grote voornemens, wel een paar kleine dingen die je nu regelt en waar je de rest van het jaar plezier van hebt."],
            u:["Beste lezer,","De beste wensen voor 2027! Een nieuw jaar is een mooi moment om uw geldzaken op een rij te zetten. Geen grote voornemens, wel een paar kleine zaken die u nu regelt en waar u de rest van het jaar plezier van heeft."] },
    lijstKop:"Goed beginnen aan 2027",
    lijst:{ je:[
      "**Jaaroverzichten.** In januari en februari komen de jaaroverzichten van je bank, hypotheek en pensioen binnen. Bewaar ze: je hebt ze nodig voor je belastingaangifte.",
      "**Voorlopige aanslag.** Krijg je elke maand geld terug van de Belastingdienst, of betaal je bij? Kijk of de voorlopige aanslag voor 2027 nog past bij je inkomen en hypotheek.",
      "**Je budget.** Per 1 januari veranderen vaak belastingen, toeslagen en premies. Kijk of je maandbudget nog klopt.",
      "**Buffer.** Laat elke maand na je salaris automatisch een vast bedrag naar je spaarrekening gaan. Dan spaar je zonder erover na te denken.",
      "**Veranderingen doorgeven.** Ander werk, een verbouwing, gezinsuitbreiding of een nieuwe auto? Geef het door, zodat je verzekeringen en je hypotheek blijven passen."],
      u:[
      "**Jaaroverzichten.** In januari en februari komen de jaaroverzichten van uw bank, hypotheek en pensioen binnen. Bewaar ze: u heeft ze nodig voor uw belastingaangifte.",
      "**Voorlopige aanslag.** Krijgt u elke maand geld terug van de Belastingdienst, of betaalt u bij? Kijk of de voorlopige aanslag voor 2027 nog past bij uw inkomen en hypotheek.",
      "**Uw budget.** Per 1 januari veranderen vaak belastingen, toeslagen en premies. Kijk of uw maandbudget nog klopt.",
      "**Buffer.** Laat elke maand na uw salaris automatisch een vast bedrag naar uw spaarrekening gaan. Dan spaart u zonder erover na te denken.",
      "**Veranderingen doorgeven.** Ander werk, een verbouwing, gezinsuitbreiding of een nieuwe auto? Geef het door, zodat uw verzekeringen en uw hypotheek blijven passen."] },
    slot:{ je:"Een goed en gezond 2027 gewenst!", u:"Wij wensen u een goed en gezond 2027." },
    post:{ je:"Nieuw jaar, frisse start. Jaaroverzichten bewaren, je voorlopige aanslag checken en automatisch sparen: in onze januarinieuwsbrief staan vijf kleine dingen om het jaar goed te beginnen.",
           u:"Nieuw jaar, frisse start. Jaaroverzichten bewaren, uw voorlopige aanslag controleren en automatisch sparen: in onze januarinieuwsbrief staan vijf kleine zaken om het jaar goed te beginnen." } } };'''
R=[
('veilige winter." } } };', JAN),
('''  const kies = () => { ab.editie="december"; ab.sel=[...EDITIES.december.sel];''',
 '''  const edKnoppen = huidig => Object.entries(EDITIES).filter(([k])=>k!==huidig).map(([k,e])=>`<button class="btn btn-y btn-sm" data-ed="${k}">Kant-en-klaar: ${esc(e.naam.toLowerCase())}</button>`).join("");
  const kies = k => { ab.editie=k; ab.sel=[...EDITIES[k].sel];'''),
('''<div style="margin-top:10px"><button class="btn btn-y btn-sm" id="ab-nb-dec">Kant-en-klaar: nieuwsbrief december 2026</button></div>`; $("#ab-nb-dec").onclick=kies; return; }''',
 '''<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">${edKnoppen(null)}</div>`; $$("[data-ed]",el).forEach(b=>b.onclick=()=>kies(b.dataset.ed)); return; }'''),
('''${e?"":`<button class="btn btn-y btn-sm" id="ab-nb-dec">Kant-en-klaar: december 2026</button>`}''',
 '''${edKnoppen(ab.editie)}'''),
('''    if($("#ab-nb-dec")) $("#ab-nb-dec").onclick=kies;''',
 '''    $$("[data-ed]",el).forEach(b=>b.onclick=()=>kies(b.dataset.ed));'''),
('''en vier winterartikelen. Vink gerust''', '''en een selectie passende artikelen. Vink gerust'''),
('"nieuwsbrief december",','"nieuwsbrief december","nieuwsbrief januari","januarinieuwsbrief","nieuwjaar",'),
]
for a,b in R:
    assert s.count(a)==1,a[:70]; s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s)
print('ok')
