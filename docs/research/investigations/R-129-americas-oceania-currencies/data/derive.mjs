// R-129: the arithmetic behind the proposed values, from the app's built rates.
// Run from the repository root: node docs/research/investigations/R-129-americas-oceania-currencies/data/derive.mjs
import { readFileSync } from 'node:fs';
const { fx } = JSON.parse(readFileSync('static/data/core/history.json', 'utf8'));
// Units per US dollar in one year.
const rate = (id, year) => fx[id]?.values?.[year - fx[id].start] ?? null;
const row = (id, when, perHub, hub, year) => {
	const r = rate(hub, year);
	console.log([id, when, `${perHub.toFixed(4)} per ${hub}`, r ? (perHub * r).toPrecision(5) : 'no hub rate'].join(' | '));
};

// The gold onza: 27 g at 875 thousandths (Casarino p. 107), against the sovereign's 7.32238 g fine.
const ONZA = (27 * 0.875) / 7.32238;
console.log('One onza in pounds sterling:', ONZA.toFixed(4));
// Casarino p. 78 (1836-52) and Mulhall p. 71 (1826, 1829, 1839): paper pesos to the onza.
for (const [year, pesos] of [
	[1826, 18], [1829, 108], [1836, 118], [1837, 130], [1838, 180], [1839, 300], [1840, 500], [1844, 200], [1851, 300], [1852, 279.5]
]) {
	row('X-ARC', year, pesos / ONZA, 'GBP', year);
	console.log('    pence to the peso:', ((240 * ONZA) / pesos).toFixed(2));
}
// Pillado: paper pesos to 100 in metal, at 16 pesos fuertes to the onza.
for (const [when, year, pc] of [
	['1826-06', 1826, 133], ['1827 mid', 1827, 330], ['1828 early', 1828, 412], ['1828-09', 1828, 235], ['1829-08', 1829, 488],
	['1837-04', 1837, 800], ['1838-12', 1838, 1041], ['1839-04', 1839, 1412], ['1840-07', 1840, 3023], ['1851-12', 1851, 1764], ['1859-12', 1859, 2000]
]) row('X-ARC', when, (pc * 0.16) / ONZA, 'GBP', year);
for (const year of [1867, 1870, 1875]) row('X-ARC', year, 122.5, 'GBP', year);

for (const year of [1800, 1830]) row('X-NSC', year, 240 / 216, 'GBP', year);
for (const year of [1836, 1850, 1859]) row('X-NSC', year, 1.25, 'GBP', year);
for (const year of [1860, 1865, 1870]) row('X-NSD', year, 5, 'GBP', year);
console.log('Nova Scotia dollars to the Canadian:', (75 / 73).toFixed(5), 'and by the sovereign', (5 / (4 + 13 / 15)).toFixed(5));
for (const year of [1800, 1820]) row('X-PIC', year, 240 / 216, 'GBP', year);
for (const year of [1839, 1850, 1870]) row('X-PIC', year, 1.5, 'GBP', year);
console.log('Canadian dollars to the Island pound:', ((4 + 13 / 15) / 1.5).toFixed(4));
row('X-SRC', 1811, 48, 'GBP', 1811);
for (const [year, per] of [[1816, 1.25], [1821, 1.82], [1826, 3.1]]) row('X-SRC', year, per, 'NLG', year);
console.log('Livres of New France to the livre tournois:', (2 / 1.5).toFixed(4));
for (const [when, cents] of [['1838-11', 80], ['1839-01', 40], ['1839 spring', 37.5], ['1841', 13.5], ['1842', 30]])
	console.log(['X-TXD', when, (100 / cents).toFixed(3), 'per USD'].join(' | '));
