'use strict';

function leesPositiefGetal(tekst, naam) {
  if (typeof tekst !== 'string' || !/^-?[0-9]+([.,][0-9]+)?$/.test(tekst)) {
    throw new TypeError(naam + ' vereist decimale tekst zonder duizendtalscheiding.');
  }
  const [heel, fractie = ''] = tekst.split(/[.,]/);
  const waarde = BigInt(heel + fractie);
  if (waarde <= 0n) {
    throw new RangeError(naam + ' moet groter dan nul zijn.');
  }
  return { waarde, schaal: 10n ** BigInt(fractie.length) };
}

function tweeDecimalen(waarde, schaal) {
  // Alle uitkomsten zijn niet-negatief. Tel een halve eenheid op vóór gehele deling.
  const centen = (waarde * 100n + schaal / 2n) / schaal;
  return String(centen / 100n) + ',' + String(centen % 100n).padStart(2, '0');
}

function berekenWand(lengte, hoogte, openingen, prijsPerM2) {
  if (prijsPerM2 === undefined) {
    throw new TypeError('Prijs per m² is verplicht.');
  }
  if (typeof prijsPerM2 === 'string' && /^-?[0-9]+[.,][0-9]{3,}$/.test(prijsPerM2)) {
    throw new RangeError('Prijs per m² mag maximaal twee decimalen hebben.');
  }
  const prijs = leesPositiefGetal(prijsPerM2, 'Prijs per m²');
  const l = leesPositiefGetal(lengte, 'Lengte');
  const h = leesPositiefGetal(hoogte, 'Hoogte');
  if (!Array.isArray(openingen)) {
    throw new TypeError('Openingen moeten een lijst zijn.');
  }

  const maten = Array.from(openingen, (tekst, i) => leesPositiefGetal(tekst, 'Opening ' + (i + 1)));
  const productschaal = l.schaal * h.schaal;
  // Alle schalen zijn machten van tien, dus elke omrekening is exact.
  const schaal = maten.reduce((max, m) => m.schaal > max ? m.schaal : max, productschaal);
  const bruto = l.waarde * h.waarde * (schaal / productschaal);
  const oppervlakken = maten.map(m => m.waarde * (schaal / m.schaal));
  const totaal = oppervlakken.reduce((som, m2) => som + m2, 0n);
  if (totaal > bruto) {
    throw new RangeError('De openingen zijn samen groter dan het bruto wandoppervlak.');
  }

  let netto = bruto;
  for (const m2 of oppervlakken) {
    if (2n * m2 >= schaal) netto -= m2;
  }
  return {
    nettoM2: tweeDecimalen(netto, schaal),
    kostenEUR: tweeDecimalen(netto * prijs.waarde, schaal * prijs.schaal),
  };
}

module.exports = { berekenWand };
