# wandcalculatie Specification

## Purpose
De calculatie bepaalt hoeveel vierkante meter wand na aftrek van openingen overblijft en wat dit kost. Alle voorbeelden zijn fictief en vermelden lengte × hoogte.

## Requirements

### Requirement: Netto wandoppervlakte
De calculatie moet (MUST) de lengte en hoogte in meters vermenigvuldigen. Van dit bruto oppervlak trekt ze elke opening vanaf 0,50 m² volledig af. Kleinere geldige openingen tellen niet mee. De grens geldt per opening, ook bij identieke oppervlakten.

#### Scenario: 1 – Zonder openingen
- **WHEN** bij een prijs van "85,00" per m² de wand 10 × 3 m meet zonder openingen
- **THEN** is de uitkomst 30,00 m² en € 2.550,00.

#### Scenario: 2 – Eén grote opening
- **WHEN** bij een prijs van "85,00" per m² de wand 10 × 3 m meet met één opening van 2,00 m²
- **THEN** is de uitkomst 28,00 m² en € 2.380,00.

#### Scenario: 3 – Onder de grens
- **WHEN** bij een prijs van "85,00" per m² de wand 10 × 3 m meet met één opening van 0,49 m²
- **THEN** is de uitkomst 30,00 m² en € 2.550,00.

#### Scenario: 4 – Precies op de grens
- **WHEN** bij een prijs van "85,00" per m² de wand 10 × 3 m meet met één opening van 0,50 m²
- **THEN** is de uitkomst 29,50 m² en € 2.507,50.

#### Scenario: 5 – Afzonderlijke beoordeling
- **WHEN** bij een prijs van "85,00" per m² de wand 10 × 3 m meet met openingen van 0,30, 0,40 en 2,00 m²
- **THEN** is de uitkomst 28,00 m² en € 2.380,00.

#### Scenario: A – Identieke openingen
- **WHEN** bij een prijs van "85,00" per m² de wand 10 × 3 m meet met twee openingen van elk 2,00 m²
- **THEN** is de uitkomst 26,00 m² en € 2.210,00.

### Requirement: Kosten en eindafronding
De calculatie moet (MUST) de ongeronde netto oppervlakte vermenigvuldigen met de ingevoerde prijs per m². Er zijn geen tussentijdse afrondingen. Rond beide eindresultaten afzonderlijk rekenkundig af op twee decimalen, bij een derde decimaal vanaf 5 omhoog.

#### Scenario: Decimale prijs op ongeronde oppervlakte
- **WHEN** de wand 10 × 3 m meet met een opening van 0,504 m² en prijs "12,50"
- **THEN** is de weergegeven oppervlakte 29,50 m² en kosten de ongeronde 29,496 m² precies € 368,70.

#### Scenario: 6 – Decimale wandmaten
- **WHEN** bij een prijs van "85,00" per m² de wand 3,33 × 2,77 m meet zonder openingen
- **THEN** is de uitkomst 9,22 m² en € 784,05.

#### Scenario: B – Geen tussentijdse afronding
- **WHEN** bij een prijs van "85,00" per m² de wand 10 × 3 m meet met één opening van 0,504 m²
- **THEN** kosten de ongeronde 29,496 m² precies € 2.507,16 en is de afgeronde oppervlakte 29,50 m².

#### Scenario: D – Rekenkundige eindafronding
- **WHEN** bij een prijs van "85,00" per m² de wand 2,50 × 2,53 m meet zonder openingen
- **THEN** worden 6,325 m² en € 537,625 afgerond tot 6,33 m² en € 537,63.

### Requirement: Ongeldige invoer
De calculatie moet (MUST) bij ongeldige invoer een duidelijke foutmelding geven. Negatieve maten, negatieve openingen en een aftrek groter dan het bruto wandoppervlak zijn ongeldig.

#### Scenario: 7 – Te grote opening
- **WHEN** bij een prijs van "85,00" per m² de wand 10 × 3 m meet met één opening van 31,00 m²
- **THEN** meldt de calculatie dat de aftrek groter is dan de wandoppervlakte.

#### Scenario: 8 – Negatieve lengte
- **WHEN** bij een prijs van "85,00" per m² de lengte −10 m en de hoogte 3 m zijn zonder openingen
- **THEN** meldt de calculatie dat de lengte negatief is.

#### Scenario: C – Negatieve opening
- **WHEN** bij een prijs van "85,00" per m² de wand 10 × 3 m meet met één opening van −1 m²
- **THEN** meldt de calculatie dat de openingsoppervlakte negatief is.

### Requirement: Positieve invoer en fysieke ruimte
De calculatie moet (MUST) lengte, hoogte en iedere opening strikt positief verlangen. Een lege lijst mag. Ga uit van niet-overlappende openingen. Controleer vóór selectie voor aftrek dat de som van alle openingen hoogstens het bruto oppervlak is. Volledige aftrek mag. Geef bij elke fout alleen een begrijpelijke melding zonder deelresultaat.

#### Scenario: E – Nulwaarden
- **WHEN** bij een prijs van "85,00" per m² voor 2 × 2 m met één opening van 1 m² afzonderlijk de lengte, hoogte of opening door nul wordt vervangen
- **THEN** volgt telkens alleen een foutmelding over de betreffende nulwaarde.

#### Scenario: F – Volledige aftrek
- **WHEN** bij een prijs van "85,00" per m² de wand 2 × 2 m meet met openingen van 1,50 en 2,50 m²
- **THEN** is de uitkomst 0,00 m² en € 0,00.

#### Scenario: G – Kleine opening past niet
- **WHEN** bij een prijs van "85,00" per m² de wand 5 × 2 m meet met openingen van 9,80 en 0,40 m²
- **THEN** volgt alleen de melding dat de openingen samen de bruto oppervlakte overschrijden.

#### Scenario: H – Precies passend inclusief kleine opening
- **WHEN** bij een prijs van "85,00" per m² de wand 5 × 2 m meet met openingen van 9,60 en 0,40 m²
- **THEN** is de uitkomst 0,40 m² en € 34,00.

### Requirement: Decimale invoer en uitvoer
De calculatie moet (MUST) decimale tekst met komma of punt zonder duizendtalscheiding exact verwerken. Beide resultaten hebben precies twee decimalen.

#### Scenario: I – Gemengde schrijfwijze en lege lijst
- **WHEN** bij een prijs van "85,00" per m² de maten "2,5" en "2.0" zijn met een lege lijst
- **THEN** zijn de resultaten "5,00" en "425,00".

#### Scenario: J – Duizendtalscheiding
- **WHEN** bij een prijs van "85,00" per m² de lengte "1.000,00" is bij hoogte "2" zonder openingen
- **THEN** volgt alleen een foutmelding over de schrijfwijze van de lengte.

#### Scenario: K – Net onder de aftrekgrens
- **WHEN** bij een prijs van "85,00" per m² de wand 1 × 1 m meet met een opening van 0,49999999999999999999 m²
- **THEN** is de uitkomst 1,00 m² en € 85,00.

### Requirement: Verplichte prijs per vierkante meter
De calculatie moet (MUST) bij elke aanroep een prijs in euro per m² als vierde argument vereisen, ook bij volledige aftrek. Er is geen standaardprijs. De prijs moet groter zijn dan nul en bestaan uit decimale tekst met één of meer cijfers, optioneel gevolgd door een komma of punt en één of twee cijfers. Bij een ongeldige prijs volgt uitsluitend een begrijpelijke melding over de prijs en de reden van afwijzing.

#### Scenario: Tarief per aanroep
- **WHEN** een wand van 10 × 3 m met een opening van 2 m² achtereenvolgens wordt berekend met "95", "95,5" en "95.50"
- **THEN** is de oppervlakte telkens 28,00 m² en zijn de kosten respectievelijk € 2.660,00, € 2.674,00 en € 2.674,00.

#### Scenario: Kleinste geldige prijs
- **WHEN** een wand van 1 × 1 m zonder openingen de prijs "0,01" krijgt
- **THEN** is de uitkomst 1,00 m² en € 0,01.

#### Scenario: Ontbrekende prijs
- **WHEN** bij een wand van 1 × 1 m zonder openingen of met volledige aftrek het vierde argument ontbreekt
- **THEN** volgt alleen een melding dat de prijs verplicht is.

#### Scenario: Niet positief
- **WHEN** bij een wand van 1 × 1 m zonder openingen de prijs "0", "0,00" of "-0.01" is
- **THEN** volgt alleen een melding dat de prijs groter dan nul moet zijn.

#### Scenario: Te veel decimalen
- **WHEN** bij een wand van 1 × 1 m zonder openingen de prijs "1,005" of "85.000" is
- **THEN** volgt alleen een melding dat de prijs maximaal twee decimalen mag hebben. De invoer wordt niet afgerond.

#### Scenario: Ongeldige schrijfwijze
- **WHEN** bij een wand van 1 × 1 m zonder openingen de prijs lege tekst, null, het getal 85, "€85", "1.000,00" of "1e2" is
- **THEN** volgt alleen een melding over de vereiste prijsinvoer.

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
