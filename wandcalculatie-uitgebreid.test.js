'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { berekenWand, berekenWandUitgebreid } = require('./wandcalculatie');

function regel(nummer, oppervlakteM2Exact, oppervlakteM2, wordtAfgetrokken, aftrekM2Exact, aftrekM2) {
  return { nummer, oppervlakteM2Exact, oppervlakteM2, wordtAfgetrokken, aftrekM2Exact, aftrekM2 };
}

// Per oppervlakte staan de exacte waarde en de presentatie naast elkaar.
function controleer(naam, invoer, bruto, openingen, aftrek, netto, prijsPerM2EUR, kostenEUR) {
  test(naam, () => {
    Object.freeze(invoer[2]);
    assert.deepEqual(berekenWandUitgebreid(...invoer), {
      brutoM2Exact: bruto[0], brutoM2: bruto[1],
      openingen,
      totaleAftrekM2Exact: aftrek[0], totaleAftrekM2: aftrek[1],
      nettoM2Exact: netto[0], nettoM2: netto[1],
      prijsPerM2EUR, kostenEUR,
    });
    assert.deepEqual(berekenWand(...invoer), { nettoM2: netto[1], kostenEUR });
  });
}

const nul = ['0,00', '0,00'];
const een = ['1,00', '1,00'];
const dertig = ['30,00', '30,00'];

controleer('praktijkvoorbeeld', ['10,00', '3,00', ['0,40', '0,50', '2,00'], '12,50'], dertig, [
  regel(1, '0,40', '0,40', false, '0,00', '0,00'),
  regel(2, '0,50', '0,50', true, '0,50', '0,50'),
  regel(3, '2,00', '2,00', true, '2,00', '2,00'),
], ['2,50', '2,50'], ['27,50', '27,50'], '12,50', '343,75');

controleer('lege lijst', ['10', '3', [], '12,50'], dertig, [], nul, dertig, '12,50', '375,00');

controleer('kleine openingen afzonderlijk', ['1', '1', ['0,30', '0,40'], '12,50'], een, [
  regel(1, '0,30', '0,30', false, '0,00', '0,00'),
  regel(2, '0,40', '0,40', false, '0,00', '0,00'),
], nul, een, '12,50', '12,50');

controleer('identieke openingen en volledige aftrek', ['1', '1', ['0,50', '0,50'], '12,50'], een, [
  regel(1, '0,50', '0,50', true, '0,50', '0,50'),
  regel(2, '0,50', '0,50', true, '0,50', '0,50'),
], een, nul, '12,50', '0,00');

controleer('zelfde presentatie, ander besluit', ['2', '1', ['0,499', '0.500'], '12.5'], ['2,00', '2,00'], [
  regel(1, '0,499', '0,50', false, '0,00', '0,00'),
  regel(2, '0,50', '0,50', true, '0,50', '0,50'),
], ['0,50', '0,50'], ['1,50', '1,50'], '12,50', '18,75');

controleer('optelverschil', ['10', '3', ['0,504', '0,504'], '12,50'], dertig, [
  regel(1, '0,504', '0,50', true, '0,504', '0,50'),
  regel(2, '0,504', '0,50', true, '0,504', '0,50'),
], ['1,008', '1,01'], ['28,992', '28,99'], '12,50', '362,40');

controleer('kosten op exacte grondslag', ['10', '3', ['0,504'], '12,50'], dertig, [
  regel(1, '0,504', '0,50', true, '0,504', '0,50'),
], ['0,504', '0,50'], ['29,496', '29,50'], '12,50', '368,70');

controleer('beide eindwaarden half omhoog', ['2,50', '2.53', [], '85'],
  ['6,325', '6,33'], [], nul, ['6,325', '6,33'], '85,00', '537,63');

controleer('vlak onder de grens', ['1', '1', ['0,49999999999999999999'], '85'], een, [
  regel(1, '0,49999999999999999999', '0,50', false, '0,00', '0,00'),
], nul, een, '85,00', '85,00');

controleer('vlak boven de grens', ['1', '1', ['0.50000000000000000001'], '85'], een, [
  regel(1, '0,50000000000000000001', '0,50', true, '0,50000000000000000001', '0,50'),
], ['0,50000000000000000001', '0,50'], ['0,49999999999999999999', '0,50'], '85,00', '42,50');

controleer('precies passend in aflopende volgorde', ['5', '2', ['9,60', '0,40'], '85'], ['10,00', '10,00'], [
  regel(1, '9,60', '9,60', true, '9,60', '9,60'),
  regel(2, '0,40', '0,40', false, '0,00', '0,00'),
], ['9,60', '9,60'], ['0,40', '0,40'], '85,00', '34,00');

controleer('eindnullen en gehele invoer', ['5', '1', ['2', '1,234500'], '1'], ['5,00', '5,00'], [
  regel(1, '2,00', '2,00', true, '2,00', '2,00'),
  regel(2, '1,2345', '1,23', true, '1,2345', '1,23'),
], ['3,2345', '3,23'], ['1,7655', '1,77'], '1,00', '1,77');

controleer('decimale wandmaten', ['3,33', '2,77', [], '85'],
  ['9,2241', '9,22'], [], nul, ['9,2241', '9,22'], '85,00', '784,05');
controleer('halve cent', ['1.001', '1', [], '85'],
  ['1,001', '1,00'], [], nul, ['1,001', '1,00'], '85,00', '85,09');
controleer('minimumprijs', ['1', '1', [], '0.01'], een, [], nul, een, '0,01', '0,01');

for (const [naam, invoer, fout, message] of [
  ['fysieke ruimte', ['5', '2', ['9,80', '0,40'], '12,50'], RangeError,
    'De openingen zijn samen groter dan het bruto wandoppervlak.'],
  ['opening nul', ['2', '2', ['1', '0'], '12,50'], RangeError, 'Opening 2 moet groter dan nul zijn.'],
  ['prijs ontbreekt', ['1', '1', ['1']], TypeError, 'Prijs per m² is verplicht.'],
  ['prijs met eindnul', ['1', '1', ['1'], '12,500'], RangeError, 'Prijs per m² mag maximaal twee decimalen hebben.'],
  ['negatieve lengte', ['-1', '1', [], '12,50'], RangeError, 'Lengte moet groter dan nul zijn.'],
  ['lijst ontbreekt', ['1', '1', undefined, '12,50'], TypeError, 'Openingen moeten een lijst zijn.'],
  ['exponent', ['1', '1', ['0,2', '1e0'], '12,50'], TypeError,
    'Opening 2 vereist decimale tekst zonder duizendtalscheiding.'],
  ['prijs nul', ['1', '1', [], '0'], RangeError, 'Prijs per m² moet groter dan nul zijn.'],
  ['prijs heeft voorrang', ['0', '0', null, 12], TypeError,
    'Prijs per m² vereist decimale tekst zonder duizendtalscheiding.'],
]) {
  test('gelijke fout voor ' + naam, () => {
    for (const bereken of [berekenWand, berekenWandUitgebreid]) {
      assert.throws(() => bereken(...invoer), { name: fout.name, message });
    }
  });
}
