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

Bestaande gebruikers behouden hun aanroep en resultaat. Alleen gebruikers die de onderbouwing willen, kiezen de uitgebreide berekening. De JavaScript-module en aanvullende Node-tests geven invulling aan dit voorstel. Geen interface voor eindgebruikers, nieuwe afhankelijkheden of wijzigingen aan projectinstellingen.

## Goedkeuring

De opdrachtgever heeft voorstelcommit `985a800387cdd9e7982b0ec74ec7ef2d809745ac` inclusief de twee ontwerpbesluiten bij PR #13 goedgekeurd voor implementatie. De onafhankelijke beoordeling, persoonlijke praktijktest en definitieve vrijgave staan nog open.
