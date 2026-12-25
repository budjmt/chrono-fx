/**
 * Clio Infra's yearly rates that stand in the wrong year (R-156), and Australia's prices, 1850–1921.
 *
 * Each run was compared with an index measured apart from it, at a lag of -1, 0 and +1 years. The rates of these
 * runs fit it one year away and not in their own year (correlations of the yearly changes, own year → moved):
 * - Nicaragua 1948–61, a year late: −0.45 → 0.95 (Managua, UN: food only to 1954, nothing for 1955).
 * - Northern Rhodesia (Zambia) 1943–59, a year early: −0.19 → 0.88 (UN).
 * - Mauritius 1946–57, a year early: 0.32 → 0.98 (UN).
 * - Dominican Republic 1943–48, a year late: 0.78 → 0.90 (Santo Domingo, UN). Its 25% for 1944 is
 *   the UN's rise from 51 in 1942 to 63 in 1943.
 * - Ireland 1922–50, a year early: 0.11 → 0.99 (the League of Nations, 1922–31). The rates are July on July. Only its
 *   first, a fall of 2.8% "in 1922", was used, for the prices of 1921. It is 1923's, so 1921 has no source.
 * - United Kingdom 1500–1660, a harvest year named by the year it starts in (R-158). These rates are those of
 *   Allen's London index (equal to 11 decimals), whose prices to 1702 are Rogers's. Rogers dates a price by "the calendar year of the
 *   beginning of the account year" (Clark), Michaelmas to Michaelmas, so nine of its twelve months are the next
 *   year's. The BIS index from 1661 is Schumpeter's and Gilboy's, whose year 1660/1 (109) the BIS calls 1661 and
 *   1661/2 (113) 1662, and Clark's goods, used to 1499, are dated by the later year too. Unmoved, the dear year 1661/2
 *   counted twice: 17.0% in 1661 and 3.7% in 1662. Clio Infra's rates for 1662 on aren't moved: none is used before
 *   1771, by when both are calendar years (0.97 in the same year over 1770–1820).
 *
 * Checked and left: Chile 1928–39 (rates of December on December, not used here), and Ecuador, whose rates fit
 * no lag to 1959 (CLIO_REPLACED in stale-cpi.ts).
 *
 * Australia 1912–21 is a year or so late in Clio Infra, which seems to name fiscal years by the year they end in
 * (0.37 → 0.71). The Bureau of Statistics prints its own index by calendar year, so that takes its place.
 */
import type { Year } from '../../../src/lib/domain/types.js';
import { book, citeText, doc } from '../cite.js';

export interface ClioMoved {
	/** Clio Infra's years whose rates are moved. */
	years: [Year, Year];
	/** How many years later each belongs (−1: a year earlier). */
	by: 1 | -1;
	/** Clio Infra's rate for the first of them, to notice if its file is ever corrected. */
	first: number;
	/** Said of the years whose prices rest on a moved rate. */
	note: string;
}

const UN_1955 = 'the UN Statistical Yearbook 1955';
const UN_1962 = 'its 14th issue, 1962';
export const CLIO_MOVED: Record<string, ClioMoved> = {
	GB: {
		years: [1500, 1660],
		by: 1,
		first: 8.81,
		note: 'Clio Infra’s rates to 1660 are moved one year later. They come from prices by harvest year, October to September, named by the year it starts in; most of it falls in the next year, by which the BIS index names it.'
	},
	NI: {
		years: [1948, 1961],
		by: -1,
		first: 8.07,
		note: `Clio Infra’s rates for 1948–1961 are moved one year earlier: the UN’s indices for Managua, of food to 1954 and of all goods from 1956, show the same changes a year before Clio Infra does (${UN_1955}, table 155, p. 447; ${UN_1962}, table 161, p. 484).`
	},
	ZM: {
		years: [1943, 1959],
		by: 1,
		first: 2.86,
		note: `Clio Infra’s rates for 1943–1959 are moved one year later: the UN’s index for Northern Rhodesia shows the same changes a year after Clio Infra does (${UN_1955}, table 155, p. 445; ${UN_1962}, table 161, p. 484). It covers the settlers’ costs, not the African population’s.`
	},
	MU: {
		years: [1946, 1957],
		by: 1,
		first: 9.09,
		note: `Clio Infra’s rates for 1946–1957 are moved one year later: the UN’s index for Mauritius shows the same changes a year after Clio Infra does (${UN_1955}, table 155, p. 444; ${UN_1962}, table 161, p. 483).`
	},
	DO: {
		years: [1943, 1948],
		by: -1,
		first: 20.01,
		note: `Clio Infra’s rates for 1943–1948 are moved one year earlier: the UN’s index for Santo Domingo shows each of them a year before Clio Infra does (${UN_1955}, table 155, p. 446).`
	}
};

/** Clio Infra's rates (% a year) for `economy`, each in its own year. */
export function redated(economy: string, clio: Map<Year, number>): Map<Year, number> {
	const { years, by, first } = CLIO_MOVED[economy]!;
	const [from, to] = years;
	if (Math.abs(clio.get(from)! - first) > 0.01)
		throw new Error(
			`Clio Infra: ${economy}’s ${from} is ${clio.get(from)}, not ${first}: check that its rates are still misdated (R-156)`
		);
	const out = new Map(
		[...clio].filter(([y]) => y < Math.min(from, from + by) || y > Math.max(to, to + by))
	);
	for (let y = from; y <= to; y++) {
		const r = clio.get(y);
		if (r !== undefined) out.set(y + by, r);
	}
	return new Map([...out].sort(([a], [b]) => a - b));
}

/** The years whose prices rest on a moved rate. */
export const movedYears = (economy: string): [Year, Year] => {
	const { years, by } = CLIO_MOVED[economy]!;
	return [years[0] + by - 1, years[1] + by];
};

/** Clio Infra's first Irish rate, dated 1922, is 1923's. */
export const IE_DROPPED: Year = 1922;

const ABS = doc('abs-yearbook-2003', [
	'28.4 RETAIL PRICE INDEX NUMBERS',
	'from 1901 to 1914, the A series index',
	'from 1914 to 1946-47, the C series index',
	'Index numbers are for calendar years'
]);
/**
 * Sydney's retail prices, 1945 = 100, by calendar year: the same table (R-159). The index was worked out in 1912 from
 * newspapers and government reports: groceries, dairy products, meat and rent. It takes the place of Clio Infra's rates:
 * - 1851–1861 those are the change in the plain sum of six prices in Sydney, each for a kilogram: bread, tea, sugar,
 *   butter, cheese and potatoes (Shergold, in the Global Price and Income History Group's file; equal to seven figures).
 *   So tea, at ten times the price of bread, counts for ten times as much: tea falls from 48.5d. to 35.3d. in 1851, and the
 *   index by 12%, though bread is dearer. The Bureau's rises 6%.
 * - From 1862 they are another index, by way of Reinhart and Rogoff's data (Clio Infra's note; its maker isn't
 *   named). It stands 14% on average from the Macrohistory database's over 1870–1899; the Bureau's 4%.
 * The six prices, each counted alike, move with the Bureau's index in the same year (0.92 over 1851–70, 0.71 over
 * 1872–1900), so its years are right.
 */
// prettier-ignore
export const SYDNEY_PRICES: Record<Year, number> = {
	1850: 53, 1851: 56, 1852: 56, 1853: 69, 1854: 89, 1855: 103, 1856: 78, 1857: 82, 1858: 86, 1859: 73,
	1860: 72, 1861: 71, 1862: 65, 1863: 58, 1864: 60, 1865: 64, 1866: 60, 1867: 50, 1868: 54, 1869: 46,
	1870: 48, 1871: 47, 1872: 43, 1873: 47, 1874: 52, 1875: 53, 1876: 51, 1877: 53, 1878: 51, 1879: 45,
	1880: 45, 1881: 46, 1882: 56, 1883: 55, 1884: 52, 1885: 53, 1886: 56, 1887: 52, 1888: 52, 1889: 51,
	1890: 51, 1891: 50, 1892: 49, 1893: 48, 1894: 42, 1895: 42, 1896: 42, 1897: 42, 1898: 41, 1899: 45,
	1900: 43
};
export const SYDNEY_NOTE = `The Australian Bureau of Statistics’ retail price index for Sydney, of groceries, dairy products, meat and rent, worked out in 1912 from newspapers and government reports. Printed as whole numbers, so a year’s change can be two points out. ${citeText(ABS)}`;

/** Australia's retail prices, 1945 = 100, by calendar year. */
export const AU_PRICES: Record<Year, number> = {
	1900: 43,
	1901: 47,
	1902: 50,
	1903: 49,
	1904: 46,
	1905: 48,
	1906: 48,
	1907: 48,
	1908: 51,
	1909: 51,
	1910: 52,
	1911: 53,
	1912: 59,
	1913: 59,
	1914: 61,
	1915: 70,
	1916: 71,
	1917: 75,
	1918: 80,
	1919: 91,
	1920: 103,
	1921: 90,
	1922: 87
};
export const AU_NOTE = `The Australian Bureau of Statistics’ retail price index for the six state capitals, joined to the BIS index at 1922. Printed as whole numbers, so a year’s change can be two points out. Clio Infra’s rates run about a year late here. ${citeText(ABS)}`;

/**
 * The years of the BIS index that rest on Elizabeth Schumpeter's first index, of five goods: C, where the rest is B.
 * She calls that number “of course, inadequate” (R-158).
 */
export const GB_FIVE_GOODS: [Year, Year] = [1661, 1695];
export const GB_FIVE_GOODS_NOTE =
	'This part of the BIS index is Elizabeth Schumpeter’s (1938), from the prices of five goods only: broadcloth, kersey, leather, tallow candles and wheat. Its years run from October to September and are named by the year they end in.';

export const REDATED_CITES = [
	{
		label: 'CPI GB, harvest years (Schumpeter)',
		cite: book('schumpeter-1938', 33, [
			'The years for which these prices are quoted are harvest years.',
			'only three months of the harvest year fall into the first of the calendar years, and nine months in the second'
		])
	},
	{
		label: 'CPI GB 1661–1695, five goods (Schumpeter)',
		cite: book('schumpeter-1938', 22, [
			'is based on only five series (broadcloth, kersey, leather backs, tallow candles, and wheat)',
			'inadequate'
		])
	},
	{
		label: 'CPI GB, how Clark and Rogers date a year',
		cite: book('clark-2003-prices', 4, [
			'attributed to the year of the following January since most of the account falls in that calendar year',
			'Beveridge and Thorold Rogers both date prices according to the calendar year of the beginning of the account year'
		])
	},
	{
		label: 'CPI NI 1937–1954 (UN)',
		cite: book('un-syb-1955', 447, ['67 86', '69 105', '65 106'])
	},
	{ label: 'CPI NI 1956–1961 (UN)', cite: book('un-syb-14', 484, ['99 96 100', '97 95 95']) },
	{
		label: 'CPI ZM 1943–1954 (UN)',
		cite: book('un-syb-1955', 445, ['93 80', '95 84', '98 92', '102 97'])
	},
	{ label: 'CPI ZM 1953–1961 (UN)', cite: book('un-syb-14', 484, '101 103 105') },
	{ label: 'CPI MU 1946–1954 (UN)', cite: book('un-syb-1955', 444, '99 96 105 95 98 96') },
	{
		label: 'CPI DO 1942–1954 (UN)',
		cite: book('un-syb-1955', 446, ['76 63', '95 66 78', '96 67 83 99 83 72 71'])
	},
	{
		label: 'CPI IE 1922–1931 (League of Nations)',
		cite: book('lon-yearbook-1931-32', 317, '188 184 186 190 185 175 174 176 171 161')
	},
	{ label: 'CPI AU 1901–1922 (ABS)', cite: ABS },
	{
		label: 'CPI AU 1850–1900, Sydney (ABS)',
		cite: doc('abs-yearbook-2003', [
			'from 1850 to 1901, Sydney retail price index',
			'The index numbers relate to Sydney from 1850 to 1900'
		])
	},
	{
		label: 'CPI AU 1850–1900, what it covers (ABS)',
		cite: doc('abs-yearbook-1995', [
			'gathered into four groups; groceries, dairy products, meat and rent',
			'By using price information obtained from newspapers and government reports',
			'to 1850 for Sydney'
		])
	}
];
