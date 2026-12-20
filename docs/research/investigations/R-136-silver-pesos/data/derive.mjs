// R-136: every derived figure in REPORT.md. Run: node derive.mjs
const GRAIN = 0.06479891; // the English troy grain, in grams
const MARCO = 230.0465; // the Castilian mark of 4,608 granos, in grams
const GRANO = MARCO / 4608;
const DINERO = 1 / 12; // of the whole; 24 grains to the dinero
const show = (label, value, digits = 3) => console.log(label.padEnd(62), value.toFixed(digits));

const PESO = (542 + 2 / 17) * GRANO;
const GOOD = 10 * DINERO + (20 / 24) * DINERO;
const EIGHT = 8 * DINERO;
show('The peso of the Spanish ordinance: weight, g', PESO);
show('  10 dineros 20 granos: fineness', GOOD, 5);
show('  fine silver, g', PESO * GOOD);
show('The same weight at 8 dineros (the feble): fine silver, g', PESO * EIGHT);

console.log('\nColombia and New Granada');
show('8 reales of 68 granos at 8 dineros (1826): fine silver, g', 8 * 68 * GRANO * EIGHT);
show('A peso of a tenth of the mark at 8 dineros (1839), g', (MARCO / 10) * EIGHT);

console.log('\nEckfeldt and Du Bois, assays: fine silver, g');
for (const [label, grains, fine] of [
	['Colombia 1819-21', 363, 0.73],
	['Colombia 1835-36', 417, 0.91],
	['New Granada 1839', 356, 0.68],
	['Central America 1824-36', 415, 0.896],
	['Peru, Lima 1822-35', 416, 0.901],
	['North Peru 1837-38', 415, 0.904],
	['Peru, Lima 1841', 415, 0.899]
])
	show(label, grains * GRAIN * fine);
show('Central America 1840-42, at 415 grains and 887', 415 * GRAIN * 0.887);
show('Central America 1847, at 415 grains and 850 (820 to 880)', 415 * GRAIN * 0.85);

console.log('\nPeru');
show('0.8 of the sol of 25 g at 0.9: fine silver, g', 0.8 * 25 * 0.9);
show('The peso of 475 granos at 0.9 (1857): fine silver, g', 475 * GRANO * 0.9);
for (const d of [48, 46, 42, 37, 36.5]) show(`Pesos to the pound at ${d} pence`, 240 / d);
show('36.5 pence as a share of 48', 36.5 / 48);
show('The feble as a share of the good peso, by silver', EIGHT / GOOD);

console.log('\nCuraçao, at 24.44 g to the Spanish dollar: fine silver, g');
for (const reaal of [11, 12, 15]) show(`Peso of 8 reaal, ${reaal} reaal to the dollar`, (24.44 * 8) / reaal);
show('Guilders to the peso of 8 reaal: 15 reaal to f2.50', (8 / 15) * 2.5);
show('Guilders to the peso of 48 stuivers: f0.025 a stuiver', 48 * 0.025);
show('Guilders to the peso at 3 1/3 reaal to the guilder', 8 / (10 / 3));
