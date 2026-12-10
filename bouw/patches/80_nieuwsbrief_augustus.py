R='/home/user/finmarketing/bouw/data/'
def patch(fn, reps):
    s=open(R+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:60],s.count(a)); s=s.replace(a,b)
    open(R+fn,'w',encoding='utf-8').write(s)

ART = r''',
{ id:"kind-op-kamers", thema:"Verzekeren",
  je:{ t:"Je kind gaat op kamers: welke verzekeringen moet je regelen?",
    intro:"Gaat je zoon of dochter op kamers? Dan verandert er meer dan een adres. Sommige verzekeringen lopen via jou door, andere moet je kind zelf regelen.",
    body:`## Inboedel
Bij veel inboedelverzekeringen is de spullen van een studerend kind op kamers tot een bepaald bedrag meeverzekerd. De grens en de voorwaarden verschillen per verzekeraar. Kijk in je polis hoeveel het is en of er een eigen risico geldt. Heeft je kind dure spullen, zoals een laptop of een racefiets, dan kan een eigen inboedelverzekering verstandig zijn.

## Aansprakelijkheid
Een studerend kind dat ongehuwd is en niet samenwoont, blijft vaak meeverzekerd op de aansprakelijkheidsverzekering van de ouders. Dat geldt meestal ook als het kind op kamers woont. Ook hier verschillen de voorwaarden, bijvoorbeeld bij een maximale leeftijd.

## Zorgverzekering
Wordt je kind 18, dan betaalt het een eigen premie en geldt een eigen risico. Je kind kan dan zorgtoeslag aanvragen als het inkomen laag genoeg is.

## Fiets, scooter en reizen
Neemt je kind een (elektrische) fiets of scooter mee? Controleer de dekking en het voorgeschreven slot. Ga je kind op uitwisseling? Kijk of de reisverzekering een lang verblijf in het buitenland dekt.

## Laat het nalopen
Een adviseur kijkt met je mee welke polissen doorlopen en waar je kind zelf iets moet regelen.`,
    post:"Gaat je kind op kamers? Kijk of de inboedel en aansprakelijkheid via jouw polissen doorlopen, en tot welk bedrag. Wordt je kind 18, dan komt er een eigen zorgverzekering bij." },
  u:{ t:"Uw kind gaat op kamers: welke verzekeringen moet u regelen?",
    intro:"Gaat uw zoon of dochter op kamers? Dan verandert er meer dan een adres. Sommige verzekeringen lopen via u door, andere moet uw kind zelf regelen.",
    body:`## Inboedel
Bij veel inboedelverzekeringen is de spullen van een studerend kind op kamers tot een bepaald bedrag meeverzekerd. De grens en de voorwaarden verschillen per verzekeraar. Kijk in uw polis hoeveel het is en of er een eigen risico geldt. Heeft uw kind dure spullen, zoals een laptop of een racefiets, dan kan een eigen inboedelverzekering verstandig zijn.

## Aansprakelijkheid
Een studerend kind dat ongehuwd is en niet samenwoont, blijft vaak meeverzekerd op de aansprakelijkheidsverzekering van de ouders. Dat geldt meestal ook als het kind op kamers woont. Ook hier verschillen de voorwaarden, bijvoorbeeld bij een maximale leeftijd.

## Zorgverzekering
Wordt uw kind 18, dan betaalt het een eigen premie en geldt een eigen risico. Uw kind kan dan zorgtoeslag aanvragen als het inkomen laag genoeg is.

## Fiets, scooter en reizen
Neemt uw kind een (elektrische) fiets of scooter mee? Controleer de dekking en het voorgeschreven slot. Gaat uw kind op uitwisseling? Kijk of de reisverzekering een lang verblijf in het buitenland dekt.

## Laat het nalopen
Een adviseur kijkt met u mee welke polissen doorlopen en waar uw kind zelf iets moet regelen.`,
    post:"Gaat uw kind op kamers? Kijk of de inboedel en aansprakelijkheid via uw polissen doorlopen, en tot welk bedrag. Wordt uw kind 18, dan komt er een eigen zorgverzekering bij." } },
{ id:"studieschuld-hypotheek", thema:"Hypotheek",
  je:{ t:"Studieschuld en een hypotheek: zo telt het mee",
    intro:"Een studieschuld hoeft je niet tegen te houden bij het kopen van een huis. Hij telt wel mee bij hoeveel je kunt lenen. Zo zit het.",
    body:`## Hij telt mee
Een geldverstrekker kijkt naar je maandlasten. De aflossing op je studieschuld hoort daarbij, en verlaagt dus het bedrag dat je maximaal kunt lenen. Hoe zwaar hij meetelt, hangt af van de regels die gelden en van je maandbedrag bij DUO.

## Altijd melden
Een studieschuld staat niet bij het BKR, maar je moet hem wel opgeven bij je hypotheekaanvraag. Verzwijgen kan grote gevolgen hebben.

## Wat kun je doen?
- Kijk in Mijn DUO wat je schuld en je maandbedrag zijn.
- Extra aflossen kan het leenbedrag verhogen, maar je spaargeld heb je ook nodig voor kosten koper en een buffer. Reken het eerst door.
- Vergelijk de situatie met en zonder extra aflossing voordat je beslist.

## Laat het doorrekenen
Een adviseur rekent uit wat je studieschuld betekent voor je maximale hypotheek, en of extra aflossen loont.`,
    post:"Studieschuld en een huis kopen? De schuld telt mee bij hoeveel je kunt lenen, ook al staat hij niet bij het BKR. Laat doorrekenen of extra aflossen voor jou loont." },
  u:{ t:"Studieschuld en een hypotheek: zo telt het mee",
    intro:"Een studieschuld hoeft u niet tegen te houden bij het kopen van een huis. Hij telt wel mee bij hoeveel u kunt lenen. Zo zit het.",
    body:`## Hij telt mee
Een geldverstrekker kijkt naar uw maandlasten. De aflossing op uw studieschuld hoort daarbij, en verlaagt dus het bedrag dat u maximaal kunt lenen. Hoe zwaar hij meetelt, hangt af van de regels die gelden en van uw maandbedrag bij DUO.

## Altijd melden
Een studieschuld staat niet bij het BKR, maar u moet hem wel opgeven bij uw hypotheekaanvraag. Verzwijgen kan grote gevolgen hebben.

## Wat kunt u doen?
- Kijk in Mijn DUO wat uw schuld en uw maandbedrag zijn.
- Extra aflossen kan het leenbedrag verhogen, maar uw spaargeld heeft u ook nodig voor kosten koper en een buffer. Reken het eerst door.
- Vergelijk de situatie met en zonder extra aflossing voordat u beslist.

## Laat het doorrekenen
Een adviseur rekent uit wat uw studieschuld betekent voor uw maximale hypotheek, en of extra aflossen loont.`,
    post:"Studieschuld en een huis kopen? De schuld telt mee bij hoeveel u kunt lenen, ook al staat hij niet bij het BKR. Laat doorrekenen of extra aflossen voor u loont." } },
{ id:"woning-voor-kind", thema:"Wonen",
  je:{ t:"Een woning kopen voor je studerende kind: waar let je op?",
    intro:"Kamers zijn schaars en duur. Sommige ouders overwegen daarom een woning te kopen in de studentenstad. Dat kan, maar het is een grote beslissing met fiscale en financiële gevolgen.",
    body:`## Geen eigen woning
Voor jou is zo'n woning geen hoofdverblijf. De woning valt dan in box 3 en de rente op een lening ervoor is niet aftrekbaar als eigenwoningschuld.

## Financiering
Een lening voor een tweede woning of een woning die je verhuurt, kent andere voorwaarden dan een gewone hypotheek. Vaak moet je meer eigen geld inbrengen.

## Verhuren
Verhuur je kamers aan andere studenten, dan gelden huurregels, en in veel gemeenten een vergunning of een opkoopbescherming. Informeer bij de gemeente voordat je koopt.

## Alternatieven
Je kunt ook kijken naar een lening aan je kind of naar een schenking. Elke route heeft eigen regels en gevolgen.

## Laat het doorrekenen
Een adviseur zet de opties naast elkaar, inclusief de risico's en de kosten op lange termijn.`,
    post:"Een woning kopen voor je studerende kind? Het is geen eigen woning: hij valt in box 3 en de rente is niet aftrekbaar. Check ook de regels van de gemeente. Laat de opties doorrekenen." },
  u:{ t:"Een woning kopen voor uw studerende kind: waar let u op?",
    intro:"Kamers zijn schaars en duur. Sommige ouders overwegen daarom een woning te kopen in de studentenstad. Dat kan, maar het is een grote beslissing met fiscale en financiële gevolgen.",
    body:`## Geen eigen woning
Voor u is zo'n woning geen hoofdverblijf. De woning valt dan in box 3 en de rente op een lening ervoor is niet aftrekbaar als eigenwoningschuld.

## Financiering
Een lening voor een tweede woning of een woning die u verhuurt, kent andere voorwaarden dan een gewone hypotheek. Vaak moet u meer eigen geld inbrengen.

## Verhuren
Verhuurt u kamers aan andere studenten, dan gelden huurregels, en in veel gemeenten een vergunning of een opkoopbescherming. Informeer bij de gemeente voordat u koopt.

## Alternatieven
U kunt ook kijken naar een lening aan uw kind of naar een schenking. Elke route heeft eigen regels en gevolgen.

## Laat het doorrekenen
Een adviseur zet de opties naast elkaar, inclusief de risico's en de kosten op lange termijn.`,
    post:"Een woning kopen voor uw studerende kind? Het is geen eigen woning: hij valt in box 3 en de rente is niet aftrekbaar. Check ook de regels van de gemeente. Laat de opties doorrekenen." } },
{ id:"schade-na-vakantie", thema:"Verzekeren",
  je:{ t:"Terug van vakantie en schade ontdekt? Zo pak je het aan",
    intro:"Je komt thuis en er is iets mis: een lekkage, een inbraak of bederf in de vriezer. Wat je in de eerste uren doet, maakt veel uit voor de afhandeling.",
    body:`## Eerst veiligheid en beperken
Draai bij lekkage de hoofdkraan dicht en zet bij twijfel de stroom uit. Beperk verdere schade waar dat veilig kan.

## Inbraak
Raak zo min mogelijk aan en doe aangifte bij de politie. Veel verzekeraars vragen om een aangifte. Laat een kapotte deur of raam tijdelijk afsluiten.

## Vastleggen en melden
Maak foto's en filmpjes, noteer wat er weg of kapot is en meld de schade zo snel mogelijk. Gooi niets weg voordat je verzekeraar dat goed vindt.

## Vriezer en koelkast
Schade aan bedorven voedsel door een stroomstoring is bij sommige inboedelverzekeringen gedekt, tot een bepaald bedrag. Kijk het na in je polis.

## Hulp nodig?
Je adviseur helpt je met de melding en kijkt mee of de afhandeling klopt.`,
    post:"Terug van vakantie en schade ontdekt? Beperk verdere schade, maak foto's, doe bij inbraak aangifte en meld het snel. Gooi niets weg voordat je verzekeraar akkoord is." },
  u:{ t:"Terug van vakantie en schade ontdekt? Zo pakt u het aan",
    intro:"U komt thuis en er is iets mis: een lekkage, een inbraak of bederf in de vriezer. Wat u in de eerste uren doet, maakt veel uit voor de afhandeling.",
    body:`## Eerst veiligheid en beperken
Draai bij lekkage de hoofdkraan dicht en zet bij twijfel de stroom uit. Beperk verdere schade waar dat veilig kan.

## Inbraak
Raak zo min mogelijk aan en doe aangifte bij de politie. Veel verzekeraars vragen om een aangifte. Laat een kapotte deur of raam tijdelijk afsluiten.

## Vastleggen en melden
Maak foto's en filmpjes, noteer wat er weg of kapot is en meld de schade zo snel mogelijk. Gooi niets weg voordat uw verzekeraar daarmee instemt.

## Vriezer en koelkast
Schade aan bedorven voedsel door een stroomstoring is bij sommige inboedelverzekeringen gedekt, tot een bepaald bedrag. Kijk het na in uw polis.

## Hulp nodig?
Uw adviseur helpt u met de melding en kijkt mee of de afhandeling klopt.`,
    post:"Terug van vakantie en schade ontdekt? Beperk verdere schade, maak foto's, doe bij inbraak aangifte en meld het snel. Gooi niets weg voordat uw verzekeraar akkoord is." } }
].forEach(a =>'''
ART = ART.replace('is de spullen van','zijn de spullen van')

AUG = r'''In onze julinieuwsbrief staan vijf zomertips." } },
    augustus: {
    naam:"Augustus 2027",
    sel:["kind-op-kamers","studieschuld-hypotheek","woning-voor-kind","schade-na-vakantie"],
    onderwerp:{ je:"Terug naar school: is alles goed geregeld?", u:"Terug naar school: is alles goed geregeld?" },
    preheader:{ je:"Vijf checks voor het nieuwe schooljaar, plus: je kind op kamers, studieschuld en een hypotheek, en schade na de vakantie.", u:"Vijf checks voor het nieuwe schooljaar, plus: uw kind op kamers, studieschuld en een hypotheek, en schade na de vakantie." },
    intro:{ je:["Hoi,","De vakantie loopt ten einde en het nieuwe schooljaar komt eraan. Een goed moment om te kijken of alles nog klopt. In deze nieuwsbrief vind je vijf checks voor na de zomer, en lees je wat je regelt als je kind op kamers gaat, hoe een studieschuld meetelt bij een hypotheek, waar je op let als je een woning voor je kind wilt kopen en wat je doet als je na de vakantie schade ontdekt."],
            u:["Beste lezer,","De vakantie loopt ten einde en het nieuwe schooljaar komt eraan. Een goed moment om te kijken of alles nog klopt. In deze nieuwsbrief vindt u vijf checks voor na de zomer, en leest u wat u regelt als uw kind op kamers gaat, hoe een studieschuld meetelt bij een hypotheek, waar u op let als u een woning voor uw kind wilt kopen en wat u doet als u na de vakantie schade ontdekt."] },
    lijstKop:"Vijf checks voor het nieuwe schooljaar",
    lijst:{ je:[
      "**Laptop en telefoon.** Neemt je kind dure spullen mee naar school of studie? Kijk of je inboedelverzekering schade en diefstal buitenshuis dekt.",
      "**Fiets, e-bike en scooter.** Controleer de dekking en gebruik het slot dat de verzekeraar voorschrijft.",
      "**Kind wordt 18.** Vanaf 18 jaar betaalt je kind een eigen zorgpremie en geldt een eigen risico. Kijk of zorgtoeslag mogelijk is.",
      "**Op kamers.** Kijk tot welk bedrag de spullen van je kind via jouw inboedelverzekering meeverzekerd zijn, en of de aansprakelijkheidsverzekering doorloopt.",
      "**Je eigen financiën.** Loop na de zomer je vaste lasten en abonnementen na, en vul zo nodig je buffer aan."],
      u:[
      "**Laptop en telefoon.** Neemt uw kind dure spullen mee naar school of studie? Kijk of uw inboedelverzekering schade en diefstal buitenshuis dekt.",
      "**Fiets, e-bike en scooter.** Controleer de dekking en gebruik het slot dat de verzekeraar voorschrijft.",
      "**Kind wordt 18.** Vanaf 18 jaar betaalt uw kind een eigen zorgpremie en geldt een eigen risico. Kijk of zorgtoeslag mogelijk is.",
      "**Op kamers.** Kijk tot welk bedrag de spullen van uw kind via uw inboedelverzekering meeverzekerd zijn, en of de aansprakelijkheidsverzekering doorloopt.",
      "**Uw eigen financiën.** Loop na de zomer uw vaste lasten en abonnementen na, en vul zo nodig uw buffer aan."] },
    slot:{ je:"Een goede start van het nieuwe schooljaar gewenst!", u:"Wij wensen u en uw gezin een goede start van het nieuwe schooljaar." },
    post:{ je:"Het nieuwe schooljaar begint. Is de laptop van je kind verzekerd, en wat regel je als je kind op kamers gaat? In onze augustusnieuwsbrief staan vijf checks.",
           u:"Het nieuwe schooljaar begint. Is de laptop van uw kind verzekerd, en wat regelt u als uw kind op kamers gaat? In onze augustusnieuwsbrief staan vijf checks." } } };'''

patch('artikelbank2.js', [('''
].forEach(a =>''', ART)])
patch('artikelbank.js', [('In onze julinieuwsbrief staan vijf zomertips." } } };', AUG),
   ('"nieuwsbrief juli",','"nieuwsbrief juli","nieuwsbrief augustus","augustusnieuwsbrief","schooljaar","op kamers","studieschuld",')])
print('ok')
