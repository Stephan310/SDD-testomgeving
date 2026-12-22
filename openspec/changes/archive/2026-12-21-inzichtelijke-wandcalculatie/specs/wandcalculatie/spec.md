## ADDED Requirements

### Requirement: Controleerbare opbouw van de wandcalculatie
De uitgebreide berekening moet (MUST) bruto, totale aftrek, netto, prijs in €/m² en kosten in euro geven. Alle oppervlakten zijn in m². Geef per opening in invoervolgorde het nummer vanaf 1, de oppervlakte, het aftrekbesluit en de feitelijke aftrek. Vanaf exact 0,50 m² is die aftrek de gehele opening, daaronder nul. De totale aftrek is de som van alle aftrekken. Netto is bruto min totale aftrek.

#### Scenario: Gemengde openingen bij € 12,50 per m²
- **WHEN** de wand 10,00 × 3,00 m meet met achtereenvolgens 0,40, 0,50 en 2,00 m² aan openingen tegen € 12,50 per m²
- **THEN** is bruto 30,00 m² en zijn er precies deze drie regels in deze volgorde

| Nr. | Oppervlakte (m²) | Aftrekken | Aftrek (m²) |
| --- | ---: | --- | ---: |
| 1 | 0,40 | nee | 0,00 |
| 2 | 0,50 | ja | 0,50 |
| 3 | 2,00 | ja | 2,00 |

- **AND** is de aftrek 2,50 m², netto 27,50 m², de prijs € 12,50 per m² en het totaal € 343,75.

#### Scenario: Geen openingen
- **WHEN** een wand van 10 × 3 m met een lege lijst tegen € 12,50 per m² wordt berekend
- **THEN** is de lijst leeg, de aftrek 0,00 m², bruto en netto elk 30,00 m² en het totaal € 375,00.

#### Scenario: Kleine openingen blijven afzonderlijk onder de grens
- **WHEN** een wand van 1 × 1 m twee openingen van 0,30 en 0,40 m² heeft tegen € 12,50 per m²
- **THEN** blijven beide regels staan met elk nee en 0,00 m² aftrek, totale aftrek 0,00 m², netto 1,00 m² en kosten € 12,50.

#### Scenario: Identieke openingen en volledige aftrek
- **WHEN** een wand van 1 × 1 m twee openingen van elk 0,50 m² heeft tegen € 12,50 per m²
- **THEN** staan op plaats 1 en 2 afzonderlijke regels met elk ja en 0,50 m² aftrek, totale aftrek 1,00 m², netto 0,00 m² en kosten € 0,00.

### Requirement: Exacte grondslagen naast afgeronde oppervlakten
De uitgebreide berekening moet (MUST) voor iedere oppervlakte, inclusief elke aftrek en de totalen, de exacte decimale waarde beschikbaar stellen naast de presentatie op twee decimalen. De exacte waarde is leidend voor controle. Alleen de presentatie wordt rekenkundig afgerond, vanaf een derde decimaal 5 omhoog. Prijs en kosten hebben twee decimalen. De kosten volgen uit de exacte netto oppervlakte maal de prijs met alleen eindafronding.

#### Scenario: Dezelfde presentatie aan weerszijden van de grens
- **WHEN** bij 2 × 1 m en € 12,50 per m² achtereenvolgens "0,499" en "0.500" worden ingevoerd
- **THEN** staat bij beide 0,50 m² als presentatie en blijft de eerste exact 0,499 m² met nee en 0,00 m² aftrek en de tweede exact 0,50 m² met ja en 0,50 m² aftrek
- **AND** is de totale aftrek 0,50 m², netto 1,50 m² en het totaal € 18,75.

#### Scenario: Afgeronde regels tellen anders op
- **WHEN** bij 10 × 3 m en € 12,50 per m² twee openingen van 0,504 m² worden ingevoerd
- **THEN** bedraagt elke aftrek exact 0,504 m² en weergegeven 0,50 m²
- **AND** is de totale aftrek exact 1,008 m² en weergegeven 1,01 m², netto exact 28,992 m² en weergegeven 28,99 m² en zijn de kosten € 362,40.

#### Scenario: Kosten zijn te herleiden tot de ongeronde oppervlakte
- **WHEN** bij 10 × 3 m en € 12,50 per m² één opening van 0,504 m² wordt ingevoerd
- **THEN** is de aftrek exact 0,504 m², netto exact 29,496 m² en weergegeven 29,50 m² en zijn de kosten € 368,70.

### Requirement: Leesbare exacte waarden per opening
De uitgebreide berekening moet (MUST) exacte oppervlakten als decimale tekst met een komma en minimaal twee decimalen geven. Laat overbodige eindnullen na de tweede decimaal weg. Het volgnummer, de exacte en afgeronde oppervlakten van opening en aftrek en het expliciete besluit volstaan. De oorspronkelijke schrijfwijze en een afzonderlijke toelichting per regel worden niet opgenomen.

#### Scenario: Gehele invoer en eindnullen
- **WHEN** bij 5 × 1 m en € 1,00 per m² de openingen "2" en "1,234500" worden ingevoerd
- **THEN** zijn de exacte oppervlakten en aftrekken van regel 1 en 2 respectievelijk "2,00" en "1,2345" met beide besluiten ja en een exacte totale aftrek van "3,2345".

### Requirement: Gelijke invoer en behoud van de bestaande uitkomst
De uitgebreide berekening moet (MUST) dezelfde invoer accepteren en afwijzen als de bestaande berekening, met dezelfde fout zonder deelresultaat. Alle openingen tellen mee voor de fysieke ruimte. De bestaande aanroep en het resultaat met uitsluitend `nettoM2` en `kostenEUR` moeten ongewijzigd blijven. Deze twee waarden moeten bij beide berekeningen identiek zijn.

#### Scenario: Bestaande gebruiker behoudt precies twee velden
- **WHEN** beide berekeningen "2,50", "2.53", een lege lijst en "85" ontvangen
- **THEN** geeft de bestaande functie uitsluitend `{"nettoM2":"6,33","kostenEUR":"537,63"}`
- **AND** geeft de uitgebreide berekening dezelfde twee eindwaarden bij exact 6,325 m² bruto en netto en € 85,00 per m².

#### Scenario: Kleine opening overschrijdt fysieke ruimte
- **WHEN** bij 5 × 2 m en € 12,50 per m² openingen van 9,80 en 0,40 m² worden ingevoerd
- **THEN** volgt uitsluitend de fout dat de openingen samen groter zijn dan het bruto wandoppervlak.

#### Scenario: Ongeldige tweede opening
- **WHEN** bij 2 × 2 m en € 12,50 per m² de lijst ["1", "0"] wordt ingevoerd
- **THEN** volgt uitsluitend de melding dat opening 2 groter dan nul moet zijn.

#### Scenario: Prijs blijft verplicht en beperkt tot twee decimalen
- **WHEN** bij 1 × 1 m met één opening van 1 m² de prijs ontbreekt of "12,500" is
- **THEN** volgt uitsluitend de melding dat de prijs verplicht is respectievelijk maximaal twee decimalen mag hebben.
