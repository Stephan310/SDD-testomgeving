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

function exactDecimaal(waarde, schaal) {
  const decimalen = String(schaal).length - 1;
  const fractie = String(waarde % schaal).padStart(decimalen, '0').replace(/0+$/, '');
  return String(waarde / schaal) + ',' + fractie.padEnd(2, '0');
}

function berekenGrondslag(lengte, hoogte, openingen, prijsPerM2) {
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

  let totaleAftrek = 0n;
  const regels = oppervlakken.map(m2 => {
    const wordtAfgetrokken = 2n * m2 >= schaal;
    const aftrek = wordtAfgetrokken ? m2 : 0n;
    totaleAftrek += aftrek;
    return { m2, wordtAfgetrokken, aftrek };
  });
  const netto = bruto - totaleAftrek;
  const resultaat = {
    nettoM2: tweeDecimalen(netto, schaal),
    kostenEUR: tweeDecimalen(netto * prijs.waarde, schaal * prijs.schaal),
  };
  return { bruto, regels, totaleAftrek, netto, prijs, schaal, resultaat };
}

function berekenWand(lengte, hoogte, openingen, prijsPerM2) {
  return berekenGrondslag(lengte, hoogte, openingen, prijsPerM2).resultaat;
}

function berekenWandUitgebreid(lengte, hoogte, openingen, prijsPerM2) {
  const { bruto, regels, totaleAftrek, netto, prijs, schaal, resultaat } =
    berekenGrondslag(lengte, hoogte, openingen, prijsPerM2);

  return {
    brutoM2Exact: exactDecimaal(bruto, schaal),
    brutoM2: tweeDecimalen(bruto, schaal),
    openingen: regels.map(({ m2, wordtAfgetrokken, aftrek }, i) => ({
      nummer: i + 1,
      oppervlakteM2Exact: exactDecimaal(m2, schaal),
      oppervlakteM2: tweeDecimalen(m2, schaal),
      wordtAfgetrokken,
      aftrekM2Exact: exactDecimaal(aftrek, schaal),
      aftrekM2: tweeDecimalen(aftrek, schaal),
    })),
    totaleAftrekM2Exact: exactDecimaal(totaleAftrek, schaal),
    totaleAftrekM2: tweeDecimalen(totaleAftrek, schaal),
    nettoM2Exact: exactDecimaal(netto, schaal),
    nettoM2: resultaat.nettoM2,
    prijsPerM2EUR: tweeDecimalen(prijs.waarde, prijs.schaal),
    kostenEUR: resultaat.kostenEUR,
  };
}

module.exports = { berekenWand, berekenWandUitgebreid };
