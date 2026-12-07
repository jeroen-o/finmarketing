# Adviesrapport vertalen (NL → EN)

**Live:** https://marketingbieb.nl/tools/dossier-vertalen/

Upload een Nederlands hypotheekadviesrapport (PDF) en download direct een Engelse versie met dezelfde opmaak. Gemaakt voor Blinqx-adviesrapporten, inclusief bijlagen (renteblad, hypotheekvoorwaarden).

- **100% lokaal**: de PDF wordt in de browser verwerkt, er gaat niets naar een server of API. Eén HTML-bestand, werkt ook offline.
- **Opmaak blijft behouden**: alleen de tekst wordt vervangen; bedragen, data en namen blijven ongewijzigd. Langere Engelse labels schuiven de tekst erachter op in plaats van te krimpen; gedraaide tekst (grafiekassen) blijft gedraaid.
- **Zelfde lettertype**: rapporten in Open Sans krijgen een Engelse tekst in Open Sans (regular, semibold, bold, extrabold); andere rapporten in Helvetica.
- **Echt Engels bestand**: de vervangen Nederlandse tekst wordt ook uit het PDF-bestand verwijderd, zodat zoeken en kopiëren Engels oplevert.
- **Vertaalgeheugen** (`src/tm.js`): vaste zinnen en labels zijn vooraf vertaald. Wat niet herkend wordt, staat in de controlelijst en is in de voorvertoning oranje gemarkeerd.
- **AI-ronde zonder API**: "Kopieer prompt" zet de ontbrekende zinnen klaar voor een AI-assistent, met namen, bedragen en data vervangen door `{0}`, `{1}`…; het JSON-antwoord plak je terug.
- **Woordenlijst**: eigen voorkeurstermen (bijv. `assessed charge = housing cost test`) worden op de hele vertaling toegepast.
- **Gemengde rapporten**: tekst die al Engels is (ook korte kopjes op Engelstalige pagina's) blijft staan en telt niet als te controleren.
- **Controle vooraf**: niet-ingevulde velden in het origineel (`[Name]`, `$ Veld(Veld)$`, `Aanvrager straat`, interne instructies) worden met paginanummer gemeld.
- **Privacy**: namen, adres, woonplaats, werkgever, bedrijfsnaam, banken en verzekeraars (`VERTAAL_MERKEN`) worden `{0}`; de export laat voorletters, landen/nationaliteiten (`VERTAAL_LANDEN`) en vrije adviesteksten van meer dan twee zinnen weg.
- **Vaste terminologie** (`VERTAAL_TERMEN`) gaat standaard mee in de AI-prompt.
- Optionele vermelding op pagina 1 dat de Nederlandse versie juridisch leidend is.

## Vertaalgeheugen delen en laten groeien

1. Vertaal een rapport en vul ontbrekende zinnen aan (zelf of via de AI-ronde).
2. Klik **Exporteer vertaalgeheugen**: je krijgt een JSON-bestand met patronen (`{0}` i.p.v. namen/bedragen) plus je woordenlijst.
3. Collega's kunnen dat bestand (ook meerdere tegelijk) inlezen met **Importeer vertaalgeheugen**.
4. Voor iedereen standaard maken: zet het bestand in `src/tm-aanvullingen/` en bouw opnieuw. Controleer de inhoud eerst op persoonsgegevens die niet als `{0}` zijn vervangen (bijv. werkgever of adres in vrije tekst).

## Werking

1. pdf.js leest de tekst + posities en rendert elke pagina (voor achtergrond- en tekstkleur).
2. Tekst wordt gegroepeerd tot alinea's/tabelcellen en vertaald via het vertaalgeheugen; namen, bedragen en data worden als variabelen behandeld.
3. pdf-lib legt over elk vertaald blok een vlak in de achtergrondkleur, zet de Engelse tekst erop en verwijdert de oorspronkelijke tekstopdrachten uit de content stream (alleen als ze volledig binnen het vertaalde vlak vallen).

## Ontwikkelen

```bash
npm install
python3 src/build.py   # bouwt index.html (alles inline, geen externe bestanden)
```

Bronbestanden: `src/template.html` (UI), `src/app.js` (flow, PDF-opbouw), `src/core.js` (segmentatie + vertaler), `src/tm.js` (vertaalgeheugen en regels), `src/fonts/` (Open Sans, subset Latijn; SIL Open Font License, zie `LICENSE_FONT`), `src/tm-aanvullingen/` (gedeelde aanvullingen).
