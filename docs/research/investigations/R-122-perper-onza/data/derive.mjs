// R-122: the arithmetic behind REPORT.md. Run: node derive.mjs
const COCCIO = 317.368 / (12 * 480); // g; Sicilian pound of 12 ounces of 480 cocci (Liganda ITSZ)
const ACINO = 320.759 / (12 * 600); // g; Neapolitan pound of 12 ounces of 600 acini (Liganda ITSZ)
const GRAIN = 0.06479891; // g
const r = (x, d = 2) => Number(x.toFixed(d));

const OZ_STERLINI = (10 + 3 / 20) / 12; // 10 ounces 3 sterlini, at 20 sterlini to the ounce
const scudo = 496 * COCCIO; // 31 trappesi of 16 cocci
const onza = (2 * 480 + 17 * 16 + 8) * COCCIO; // 2 ounces, 17 trappesi, 8 cocci

console.table({
	'onza, gross (1,240 cocci)': r(onza, 3),
	'onza, 2.5 scudi (check)': r(2.5 * scudo, 3),
	'A. ordinance, 10 oz 3 sterlini': r(onza * OZ_STERLINI, 3),
	'B. same weight, Liganda 10 1/4 deniers': r((onza * 10.25) / 12, 3),
	'C. Kelly vol. 1, 877 3/4 grains': r(877.75 * GRAIN, 3),
	'D. Kelly vol. 2 assay, 2.5 x 348.2 grains': r(2.5 * 348.2 * GRAIN, 3),
	'E. coin of 1793, 68.32 g at 833': r(68.32 * 0.833, 3),
	'F. Naples piastre of 1784, 612 3/4 acini at 10/12, x 2.5': r((612.75 * ACINO * 10 * 2.5) / 12, 3),
	'G. 12.75 lire of 4.5 g': r(12.75 * 4.5, 3)
});
// Liganda prints 20,639.02 mg a ducat (1.2 ducats to the scudo).
console.table({
	'scudo at 10 1/4 deniers, per ducat': r((scudo * 10.25) / 12 / 1.2, 5),
	'scudo at 21 3/4 carats (the gold fineness), per ducat': r((scudo * 21.75) / 24 / 1.2, 5)
});

// Perper per US dollar: the app's krone (Clio Infra, via history.json at a2b9f663).
const KRONE = { 1906: 4.9205, 1914: 4.9292, 1915: 7.6, 1916: 7.7891, 1917: 8.6363 };
console.table({ 'paper 1916': 2 * KRONE[1916], 'paper 1917': 2 * KRONE[1917] });
// Late 1915: 30 and 31.5 paper perpera for a napoleon of 20 francs, 5.806452 g of gold fine.
const napoleon = ((20 * 0.2903226) / 31.1034768) * 20.671835;
console.table({ napoleon_usd: r(napoleon, 4), low: r(30 / napoleon), high: r(31.5 / napoleon) });
