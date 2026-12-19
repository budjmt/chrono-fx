// R-132: the arithmetic behind REPORT.md. Run: node derive.mjs (prints only)
const ACINO = 320.759 / 7200; // g; Neapolitan pound of 7,200 acini (Liganda)
const GRAIN = 0.06479891; // g
// Fine silver a ducat (10 carlini), from a coin's acini, its carlini and its ounces of silver in 12.
const fine = (acini, carlini, ounces) => (((acini * ACINO * ounces) / 12) * 10) / carlini;
const standard = fine(570, 12, 10 + 18 / 20);
const rows = [
	['570 acini at 10 oz 18 sterlini (proposed)', standard],
	['570 acini at 11 oz (if 1734 was struck on the old footing)', fine(570, 12, 11)],
	['575 acini at 11 oz (Liganda, 1749)', fine(575, 12, 11)],
	['570 acini at 10 oz (Carboneri as transcribed)', fine(570, 12, 10)],
	['Kelly, 12 carlini before 1784: 350.3 grains pure', ((350.3 * GRAIN) / 12) * 10]
];
for (const [name, g] of rows)
	console.log(name.padEnd(60), g.toFixed(3), `${((g / standard - 1) * 100).toFixed(1)}%`);
console.log('Fineness: standard', ((10 + 18 / 20) / 12).toFixed(4), 'Kelly', (215 / 240).toFixed(4));
console.log('Kelly coin, acini', ((16 * 24 + 7) * GRAIN / ACINO).toFixed(1));
console.log('Against the app: 18 g', `${((standard / 18 - 1) * 100).toFixed(1)}%`, ' 18.5 g', `${((standard / 18.5 - 1) * 100).toFixed(1)}%`);
