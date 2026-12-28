/**
 * Prices found for years no database covers (R-007, R-018, R-020, R-021; 2026-12-24): mostly one city's
 * cost of living, from the UN's Statistical Yearbooks and national offices. Every figure was read from the
 * page image. How each was checked: docs/research/m0-data-sources.md, "Prices from yearbooks and national offices".
 */
import { joinTables } from './state-prices.js';
import { book, read, type Citation } from '../cite.js';
import type { Tier } from '../../../src/lib/domain/types.js';
import type { YearbookCpi } from './un-yearbooks.js';

type Points = Map<number, { value: number; source: string; tier: Tier; note?: string }>;

const from = (first: number, ...values: number[]): Record<number, number> =>
	Object.fromEntries(values.map((v, i) => [first + i, v]));

/**
 * Saigon, all items, 1949–73. The yearbooks put a dash on each side of a year in which one index was linked to the
 * next ("this index number is equally comparable with both series"), so 1959, 1965 and 1972 are links, not
 * breaks. The 14th issue gives 35 for 1949 against 77 for 1953. That is 1948's figure: the issues of 1955, 1957, 1959
 * and 1961 have 45 for 1948 and 55 or 56 for 1949 (1953 = 100), and 45 × 0.77 is 35.
 */
const SAIGON = joinTables([
	{ at: '1951, p. 426', from: 1948, join: 1950, values: [100, 122, 125] },
	{ at: '1957, p. 479', from: 1950, join: 1953, values: [57, 64, 79, 100] },
	{
		at: 'issue 14, PDF p. 486',
		from: 1953,
		join: 1961,
		values: [77, 87, 96, 107, 102, 100, 103, 102, 108]
	},
	{
		at: 'issue 20, PDF p. 547',
		from: 1961,
		join: 1967,
		values: [90, 93, 100, 103, 120, 194, 279]
	},
	{ at: 'issue 23, PDF p. 575', from: 1967, join: 1970, values: [279, 354, 432, 590] },
	{ at: 'issue 26, PDF p. 617', from: 1970, values: [100, 118, 148, 214] }
]);

/** Jakarta, 1958 = 100: food to 1957 (issue 14; 1950–52 from the 1959 yearbook, 1953 = 100), then all items. */
const JAKARTA: Record<number, number> = {
	1948: 18,
	1950: (53 * 39) / 100,
	1951: (89 * 39) / 100,
	1952: (94 * 39) / 100,
	...from(1953, 39, 41, 55, 62, 69),
	...from(1958, 100, 126, 169)
};

/** Belgium's retail price index: April 1914 = 100 to 1938, then 1936–38 = 100. */
const BELGIUM: Record<number, number> = (() => {
	const old = from(
		1920,
		...[455, 400, 374, 428, 501, 518, 618, 786, 820, 875],
		...[874, 798, 720, 705, 666, 655, 686, 735, 761]
	);
	const base = (old[1936]! + old[1937]! + old[1938]!) / 3;
	return {
		1914: (100 * 100) / base,
		...Object.fromEntries(Object.entries(old).map(([y, v]) => [y, (v * 100) / base])),
		1939: 105.8,
		1947: 342.9
	};
})();

/** Aden, 1969 = 100 from 1970. 1965–67 are on 1963 = 100, and nothing joins them (CPI_BREAKS). */
const ADEN: Record<number, number> = {
	...from(1965, 104, 106, 109),
	...from(1970, 105.0, 110.6, 116.4, 134.6, 167.3, 187.1),
	...from(1976, 194, 204, 217, 238, 264, 274),
	// On 1980 = 100: 113.7, 125.9 and 127.8, joined at 1980.
	...from(1982, 264 * 1.137, 264 * 1.259, 264 * 1.278),
	...from(1985, 353.0, 356.0, 365.0, 366.0, 366.0)
};
const adenSource = (y: number): YearbookCpi['source'] =>
	y <= 1967
		? 'destatis-ydr-1970'
		: y <= 1975
			? 'wb-ydr-1976'
			: y <= 1981
				? 'wb-ydr-agriculture'
				: y <= 1984
					? 'escwa-sa-1987'
					: 'wb-yemen-1992';

/**
 * Sana’a, July 1977 to June 1978 = 100. Years ending in June, 1976 to 1981: 68, 86, 100, 122, 135 and
 * 144; calendar years from 1981. 1985 is the later report's 220.8 on the same base (this one has 228).
 */
const SANAA = from(1976, 77, 93, 111, 128.5, 139.5, 147, 151, 159, 179, 220.8);

const SHORTAGE =
	'Prices rose very fast in these years, and this average covers only part of the year.';

export const CITY_CPI: YearbookCpi[] = [
	// R-171: North Yemen before the union, joined to the index of 1990 on. Sana’a alone until 1985.
	{
		area: 'YE',
		source: 'wb-yemen-1992',
		where: 'table 5.5, p. 50 (consumer prices in the northern towns, 1985 = 100)',
		values: from(1985, 100, 130.7, 157.9, 179.6, 214.5, 287.9),
		separate: [1985, 1990],
		tier: () => 'C',
		scope: () => 'Towns of the north only.'
	},
	{
		area: 'YE',
		source: 'wb-yar-1989',
		where: 'table 10.1, p. 60 (consumer prices in Sana’a, July 1977 to June 1978 = 100)',
		values: SANAA,
		separate: [1976, 1985],
		tier: () => 'C',
		scope: (y) =>
			y <= 1980
				? 'Sana’a only. The table has years ending in June, so this is the mean of the two that share the year (derived).'
				: 'Sana’a only.'
	},
	{
		area: 'YE',
		source: 'wb-yar-1978',
		where: 'vol. II, p. 121 (consumer prices in Sana’a, 1972 = 100)',
		values: from(1972, 100, 143, 181, 224, 261),
		separate: [1972, 1976],
		tier: () => 'C',
		scope: () => 'Sana’a only.'
	},
	{
		area: 'VN',
		source: 'un-syb-1948',
		where: 'table 138, p. 366 (cost of living, Saigon, 1937 = 100)',
		values: from(1942, 191, 251, 384, 538, 1825, 2921, 3935),
		separate: [1942, 1948],
		tier: (y) => (y === 1945 || y === 1946 ? 'D' : 'C'),
		scope: (y) =>
			['Prices in piastres, for one city.', y === 1945 || y === 1946 ? SHORTAGE : undefined]
				.filter(Boolean)
				.join(' ')
	},
	{
		area: 'VN',
		source: 'un-city-prices',
		where: 'issues of 1951, 1957, 14, 20, 23 and 26 (Saigon, all items)',
		values: SAIGON,
		separate: [1948, 1973],
		tier: () => 'C',
		scope: (y) =>
			y < 1955
				? 'Prices in piastres, for one city.'
				: 'Prices in piastres, for one city. They are South Vietnam’s prices only, not the North’s.'
	},
	{
		area: 'ID',
		source: 'un-city-prices',
		where: 'issue 14, table 161 (Jakarta, 1958 = 100), and 1959, table 165 (food, 1953 = 100)',
		values: JAKARTA,
		separate: [1948, 1959],
		tier: () => 'D',
		scope: (y) =>
			y < 1958
				? 'Food in Jakarta only.'
				: 'Jakarta only. For 1961 this index rises 24% and the World Bank’s 14%.'
	},
	{
		// Thirteen towns to 1936, then 24, then 28.
		area: 'IR',
		source: 'un-syb-1948',
		where: 'table 138, p. 367 (cost of living, 1937 = 100)',
		values: from(1936, 87, 100, 114, 121, 134, 184, 326, 787, 916, 779, 698, 707, 775),
		separate: [1936, 1947],
		tier: (y) => (y === 1936 ? 'C' : 'B'),
		scope: (y) => (y === 1936 ? 'This average covers part of the year.' : undefined)
	},
	{
		area: 'MM',
		source: 'un-syb-1948',
		where: 'table 138, p. 366 (cost of living, Rangoon, 1937 = 100)',
		values: {
			...from(1931, 112, 110, 101, 98, 100, 99, 100, 99, 97, 107, 122),
			1947: 388,
			1948: 360
		},
		separate: [1931, 1941],
		tier: () => 'C',
		scope: () => 'Rangoon only, without rent. The UN joined this index to the one after the war.'
	},
	{
		area: 'BE',
		source: 'statbel-1980',
		where: 'p. 8 (the retail price index; the change of base in 1939 is derived)',
		values: BELGIUM,
		separate: [1914, 1939],
		tier: (y) => (y === 1914 ? 'C' : 'B'),
		scope: (y) =>
			y === 1914 ? 'April 1914, the base of the index, stands for the year.' : undefined
	},
	{
		// Without 1945 the gap is six years, one more than the app crosses.
		area: 'BE',
		source: 'ires-leuven-1952',
		where: 'annex 2, p. 7 (simple index of retail prices, 1929 = 100)',
		values: { 1945: 277, 1946: 277 },
		separate: [1945, 1945],
		tier: () => 'C',
		scope: () => 'The Leuven institute’s index of retail prices, not the official one.'
	},
	{
		area: 'PH',
		source: 'bcs-manila-1954',
		where: 'p. 115 (cost of living of wage earners’ families, 1941 = 100)',
		values: from(1935, 89.7, 87.4, 88.8, 92.1),
		separate: [1935, 1937],
		tier: () => 'B',
		scope: () => 'Manila only.'
	},
	{
		area: 'YD',
		source: 'wb-yemen-1992',
		where: 'the cost of living in Aden, 1969 = 100 (1963 = 100 to 1967)',
		values: ADEN,
		seed: true,
		sourceOf: adenSource,
		tier: () => 'C',
		scope: (y) =>
			y >= 1982 && y <= 1984 ? 'Printed on 1980 = 100; joined at 1980 (derived).' : undefined
	}
];

/** Warsaw's cost of living in spring, as a multiple of 1939 (Łazowska, p. 119): "over five" and "thirty-odd" rounded down. */
export const WARSAW_OCCUPIED = from(1940, 4, 5, 7, 30, 40);

/** Poland under the occupation, before the join across the war (CPI_JOINS). */
export function polandOccupied(base: Points): void {
	const y1939 = base.get(1939)!.value;
	for (const [y, times] of Object.entries(WARSAW_OCCUPIED))
		base.set(Number(y), {
			value: y1939 * times,
			source: 'lazowska-gg',
			tier: 'E',
			note: `What a worker’s family of four in Warsaw needed in the spring of ${y}, as a round multiple of 1939 (${times} times). Prices rose fast within each year, so a yearly average would differ.`
		});
}

/** China in 1912, where Clio Infra has prices halving and then doubling: Allen et al.'s basket for Beijing. */
export const BEIJING_BASKET = { 1911: 369.172, 1912: 388.387, 1913: 379.5 };
export function china1912(base: Points): void {
	base.set(1912, {
		value: (base.get(1911)!.value * BEIJING_BASKET[1912]) / BEIJING_BASKET[1911],
		source: 'allen-china-2011',
		tier: 'D',
		note: 'Clio Infra has prices halving in 1912 and doubling in 1913, which no other index shows. This is the cost of a poor family’s goods in Beijing only, up 5%, joined at 1911 (derived). In Suzhou the same goods cost 24% less in 1912.'
	});
}

export const MANILA_1954: Citation = read(
	'Bureau of the Census and Statistics, Cost of living price index for wage earners’ families in Manila, 1935–1954. American Chamber of Commerce Journal, March 1954, p. 115',
	'https://repository.mainlib.upd.edu.ph/omekas/files/original/01ce2e13e5b98813d2892edc7c635f14613413d1.pdf',
	['1945 691.5', '1946 521.7', '1947 387.2']
);

export const CITY_CITES: { label: string; cite: Citation }[] = [
	{ label: 'CPI VN 1961–1967 (UN)', cite: book('un-syb-20', 547, 'Viet-Nam, Rep. of') },
	{ label: 'CPI VN 1967–1970 (UN)', cite: book('un-syb-23', 575, 'Viet-Nam, Rep. of') },
	{ label: 'CPI VN 1970–1973 (UN)', cite: book('un-syb-26', 617, 'Viet-Nam, Rep. of') },
	{ label: 'CPI ID 1953–1960 (UN)', cite: book('un-syb-14', 482, 'Indonesia') },
	{
		label: 'CPI PL 1940–1944 (Łazowska)',
		cite: read(
			'Łazowska, B. Generalne Gubernatorstwo w świetle danych statystycznych (1939–1944). Polskie Towarzystwo Statystyczne, p. 119',
			'https://pts.stat.gov.pl/media/GeneralneGubernatorstwo.pdf',
			[
				'koszty utrzymania czteroosobowej rodziny robotniczej w Warszawie wzrosły',
				'trzydziestoparokrotnie w porównaniu do wiosny 1943 r. i czterdziestokrotnie do wiosny 1944 r.'
			]
		)
	},
	{
		label: 'CPI BE 1914–1939 (Statbel)',
		cite: read(
			'Institut national de statistique, Statistiques sociales, 1980, no. 5, p. 8',
			'https://doc.statbel.fgov.be/publications/S321.A4/S321.A4F_Stat_soc_1980_5.pdf',
			['Base : avril 1914 = 100', 'Indices des prix à la consommation depuis 1920']
		)
	},
	{
		label: 'CPI BE 1945 (Leuven)',
		cite: read(
			'Chambre des Représentants (Belgium), 1951–1952, document 475, annex 2, p. 7: Institut de Recherches Economiques de Louvain',
			'https://www.dekamer.be/digidoc/OCR/K3146/K31461142/K31461142.PDF#page=7',
			['Indice simple des prix de détail', '1945 277', '1946 277', '1947 286']
		)
	},
	{
		label: 'CPI YD 1985–1989 (World Bank)',
		cite: read(
			'World Bank (1992). Report 9172-YEM, table 5.3, p. 49',
			'https://documents1.worldbank.org/curated/en/676171468170362942/pdf/multi0page.pdf#page=56',
			['Base year = 1969 (Aden)', 'Aden 353.0 356.0 365.0 366.0 366.0 491.2']
		)
	}
];
