p='/home/user/finmarketing/bouw/data/artikelbank.js'; s=open(p,encoding='utf-8').read()
JUL = r'''In onze junienieuwsbrief staat een korte verhuischecklist." } },
    juli: {
    naam:"Juli 2027",
    sel:["thuiswerken","stroomuitval-bedrijf","zzp-hypotheek","ai-of-adviseur"],
    onderwerp:{ je:"Zomerklaar: zo voorkom je schade bij onweer, hagel en hitte", u:"Zomerklaar: zo voorkomt u schade bij onweer, hagel en hitte" },
    preheader:{ je:"Vijf zomertips tegen schade, plus: je laptop verzekerd, stroomuitval in je bedrijf en een hypotheek als zelfstandige.", u:"Vijf zomertips tegen schade, plus: uw laptop verzekerd, stroomuitval in uw bedrijf en een hypotheek als zelfstandige." },
    intro:{ je:["Hoi,","De zomer brengt mooie dagen, maar ook onweer, hagelbuien en hitte. Met een paar eenvoudige maatregelen voorkom je veel schade. In deze nieuwsbrief vind je vijf zomertips, en lees je of je laptop verzekerd is, wat stroomuitval betekent voor je bedrijf, hoe de bank naar je inkomen als zelfstandige kijkt en wat een adviseur toevoegt aan een chatbot."],
            u:["Beste lezer,","De zomer brengt mooie dagen, maar ook onweer, hagelbuien en hitte. Met een paar eenvoudige maatregelen voorkomt u veel schade. In deze nieuwsbrief vindt u vijf zomertips, en leest u of uw laptop verzekerd is, wat stroomuitval betekent voor uw bedrijf, hoe de bank naar uw inkomen als zelfstandige kijkt en wat een adviseur toevoegt aan een chatbot."] },
    lijstKop:"Zomerklaar",
    lijst:{ je:[
      "**Onweer.** Haal bij onweer de stekker uit dure apparatuur zoals je tv en computer. Schade door overspanning na een blikseminslag valt niet bij elke inboedelverzekering onder de dekking; kijk het na in je polis.",
      "**Hagel en zware buien.** Maak dakgoten en afvoeren schoon en zet tuinmeubels en parasols vast. Zet je auto bij een hagelwaarschuwing zo mogelijk binnen: hagelschade aan je auto is meestal alleen gedekt met een (beperkt) cascoverzekering.",
      "**Barbecue en vuurkorf.** Laat ze nooit onbeheerd achter, houd afstand van schuttingen en heggen, en let bij droogte op een stookverbod van je gemeente.",
      "**Fiets en e-bike.** Gebruik het slot dat je verzekeraar voorschrijft en bewaar je sleutels en aankoopbon. Zonder goedgekeurd slot kan een diefstalclaim worden afgewezen.",
      "**Toch schade?** Beperk verdere schade waar dat veilig kan, maak foto's en meld het zo snel mogelijk. Gooi beschadigde spullen niet weg voordat je verzekeraar dat goed vindt."],
      u:[
      "**Onweer.** Haal bij onweer de stekker uit dure apparatuur zoals uw tv en computer. Schade door overspanning na een blikseminslag valt niet bij elke inboedelverzekering onder de dekking; kijk het na in uw polis.",
      "**Hagel en zware buien.** Maak dakgoten en afvoeren schoon en zet tuinmeubels en parasols vast. Zet uw auto bij een hagelwaarschuwing zo mogelijk binnen: hagelschade aan uw auto is meestal alleen gedekt met een (beperkt) cascoverzekering.",
      "**Barbecue en vuurkorf.** Laat ze nooit onbeheerd achter, houd afstand van schuttingen en heggen, en let bij droogte op een stookverbod van uw gemeente.",
      "**Fiets en e-bike.** Gebruik het slot dat uw verzekeraar voorschrijft en bewaar uw sleutels en aankoopbon. Zonder goedgekeurd slot kan een diefstalclaim worden afgewezen.",
      "**Toch schade?** Beperk verdere schade waar dat veilig kan, maak foto's en meld het zo snel mogelijk. Gooi beschadigde spullen niet weg voordat uw verzekeraar daarmee instemt."] },
    slot:{ je:"Een fijne en zorgeloze zomer gewenst!", u:"Wij wensen u een fijne en zorgeloze zomer." },
    post:{ je:"Onweer, hagel of hitte op komst? Met een paar eenvoudige maatregelen voorkom je veel schade. In onze julinieuwsbrief staan vijf zomertips.",
           u:"Onweer, hagel of hitte op komst? Met een paar eenvoudige maatregelen voorkomt u veel schade. In onze julinieuwsbrief staan vijf zomertips." } } };'''
R=[('In onze junienieuwsbrief staat een korte verhuischecklist." } } };', JUL),
   ('"nieuwsbrief juni",','"nieuwsbrief juni","nieuwsbrief juli","julinieuwsbrief","zomertips","onweer","hagel",')]
for a,b in R:
    assert s.count(a)==1,(a[:60],s.count(a)); s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s); print('ok')
