## Context

De huidige functie verwerkt decimale tekst exact met gehele getallen en machten van tien. De kostenberekening gebruikt een vaste factor 85.

## Goals / Non-Goals

Een tarief per berekening met dezelfde precisie voor maten en openingen als voorheen. Geen gebruikersinterface, opgeslagen tarieven of nieuwe afhankelijkheden.

## Decisions

- Voeg `prijsPerM2` achter `lengte, hoogte, openingen` toe. Zo blijft de volgorde herkenbaar en leidt een ontbrekende prijs tot een fout.
- Gebruik dezelfde decimale tekstnotatie als voor maten. Beperk uitsluitend de prijs tot twee decimalen en wijs extra cijfers af vóór de berekening.
- Vermenigvuldig de gehele waarden van netto oppervlakte en prijs en vermenigvuldig ook hun schalen. Gebruik de bestaande eindafronding op dit exacte product. Rond de weergegeven oppervlakte onafhankelijk af.

## Risks / Trade-offs

Aanroepen met drie argumenten verliezen hun geldigheid. Geef bestaande regressietests expliciet de prijs "85,00", ook bij ongeldige maten, zodat fouten in de prijscontrole geen andere controles maskeren. Test ontbrekende prijzen afzonderlijk.
