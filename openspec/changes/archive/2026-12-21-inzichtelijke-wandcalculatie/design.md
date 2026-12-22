## Context

`berekenWand` valideert decimale tekst en rekent met gehele getallen (`BigInt`) op een gemeenschappelijke decimale schaal. De tests vergelijken het volledige resultaat met een object met twee velden. Extra velden op dat object zouden bestaande vergelijkingen breken.

## Goals / Non-Goals

Vast staan de herleidbaarheid per opening, behoud van de volgorde en alle bestaande rekenregels. Het voorstel beperkt zich tot gegevens die een afnemer kan controleren. Vormgeving, opslag en aanpassing van de aftrekgrens vallen erbuiten.

## Decisions

### Aanvullende functie met één rekenkern

De aanvullende CommonJS-export is `berekenWandUitgebreid(lengte, hoogte, openingen, prijsPerM2)`. De bestaande functie houdt haar naam, vier argumenten en exacte resultaatvorm. Beide functies gebruiken dezelfde interne berekening en formattering van netto en kosten. Een optionele modus op de bestaande functie zou twee resultaatvormen achter één aanroep introduceren.

1. Behoud de validatievolgorde van prijs, lengte, hoogte, lijst en individuele waarden. Controleer de som van alle openingen tegen bruto op de bestaande exacte schaal.
2. Bepaal per opening één keer of tweemaal de geschaalde oppervlakte minstens de schaal is. Bewaar besluit en aftrek samen in invoervolgorde. Tel die aftrekken exact op en bepaal netto als bruto min die som.
3. Vermenigvuldig de exacte netto waarde met de geschaalde prijs. Gebruik de bestaande eindafronding voor netto en kosten. Laat de eenvoudige functie alleen deze twee velden teruggeven. Formatteer de overige gegevens uitsluitend voor de uitgebreide functie.

### Goedgekeurd gegevenscontract

Alle decimale waarden zijn tekst met een komma zonder duizendtalscheiding. Velden met `Exact` behouden alle betekenisvolle decimalen, met minimaal twee decimalen en zonder overbodige eindnullen daarna. Zo wordt "0.500" weergegeven als "0,50" met exact dezelfde waarde. Exact duidt op de getalswaarde. Het volgnummer en de exacte numerieke waarde volstaan. De oorspronkelijke schrijfwijze wordt niet bewaard. Alle overige decimale velden hebben twee decimalen. Voorbeeld voor een wand van 2 × 1 m met "0,499" en "0.500" bij "12.5" per m²

```json
{
  "brutoM2Exact": "2,00",
  "brutoM2": "2,00",
  "openingen": [
    { "nummer": 1, "oppervlakteM2Exact": "0,499", "oppervlakteM2": "0,50",
      "wordtAfgetrokken": false, "aftrekM2Exact": "0,00", "aftrekM2": "0,00" },
    { "nummer": 2, "oppervlakteM2Exact": "0,50", "oppervlakteM2": "0,50",
      "wordtAfgetrokken": true, "aftrekM2Exact": "0,50", "aftrekM2": "0,50" }
  ],
  "totaleAftrekM2Exact": "0,50",
  "totaleAftrekM2": "0,50",
  "nettoM2Exact": "1,50",
  "nettoM2": "1,50",
  "prijsPerM2EUR": "12,50",
  "kostenEUR": "18,75"
}
```

`nummer` is de gehele positie vanaf 1. `wordtAfgetrokken` is een boolean. Toon bij controle altijd de exacte maat en het besluit samen. De eerste regel betekent “0,499 m² ligt onder 0,50 m², dus aftrek 0,00 m²”. Alleen twee decimalen tonen zou de reden verhullen.

## Risks / Trade-offs

- Afgeronde regels kunnen samen afwijken van de afgeronde som. Controleer de som met de exacte aftrekken. Verdeel geen afrondingsverschil over regels.
- Een berekening op basis van 29,50 m² × € 12,50 zou € 368,75 geven. De werkelijke grondslag van 29,496 m² verklaart € 368,70. Conversie naar JavaScript `Number` kan bovendien grensgevallen veranderen. Behoud gehele waarden en schalen intern.
- Detailregels kosten ruimte evenredig met het aantal openingen. Alleen exacte waarden leveren zou minder velden vergen, maar iedere afnemer zou dan zelf de presentatie moeten afronden.

## Goedgekeurde ontwerpbesluiten bij PR #13

1. Bewaar per opening het volgnummer en de exacte numerieke waarde. Zo worden "0.500", "0,499", "2" en "1,234500" respectievelijk "0,50", "0,499", "2,00" en "1,2345".
2. De exacte oppervlakte, het expliciete besluit en de werkelijke aftrek volstaan. Er is geen afzonderlijke verklarende tekst per regel. De grens geldt per ongeronde opening vanaf 0,50 m² inclusief.

## Praktijktest met Node.js

Voer vanuit de projectmap de volgende opdracht uit.

```sh
node -e "console.log(require('./wandcalculatie').berekenWandUitgebreid('10','3',['0,40','0,50','2,00'],'12,50'))"
```

Verwacht bij 30,00 m² bruto achtereenvolgens geen aftrek, 0,50 m² en 2,00 m² aftrek. Dat geeft 2,50 m² totale aftrek, 27,50 m² netto en € 343,75 bij € 12,50 per m².
