"""Opnemengesprek.nl als adviseurstool (conceptversie)."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(B, 'data/extra2.js'); s = open(p, encoding='utf-8').read()
a = 'ITEMS.push({ id:"actiefbeheer",'
assert s.count(a) == 1
s = s.replace(a, '''ITEMS.push({ id:"opnemengesprek", cat:"adviseurstools", kind:"item", model:"gratis",
  title:"Opnemengesprek.nl: klantgesprek opnemen, uitschrijven en vastleggen (concept)", by:"Blinqx V&H", url:"https://opnemengesprek.nl/",
  summary:"Neem klantgesprekken op, schrijf ze uit en leg ze vast met een checklist op basis van de AFM Leidraad Hypotheekadvisering 2026. Met verslag, afspraken en rapport in je eigen huisstijl. Gratis, zonder account en lokaal in je browser. Let op: conceptversie in ontwikkeling.",
  links:[{label:"Open Opnemengesprek.nl", url:"https://opnemengesprek.nl/"},{label:"AFM Leidraad Hypotheekadvisering", url:"https://www.afm.nl/nl-nl/sector/themas/belangrijke-wetten-en-regels/leidraden"}],
  free:["Gesprek opnemen, ook een Teams- of online gesprek (adviseur en klant in aparte kanalen)","Uitschrijven met Whisper in je browser; de audio verlaat je apparaat niet","Live transcriberen in Chrome en Edge","Teams-transcripts (.vtt of .docx) inlezen","Checklist op basis van de AFM Leidraad Hypotheekadvisering (april 2026) en de leidraad tweedepijler-pensioenadvies","Verslag met samenvatting, afspraken en tijdstempels","Rapport met kantoornaam, logo en huisstijlkleur; opslaan als pdf of HTML voor het dossier","Voorleestekst voor toestemming van de klant, met vastgelegd tijdstip","Concept-klantmail in Outlook of Gmail en afspraak in de agenda"],
  useCases:["Oriëntatie- en adviesgesprekken volledig vastleggen voor het dossier","Controleren of alle onderwerpen uit de AFM-leidraad aan bod kwamen","Na een Teams-gesprek snel een verslag en klantmail maken"],
  channels:["Eigen gebruik","Klantgesprek"], tags:["opnemen","gesprek opnemen","opname","transcriptie","uitschrijven","transcriberen","verslag","gespreksverslag","whisper","teams","afm","leidraad","hypotheekadvisering","checklist","dossier","avg","toestemming","klantgesprek","opnemengesprek"],
  compliance:"Conceptversie: functies en teksten kunnen nog wijzigen. Vraag vooraf toestemming aan de klant (AVG) en leg doel en bewaartermijn vast. Live transcriberen en inspreken gebruiken de spraakdienst van Google, dus de audio gaat dan wel naar Google; het uitschrijven met Whisper blijft lokaal. De checklist is een hulpmiddel en geen garantie van compliance; het adviesrapport en het klantdossier blijven leidend." });
ITEMS.push({ id:"actiefbeheer",''')
open(p, 'w', encoding='utf-8').write(s); print('patch 37 ok')
