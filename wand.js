'use strict';

const PRIJS_PER_M2 = 85;
const MIN_AFTREK_M2 = 0.5;

function opTweeDecimalen(waarde) {
  return Math.round((waarde + Number.EPSILON) * 100) / 100;
}

function berekenWand(lengte, hoogte, openingen = []) {
  if (!Number.isFinite(lengte) || lengte <= 0 ||
      !Number.isFinite(hoogte) || hoogte <= 0) {
    throw new RangeError('Lengte en hoogte moeten positieve, eindige getallen zijn.');
  }
  if (!Array.isArray(openingen)) {
    throw new TypeError('Openingen moeten als lijst worden opgegeven.');
  }

  let aftrek = 0;
  for (const oppervlakte of new Set(openingen)) {
    if (!Number.isFinite(oppervlakte)) {
      throw new RangeError('Elke opening moet een eindig oppervlak hebben.');
    }
    if (oppervlakte >= MIN_AFTREK_M2) {
      aftrek += oppervlakte;
    }
  }

  const netto = lengte * hoogte - opTweeDecimalen(aftrek);
  if (netto < 0) {
    throw new RangeError('De aftrek is groter dan de wandoppervlakte.');
  }
  const kosten = netto * PRIJS_PER_M2;
  if (!Number.isFinite(kosten * 100)) {
    throw new RangeError('De wand is te groot om de kosten te berekenen.');
  }
  return { nettoM2: opTweeDecimalen(netto), kostenEUR: opTweeDecimalen(kosten) };
}

module.exports = { berekenWand };
