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
