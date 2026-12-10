import re,json
R='/home/user/finmarketing/bouw/data/'
def patch(fn, reps):
    s=open(R+fn,encoding='utf-8').read()
    for a,b in reps:
        assert s.count(a)==1,(fn,a[:60],s.count(a)); s=s.replace(a,b)
    open(R+fn,'w',encoding='utf-8').write(s)
V=lambda t,i: re.sub(r'«([^|»]*)\|([^»]*)»', lambda m:m.group(1+i), t)
A=[]
def art(id,thema,t,intro,body,post): A.append((id,thema,dict(t=t,intro=intro,body=body,post=post)))
art("vuurwerkschade","Verzekeren","Vuurwerkschade: wie betaalt wat?",
 "Rond de jaarwisseling ontstaat er elk jaar schade door vuurwerk: aan auto's, ramen, brievenbussen en soms aan mensen. Wie betaalt die schade, en hoe «voorkom je|voorkomt u» het?",
 """## Voorkomen
- Zet «je|uw» auto zo mogelijk in een garage of op een rustige plek.
- Sluit de brievenbus af of plak hem dicht, en haal brandbare spullen weg bij «je|uw» voordeur.
- Kijk welke regels «je|uw» gemeente heeft voor vuurwerk, en houd «je|u» daaraan.

## Schade aan «je|uw» auto
Schade door vuurwerk aan «je|uw» eigen auto valt meestal alleen onder een (beperkt) cascoverzekering. Met alleen een WA-verzekering «betaal je|betaalt u» die schade vaak zelf, tenzij «je|u» de veroorzaker kunt aanspreken.

## Schade aan «je|uw» huis
Schade aan «je|uw» woning, zoals een kapot raam of brandschade, valt meestal onder «je|uw» opstal- of inboedelverzekering. Kijk in «je|uw» polis wat er geldt.

## Schade door «je|uw» kind
Veroorzaakt «je|uw» kind schade met vuurwerk, dan kunnen ouders aansprakelijk zijn. Of «je|uw» aansprakelijkheidsverzekering dat dekt, hangt af van de voorwaarden. Opzettelijke schade is vaak uitgesloten.

## Na schade
Maak foto's, noteer wat er gebeurd is, zoek getuigen en meld het zo snel mogelijk.""",
 "Vuurwerkschade aan «je|uw» auto valt meestal alleen onder casco. Zet «je|uw» auto zo mogelijk binnen, plak de brievenbus dicht en meld schade snel met foto's.")
art("eindejaarsuitkering","Geld & veiligheid","Eindejaarsuitkering of dertiende maand: wat «doe je|doet u» ermee?",
 "In december krijgen veel mensen een eindejaarsuitkering of een dertiende maand. Een mooi extraatje, maar wat «doe je|doet u» er het slimst mee?",
 """## Eerst de buffer
Heb «je|u» nog geen buffer voor onverwachte uitgaven, zoals een kapotte wasmachine of een autoreparatie? Zet dan eerst een deel opzij.

## Dure schulden aflossen
Heb «je|u» een creditcardschuld of een doorlopend krediet met een hoge rente? Dan levert aflossen vaak meer op dan sparen.

## Extra aflossen op de hypotheek
Extra aflossen verlaagt «je|uw» schuld en «je|uw» maandlasten of looptijd. Let op de boetevrije ruimte, «je|uw» renteaftrek en het geld dat «je|u» achter de hand wilt houden. Reken het eerst door.

## Opzij voor later
Een deel apart zetten voor «je|uw» pensioen of voor de studie van «je|uw» kinderen kan ook verstandig zijn.

## En natuurlijk: genieten
Houd ook iets over voor iets leuks. Een plan dat «je|u» volhoudt, werkt beter dan een te strak plan.""",
 "Eindejaarsuitkering binnen? Vul eerst «je|uw» buffer aan, los dure schulden af en reken door of extra aflossen op «je|uw» hypotheek loont. En houd iets over om van te genieten.")
art("per-1-januari","Advies","Per 1 januari: wat verandert er voor «jou|u»?",
 "Elk jaar veranderen er per 1 januari regels en bedragen. Sommige veranderingen «merk je|merkt u» direct in «je|uw» portemonnee, andere pas later. Waar «let je|let u» op?",
 """## Wat verandert er vaak?
- **Belastingen:** tarieven, schijven en heffingskortingen.
- **Zorg:** de premie van «je|uw» zorgverzekering en het eigen risico.
- **Toeslagen:** de inkomensgrenzen en bedragen.
- **Wonen:** de regels voor hypotheekrenteaftrek en het eigenwoningforfait.
- **Werk en inkomen:** het minimumloon en de AOW-bedragen.

## Wat «kun je|kunt u» doen?
- Bekijk het overzicht van de Rijksoverheid met de veranderingen per 1 januari.
- Geef wijzigingen in «je|uw» inkomen of gezin op tijd door aan Dienst Toeslagen.
- Controleer «je|uw» voorlopige aanslag voor het nieuwe jaar.

## Laat het doorrekenen
Een adviseur rekent uit wat de veranderingen voor «jou|u» betekenen, bijvoorbeeld voor «je|uw» hypotheek of «je|uw» pensioen.""",
 "Per 1 januari veranderen belastingen, zorgpremies, toeslagen en regels rond wonen. Check het overzicht van de Rijksoverheid en geef wijzigingen op tijd door aan Dienst Toeslagen.")
art("voornemens-geld","Advies","Goede voornemens voor «je|uw» geldzaken: zo «houd je|houdt u» ze vol",
 "Meer sparen, minder uitgeven, eindelijk orde in de administratie: veel goede voornemens gaan over geld. Met een paar eenvoudige stappen «houd je|houdt u» ze ook echt vol.",
 """## Maak het klein en concreet
«Spreek|Spreek» niet af dat «je|u» meer gaat sparen, maar hoeveel en wanneer. Bijvoorbeeld een vast bedrag op de dag dat «je|uw» salaris binnenkomt.

## Automatiseer
Zet een automatische overboeking naar «je|uw» spaarrekening. Wat «je|u» niet ziet, geeft «je|u» ook niet uit.

## Overzicht
- Zet «je|uw» vaste lasten en abonnementen op een rij en zeg op wat «je|u» niet gebruikt.
- Bewaar belangrijke papieren op één plek, zoals polissen, hypotheekstukken en pensioenoverzichten.

## Eén keer per jaar
Plan een vast moment om «je|uw» verzekeringen, hypotheek en pensioen door te lopen. Past alles nog bij «je|uw» situatie?

## Hulp nodig?
Een adviseur helpt «je|u» met een financieel overzicht en kijkt mee waar het slimmer kan.""",
 "Goede voornemens voor «je|uw» geldzaken? Maak ze klein en concreet, automatiseer «je|uw» spaargeld en plan één vast moment per jaar om «je|uw» verzekeringen en hypotheek door te lopen.")
blok=''
for id,th,d in A:
    q=lambda i: '{ t:'+json.dumps(V(d["t"],i),ensure_ascii=False)+',\n    intro:'+json.dumps(V(d["intro"],i),ensure_ascii=False)+',\n    body:`'+V(d["body"],i)+'`,\n    post:'+json.dumps(V(d["post"],i),ensure_ascii=False)+' }'
    blok+=f',\n{{ id:"{id}", thema:"{th}",\n  je:{q(0)},\n  u:{q(1)} }}'
lijst=["**Vuurwerk.** Zet «je|uw» auto zo mogelijk binnen en plak de brievenbus dicht. Kijk of «je|uw» autoverzekering vuurwerkschade dekt.",
 "**Nieuwe zorgpolis.** «Ben je|Bent u» overgestapt? Controleer «je|uw» nieuwe polis en zorgpas zodra die binnenkomen.",
 "**Toeslagen.** Verandert «je|uw» inkomen of «je|uw» gezinssituatie? Geef het op tijd door aan Dienst Toeslagen.",
 "**Voorlopige aanslag.** Controleer «je|uw» voorlopige aanslag voor het nieuwe jaar, bijvoorbeeld voor «je|uw» hypotheekrenteaftrek.",
 "**Jaaroverzicht.** Zet «je|uw» vaste lasten, verzekeringen en spaardoelen op een rij en plan een vast moment om ze door te lopen."]
J=lambda t,i: json.dumps(V(t,i),ensure_ascii=False)
INTRO="December: de maand van gezelligheid, de eindejaarsuitkering en de jaarwisseling. In deze nieuwsbrief «vind je|vindt u» vijf dingen voor een goede start van 2028, en «lees je|leest u» wie vuurwerkschade betaalt, wat «je|u» slim met een eindejaarsuitkering «doet|doet», wat er per 1 januari verandert en hoe «je|u» goede voornemens voor «je|uw» geldzaken «volhoudt|volhoudt»."
PRE="Wie betaalt vuurwerkschade, wat «doe je|doet u» met «je|uw» eindejaarsuitkering en wat verandert er per 1 januari? Plus vijf dingen voor een goede start van 2028."
DEC = '''In onze novembernieuwsbrief staan vijf zaken om vóór 31 december te regelen." } },
    december2027: {
    naam:"December 2027",
    sel:["vuurwerkschade","eindejaarsuitkering","per-1-januari","voornemens-geld"],
    onderwerp:{ je:"Een goede start van 2028", u:"Een goede start van 2028" },
    preheader:{ je:'''+J(PRE,0)+''', u:'''+J(PRE,1)+''' },
    intro:{ je:["Hoi,",'''+J(INTRO,0)+'''],
            u:["Beste lezer,",'''+J(INTRO,1)+'''] },
    lijstKop:"Vijf dingen voor een goede start van 2028",
    lijst:{ je:'''+json.dumps([V(x,0) for x in lijst],ensure_ascii=False)+''',
      u:'''+json.dumps([V(x,1) for x in lijst],ensure_ascii=False)+''' },
    slot:{ je:"Fijne feestdagen en een gezond en voorspoedig 2028 gewenst!", u:"Wij wensen u fijne feestdagen en een gezond en voorspoedig 2028." },
    post:{ je:"Het jaar zit erop. In onze decembernieuwsbrief: wie vuurwerkschade betaalt, wat je met je eindejaarsuitkering doet en vijf dingen voor een goede start van 2028.",
           u:"Het jaar zit erop. In onze decembernieuwsbrief: wie vuurwerkschade betaalt, wat u met uw eindejaarsuitkering doet en vijf zaken voor een goede start van 2028." } } };'''
patch('artikelbank2.js', [('''
].forEach(a =>''', blok+'''
].forEach(a =>''')])
patch('artikelbank.js', [('In onze novembernieuwsbrief staan vijf zaken om vóór 31 december te regelen." } } };', DEC),
   ('"nieuwsbrief november",','"nieuwsbrief november","nieuwsbrief december 2027","decembernieuwsbrief","vuurwerk","eindejaarsuitkering","dertiende maand","goede voornemens",')])
print('ok')
