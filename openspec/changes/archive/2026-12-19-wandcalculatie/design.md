# Technisch ontwerp

## Context

JavaScript op Node.js met uitsluitend ingebouwde modules.

## Goals / Non-Goals

Eén zelfstandige functie voor één wand. Geen opslag of schermopmaak.

## Decisions

- De module wandcalculatie.js exporteert berekenWand. Elke maat is tekst met cijfers en eventueel één punt of komma tussen cijfers. Een enkel scheidingsteken is altijd decimaal. Openingen vormen een expliciete lijst die duplicaten behoudt.
- Voorbeeld: `berekenWand("2,5", "2.0", [])` geeft `{ nettoM2: "5,00", kostenEUR: "425,00" }`. Bij `berekenWand("0", "2", [])` volgt een uitzondering met de melding dat lengte groter dan nul moet zijn.
- Gebruik BigInt met een macht van tien als schaal om binaire afrondingsfouten te vermijden. Breng product en openingen op dezelfde schaal. Controleer de fysieke som vóór selectie en rond oppervlakte en bedrag onafhankelijk af.

## Risks / Trade-offs

De schaal groeit met de invoerprecisie. Controleer gemengde precisies en grenswaarden met de ingebouwde Node.js-testrunner.
