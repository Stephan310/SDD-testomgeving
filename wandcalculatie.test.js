'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { berekenWand } = require('./wandcalculatie');

for (const [naam, lengte, hoogte, openingen, nettoM2, kostenEUR] of [
  ['1 zonder openingen', '10', '3', [], '30,00', '2550,00'],
  ['2 grote opening', '10', '3', ['2,00'], '28,00', '2380,00'],
  ['3 onder grens', '10', '3', ['0,49'], '30,00', '2550,00'],
  ['4 op grens', '10', '3', ['0,50'], '29,50', '2507,50'],
  ['5 per opening', '10', '3', ['0,30', '0,40', '2,00'], '28,00', '2380,00'],
  ['6 decimale maten', '3,33', '2,77', [], '9,22', '784,05'],
  ['A identieke openingen', '10', '3', ['2', '2'], '26,00', '2210,00'],
  ['B ongeronde grondslag', '10', '3', ['0,504'], '29,50', '2507,16'],
  ['D beide half omhoog', '2,50', '2,53', [], '6,33', '537,63'],
  ['F volledige aftrek', '2', '2', ['1,50', '2,50'], '0,00', '0,00'],
  ['H fysiek precies passend', '5', '2', ['9,60', '0,40'], '0,40', '34,00'],
  ['I gemengde notatie', '2,5', '2.0', [], '5,00', '425,00'],
  ['K net onder grens', '1', '1', ['0,49999999999999999999'], '1,00', '85,00'],
  ['net onder beide afrondingsgrenzen', '1.004999999999999999', '1', [], '1,00', '85,42'],
  ['exact halve cent', '1.001', '1', [], '1,00', '85,09'],
  ['overgang naar heel getal', '1.999999', '1', [], '2,00', '170,00'],
  ['kleine positieve maat', '0.0001', '1', [], '0,00', '0,01'],
  ['verschillende schalen', '0.3', '3', ['0.5000', '0,4'], '0,40', '34,00'],
]) {
  test(naam, () => {
    assert.deepEqual(berekenWand(lengte, hoogte, openingen, '85,00'), { nettoM2, kostenEUR });
  });
}

for (const [naam, lengte, hoogte, openingen, melding] of [
  ['7 te groot', '10', '3', ['31,00'], /samen groter/],
  ['8 negatieve lengte', '-10', '3', [], /Lengte moet groter/],
  ['C negatieve opening', '10', '3', ['-1'], /Opening 1 moet groter/],
  ['E lengte nul', '0', '2', ['1'], /Lengte moet groter/],
  ['E hoogte nul', '2', '0', ['1'], /Hoogte moet groter/],
  ['E opening nul', '2', '2', ['0,00'], /Opening 1 moet groter/],
  ['G fysieke som te groot', '5', '2', ['9,80', '0,40'], /samen groter/],
  ['J duizendtalscheiding', '1.000,00', '2', [], /Lengte vereist/],
  ['minimale overschrijding', '1', '1', ['1', '0.00000000000000001'], /samen groter/],
  ['negatieve hoogte', '2', '-0.1', [], /Hoogte moet groter/],
  ['ontbrekende lijst', '2', '2', undefined, /lijst/],
  ['ontbrekende opening', '2', '2', ['1', , '2'], /Opening 2 vereist/],
  ['geen tekst', 2, '2', [], /Lengte vereist/],
  ['lege tekst', '2', '', [], /Hoogte vereist/],
  ['exponent', '2', '2', ['1e0'], /Opening 1 vereist/],
  ['ongeldige tweede opening', '2', '2', ['1', null], /Opening 2 vereist/],
]) {
  test(naam, () => {
    assert.throws(() => berekenWand(lengte, hoogte, openingen, '85,00'), melding);
  });
}

test('tarief per aanroep met gehele en decimale prijzen', () => {
  for (const [prijs, kostenEUR] of [['95', '2660,00'], ['95,5', '2674,00'], ['95.50', '2674,00']]) {
    assert.deepEqual(berekenWand('10', '3', ['2'], prijs), { nettoM2: '28,00', kostenEUR });
  }
});

test('decimale prijs op ongeronde oppervlakte', () => {
  assert.deepEqual(berekenWand('10', '3', ['0,504'], '12,50'), {
    nettoM2: '29,50', kostenEUR: '368,70',
  });
});

test('minimumprijs en afronding van een halve cent', () => {
  assert.deepEqual(berekenWand('1', '1', [], '0,01'), { nettoM2: '1,00', kostenEUR: '0,01' });
  assert.deepEqual(berekenWand('1', '0.5', [], '0.01'), { nettoM2: '0,50', kostenEUR: '0,01' });
});

test('prijs verplicht ook bij volledige aftrek', () => {
  for (const openingen of [[], ['1']]) {
    assert.throws(() => berekenWand('1', '1', openingen), /Prijs.*verplicht/);
  }
});

for (const [prijzen, melding] of [
  [['0', '0,00', '-0.01'], /Prijs.*groter dan nul/],
  [['1,005', '85.000'], /Prijs.*maximaal twee decimalen/],
  [['', null, 85, '€85', '1.000,00', '1e2', '1.', '.5', ' 1', '+1'], /Prijs.*decimale tekst/],
]) {
  for (const prijs of prijzen) {
    test('ongeldige prijs ' + JSON.stringify(prijs), () => {
      assert.throws(() => berekenWand('1', '1', [], prijs), melding);
    });
  }
}
