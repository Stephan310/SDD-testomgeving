# Voorstel voor wandcalculatie

## Why

Bij kleine openingen en afronding kunnen calculaties uiteenlopen. Fictieve voorbeelden maken de verwachte uitkomsten vooraf controleerbaar.

## What Changes

- Leg de rekenregels en voorbeelden 1–8 uit de historische bron [Issue #6](https://github.com/Stephan310/SDD-testomgeving/issues/6) vast.
- Vul ze aan met scenario’s A–D voor gelijke openingen, precisie, negatieve invoer en eindafronding.
- Verwerk de goedgekeurde besluiten in scenario’s E–K en implementeer alle scenario’s met automatische tests.

## Capabilities

### New Capabilities
- `wandcalculatie` berekent de netto wandoppervlakte en kosten en meldt ongeldige invoer.

### Modified Capabilities


## Impact

Een nieuwe JavaScript-module voor Node.js en bijbehorende tests volstaan. Er komen geen externe afhankelijkheden, gebruikersinterface of opslag. De besluiten over nulwaarden, volledige aftrek en fysieke ruimte staan in de specificatie.
