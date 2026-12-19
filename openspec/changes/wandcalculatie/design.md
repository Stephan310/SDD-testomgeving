# Technisch voorstel

## Context

Uitgangspunt voor de latere uitvoering is JavaScript op Node.js zonder externe afhankelijkheden. De domeinvragen staan in proposal.md.

## Goals / Non-Goals

De berekening moet onafhankelijk van schermopmaak te controleren zijn. Een gebruikersinterface en opslag vallen buiten dit ontwerp.

## Decisions

- Gebruik één functie met wandmaten en een lijst van openingen. Een verzameling unieke waarden zou in scenario A een opening verliezen.
- Stel decimale invoer voor als tekst en reken intern met gehele getallen (BigInt) en een decimale schaal per waarde. Zo blijven ook halve centen exact. Binaire kommagetallen kunnen bij een afrondingsgrens afwijken.
- Controleer de invoer vóór de selectie voor aftrek. Anders kan een negatieve opening als kleine opening verdwijnen.

## Risks / Trade-offs

- Verschillende schalen maken optellen en vergelijken foutgevoeliger. Breng waarden eerst op dezelfde schaal en controleer dit met scenario’s 3–5 en B.
- Een onbekende invoerconventie kan tot verkeerde interpretatie leiden. Spreek vóór implementatie de decimale schrijfwijze en de vorm van resultaten en fouten af.
