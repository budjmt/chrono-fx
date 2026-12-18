// R-119: the arithmetic behind the proposed values, from the app's built rates.
// Run from the repository root: node docs/research/investigations/R-119-asia-africa-currencies/data/derive.mjs
import { readFileSync } from 'node:fs';
const { fx } = JSON.parse(readFileSync('static/data/core/history.json', 'utf8'));
// Units per US dollar in one year; XAG is in the app's unit for silver.
const rate = (id, year) => fx[id]?.values?.[year - fx[id].start] ?? null;
const row = (id, year, how, perUsd) =>
	console.log(
		[id, year, how, perUsd?.toPrecision(5) ?? 'no rate', perUsd ? (1 / perUsd).toFixed(4) : ''].join(' | ')
	);
const via = (id, hub, perHub, years) => {
	for (const y of years) {
		const r = rate(hub, y);
		row(id, y, `${perHub.toPrecision(5)} per ${hub}`, r && r * perHub);
	}
};
console.log('currency | year | basis | units per USD | USD per unit');
via('Hyderabad rupee', 'INR', 7 / 6, [1904, 1909, 1931, 1939, 1949, 1950]);
via('Korean yang', 'JPY', 5, [1894, 1895, 1896]);
via('Korean yang (nickel)', 'JPY', (203.5 * 5) / 100, [1905]);
via('Empire won', 'JPY', 1, [1905, 1907, 1909]);
via('Zanzibar ryal', 'INR', 1 / 2.125, [1882, 1896, 1907]);
via('Zanzibar rupee', 'INR', 1, [1908, 1920, 1935]);
via('East African rupee', 'INR', 1, [1906, 1913, 1919, 1920]);
via('Tibetan tangka', 'INR', 3, [1906, 1913, 1919]);
via('Tibetan tangka low', 'INR', 10 / 3, [1925]);
via('Tibetan tangka high', 'INR', 7, [1925]);
// The Menelik talari by its silver: 28.075 g at .835. A troy ounce is 31.1034768 g.
const fine = 28.075 * 0.835;
console.log('talari fine silver, g', fine.toFixed(3));
for (const y of [1894, 1913, 1924, 1930, 1934, 1935]) {
	const oz = rate('XAG', y);
	row('Menelik talari', y, 'silver', oz && oz / (fine / 31.1034768));
}
// The riyal: 10 to the gold sovereign; 23 to the paper pound; 30 US cents; 40 to a sovereign of nearly $11.
row('Saudi riyal', 1928, '10 per gold pound at $4.8665', 10 / 4.8665);
via('Saudi riyal', 'GBP', 23, [1933, 1934]);
row('Saudi riyal', 1943, '30 US cents', 1 / 0.3);
row('Saudi riyal', 1952, '40 per $11', 40 / 11);
