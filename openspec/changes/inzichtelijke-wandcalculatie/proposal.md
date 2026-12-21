## Why

Een bouwkostendeskundige kan met alleen netto oppervlakte en kosten niet nagaan welke openingen zijn afgetrokken. Zo lijken 0,499 en 0,500 m² bij twee decimalen gelijk terwijl alleen de tweede opening meetelt voor aftrek.

## What Changes

- Maak naast de huidige uitkomst een controlespecificatie beschikbaar met bruto, elke opening in invoervolgorde, aftrekbesluit en werkelijk afgetrokken oppervlakte per opening, totale aftrek, netto, eenheidsprijs en kosten.
- Behoud de exacte grondslagen naast de afgeronde oppervlakten zodat de deskundige de grens, som en prijsberekening kan controleren.
- Handhaaf alle bestaande invoer-, validatie-, aftrek- en afrondingsregels.

## Capabilities

### New Capabilities

Geen.

### Modified Capabilities

- `wandcalculatie` krijgt een aanvullende, herleidbare uitkomst.

## Impact

Bestaande gebruikers behouden hun aanroep en resultaat. Alleen gebruikers die de onderbouwing willen, kiezen de uitgebreide berekening. Na goedkeuring zijn wijzigingen voorzien in de JavaScript-module en aanvullende Node-tests. Geen interface voor eindgebruikers, nieuwe afhankelijkheden of wijzigingen aan projectinstellingen.

Dit voorstel wacht op expliciete inhoudelijke goedkeuring van de opdrachtgever. Deze fase omvat uitsluitend specificatiedocumenten.
