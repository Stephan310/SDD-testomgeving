# Wandcalculatie

## Purpose

De calculatie bepaalt hoeveel vierkante meter wand na aftrek van openingen overblijft en wat dit kost. Alle voorbeelden zijn fictief en vermelden lengte × hoogte.

## ADDED Requirements

### Requirement: Netto wandoppervlakte
De calculatie moet (MUST) de lengte en hoogte in meters vermenigvuldigen. Van dit bruto oppervlak trekt ze elke opening vanaf 0,50 m² volledig af. Kleinere geldige openingen tellen niet mee. De grens geldt per opening, ook bij identieke oppervlakten.

#### Scenario: 1 – Zonder openingen
- **WHEN** de wand 10 × 3 m meet zonder openingen
- **THEN** is de uitkomst 30,00 m² en € 2.550,00.

#### Scenario: 2 – Eén grote opening
- **WHEN** de wand 10 × 3 m meet met één opening van 2,00 m²
- **THEN** is de uitkomst 28,00 m² en € 2.380,00.

#### Scenario: 3 – Onder de grens
- **WHEN** de wand 10 × 3 m meet met één opening van 0,49 m²
- **THEN** is de uitkomst 30,00 m² en € 2.550,00.

#### Scenario: 4 – Precies op de grens
- **WHEN** de wand 10 × 3 m meet met één opening van 0,50 m²
- **THEN** is de uitkomst 29,50 m² en € 2.507,50.

#### Scenario: 5 – Afzonderlijke beoordeling
- **WHEN** de wand 10 × 3 m meet met openingen van 0,30, 0,40 en 2,00 m²
- **THEN** is de uitkomst 28,00 m² en € 2.380,00.

#### Scenario: A – Identieke openingen
- **WHEN** de wand 10 × 3 m meet met twee openingen van elk 2,00 m²
- **THEN** is de uitkomst 26,00 m² en € 2.210,00.

### Requirement: Kosten en eindafronding
De calculatie moet (MUST) de ongeronde netto oppervlakte vermenigvuldigen met € 85,00 per m². Er zijn geen tussentijdse afrondingen. Rond beide eindresultaten afzonderlijk rekenkundig af op twee decimalen, bij een derde decimaal vanaf 5 omhoog.

#### Scenario: 6 – Decimale wandmaten
- **WHEN** de wand 3,33 × 2,77 m meet zonder openingen
- **THEN** is de uitkomst 9,22 m² en € 784,05.

#### Scenario: B – Geen tussentijdse afronding
- **WHEN** de wand 10 × 3 m meet met één opening van 0,504 m²
- **THEN** kosten de ongeronde 29,496 m² precies € 2.507,16 en is de afgeronde oppervlakte 29,50 m².

#### Scenario: D – Rekenkundige eindafronding
- **WHEN** de wand 2,50 × 2,53 m meet zonder openingen
- **THEN** worden 6,325 m² en € 537,625 afgerond tot 6,33 m² en € 537,63.

### Requirement: Ongeldige invoer
De calculatie moet (MUST) bij ongeldige invoer een duidelijke foutmelding geven. Negatieve maten, negatieve openingen en een aftrek groter dan het bruto wandoppervlak zijn ongeldig.

#### Scenario: 7 – Te grote opening
- **WHEN** de wand 10 × 3 m meet met één opening van 31,00 m²
- **THEN** meldt de calculatie dat de aftrek groter is dan de wandoppervlakte.

#### Scenario: 8 – Negatieve lengte
- **WHEN** de lengte −10 m en de hoogte 3 m zijn zonder openingen
- **THEN** meldt de calculatie dat de lengte negatief is.

#### Scenario: C – Negatieve opening
- **WHEN** de wand 10 × 3 m meet met één opening van −1 m²
- **THEN** meldt de calculatie dat de openingsoppervlakte negatief is.
