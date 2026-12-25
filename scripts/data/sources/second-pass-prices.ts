/**
 * A second search for prices the first pass left open (R-007, R-020; 2026-12-24). Every figure was read
 * from the page image, except the Colombian ones, which are in the text of the bank's own PDF.
 * How each was checked: docs/research/m0-data-sources.md, "A second search for prices".
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, doc, read, type Citation } from '../cite.js';
import { CUBA_NOTES } from './cuba-notes.js';
import type { YearbookCpi } from './un-yearbooks.js';

type Points = Map<number, { value: number; source: string; tier: Tier; note?: string }>;

/**
 * Siam's official yearbooks. The general index is for 18 foods supplied to an institution in Bangkok that fed
 * 500 people, weighted by what it used: 100 in 1915–16, 186, 235 and 128 in 1918–19 to 1920–21 (yearbook of
 * B.E. 2464, p. 294). Years run from April to March. No text layer: read by eye.
 */
const SIAM = 'Department of Commerce and Statistics, Statistical Year Book of the Kingdom of Siam';
export const SIAM_FOOD: Citation = read(
	`${SIAM}, B.E. 2464 (1921–22), table 9, p. 294`,
	'https://seadelt.net/Asset/Source/Document_ID-347_No-01.pdf#page=269',
	['General Index Number', '186', '235', '128']
);
/** White rice, customs values: 8.21 ticals a picul in 1912–13 and 6.50 in 1913–14; white broken rice 5.72 and 4.36. */
export const SIAM_RICE_EXPORTS: Citation = read(
	`${SIAM}, B.E. 2465 (1922–23), chapter IV (amounts, values and average values of rice exports), p. 166`,
	'https://seadelt.net/Asset/Source/Document_ID-348_No-01.pdf#page=173',
	['1912-13', '8.21', '1913-14', '6.50']
);

/**
 * Garden, Siam No. 1 rice in London: 34.75 gold francs a quintal in 1930 and 21.94 in 1931, down 37% (derived). The baht
 * stood on gold until May 1932, so that is its fall in bahts too. Ours, from rice and cloth, falls 42%.
 */
export const SIAM_RICE_1931: Citation = book('lon-yearbook-1932-33', 71, [
	'Garden, Siam',
	'34.75',
	'21.94'
]);

/**
 * Venezuela's GDP of 1920 and 1921, in millions of bolívares of the year (1,532 and 1,179) and of 1984 (9,475 and
 * 9,222): prices down 20.9% (derived). To 1949 the author divides by a price index of his own, for a basket of foods,
 * drink and goods (De Corso 2011, Observatorio de la Economía Latinoamericana). Clio Infra's fall 25%.
 */
export const VENEZUELA_1921: Citation = book('decorso-2018', 37, [
	'1.532',
	'9.475',
	'1.179',
	'9.222'
]);

/**
 * East Germany's state cut the prices of its free shops (the HO) again and again: 1,214.5 in January 1950 and 665.4 in
 * January 1951, with 1938 as 100, and more cuts that year. Its own yearbook for 1957 (p. 216) has a worker's
 * household of four paying 632.54 marks a month in 1950 and 499.17 in 1951, down 21.1% (derived), as here.
 */
export const EAST_GERMANY_1951: Citation = book('destatis-yb-1953', 579, [
	'Handelsorganisations (HO)-Preise',
	'665,4'
]);

const GRECO =
	'GRECO, Banco de la República (1999), El desempeño macroeconómico colombiano: series estadísticas (1905–1997), Borradores de Economía 121';
const GRECO_URL = 'https://www.banrep.gov.co/sites/default/files/publicaciones/pdfs/borra121.pdf';
/** Food in Bogotá (Pardo) and in Medellín (López) in 1920 and 1921: down 19% and 26%. */
export const COLOMBIA_1921: Citation = read(`${GRECO}, annex 1a, p. 60`, `${GRECO_URL}#page=60`, [
	'322,90',
	'-19,13',
	'-25,74'
]);
/** Building materials, 1924–38, a different index from the food prices used here: down 21.68% in 1930. */
export const COLOMBIA_1930: Citation = read(
	`${GRECO}, “Precios y tasa de cambio”, p. 48`,
	`${GRECO_URL}#page=48`,
	'-21,68'
);

/**
 * Bulgaria in 1952: state retail prices, 1952 = 100, 93.2 in 1953. The UN's yearbooks, used from 1953,
 * print the same index on 1953 = 100 (89, 84 and 77 for 1954–56 against 88.6, 83.5 and 76.8 here).
 */
export const BULGARIA_1952: YearbookCpi = {
	area: 'BG',
	source: 'nsi-bg-1956',
	where: 'table 15, p. 77 (state retail prices, 1952 = 100)',
	values: { 1952: 100, 1953: 93.2 },
	tier: () => 'C',
	scope: () =>
		'Official prices, in new leva. The currency was reformed on 11 May 1952, and for some goods the average covers only the months after it.'
};

/**
 * Bulgaria 1947–52, consumer prices, 1924 = 100: measured on the chart in Simeonova-Ganeva, Ivanov and Ganev (2023),
 * p. 248, fig. 2, where 1,000 is 112 pixels high. The line is dashed: 1947 and 1949 fall in gaps and are read between
 * the dashes either side. About 10 either way.
 */
const BULGARIA_CHART: Record<number, number> = {
	1947: 424,
	1948: 465,
	1949: 484,
	1950: 592,
	1951: 720,
	1952: 740
};

/**
 * Fill 1948–51 between 1947 and 1952, which stay as they are (R-020, 2026-12-24). The chart has prices rise 1.75
 * times from 1947 to 1952 and the join (CPI_JOINS) 2.0 times, so each of its steps is stretched in proportion.
 */
export function bulgaria1948(base: Points) {
	const c = (y: number) => Math.log(BULGARIA_CHART[y]! / BULGARIA_CHART[1947]!);
	const [a, b] = [base.get(1947)!.value, base.get(1952)!.value];
	for (let y = 1948; y <= 1951; y++)
		base.set(y, {
			value: a * Math.exp((c(y) / c(1952)) * Math.log(b / a)),
			source: 'simeonova-2023',
			tier: 'D',
			note: 'Measured on a published chart that prints no figures, and fitted between 1947 and 1952, whose rise is taken from the state-shop prices of 80 goods. Most of the rise fell in 1950 and 1951.'
		});
}

/**
 * Greece, 1914 = 100: Mitrofanis's general price index (unpublished, 2002), printed in Dertilis's History of
 * the Greek State, annex, table 6.1, pp. 1202–1208. Clio Infra's figures for these years are the GDP deflator
 * of Kostelenos and Petmezas (the same book's tables 4.1 and 4.1α give its yearly changes for 1900–04): it
 * leaps 18% in 1901 and falls 26% in 1902, which this index doesn't show (100 and 99).
 */
export const GREECE_FROM = 1833;
export const GREECE: number[] = [
	...[61, 67, 61, 53, 59, 62, 62, 66, 63, 61, 60, 57, 60, 57, 60, 62, 62, 62, 62, 64, 64, 71, 71],
	...[73, 71, 66, 72, 75, 68, 69, 80, 81, 77, 82, 82, 81, 74, 81, 88, 79, 84, 85, 87, 81, 89, 91],
	...[87, 83, 80, 85],
	...[84, 79, 77, 83, 86, 89, 86, 86, 97, 98, 98, 95, 102, 95, 97, 97, 96, 99, 100, 99, 99, 89, 90],
	...[90, 91, 90, 93],
	...[89, 96, 95, 104]
];

/** Greece before 1914, in place of Clio Infra's deflator; joined at 1914. */
export function greeceBefore1914(base: Points): void {
	const y1914 = base.get(1914)!.value;
	GREECE.forEach((index, i) =>
		base.set(GREECE_FROM + i, {
			value: (y1914 * index) / 100,
			source: 'dertilis-mitrofanis',
			tier: 'C',
			note: 'A general price index by Mitrofanis, 1914 = 100, joined at 1914. It is printed without its method. Clio Infra’s figures, a deflator for the whole economy, are up to a third lower before 1860 and leap in 1901.'
		})
	);
}

/**
 * Food in Cuba, 1903–1957, 1883–86 = 100: Zanetti and García Álvarez's index (1976, p. 433), as Santamaría prints it on
 * his own base (read from the page images). Clio Infra's Cuban rates come from it: they repeat its changes to a point in
 * 1904–34 and 1937–57. The table has 1935 and 1936 too, so the two runs are one. Its authors don't say how it was made
 * (Santamaría, p. 341).
 *
 * Its fall in 1932 is 22.5%. Cuba's own customs figures, as the Canadian Trade Commissioner in Havana gives them, bear it out (all
 * derived, before duty): dried cod 13.76 cents a kilo in 1931, 9.44 in 1932 (−31%) and 9.17 in 1933 (Norway's alone −29%); onions
 * $33.84 a tonne and $25.97 (−23%). Home-grown potatoes, meat, milk and fish were getting cheaper too (docs/research/m0-data-sources.md).
 */
export const CUBA_COD_1932: Citation = doc('cij-1934-1', [
	'dried codfish and dried hake during the last three calendar years',
	'Total 8,233,062 1,132,523 5,556,442 524,797 4,490,413 411,888'
]);
const CUBA_ONIONS_1932: Citation = doc('cij-1933-2', [
	'year 1932 amounted to 7,558 tons valued at $196,295',
	'During 1931, 7,750 tons valued at $262,288 were imported'
]);
const CUBA_FOOD = [
	72.4, 76.7, 79.3, 81.2, 80.9, 85.2, 85.5, 80.1, 79.3, 78.5, 81.9, 82.5, 80.8, 84.8, 92.6, 108.5,
	110.8, 120.2, 119.5, 101.4, 104.2, 105.7, 104.6, 104.9, 102.4, 98.8, 99.3, 96.2, 90.3, 70.0, 60.2,
	75.0, 75.0, 75.4, 76.3, 76.7, 76.8, 78.9, 85.7, 113.5, 129.4, 147.5, 166.7, 182.6, 213.4, 232.8,
	202.0, 196.5, 217.1, 217.1, 212.5, 200.8, 196.0, 194.7, 207.3
];
const SANTAMARIA = book('santamaria-2000', 376, 'Zanetti y García Álvarez (1976), p. 433');
export const CUBA_PRICES: { year: Year; value: number; tier: Tier; note: string }[] = CUBA_FOOD.map(
	(value, i) => {
		const year = 1903 + i;
		return {
			year,
			value,
			tier: 'C',
			note: `Food prices only. The authors of the index don’t say how they made it. No source links these prices to later ones, so they can only be compared with each other.${year === 1932 ? ' Cuba’s import figures bear out the fall: a kilo of dried cod cost 31% less than in 1931, and onions 23% less (derived).' : ''} ${citeText(SANTAMARIA)}`
		};
	}
);

/**
 * Colombia's paper peso, 1886–1905: Pardo's index of some goods' prices, 1896 = 100 (Meisel, appendix 2, read from the
 * page image). The coin's prices are Colombia's own (CO; colombia-coin.ts). From 1899 to 1905 these rise 59 times,
 * the dollar 23 times, and a farm labourer's wage in the same paper 28 times (his index 2; all derived).
 */
export const CO_PAPER = 'CO-PAP';
const PARDO = [
	65.58, 72.73, 57.14, 73.38, 70.78, 70.13, 70.13, 74.68, 83.12, 87.66, 100, 107.79, 103.25, 101.3,
	139.61, 400, 1672, 4491.56, 5126.62, 6020.13
];
const MEISEL = book('meisel-1994', 185, 'índice de precios de algunos artículos');
export const CO_PAPER_PRICES: { year: Year; value: number; tier: Tier; note: string }[] = PARDO.map(
	(value, i) => ({
		year: 1886 + i,
		value,
		tier: i < 14 ? 'C' : 'D',
		note: `Prices of some goods, in paper pesos: Alberto Pardo’s index.${i < 14 ? '' : ' Over the war years it rises about twice as much as a farm labourer’s wage in the same paper.'} ${citeText(MEISEL)}`
	})
);

/**
 * Cuba, 1872–1897 (R-160): Santamaría's own general index of 32 goods and housing, 1883–86 = 100, read from the page image.
 * He gives it in gold pesos: "Expresamos los precios en pesos oro, pues es una moneda estable" (p. 349). The app's peso of
 * 1872–92 is the Banco Español's notes, which retailers sold in (Roldán, p. 138), so those years are multiplied by what a
 * gold peso cost in notes, as in the rates (cuba-notes.ts; derived). From 1893 the peso is gold in both.
 *
 * Not joined to the food index from 1903, though he prints both on one base: US money was official in 1899–1914, and he
 * doesn't say in which money he compared them in 1914 (p. 348).
 */
const CUBA_GOLD = [
	132.6, 130.1, 131.2, 128.3, 125.8, 121.2, 121.5, 112.6, 112.7, 106.9, 104.2, 106.4, 103.6, 95.6,
	94.5, 92.7, 88.9, 88.4, 92.0, 86.1, 86.9, 89.2, 86.8, 79.4, 83.0, 85.3
];
const CUBA_GENERAL = book('santamaria-2000', 374, ['general (1872-1897)', '132,6']);
export const CUBA_PRICES_BEFORE_1898: { year: Year; value: number; tier: Tier; note: string }[] =
	CUBA_GOLD.map((gold, i) => {
		const year = 1872 + i;
		const notes = CUBA_NOTES[year];
		return {
			year,
			value: gold * (notes ?? 1),
			// The rate's own tier: in 1896–97 the war's notes and silver passed beside gold.
			tier: year >= 1896 ? 'D' : 'C',
			note: `${
				notes
					? `Prices in the Banco Español’s notes: an index in gold pesos, ${gold}, times the ${notes.toFixed(2)} pesos in notes that a gold peso cost (derived).`
					: 'Prices in gold pesos, the notes having been withdrawn. Shops sold for silver, which passed below gold.'
			} From what institutions and wholesalers paid, for 32 goods. Nothing joins these prices to those from 1903. ${citeText(CUBA_GENERAL)}`
		};
	});

export const SECOND_PASS_CITES: { label: string; cite: Citation }[] = [
	{
		label: 'CPI GR 1833–1913 (Mitrofanis)',
		cite: read(
			'Δερτιλής, Γ. Β., Ιστορία του ελληνικού κράτους 1830–1920, quantitative annex, table 6.1, pp. 1202–1210',
			'https://web.archive.org/web/20150510155305/http://www.cup.gr/Files/files/DERTILIS_ParartimaPosotikwnStoixeiwn.pdf#page=75',
			['ΣΥΝΟΛΙΚΑ ΝΟΜΙΣΜΑΤΙΚΑ ΚΑΙ ΔΗΜΟΣΙΟΝΟΜΙΚΑ ΜΕΓΕΘΗ', 'Γενικός δείκτης τιμών']
		)
	},
	{ label: 'CPI CU 1903–1957 (Santamaría)', cite: SANTAMARIA },
	{ label: 'CPI CU 1932 (onions)', cite: CUBA_ONIONS_1932 },
	{
		label: 'CPI CU 1903–1957 (how it was made)',
		cite: book('santamaria-2000', 341, 'los autores no detallan cómo fue')
	},
	{ label: 'CPI CU 1872–1897 (Santamaría)', cite: CUBA_GENERAL },
	{
		label: 'CPI CU 1872–1897 (in gold pesos)',
		cite: book('santamaria-2000', 349, 'Expresamos los precios en pesos oro')
	},
	{
		label: 'CPI CU 1872–1892 (retail in notes)',
		cite: book('roldan-2004', 138, 'sacciones al menudeo se realizaban en esa especie')
	},
	{ label: 'CPI CO-PAP 1886–1905 (Meisel)', cite: MEISEL },
	{ label: 'CPI BG 1948–51 (chart)', cite: book('csii-2023', 248, 'M0 and inflation, 1924=100') },
	{
		label: 'CPI BG 1952 (statistical yearbook 1956)',
		cite: read(
			'Централно статистическо управление, Статистически годишник на Народна република България 1956, table 15, p. 77',
			'https://www.nsi.bg/file/17457/God1956.pdf#page=89',
			['Индекс на държавните цени на дребно', 'средногодишни цени']
		)
	}
];
