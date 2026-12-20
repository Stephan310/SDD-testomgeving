## Why

De vaste prijs van € 85,00 per m² verhindert dat dezelfde wand tegen verschillende tarieven wordt berekend.

## What Changes

- **BREAKING** Elke aanroep van `berekenWand` vereist een vierde argument met de prijs in euro per m². Er is geen standaardprijs.
- Accepteer positieve bedragen met maximaal twee decimalen en een komma of punt. Meld ongeldige invoer zonder deelresultaat.
- Bereken de kosten met de ongeronde netto oppervlakte. Behoud alle overige rekenregels en het uitvoerformaat. Er komt geen gebruikersinterface.

## Capabilities

### New Capabilities

Geen.

### Modified Capabilities

- `wandcalculatie` — verplichte prijsinvoer en kostenberekening per aanroep.

## Impact

Bestaande aanroepers moeten een prijs meegeven. De huidige voorbeelden behouden hun uitkomsten met expliciet € 85,00 per m². Dit voorstel bevat alleen documentatie. Implementatie en aanpassing van tests wachten op expliciete goedkeuring van de opdrachtgever.
