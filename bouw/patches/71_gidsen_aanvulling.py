p='/home/user/finmarketing/bouw/gidsen.js'; s=open(p,encoding='utf-8').read()
R=[
('''Zorg voor een afmeldlink en ga zorgvuldig om met persoonsgegevens (AVG)."],''',
 '''Zorg voor een afmeldlink en ga zorgvuldig om met persoonsgegevens (AVG).",
          "Gebruik ook wat je mailings je vertellen. Klikt een klant op een artikel over oversluiten, aflossen of verduurzamen, dan is dat een goede reden om die klant als eerste te bellen. Zo wordt je nieuwsbrief een bellijst."],'''),
('''Zet een paar vaste mails klaar die automatisch worden verstuurd, zoals een welkomstmail en een jaarlijkse polischeck."],''',
 '''Zet een paar vaste mails klaar die automatisch worden verstuurd, zoals een welkomstmail en een jaarlijkse polischeck. Klikt een klant op een artikel over inbraak, zonnepanelen of een nieuwe auto, bel die klant dan voor een korte dekkingscheck."],'''),
('''    { h: "Stap 1. Doelgroepen en momenten",''',
 '''    { h: "Zelf doen, uitbesteden of combineren?",
      p: ["Er zijn drie manieren om marketing te organiseren. Veel kantoren combineren ze: de basis zelf, met kant-en-klaar materiaal, en specifieke onderdelen uitbesteed."],
      ul: ["**Zelf doen met kant-en-klaar materiaal**: geen of lage kosten en volledige controle over de inhoud, maar het kost vaste tijd per week. Geschikt voor kantoren die zelf willen bepalen wat ze sturen.",
           "**Een contentdienst (abonnement)**: artikelen, nieuwsbrief en posts worden geleverd en verstuurd. Scheelt tijd; de teksten zijn vaak gedeeld met andere kantoren, tenzij je bijbetaalt voor eigen content. Prijzen verschillen per aanbieder en zijn op aanvraag.",
           "**Een marketingbureau**: maatwerk voor website, vindbaarheid en campagnes. Het meest persoonlijk, maar ook het duurst; prijzen op aanvraag.",
           "Welke route je ook kiest: jij blijft als adviseur verantwoordelijk voor wat er namens je kantoor wordt gepubliceerd en verstuurd."],
      items: ["artikelbank", "nieuwsbrief-52", "social-posts"] },
    { h: "Stap 1. Doelgroepen en momenten",'''),
('''    { q: "Wat is de beste marketing voor een financieel adviseur?",''',
 '''    { q: "Kan ik marketing voor mijn advieskantoor beter uitbesteden of zelf doen?", a: "Dat hangt af van je tijd en wensen. Zelf doen met kant-en-klaar materiaal kost weinig geld maar wel vaste tijd per week. Een contentdienst of bureau scheelt tijd, maar kost een maandbedrag en geeft minder eigen inbreng. Veel kantoren combineren: de basis zelf, specifieke onderdelen uitbesteed. Je blijft altijd zelf verantwoordelijk voor wat je publiceert." },
    { q: "Wat is de beste marketing voor een financieel adviseur?",'''),
]
for a,b in R:
    assert s.count(a)==1,(a[:60],s.count(a)); s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s); print('ok')
