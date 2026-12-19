// R-124: turns the rates found into US dollars and grams of silver, with the app's committed rates.
// Run from the repository root: node docs/research/investigations/R-124-vietnam-cash-tenga/data/derive.mjs
import { readFileSync } from 'node:fs';
const { fx } = JSON.parse(readFileSync('static/data/core/history.json', 'utf8'));
/** Units of `id` per US dollar in `year`; the app's XAG is in troy ounces. */
function perUsd(id, year) {
	const s = fx[id];
	const v = s.values?.[year - s.start];
	if (v != null) return v;
	const a = s.anchors?.find((x) => x.year === year);
	if (a) return a.value;
	for (const g of s.segments ?? []) {
		const w = g.values?.[year - g.start];
		if (w != null) return w;
	}
	throw new Error(`${id} ${year}: no rate`);
}
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
// L'Avenir du Tonkin, 1 March 1890: 15 places. Paulus (1885), p. 617: 7 places.
const TONKIN_1890 = mean([7.3, 7.5, 7.7, 7.7, 7.7, 7.2, 7.2, 7.5, 7.3, 7, 5, 6.8, 6.7, 6.7, 6.7]);
const TONKIN_1885 = mean([6.1, 6.8, 6.8, 7, 7.1, 6.5, 6.5]);
const QUAN = [
	// year, hub, quan per hub unit, where
	[1839, 'XAG', 5 / (37.75 / 31.1034768), 'Hue, 5 to the luong of 37.75 g, taken as fine'],
	[1863, 'MXP', 5, 'Cochinchina, Treasury before July'],
	[1863, 'X-FRR', 1, 'Cochinchina, Treasury from 1 July'],
	[1868, 'X-FRR', 1, 'Cochinchina, Treasury'],
	[1873, 'MXP', 6.5, 'Binh Thuan, 6 to 7'],
	[1879, 'MXP', 7, 'Saigon, 6.5 to 7.5'],
	[1885, 'MXP', TONKIN_1885, 'Tonkin, 7 places'],
	[1890, 'X-ICP', TONKIN_1890, 'Tonkin, 15 places, March'],
	[1894, 'X-ICP', 8, 'Tonkin, 7 to 8; Hanoi 8.2 to 8.4 in August'],
	[1898, 'X-ICP', 6, 'Hanoi'],
	[1904, 'X-ICP', 4.9, 'Thai Binh, July and August'],
	[1933, 'X-ICP', 7, 'Annam'],
	[1934, 'X-ICP', 6.5, 'Annam, ordinance'],
];
const TENGA = [
	// khanate, year, hub, kopeks
	['Bukhara', 1841, 'X-RUA', 100 * (14.35 / 21)],
	['Bukhara', 1873, 'X-RUE', 20],
	['Bukhara', 1894, 'X-RUE', 16],
	['Bukhara', 1895, 'X-RUE', 14.5],
	['Bukhara', 1899, 'X-RUE', 15],
	['Bukhara', 1901, 'X-RUE', 15],
	['Bukhara', 1913, 'X-RUE', 15],
	['Khiva', 1840, 'X-RUA', 100 * (16 / 28)],
	['Khiva', 1908, 'X-RUE', 20],
	['Kokand', 1866, 'X-RUE', 20],
	['Kokand', 1874, 'X-RUE', 20],
];
const f = (x, n = 4) => x.toFixed(n);
const silver = (usd, y) => {
	try {
		return f(usd * perUsd('XAG', y) * 31.1034768, 2);
	} catch {
		return '-';
	}
};
console.log('quan: year | per USD | USD each | g of silver');
for (const [y, hub, r, w] of QUAN) {
	const q = r * perUsd(hub, y);
	console.log(y, hub, r, '|', f(q), '|', f(1 / q), '|', silver(1 / q, y), '|', w);
}
console.log('tenga: khanate year | per rouble | per USD | USD each | pence | g of silver');
for (const [k, y, hub, kop] of TENGA) {
	const per = 100 / kop;
	const q = per * perUsd(hub, y);
	console.log(k, y, hub, f(kop, 2), '|', f(per), '|', f(q), '|', f(1 / q), '|', f((240 * perUsd('GBP', y)) / q, 2), '|', silver(1 / q, y));
}
