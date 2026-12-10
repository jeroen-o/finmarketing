import json,re
p='/home/user/finmarketing/bouw/data/opleidingsagenda.js'; s=open(p,encoding='utf-8').read()
FO,PW,PS,AV,SE='Financiële opleidingen','(PE) Wft 2025 - 2028','(PE) SEH','Aan- en verkoopbegeleiding','(PE) CFP'
G='Geen PE-punten'
rows=[ # titel, kicker, duur, pe, prijs, werkgebied
("Gecertificeerd aankoopbegeleider",FO,"20 uur","SEH (6 B-punten)","€ 875,00","Hypotheken"),
("Leergang Hypothecair Planner",FO,"80 uur","Vrijstelling SEH","€ 2.400,00","Hypotheken"),
("Opleiding Erkend Financieel Adviseur (EFA/SEH)",FO,"30 uur",G,"€ 999,00","Financiële planning"),
("Gecertificeerd verkoopbegeleider",AV,"",G,"€ 495,00","Hypotheken"),
("Estate Planning",FO,"18 uur","SEH (6 A-punten en 6 B-punten)","€ 899,00","Financiële planning"),
("Examentraining Wft Basis (inclusief e-learning en examen)",PW,"50 uur",G,"€ 875,00","Wft Basis"),
("Examentraject PE Wft Hypothecair Krediet (inclusief examen) 2025-2028",PW,"15 uur",G,"€ 395,00","Hypotheken"),
("Examentraject PE Wft Schade Zakelijk (inclusief examen) 2025-2028",PW,"12 uur",G,"€ 395,00","Schadeverzekeringen zakelijk"),
("Examentraject PE Wft Schade Particulier (inclusief examen) 2025-2028",PW,"10 uur",G,"€ 395,00","Schadeverzekeringen particulier"),
("Examentraject PE Wft Inkomen (inclusief examen) 2025-2028",PW,"",G,"€ 395,00","Inkomen"),
("Examentraject PE Wft Vermogen (inclusief examen) 2025-2028",PW,"12 uur",G,"€ 395,00","Vermogen"),
("Examentraining Wft Vermogen (inclusief e-learning en examen)",PW,"45 uur",G,"€ 875,00","Vermogen"),
("Examentraining Wft Hypothecair Krediet (inclusief e-learning en examen)",PW,"50 uur",G,"€ 875,00","Hypotheken"),
("Examentraject PE Wft Pensioen (inclusief examen) 2025-2028",PW,"15 uur",G,"€ 395,00","Leven & Pensioen"),
("Opleiding tot Hypotheekadviseur",FO,"145 uur",G,"€ 2.425,00","Hypotheken"),
("Examentraining Wft Schade Particulier (inclusief e-learning en examen)",PW,"40 uur",G,"€ 875,00","Schadeverzekeringen particulier"),
("Examentraining Wft Schade Zakelijk (inclusief e-learning en examen)",PW,"50 uur",G,"€ 849,00","Schadeverzekeringen zakelijk"),
("Examentraject PE Wft Consumptief Krediet (inclusief examen) 2025-2028",PW,"12 uur",G,"€ 395,00","Consumptief krediet"),
("Dag 1: Fiscaliteiten (modulair opleiding EFA/SEH)",FO,"12 uur",G,"€ 350,00","Financiële planning"),
("Dag 2: Inkomensrisico's en adviseren op basis van NBI (modulair opleiding EFA/SEH)",FO,"12 uur",G,"€ 350,00","Financiële planning"),
("Assessmenttraining (modulair opleiding EFA/SEH)",FO,"6 uur",G,"€ 350,00","Financiële planning"),
("Opleiding Certified Financial Planner® (CFP®)",FO,"","SEH (12 A-punten)","€ 4.595,00","Financiële planning"),
("Verkorte opleiding Certified Financial Planner® (CFP®) voor EFA-gecertificeerden",FO,"","SEH (12 A-punten)","€ 3.995,00","Financiële planning"),
("Opleiding Certified Financial Planner® (CFP®) voor FTA-afgestudeerden",FO,"","SEH (12 A-punten)","€ 2.595,00","Financiële planning"),
("Combinatietraining: gebruik van eBlinqx Hypotheekadvies en Advieskwaliteit & Adviesrapport","Advieskwaliteit","6 uur","SEH (6 B-punten) en CFP (6 AVP-punten)","€ 239,00","Bedrijfsvoering"),
("Vaardigheidsdagen CFP®",FO,"",G,"€ 795,00","Financiële planning"),
("AI in de adviespraktijk van de hypotheekadviseur (verdieping)",FO,"","SEH (6 A-punten)","€ 275,00","Hypotheken"),
("AI in de adviespraktijk van de financieel planner",PS.replace('SEH','CFP'),"","CFP (6 PT-punten) en SEH (6 A-punten)","€ 399,00","Financiële planning"),
("Financiële planning bij overlijden",FO,"","CFP (6 PT-punten) en SEH (6 A-punten)","€ 399,00","Financiële planning"),
("Wtp, box 3 en inkomen voor later",FO,"","CFP (6 PT-punten) en SEH (6 A-punten)","€ 399,00","Leven & Pensioen"),
("Hypotheekaanvraag voor de ondernemer",PS,"","CFP (6 PT-punten) en SEH (6 A-punten)","€ 325,00","Hypotheken"),
("Écht adviseren over overlijden",FO,"","SEH (6 A-punten)","€ 275,00","Financiële planning"),
("Relevante jurisprudentie, ESG en beleidsontwikkelingen",FO,"","SEH (6 A-punten) en CFP (6 AVP-punten)","€ 275,00","Compliance"),
("Inkomen en vermogen voor later",FO,"","SEH (6 A-punten)","€ 275,00","Leven & Pensioen"),
("Advieskwaliteit en de AFM-leidraad",FO,"","SEH (6 B-punten) en CFP (6 AVP-punten)","€ 275,00","Compliance"),
("Eigenwoningregeling en advies over draagplichten en vergoedingsrechten",PS,"","CFP (6 PT-punten) en SEH (6 B-punten)","€ 275,00","Hypotheken"),
("Vaardigheidstraining Hypotheekadvies",FO,"6 uur",G,"€ 250,00","Hypotheken"),
("Examentraining Wft Inkomen (inclusief e-learning en examen)",PW,"45 uur",G,"€ 875,00","Inkomen"),
("E-learning Fiscaliteit eigen woning",FO,"3 uur",G,"€ 79,00","Hypotheken"),
("Actief Klantbeheer - Beleid & Organisatie",FO,"6 uur",G,"€ 375,00","Bedrijfsvoering"),
("Actief Klantbeheer - Praktijk & Uitvoering",FO,"6 uur",G,"€ 325,00","Bedrijfsvoering"),
("Opleiding InkomensAnalyse (Intellecta)",FO,"",G,"€ 350,00","Hypotheken"),
("Funderingsrisico's bij aan- en verkoop van woningen (i.s.m. KCAF)",FO,"7 uur",G,"€ 375,00","Hypotheken"),
]
assert len(rows)==43,len(rows)
KNOWN={"Gecertificeerd aankoopbegeleider":"https://www.impact.nu/opleiding/gecertificeerd-aankoopbegeleider"}
imp=[{"t":t,"k":k,"g":g,"vorm":"Klassikaal","duur":d,"pe":pe,"prijs":pr,"u":KNOWN.get(t,"https://www.impact.nu/opleidingen/")} for t,k,d,pe,pr,g in rows]
imp+=[
 {"t":"Zelfstudiepakket PE Wft Schade Zakelijk (inclusief examen)","k":PW,"g":"Schadeverzekeringen zakelijk","vorm":"Online","duur":"12 uur","pe":G,"prijs":"€ 270,00","u":"https://www.impact.nu/opleidingen/"},
 {"t":"Zelfstudiepakket PE Wft Vermogen (inclusief examen)","k":PW,"g":"Vermogen","vorm":"Online","duur":"14 uur","pe":G,"prijs":"€ 270,00","u":"https://www.impact.nu/opleidingen/"},
 {"t":"Zelfstudiepakket PE Wft Hypothecair krediet","k":PW,"g":"Hypotheken","vorm":"Online","duur":"","pe":"","prijs":"op aanvraag","u":"https://www.impact.nu/opleiding/zelfstudie-pe-wft-hypothecair-krediet"}]
i=s.index(',"impact":['); s=s[:i]+',"impact":'+json.dumps(imp,ensure_ascii=False)+'};\n'
open(p,'w',encoding='utf-8').write(s); print(len(imp))
