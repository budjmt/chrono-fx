// R-131: the arithmetic behind REPORT.md. Run: node derive.mjs (prints only)
const ACINO = 320.759 / 7200; // g; Neapolitan pound of 12 ounces of 600 acini (Liganda ITSZ)
const GRAIN = 0.06479891; // g
const OZT = 31.1034768; // g
const APP = 18.5; // g a ducat in the app, 1759-1817
const r = (x, d = 3) => Number(x.toFixed(d));

// Standards: acini of the coin, carlini, fineness in twelfths.
const standards = [
	['1749, piastre, Liganda', 575, 12, 11],
	['1784, piastre of 612 3/4 acini (Liganda)', 612.75, 12, 10],
	['1784, ducat of 25 trappesi 10 5/8 acini (Carboneri)', 510.625, 10, 10],
	['1784, if 612 1/4 acini (as Carboneri is transcribed)', 612.25, 12, 10],
	['1794, piastre of 618 acini (Liganda)', 618, 12, 10],
	['1818, ducat of 515 acini (Kelly)', 515, 10, 10]
];
console.log('Standards: g of fine silver a ducat');
for (const [name, acini, carlini, fine] of standards) {
	const g = ((acini * ACINO * fine) / 12 / carlini) * 10;
	console.log(name.padEnd(56), r(g, 5), `${r((g / APP - 1) * 100, 2)}% above the app`);
}

// Kelly 1821, vol. 2, p. 165: worse than sterling (oz, dwt), weight (dwt, gr), printed pure grains, carlini.
const assays = [
	['Ducat, old', 0, 4, 14, 0, 305.2, 10],
	['12 carlini (before 1784)', 0, 7, 16, 7, 350.3, 12],
	['Ducat, new', 1, 0, 14, 15, 295.4, 10],
	['12 carlini of 1791', 1, 0, 17, 15, 356, 12],
	['12 carlini of 1796', 1, 2, 17, 16.75, 353.9, 12],
	['12 carlini of 1799 (Republic)', 1, 2, 17, 16.75, 353.9, 12],
	['12 carlini of 1805', 1, 2, 17, 18.25, 355.2, 12],
	['10 carlini (1818)', 1, 2, 14, 18, 295.1, 10]
];
console.log('\nAssays: pure grains recomputed, printed; fineness; g of fine silver a ducat');
for (const [name, oz, dwt, w, gr, pure, carlini] of assays) {
	const fineness = (222 - oz * 20 - dwt) / 240;
	const g = ((pure * GRAIN) / carlini) * 10;
	console.log(name.padEnd(32), r((w * 24 + gr) * fineness, 1), pure, r(fineness, 4), r(g), `${r((g / APP - 1) * 100, 2)}%`);
}

console.log('\nUnits per troy ounce of silver: now, 1784-94, 1795-1817');
console.log(r(OZT / APP, 5), r(OZT / ((510.625 * ACINO * 10) / 12), 5), r(OZT / ((515 * ACINO * 10) / 12), 5));
