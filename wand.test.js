'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { berekenWand } = require('./wand');

const voorbeelden = [
  ['wand zonder openingen', 10, 3, [], 30, 2550],
  ['wand met een opening', 10, 3, [2], 28, 2380],
  ['opening onder de grens', 10, 3, [0.49], 30, 2550],
  ['opening op de grens', 10, 3, [0.50], 29.5, 2507.5],
  ['verschillende openingen', 10, 3, [0.30, 0.40, 2], 28, 2380],
  ['wand met decimale maten', 3.33, 2.77, [], 9.22, 784.05],
];

for (const [naam, lengte, hoogte, openingen, nettoM2, kostenEUR] of voorbeelden) {
  test(naam, () => {
    assert.deepEqual(berekenWand(lengte, hoogte, openingen), { nettoM2, kostenEUR });
  });
}

test('te grote opening', () => {
  assert.throws(() => berekenWand(10, 3, [31]), /groter dan de wandoppervlakte/);
});

test('negatieve lengte', () => {
  assert.throws(() => berekenWand(-10, 3), /Lengte en hoogte/);
});

test('volledige aftrek', () => {
  assert.deepEqual(berekenWand(2, 2, [1.5, 2.5]), { nettoM2: 0, kostenEUR: 0 });
});

test('ongeldige hoogte', () => {
  for (const hoogte of [0, Infinity, NaN, '3']) {
    assert.throws(() => berekenWand(10, hoogte), /Lengte en hoogte/);
  }
});

test('ongeldige invoer voor openingen', () => {
  assert.throws(() => berekenWand(10, 3, null), /lijst/);
  assert.throws(() => berekenWand(10, 3, [NaN]), /opening/);
});
