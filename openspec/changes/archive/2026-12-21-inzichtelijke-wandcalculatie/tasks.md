## 1. Goedkeuring voor implementatie

- [x] 1.1 Laat de opdrachtgever de open vragen beantwoorden en het voorstel expliciet goedkeuren vóór implementatie. Leg inhoudelijke afwijkingen opnieuw voor.

## 2. Implementatie na goedkeuring

- [x] 2.1 Behoud de bestaande tests als regressiecontrole. Leg voor beide functies dezelfde eindwaarden en foutmeldingen vast.
- [x] 2.2 Breng validatie, exacte oppervlakteberekening, beslissing per opening, totaalaftrek en kosten onder in één gedeelde berekening.
- [x] 2.3 Behoud de twee bestaande resultaatvelden en voeg de afzonderlijke uitgebreide functie toe volgens het goedgekeurde contract.
- [x] 2.4 Documenteer de eenheden en de controle met exacte waarden aan de hand van de grens en het optelverschil.

## 3. Geautomatiseerde controles

- [x] 3.1 Zet elk scenario in `specs/wandcalculatie/spec.md` om in een test met de vermelde invoer en verwachte uitkomst. Vergelijk voor het grensvoorbeeld het volledige object uit het ontwerp.
- [x] 3.2 Controleer aanvullend onderstaande gevallen. Alle maten zijn decimale tekst, oppervlakten in m², prijs in €/m² en kosten in euro.
- [x] 3.3 Controleer bij elke geldige invoer volgorde, aantal regels, exacte som van aftrekken, bruto min aftrek en gelijkheid van beide eindvelden. Controleer bij elke ongeldige invoer dezelfde foutklasse en melding zonder deelresultaat.
- [x] 3.4 Draai alle bestaande en aanvullende Node-tests en `openspec validate --all --strict`. Rapporteer afwijkingen vóór vrijgave.

| Wand (m) | Openingen (m²) | Prijs | Verwacht |
| --- | --- | --- | --- |
| 1 × 1 | 0,49999999999999999999 | 85 | Exact behouden, presentatie 0,50, nee, aftrek 0,00, netto 1,00, kosten 85,00 |
| 5 × 2 | 9,60 en 0,40 | 85 | Fysiek passend, aftrek 9,60 en 0,00, netto 0,40, kosten 34,00 |
| 3,33 × 2,77 | geen | 85 | Bruto en netto exact 9,2241, presentatie 9,22, kosten 784,05 |
| 1.001 × 1 | geen | 85 | Netto exact 1,001, presentatie 1,00, kosten 85,09 |
| 1 × 1 | geen | 0.01 | Prijs 0,01, netto 1,00, kosten 0,01 |
| −1 × 1 | geen | 12,50 | RangeError voor niet-positieve lengte (invoer "-1") |
| 1 × 1 | lijst ontbreekt | 12,50 | TypeError voor ontbrekende lijst |
| 1 × 1 | "0,2" en "1e0" | 12,50 | TypeError voor schrijfwijze opening 2 |
| 1 × 1 | geen | 0 | RangeError voor niet-positieve prijs |
