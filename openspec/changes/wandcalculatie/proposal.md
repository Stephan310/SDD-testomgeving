# Voorstel voor wandcalculatie

## Why

Bij kleine openingen en afronding kunnen calculaties uiteenlopen. Twaalf fictieve voorbeelden maken de verwachte uitkomsten vooraf controleerbaar.

## What Changes

- Leg de rekenregels en voorbeelden 1–8 uit de historische bron [Issue #6](https://github.com/Stephan310/SDD-testomgeving/issues/6) vast.
- Vul ze aan met scenario’s A–D voor gelijke openingen, precisie, negatieve invoer en eindafronding.

## Capabilities

### New Capabilities
- `wandcalculatie` berekent de netto wandoppervlakte en kosten en meldt ongeldige invoer.

### Modified Capabilities

## Impact

Deze wijziging voegt uitsluitend OpenSpec-documentatie en bijbehorende metadata toe. De functie en geautomatiseerde tests volgen pas na goedkeuring.

## Domeinvragen voor de opdrachtgever

- Zijn lengte, hoogte of openingsoppervlakte van nul toegestaan?
- Wat geldt als de aftrek precies de hele wand beslaat?
- Wat geldt als alle openingen samen de wand overschrijden, maar de aftrekbare openingen binnen de wand passen?

Deze gevallen hebben nog geen vastgestelde uitkomst.
