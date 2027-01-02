/**
 * Consumer price indices from printed UN statistical yearbooks, for gaps no database covers.
 * Transcribed by hand from the page images (the scans' OCR layer misreads digits) and checked
 * against them; see docs/research/m0-data-sources.md.
 *
 * Each run is chained into the main series where the two overlap (scripts/data/build-history.ts,
 * fillGaps), so only year-on-year movements matter, not the base.
 */
import { KYRGYZ_CPI } from './missing-months.js';
import { DANZIG_CPI, PL_DZ } from './danzig.js';
import { CZECH_CPI } from './czech-prices.js';
import { CITY_CPI } from './city-prices.js';
import { ROMANIA_1950, romaniaNote } from './state-prices.js';
import { BULGARIA_1952 } from './second-pass-prices.js';
import { GIBRALTAR_IRP } from './gibraltar.js';
import { BERMUDA_CPI, BERMUDA_FILLED, FALKLANDS_CPI, SAINT_HELENA_CPI } from './ilo-yearbooks.js';
import { yearMean } from '../monthly.js';
import { CENDAS_YEARS } from './cendas-basket.js';
import {
	CHILE_CPI,
	CHILE_EARLY_CPI,
	GERMANY_CPI,
	GERMANY_EARLY_CPI,
	SAN_LUIS_CPI
} from './corrected-prices.js';
import { AUSTRIA_CPI, austriaUnitNote } from './oenb-cpi.js';
import { GR_YEARS_NOTE, greekYears } from './older-inflations.js';
import { seemhn } from './seemhn.js';
import { YU_PRICES } from './hyperinflations.js';
import {
	EAST_GERMANY_CPI,
	eastGermanyNote,
	STATE_PRICES,
	STATE_PRICES_NOTE
} from './state-prices.js';
import type { Tier } from '../../../src/lib/domain/types.js';

export interface YearbookCpi {
	area: string;
	source:
		| 'escwa-sa-1989'
		| 'imf-cpi'
		| 'cbl-2009'
		| 'cbn-2002'
		| 'wb-rou-1991'
		| 'lon-syb-1931-32'
		| 'lon-syb-1934-35'
		| 'lon-syb-1938-39'
		| 'lon-syb-1942-44'
		| 'asi-cost-of-living'
		| 'schuyler-1876'
		| 'oecd-yugoslavia'
		| 'un-syb-1948'
		| 'un-syb-1962'
		| 'nicb-1927'
		| 'un-city-prices'
		| 'statbel-1980'
		| 'ires-leuven-1952'
		| 'bcs-manila-1954'
		| 'destatis-ydr-1970'
		| 'wb-ydr-1976'
		| 'wb-ydr-agriculture'
		| 'escwa-sa-1987'
		| 'wb-yemen-1992'
		| 'wb-yar-1978'
		| 'wb-yar-1989'
		| 'botos-2015'
		| 'nsi-bg-1956'
		| 'un-state-prices'
		| 'un-wes-romania'
		| 'destatis-ddr'
		| 'un-syb-1961'
		| 'jeon-2019'
		| 'un-syb-1964'
		| 'un-syb-1968'
		| 'un-syb-1974'
		| 'un-syb-1979'
		| 'un-syb-1981'
		| 'un-syb-1985'
		| 'un-syb-2008'
		| 'un-syb-2011'
		| 'sh-inflation'
		| 'bm-cpi'
		| 'bm-reports'
		| 'un-syb-53'
		| 'imf-cr-96-44'
		| 'imf-cr-96-104'
		| 'imf-weo'
		| 'wb-arm-1996'
		| 'wb-kgz-1995'
		| 'wb-khm-1999'
		| 'wb-mng-1997'
		| 'wb-moz-1990'
		| 'destatis-1972'
		| 'reichsamt-1925'
		| 'bundesbank-ppe'
		| 'marton-2012'
		| 'panic-2023'
		| 'oenb-cpi'
		| 'diaz-wagner-cpi'
		| 'rahlf-2015'
		| 'pfister-2010'
		| 'san-luis-ipc'
		| 'cendas-basket'
		| 'gi-irp'
		| 'ilo-ylb'
		| 'ine-ultramar-1953'
		| 'banrep-revista'
		| 'ibrd-thailand-1950'
		| 'th-syb-1945-55'
		| 'seemhn'
		| 'wb-gnb-1982';
	/** Years whose database values are dropped in favour of the yearbook's, and why. */
	replaces?: [number, number];
	replaced?: string;
	/**
	 * 'end': the replaced run is chained at the year after it only, and the years before it are
	 * moved to join the yearbook at the year before it. For a database run whose changes are
	 * right on either side but whose level across the run is wrong.
	 */
	chain?: 'end';
	/** With `chain: 'end'`: the replaced year whose database level is kept, rather than the year after the run. */
	joinAt?: number;
	/** The economy's base series when no database covers it (extended with Clio Infra's rates). */
	seed?: true;
	/** Years inside the run left empty on purpose. */
	empty?: readonly number[];
	/** With `seed`: a year's source, where a chained run comes from another publication. */
	sourceOf?: (year: number) => YearbookCpi['source'] | undefined;
	/**
	 * A run before the main series, extended with Clio Infra's rates within these years. Kept apart
	 * from the main series if the economy has a break (CPI_BREAKS); otherwise chained to it, or to an
	 * earlier entry's run, at the latest common year.
	 */
	separate?: [number, number];
	/** With `separate`: added after the IMF's World Economic Outlook, which extends the main series back from its own start. */
	late?: true;
	/** Where in the source, for the note. */
	where: string;
	/** Index values by year, as printed (for 'imf-weo', filled from the dataset at build time). */
	values: Record<number, number>;
	tier: (year: number) => Tier;
	/** What the index covers, where it differs from a national all-items CPI. */
	scope?: (year: number) => string | undefined;
}

/** Clio Infra's Egypt series leaves the Cairo index between 1920 and 1939. */
const EGYPT_REPLACED =
	'Replaces Clio Infra’s figures, which follow this index to 1920 and from 1939 but fall far below it in between (86 against 148 in 1930, on 1914 = 100).';

/** Bulgaria: retail prices to 1912, the market index to 1922, then the cost of living, chained. */
function bulgaria(): Record<number, number> {
	const [retail, market, living] = [seemhn('BG5C_A'), seemhn('BG5D_A'), seemhn('BG5A_A')];
	const toMarket = market[1912]! / retail[1912]!;
	const toLiving = living[1922]! / market[1922]!;
	return Object.fromEntries([
		...Object.entries(retail).map(([y, v]) => [y, v * toMarket * toLiving]),
		...Object.entries(market)
			.filter(([y]) => Number(y) > 1912 && Number(y) < 1922)
			.map(([y, v]) => [y, v * toLiving]),
		...Object.entries(living)
	]);
}

/** Index values for consecutive years from `first`. */
const from = (first: number, ...values: number[]): Record<number, number> =>
	Object.fromEntries(values.map((v, i) => [first + i, v]));

/** R-124: the general index for Hanoi's working class on 1910–14 = 100, then Saigon's from 1925. */
const INDOCHINA: Record<number, number> = (() => {
	const hanoi = from(1910, 99, 100, 104, 99, 97, 98, 113, 111, 115, 134, 151, 140, 138);
	const at1925 = (159 * hanoi[1914]!) / 100;
	const saigon = from(1925, 100, 99, 103, 106, 113, 121);
	return {
		...hanoi,
		...Object.fromEntries(Object.entries(saigon).map(([y, v]) => [y, (v * at1925) / 100]))
	};
})();

/**
 * R-124: average prices at Katta-Kurgan in roubles, 1862–71 (Schuyler 1876, vol. I, p. 285, from Grebenkin):
 * wheat, barley and rice a batman, mutton and mutton tallow a pud. The index is the geometric mean of the
 * five, 1862 = 100. The tenga was about 20 kopeks throughout, so it serves for the tenga.
 */
const KATTA_KURGAN_PRICES: Record<number, number[]> = {
	1862: [1.6, 1.4, 7, 2.2, 3.3],
	1863: [2.4, 2, 6.4, 2.4, 3.6],
	1864: [2.8, 2.2, 6.8, 2.4, 4],
	1865: [2.8, 2.4, 7.2, 2.4, 4],
	1866: [3.2, 2.2, 7.6, 2.4, 4.4],
	1867: [3.2, 2.4, 8, 2.4, 4.4],
	1868: [4, 2.6, 9.2, 2.4, 4.4],
	1869: [3.2, 2.4, 9.6, 2.8, 4.8],
	1870: [14.4, 11.2, 18, 7.2, 25.6],
	1871: [8, 4, 11.2, 2.8, 7.2]
};
const KATTA_KURGAN: Record<number, number> = Object.fromEntries(
	Object.entries(KATTA_KURGAN_PRICES).map(([y, p]) => [
		y,
		100 * p.reduce((m, v, i) => m * (v / KATTA_KURGAN_PRICES[1862]![i]!), 1) ** (1 / p.length)
	])
);

/**
 * R-114: prices in the capitals of Portugal's African colonies. Portugal's overseas yearbook to 1953,
 * then the UN's yearbooks, each chained at its first year here to the one before.
 */
const PORTUGUESE_AFRICA: YearbookCpi[] = [
	...(
		[
			[
				'CV',
				'Praia',
				'p. 182',
				{
					1939: 100,
					...from(1941, 110, 125, 141, 148, 150, 162, 195, 229, 239, 226, 214, 217, 213)
				}
			],
			[
				'GW',
				'Bissau',
				'p. 182 (1940: the 1950–51 edition, p. 210)',
				from(1939, 100, 120, 131, 165, 206, 234, 221, 231, 243, 238, 245, 249, 243, 254)
			],
			[
				'ST',
				'São Tomé',
				'p. 182 (1940: the 1950–51 edition, p. 210)',
				{ 1939: 100, 1940: 107, ...from(1944, 172, 194, 195, 193, 181, 173, 177, 154, 164, 167) }
			],
			[
				'AO',
				'Luanda',
				'p. 183 (1940: the 1949 colonial yearbook, p. 116)',
				from(1939, 100, 114, 133, 156, 177, 192, 200, 211, 240, 199, 196, 204, 190, 195, 195)
			],
			[
				'MZ',
				'Lourenço Marques',
				'p. 183',
				{
					1939: 100,
					...from(1941, 120, 131, 141, 145, 169, 181, 184, 190, 194, 196, 200, 209, 205)
				}
			]
		] as const
	).map(([area, city, page, values]): YearbookCpi => {
		const years = Object.keys(values).map(Number);
		return {
			area,
			source: 'ine-ultramar-1953',
			where: `retail prices in ${city}, 1939 = 100, ${page}`,
			values,
			separate: [1939, years.at(-1)!],
			late: true,
			tier: (y) => (area === 'ST' && y === 1944 ? 'D' : 'C'),
			scope: (y) =>
				[
					'Food, fuel and household goods only.',
					area === 'ST' && y === 1944 ? 'The yearbooks give no figures for 1941–1943.' : undefined,
					y >= 1942 && y <= 1945 ? 'A time of shortage, when people may have paid more.' : undefined
				]
					.filter(Boolean)
					.join(' ')
		};
	}),
	...(
		[
			[
				'CV',
				'un-syb-1961',
				'table 162, p. 480 (Praia',
				1953,
				from(1953, 100, 105, 102, 110, 110, 116)
			],
			['CV', 'un-syb-1968', 'table 181, p. 541 (Praia', 1963, from(1958, 86, 81, 83, 84, 91, 100)],
			[
				'CV',
				'un-syb-1974',
				'table 179, p. 592 (Praia',
				1970,
				from(1963, 91, 92, 93, 90, 94, 93, 97)
			],
			[
				'CV',
				'un-syb-1979',
				'table 168, p. 720 (Praia',
				1970,
				from(1969, 94, 100, 115, 127, 144, 219, 280, 284, 303, 437)
			],
			[
				'AO',
				'un-syb-1961',
				'table 162, p. 480 (Luanda',
				1953,
				from(1953, 100, 96, 96, 98, 99, 102)
			],
			['AO', 'un-syb-1964', 'table 169, p. 520 (Luanda', 1958, from(1958, 100, 100, 99, 101, 107)],
			[
				'MZ',
				'un-syb-1961',
				'table 162, p. 483 (Lourenço Marques',
				1953,
				from(1953, 100, 100, 100, 100, 104, 105)
			],
			[
				'MZ',
				'un-syb-1964',
				'table 169, p. 524 (Lourenço Marques',
				1958,
				from(1958, 100, 100, 96, 95, 98, 99)
			],
			[
				'MZ',
				'un-syb-1974',
				'table 179, p. 595 (Lourenço Marques',
				1970,
				from(1963, 81, 82, 84, 87, 90, 93, 96)
			],
			[
				'MZ',
				'un-syb-1979',
				'table 168, p. 724 (Lourenço Marques',
				1970,
				from(1969, 96, 100, 116, 124, 131, 159, 164, 172)
			]
		] as const
	).map(([area, source, where, base, values]): YearbookCpi => {
		const years = Object.keys(values).map(Number);
		return {
			area,
			source,
			where: `${where}, consumer prices, all items, ${base} = 100)`,
			values,
			separate: [years[0]!, years.at(-1)!],
			late: true,
			tier: (y) => (area === 'AO' && y === 1962 ? 'C' : 'B'),
			scope: (y) =>
				area === 'AO' && y === 1962 ? 'This year averages fewer than twelve months.' : undefined
		};
	})
];

export const YEARBOOK_CPI: YearbookCpi[] = [
	{
		// R-124: Hanoi's working class, then Saigon's. The yearbook's 1913–22 volume has 1910–14 = 100, and its
		// 1923–29 volume 159 for 1925 on 1914 = 100. 1923 and 1924 aren't printed.
		area: 'VN',
		source: 'asi-cost-of-living',
		where:
			'working class, Hanoi to 1925 (1913–22 volume, p. 197, and 1923–29 volume, p. 267), then Saigon (1923–29 volume, p. 266), chained at 1925',
		values: INDOCHINA,
		separate: [1910, 1930],
		tier: () => 'C',
		scope: () => 'Prices in piastres, for one city’s workers.'
	},
	{
		area: 'VN',
		source: 'lon-syb-1942-44',
		where: 'table 95, p. 197 (cost of living, Saigon, 1929 = 100)',
		values: from(1930, 107, 93, 81, 75, 69, 69, 70, 83, 95, 97, 113, 124, 159),
		separate: [1930, 1942],
		tier: () => 'C',
		scope: () => 'Prices in piastres, for one city: food, rent and other costs.'
	},
	...CITY_CPI,
	...CZECH_CPI,
	{
		area: 'UZ',
		source: 'schuyler-1876',
		where: 'p. 285 (average prices at Katta-Kurgan)',
		values: KATTA_KURGAN,
		separate: [1862, 1871],
		tier: () => 'D',
		scope: (y) =>
			`The mean of five foods in one town of the Zarafshan valley, Bukhara’s until 1868 (derived).${y === 1870 ? ' 1870 was a year of famine.' : ''}`
	},
	// R-020: state prices. Nothing joins them to the years before (CPI_BREAKS).
	{
		area: 'RU',
		source: 'un-state-prices',
		where: 'issues 14 to 37 (USSR, state retail prices)',
		values: STATE_PRICES.RU,
		replaces: [1953, 1988],
		tier: () => 'C',
		scope: () => STATE_PRICES_NOTE
	},
	{
		area: 'BG',
		source: 'un-state-prices',
		where: 'issues 14 to 33 (Bulgaria)',
		values: STATE_PRICES.BG,
		tier: () => 'C',
		scope: () => STATE_PRICES_NOTE
	},
	BULGARIA_1952,
	{
		area: 'RO',
		source: 'un-state-prices',
		where: 'issues 23 and 26 (Romania)',
		values: STATE_PRICES.RO,
		tier: () => 'C',
		scope: () => STATE_PRICES_NOTE
	},
	{
		area: 'RO',
		source: 'un-wes-romania',
		where:
			'surveys: 1955, p. 199; 1957, pp. 119 and 126; 1959, p. 237; 1960, p. 228; yearbooks: 1957, p. 390; 1959, p. 371',
		values: ROMANIA_1950,
		tier: () => 'D',
		scope: romaniaNote
	},
	// R-021: no database covers East Germany.
	{
		area: 'DD',
		source: 'destatis-ddr',
		where: 'consumer prices in East Germany, 1980 = 100',
		values: EAST_GERMANY_CPI,
		seed: true,
		sourceOf: (y) => (y <= 1980 ? 'un-state-prices' : undefined),
		tier: () => 'C',
		scope: eastGermanyNote
	},
	...PORTUGUESE_AFRICA,
	// R-112: nothing joins Macau's old index to the one from 1988, so it stands alone (CPI_BREAKS).
	{
		area: 'MO',
		source: 'ine-ultramar-1953',
		where: 'retail prices in Macau, 1939 = 100, p. 183 (1940: the 1949 colonial yearbook, p. 117)',
		values: {
			1939: 100,
			1940: 124,
			1941: 256,
			1942: 493,
			1943: 800,
			1944: 928,
			1945: 806,
			1946: 622,
			1947: 551,
			1948: 594,
			1949: 519,
			1950: 535,
			1951: 597,
			1952: 666
		},
		separate: [1939, 1952],
		tier: (y) => ((y >= 1942 && y <= 1945) || y === 1948 ? 'D' : 'C'),
		scope: (y) =>
			[
				'Food, fuel and household goods only. The yearbook doesn’t say how it was made.',
				y >= 1942 && y <= 1945
					? 'A time of shortage, when people may have paid more.'
					: y === 1948
						? 'The total looks about 8% too high for its parts.'
						: undefined
			]
				.filter(Boolean)
				.join(' ')
	},
	// R-120: the Free City of Danzig's cost of living (danzig.ts).
	{
		area: PL_DZ,
		source: 'lon-syb-1938-39',
		where: 'cost of living, Danzig',
		values: DANZIG_CPI,
		seed: true,
		sourceOf: (y) => (y <= 1934 ? 'lon-syb-1934-35' : undefined),
		tier: () => 'B',
		scope: (y) =>
			y <= 1934
				? 'Printed in the 1934/35 yearbook (p. 231), with 1913–14 as 100.'
				: 'Printed in the 1938/39 yearbook (p. 235), with 1929 as 100; joined to the earlier figures at 1934 (derived).'
	},
	// R-021: the Falklands' and Saint Helena's indices, from the ILO's printed yearbooks.
	{
		area: 'FK',
		source: 'ilo-ylb',
		where: 'consumer prices, general indices, Stanley',
		values: FALKLANDS_CPI.values,
		seed: true,
		sourceOf: (y) => FALKLANDS_CPI.source[y],
		tier: () => 'B',
		scope: (y) =>
			[
				`Printed in ${FALKLANDS_CPI.edition[y]}.`,
				y < 1990 ? 'Prices in Stanley, not counting rent.' : 'Prices in Stanley, rent included.',
				y === 1999 || y === 2000
					? 'Around the index’s rebase in mid-1999 the yearbook puts about 1% of the rise a year later than the government’s own annual means; 1998–2000 together agree.'
					: undefined
			]
				.filter(Boolean)
				.join(' ')
	},
	{
		area: 'SH',
		source: 'ilo-ylb',
		where: 'consumer prices, general indices',
		values: SAINT_HELENA_CPI.values,
		seed: true,
		sourceOf: (y) => SAINT_HELENA_CPI.source[y],
		tier: () => 'B',
		scope: (y) =>
			`${SAINT_HELENA_CPI.source[y] === 'sh-inflation' ? 'Its retail price index, ' : 'Printed in '}${SAINT_HELENA_CPI.edition[y]}. Prices on Saint Helena itself, not Ascension or Tristan da Cunha.`
	},
	// R-174: Bermuda's own index, which no database carries.
	{
		area: 'BM',
		source: 'ilo-ylb',
		where: 'consumer prices, general indices',
		values: BERMUDA_CPI.values,
		seed: true,
		sourceOf: (y) => BERMUDA_CPI.source[y],
		tier: () => 'B',
		scope: (y) =>
			[
				BERMUDA_CPI.source[y]?.startsWith('bm-')
					? `Bermuda’s consumer price index, ${BERMUDA_CPI.edition[y]}.`
					: `Bermuda’s consumer price index, printed in ${BERMUDA_CPI.edition[y]}.`,
				y < 1970 ? 'The average of the year’s four quarters (derived).' : undefined,
				y === 1970 || y === 1971 ? 'The average of the months (derived).' : undefined,
				BERMUDA_FILLED.has(y)
					? 'A date or two is missing and is filled from those around it.'
					: undefined,
				y === 1972
					? 'Printed in whole numbers, so this year’s change can be half a point off.'
					: undefined,
				y > 2015 ? 'The average of the twelve months (derived).' : undefined
			]
				.filter(Boolean)
				.join(' ')
	},
	// R-021: Gibraltar's own index, which no database carries.
	{
		area: 'GI',
		source: 'gi-irp',
		where: 'the Index of Retail Prices, the mean of the four quarters',
		values: GIBRALTAR_IRP,
		seed: true,
		tier: () => 'B',
		scope: () =>
			'Prices for Gibraltar’s households, measured four times a year (January, April, July and October).'
	},
	{
		area: 'AT',
		source: 'oenb-cpi',
		where: 'table 6',
		values: AUSTRIA_CPI,
		separate: [1800, 1960],
		replaces: [1937, 1959],
		replaced:
			'Replaces figures up to 5% off in single years around 1950, and 9% over the whole time.',
		tier: (y) => (y < 1820 || (y > 1914 && y < 1925) || (y > 1938 && y < 1948) ? 'C' : 'B'),
		scope: (y) =>
			y < 1858
				? [
						y < 1820 &&
							'Based on the price of silver: the only measure of what paper money bought.',
						austriaUnitNote(y)
					]
						.filter(Boolean)
						.join(' ')
				: (y > 1914 && y < 1925) || (y > 1938 && y < 1948)
					? 'Official retail prices, which rationing held below what many people paid.'
					: undefined
	},
	{
		area: 'GR',
		source: 'seemhn',
		where: 'table GR 5.1_A, the cost of living',
		// 1941 to 1943 from the general price index of the same volume (R-029); 1944 has months only.
		values: { ...seemhn('GR5A_A'), ...greekYears(seemhn('GR5A_A')[1939]!) },
		separate: [1914, 1943],
		// Those years are D themselves, as prices more than doubled; C for crossing them, like the join at 1945.
		tier: (y) => (y > 1940 ? 'C' : 'B'),
		scope: (y) => (y > 1940 ? GR_YEARS_NOTE : undefined)
	},
	{
		area: 'BG',
		source: 'seemhn',
		where: 'table BG 5_A',
		values: bulgaria(),
		separate: [1887, 1941],
		tier: (y) => (y < 1922 ? 'C' : 'B'),
		scope: (y) =>
			y <= 1912
				? 'Retail prices of 98 goods, chained at 1912.'
				: y < 1922
					? 'The general index of market prices, chained at 1912 and 1922.'
					: 'The cost of living in 12 towns.'
	},
	{
		area: 'RO',
		source: 'seemhn',
		where: 'table RO 5_A, retail prices',
		values: seemhn('RO5A_A'),
		separate: [1921, 1941],
		tier: () => 'C',
		scope: () => 'Bucharest only: food, other goods and fuel.'
	},
	{
		// R-020. It has no black-market prices, so the last war years may well understate what people paid.
		area: 'RO',
		source: 'un-syb-1948',
		where: 'table 138, p. 369 (cost of living, Bucharest, 1937 = 100)',
		values: {
			1940: 152,
			1941: 218,
			1942: 321,
			1943: 434,
			1944: 651,
			1945: 3852,
			1946: 23700,
			1947: 303568
		},
		separate: [1940, 1947],
		replaces: [1941, 1941],
		replaced:
			'Used from 1941 in place of Clio Infra’s figure for that year, so that 1940–47 follow one index.',
		tier: (y) => (y < 1945 ? 'C' : 'D'),
		scope: (y) =>
			y === 1947
				? 'Bucharest only. The average covers part of the year, in lei from before the August reform.'
				: 'Bucharest only.'
	},
	{
		// R-020. Chained at 1941.
		area: 'BG',
		source: 'un-syb-1948',
		where: 'table 138, p. 367 (cost of living, 1937 = 100)',
		values: { 1941: 143, 1942: 189, 1943: 240, 1944: 359, 1945: 540, 1946: 607, 1947: 675 },
		separate: [1941, 1947],
		tier: () => 'C',
		scope: () =>
			'Official prices. Goods were scarce and black markets widespread, so many people paid more.'
	},
	{
		area: 'AL',
		source: 'seemhn',
		where: 'table AL 5_A, retail prices',
		values: seemhn('AL5B_A'),
		separate: [1928, 1937],
		tier: () => 'C'
	},
	{
		// Yearly averages of the official monthly retail index (previous month = 100), chained from
		// December 1989 = 1: 1.8263 in 1990 and 3.9738 in 1991. Their ratio, 2.176, is the official
		// annual average (+117.8%, Petrović, Bogetić and Vujošević 1999, table 1).
		// December 1989 against the 1989 average is worked out from the OECD's 1990 survey, table 18:
		// monthly and yearly changes of the cost of living give January to April, November and
		// December 1989 (0.0406, 0.0488, 0.0569, 0.0683, 0.6258 and 1) and June's rise (29.0%). If the
		// monthly rate never fell between April and December, as in the survey's diagram 1, the 1989
		// average is 0.2516 to 0.2657 of December's, so 1990 is 6.87 to 7.26 times 1989.
		area: 'YU',
		source: 'panic-2023',
		where: 'table 5 (monthly retail prices)',
		values: {
			1989: 0.25865,
			...Object.fromEntries([1990, 1991, 1992, 1993, 1994].map((y) => [y, yearMean(YU_PRICES, y)!]))
		},
		separate: [1989, 1994],
		tier: () => 'D',
		scope: (y) =>
			`Yearly average of the official monthly index. The step from 1989 to 1990 (×7.06) is our estimate from the OECD’s monthly figures, within about 3%.${y === 1991 ? ' The federation was breaking up during 1991; the source doesn’t say which republics the index covers.' : y > 1991 ? ' From 1992 it covers Serbia and Montenegro.' : ''}`
	},
	{
		// R-015: 1958 = 100, all items, from the 14th issue (78, 77, 86; 92, 95 and 100 follow the OECD's
		// 83, 85 and 90 step for step). 1952 is the 1955 yearbook's 95 on 1953 = 100 (table 155, p. 452,
		// 20 towns), whose 1951 is another index. The World Bank's table 40 (1960) and the 1989
		// retrospective are within 3.5% and 1.1% of all four.
		area: 'YU',
		source: 'un-syb-1962',
		where: 'table 161, p. 486 (1958 = 100)',
		values: { 1952: 78 * 0.95, 1953: 78, 1954: 77, 1955: 86, 1956: 92 },
		replaces: [1952, 1955],
		tier: () => 'C',
		scope: (y) =>
			y === 1952
				? 'This year is from the UN Statistical Yearbook 1955, table 155, p. 452 (cost of living in 20 towns, 1953 = 100), joined at 1953.'
				: undefined
	},
	{
		// 1956–62 are the 1965 survey's table V (1960 = 100, a worker's family of four), divided by 2.8:
		// it has 126 and 140 for 1963 and 1964, where the later series has 45 and 50.
		// Cost of living, total, 1969 = 100 in the other three surveys: 1963–67 from the 1972 one, 1968–77
		// from 1981's and 1978–89 from 1990's. They agree in the years they share except 1971 (129
		// provisional, then 128). No database covers Yugoslavia. 1990 to 1994 are above.
		area: 'YU',
		source: 'oecd-yugoslavia',
		where: 'cost of living, total (surveys of 1972, 1981 and 1990, 1969 = 100)',
		values: {
			1956: 83 / 2.8,
			1957: 85 / 2.8,
			1958: 90 / 2.8,
			1959: 91 / 2.8,
			1960: 100 / 2.8,
			1961: 108 / 2.8,
			1962: 119 / 2.8,
			1963: 45,
			1964: 50,
			1965: 67,
			1966: 82,
			1967: 88,
			1968: 93,
			1969: 100,
			1970: 111,
			1971: 128,
			1972: 149,
			1973: 178,
			1974: 216,
			1975: 268,
			1976: 299,
			1977: 345,
			1978: 394,
			1979: 474,
			1980: 617,
			1981: 870,
			1982: 1149,
			1983: 1613,
			1984: 2500,
			1985: 4287,
			1986: 8107,
			1987: 17860,
			1988: 52687,
			1989: 712328
		},
		seed: true,
		tier: () => 'B',
		scope: (y) =>
			y < 1963
				? 'This year is from the 1965 survey (1960 = 100, a worker’s family of four), joined at 1963–64.'
				: undefined
	},
	// Germany before the Reichsmark. Clio Infra's rates are unusable here (prices up 98% in 1917, where
	// the official series has about 27%; −200% in 1924), so the mark era comes from official indices.
	// The index is in constant units: the lineage turns 10¹² marks into a Reichsmark, so 1924's 130.8
	// is 130.8 × 10¹² in marks. 1923 waits for monthly data (M6).
	{
		// The Federal Statistical Office's own join across the hyperinflation: 1913/14 = 100 and
		// 1924 = 130.8. Its series before 1914 is food only, the mean of ten authors' indices (p. 245), and isn't used:
		// Metz's groups of goods cover 1850–1912 (R-192).
		area: 'DE',
		source: 'destatis-1972',
		where: 'section XIX, table 8, p. 250 (1913 = 100, joined to 1913/14 = 100)',
		values: { 1913: 100, 1924: 130.8e12 },
		separate: [1913, 1924],
		tier: () => 'C'
	},
	{
		// The national cost-of-living index (food, housing, heating, lighting, clothing). It starts in
		// February 1920, so 1920 is an eleven-month average. 1913/14 = 1.
		area: 'DE',
		source: 'reichsamt-1925',
		where: 'table I, p. 5 (cost of living, 1913/14 = 1)',
		// 1923 is the mean of the twelve months (p. 33): most of it is November's and December's.
		values: { 1913: 1, 1920: 10.44, 1921: 13.37, 1922: 150.36, 1923: 158.97e9 },
		separate: [1920, 1923],
		tier: () => 'B',
		scope: (y) =>
			y === 1920 ? 'An average of February to December, when the index began.' : undefined
	},
	{
		// Euros of 2025 per mark, to one decimal, so each level is good to about 1% in 1914–15 and
		// 4% in 1919. The index is the inverse.
		area: 'DE',
		source: 'bundesbank-ppe',
		where: 'column “Mark” (the inverse of the mark’s purchasing power)',
		values: Object.fromEntries(
			Object.entries({
				...{
					1873: 8.1,
					1874: 7.9,
					1875: 8.2,
					1876: 8.3,
					1877: 8.5,
					1878: 8.9,
					1879: 9.2,
					1880: 8.8
				},
				...{ 1913: 6.6, 1914: 6.6, 1915: 4.9, 1916: 3.7, 1917: 2.9, 1918: 2.1, 1919: 1.4 }
			}).map(([y, v]) => [y, 1 / v])
		),
		separate: [1873, 1919],
		tier: () => 'C',
		scope: (y) =>
			y < 1881
				? 'Based on prices in Nuremberg, the only city covered.'
				: 'The Bundesbank marks 1914–1921 as “major uncertainty”: rationing and controls held official prices below what many people paid.'
	},
	{
		// The World Bank starts in 2005; the two indices move alike from there.
		area: 'BA',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [1995, 2004],
		tier: (y) => (y < 1998 ? 'C' : 'B'),
		scope: (y) =>
			y < 1998
				? 'An IMF estimate in convertible-mark terms, for a country then using several currencies.'
				: undefined
	},
	{
		// Yearly changes of +44,069% (1993), +780% (1994) and −12% (1995), as an index on 1995 = 100.
		// The report's +73,109% for 1992 starts from 1991's Yugoslav dinar.
		// Constant units: 10,000 of the first dinar became one new one in 1994, 100 of those a mark.
		// A check in Deutsche Marks: from 1991 to 1995 prices rise about threefold, as in a siege.
		area: 'BA',
		source: 'imf-cr-96-104',
		where: 'table 15, p. 86 (retail prices, annual percent change)',
		values: {
			1995: 100,
			1994: 100 / 0.88,
			1993: 100 / 0.88 / 8.8,
			1992: 100 / 0.88 / 8.8 / 441.69
		},
		replaces: [1992, 1994],
		tier: () => 'D',
		scope: () =>
			'Wartime prices under siege and shortage, in the area the government held (the Federation from 1994). The IMF calls the country’s statistics then “unusually chaotic”.'
	},
	{
		// R-022. The World Bank's 1993 value isn't the mean of the IMF's own months (0.462 against 0.317),
		// so 1993→94 comes out at +3,374%. The statistics office's months give +4,940%, the IMF's
		// months +4,966%. 1992→93 is +3,732% (EBRD: 3,731.8). Averages of 12 months, January 1993 = 100.
		area: 'AM',
		source: 'wb-arm-1996',
		where: 'table 2 (World Bank, 1996)',
		values: { 1992: 33.3417, 1993: 1277.667, 1994: 64389.77 },
		replaces: [1992, 1993],
		replaced: 'Replaces the World Bank’s figure for 1993, which isn’t the average of its months.',
		tier: () => 'C'
	},
	{
		// R-193. WEO has 1993 at 11.86 times 1992 and 1994 at 2.81 times 1993. The statistics office's months
		// average to 13.09 and 3.78; the World Bank prints 1,311.5% and 378.1% for the same years.
		area: 'KG',
		source: 'wb-kgz-1995',
		where: 'table 9-2A (World Bank, 1995), the mean of the year’s months',
		values: KYRGYZ_CPI,
		replaces: [1992, 1993],
		replaced:
			'Replaces the IMF’s figures for 1992 and 1993, which aren’t the averages of the months: 1994 comes out at 2.8 times 1993 there, and 3.8 times by the country’s own statistics.',
		tier: () => 'C'
	},
	{
		// R-022. WEO's 1992→93 (+1,662%) is the EBRD's 1,662.3. Its 1994 isn't used: +1,402% against
		// the World Bank's +1,877% and the EBRD's 1,892.0.
		area: 'KZ',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [1992, 1992],
		tier: () => 'C',
		scope: () => 'The IMF says national sources can’t confirm data before 1996.'
	},
	{
		// R-022. WEO's 1982–87 changes are the IMF estimates printed in the World Bank's 1988 memorandum
		// (table 8.4). Its 1990 (−26%) is a break of base and isn't used.
		area: 'LA',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [1981, 1987],
		tier: () => 'C',
		scope: () => 'IMF staff estimates, for a country with official and parallel-market prices.'
	},
	{
		// R-192. Clio's rates are mostly of food and swing nearly three times as much as Metz's. Metz's own headline index
		// rises 1.29 times over 1870–81, his prices of eight groups of goods 1.04 and the Macrohistory database 1.07, so
		// the groups are used from 1850. The Bundesbank's 1873–80 are Nuremberg only. Over 1881–1913 the official food index
		// rises 1.35 times, the groups 1.18 and Macrohistory 1.22.
		area: 'DE',
		source: 'rahlf-2015',
		where: 'tables 14.4 and 10.4',
		values: GERMANY_CPI,
		replaces: [1834, 1912],
		chain: 'end',
		replaced:
			'Replaces Clio Infra’s rates to 1872, mostly of food prices, the Bundesbank’s figures for 1873–1880, from Nuremberg alone, and the official index for 1881–1912, of food only.',
		tier: () => 'C',
		scope: (y) =>
			y < 1850
				? 'Metz’s consumer price index, mostly of food, joined on the average of 1850–1859, so the step from 1849 to 1850 is uncertain.'
				: 'Made from his prices of food, rent, fuel, household goods, clothing, health, education and transport, weighted by what people consumed in 1913.'
	},
	{
		area: 'DE',
		source: 'pfister-2010',
		where: 'appendix 2.1, column 2',
		values: GERMANY_EARLY_CPI,
		replaces: [1500, 1833],
		chain: 'end',
		replaced: 'Replaces Clio Infra’s rates from 1800, mostly of food prices.',
		tier: () => 'D',
		scope: (y) =>
			y < 1800
				? 'The price of a basket (food, beer, fuel, linen, soap and light, without rent) in grams of silver, in two to seven towns at a time, Gdansk and Strasbourg among them: averages of five years, with equal steps between them, so a year of famine doesn’t show. Pfister calls the index highly tentative. His figures for 1620 and 1760, when coins were debased, are left out.'
				: 'The price of a basket in grams of silver, in ten towns, and only three after 1810: averages of five years, with equal steps between them, so a year of famine such as 1817 doesn’t show.'
	},
	{
		// R-192. The official index recorded set prices while many goods sold for more.
		area: 'CL',
		source: 'diaz-wagner-cpi',
		where: 'table 4.1, the mean of the year’s months',
		values: CHILE_CPI,
		replaces: [1962, 1980],
		chain: 'end',
		replaced:
			'Replaces the official index, which used set prices to August 1973 while many goods sold for more, and then changed its weights. Prices rose about 132,000 times over from 1961 to 1981, against about 49,000 times in the official figures.',
		tier: () => 'B'
	},
	{
		// R-192. Clio takes Chile from Reinhart and Rogoff; to about 1890 its rates sit a year late against
		// the study's (correlation 0.5 when moved a year, 0.1 as dated), and rise less over 1850–1913.
		area: 'CL',
		source: 'diaz-wagner-cpi',
		where: 'table 2.2.1, index C',
		values: CHILE_EARLY_CPI,
		replaces: [1810, 1927],
		chain: 'end',
		replaced: 'Replaces Clio Infra’s rates, which seem dated a year late for much of the 1800s.',
		tier: (y) => (y < 1900 ? 'C' : 'B'),
		scope: (y) =>
			y < 1880
				? 'From the account books of convents and a school around Santiago, every five years; the years between follow wholesale prices, and before 1850 British prices at the exchange rate.'
				: y < 1900
					? 'From the collected prices of 17 goods.'
					: undefined
	},
	{
		// R-192. INDEC's notice of 14 January 2016 recommends San Luis's index and Buenos Aires City's in place of its own.
		area: 'AR',
		source: 'san-luis-ipc',
		where: 'all items, the mean of the year’s months',
		values: SAN_LUIS_CPI,
		replaces: [2007, 2015],
		chain: 'end',
		replaced:
			'Replaces the national statistics office’s index. In January 2016 the office said the section that calculated it had been dismantled, and recommended this one. Prices rose 10 times over from 2006 to 2016, against 3.5 times in the national figures; Neuquén’s index has 10.9 times.',
		tier: () => 'B',
		scope: () => 'Prices in one province, used for the whole country.'
	},
	{
		// R-192, decided by the user on 2027-01-01. Level with the official index at 2013 (40% a year in both);
		// its food basket stays 5 to 6 times over the official index from 2019 to 2024, as the whole is in 2017.
		area: 'VE',
		source: 'cendas-basket',
		where: 'the cost of a month for a family of five, the mean of the year’s months',
		values: CENDAS_YEARS,
		replaces: [2014, 2017],
		chain: 'end',
		joinAt: 2017,
		replaced:
			'Replaces the official index, which counted controlled prices while goods sold for many times more. From 2013 to 2017 this basket rose about 366 times over, against 69 times in the official figures.',
		tier: () => 'C',
		scope: () =>
			'From press reports of the centre’s bulletins. Some months are derived from the cost of food alone, or from the months around them.'
	},
	{
		// R-022. The World Bank's and IMF's months fall 34% from December 1994 to January 1995, a change of
		// base: 1995 comes out at +0.04%. The statistics office's months rise 3.6%; 1995 is +56.8%.
		// 1993 is 1994 less the World Bank's own change (+87.58%), which the same table's months support.
		area: 'MN',
		source: 'wb-mng-1997',
		where: 'table 27 (World Bank, 1997)',
		values: { 1993: 2513.083 / 1.87581, 1994: 2513.083, 1995: 3939.75 },
		replaces: [1994, 1994],
		chain: 'end',
		replaced: 'The World Bank’s index changes base between December 1994 and January 1995.',
		tier: () => 'B'
	},
	{
		// R-022. WEO's 1991→92 (+203%) fits the statistics office's table (about +190%), and 1990→91 (+120%)
		// is the +120.0 printed in the World Bank's 1992 report (table 4.1).
		area: 'MN',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [1990, 1991],
		tier: () => 'C'
	},
	{
		// R-022. Clio Infra gives +91.05% for both 1986 and 1987: one two-year change, spread evenly.
		// The government's index rises 12.3% and 175.7%.
		area: 'MZ',
		source: 'wb-moz-1990',
		where: 'table 4.c (World Bank, 1990)',
		values: {
			1980: 100,
			1981: 103.8,
			1982: 122.4,
			1983: 136.8,
			1984: 157.1,
			1985: 232.1,
			1986: 260.6,
			1987: 718.6
		},
		replaces: [1980, 1986],
		replaced: 'Replaces Clio Infra’s 1985 and 1986, which spread 1987’s jump over two years.',
		tier: () => 'C',
		scope: () => 'The country’s official index then was largely of prices in Maputo.'
	},
	{
		// R-022. The World Bank's 1994 is the mean of October–December only. Averages of the four
		// quarter-end months; 1989 from the table's yearly changes for 1990.
		area: 'KH',
		source: 'wb-khm-1999',
		where: 'table 6 (World Bank, 1999)',
		values: {
			1989: 186.71,
			1990: 458.825,
			1991: 1241.45,
			1992: 2424.75,
			1993: 5151.1,
			1994: 4785.75,
			1995: 5121
		},
		replaces: [1989, 1994],
		replaced: 'Replaces the World Bank’s figure for 1994, which covers October to December only.',
		tier: () => 'C',
		scope: () => 'The average of four months in each year.'
	},
	{
		// R-022. The World Bank's 1996 is December's index alone, so 1997 comes out at +35.8%; the IMF
		// gives 69.0 (interim PRSP, 2000, table 2). 1980–85 left out: no second source.
		area: 'ST',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [1986, 1996],
		replaced: 'Replaces the World Bank’s figure for 1996, which is December’s alone.',
		tier: () => 'C'
	},
	{
		// The World Bank starts in 1987, with the same year-on-year changes.
		area: 'GW',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [1980, 1986],
		tier: () => 'B'
	},
	{
		// R-028. World Bank, Guinea-Bissau: An introductory basic economic report (3529-GUB, 1982), vol. 1, p. iv,
		// "Consumer Price Index (1976=100)", read on the page image. P. 38: "a rough (and probably low)
		// approximation of the actual price trend, especially during 1975-77".
		area: 'GW',
		source: 'wb-gnb-1982',
		where: 'p. iv (1976 = 100)',
		values: { 1975: 98, 1976: 100, 1977: 109.5, 1978: 116, 1979: 140.6, 1980: 221 },
		// The start of the series here, chained at 1980; 1939–52 is added after it, apart.
		replaces: [1975, 1979],
		tier: () => 'D',
		scope: () => 'The report calls it a rough and probably low estimate.'
	},
	{
		// The World Bank's 2001 value falls 9.6% and then rises 33.8%; its 2000→2002 change
		// matches the WEO's within 0.2%, so 2001 alone is off. Chained at 2000 and 2002.
		// Must come before the 1997–98 entry, which moves the years before it.
		area: 'LS',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [2001, 2001],
		replaced:
			'Replaces the World Bank’s figure, which falls 9.6% and then rises 33.8% where the IMF’s series rises 8.0% and 12.2%.',
		tier: () => 'B'
	},
	{
		// R-109. The IMF’s months fall 24% from December 2009 to January 2010. The IMF staff table in the
		// World Bank’s March 2011 report has +46.2% and +23.5%, against +2.8% and +7.1% here before.
		area: 'CD',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [2009, 2009],
		chain: 'end',
		replaced: 'The World Bank’s index changes base between December 2009 and January 2010.',
		tier: () => 'B'
	},
	{
		// R-109. 1990 is +5.1% (this source); 1991 is +161.1% (EBRD and WEO), the National Bank’s months
		// giving the same. The World Bank’s index has +230.6%, and Clio Infra’s 1990 (+127.9%) is wrong.
		area: 'RO',
		source: 'wb-rou-1991',
		where: 'paragraph 1.67, p. 33',
		values: { 1989: 100, 1990: 105.1, 1991: 105.1 * 2.611 },
		replaces: [1990, 1990],
		chain: 'end',
		replaced: 'The World Bank’s figure for 1990 does not cover the whole year.',
		tier: () => 'B'
	},
	{
		// R-109. 2009 is the mean of the IMF’s months, January and February divided by 1.367 so that
		// December 2009 is 4.2% above December 2008, as the bank reports; 2008 is 2009 less its 7.3%.
		area: 'LS',
		source: 'cbl-2009',
		where: 'section 3.2.3, p. 16',
		values: { 2008: 90.0915, 2009: 96.6682, 2010: 100 },
		replaces: [2009, 2009],
		chain: 'end',
		replaced: 'The World Bank’s index changes base between February and March 2009.',
		tier: () => 'B'
	},
	{
		// R-109. The IMF’s months fall 15% in January 2013. A World Bank study of 2015 has +2.5% for 2013.
		area: 'DJ',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [2012, 2012],
		chain: 'end',
		replaced: 'The World Bank’s index changes base between December 2012 and January 2013.',
		tier: () => 'B'
	},
	{
		// R-109. The World Bank’s 2002–05 are its 2006–09 again. ECLAC has +3.7% for 2005 and +4.3% for 2006.
		area: 'BZ',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [1998, 2005],
		replaced:
			'Replaces the World Bank’s figures for these years, which repeat the changes of 2002–09.',
		tier: () => 'B'
	},
	{
		// R-109. The World Bank has −10.1% for 2007, between an old index and a new one; the WEO +30.8%.
		area: 'IQ',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [2006, 2006],
		chain: 'end',
		replaced: 'The World Bank’s index starts again on new weights in 2007.',
		tier: () => 'B'
	},
	{
		// R-109. The statistics bureau gave up the arithmetic mean of price ratios in October 2009.
		area: 'KE',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [2006, 2008],
		chain: 'end',
		replaced:
			'The World Bank keeps the old index, whose method overstated price rises; this is the revised one.',
		tier: () => 'B'
	},
	{
		// R-109. The same changes as the IMF’s months (+39.6%, 5.5, 5.4, 10.2). 1988 is left out of the values:
		// this table starts a new index there.
		area: 'NG',
		source: 'cbn-2002',
		where: 'table C.3.1a, p. 147',
		values: { 1983: 67.9, 1984: 94.8, 1985: 100, 1986: 105.4, 1987: 116.1 },
		replaces: [1984, 1987],
		replaced:
			'Replaces the World Bank’s figures for these years, which are not the averages of their months.',
		tier: () => 'B'
	},
	{
		// R-109. The World Bank’s years are 1.5, 3.5, 10, 150, 900, 2,000 and 14,500 times 1985.
		area: 'HR',
		source: 'imf-cpi',
		where: 'mean of the twelve months (SRP_IX)',
		values: {
			1986: 0.00018081,
			1987: 0.000401893,
			1988: 0.0011905,
			1989: 0.0154391,
			1990: 0.107168,
			1991: 0.240262,
			1992: 1.753656,
			1993: 27.965272
		},
		replaces: [1986, 1992],
		replaced:
			'Replaces the World Bank’s figures for these years, which are rounded to one or two digits.',
		tier: () => 'B'
	},
	{
		// R-109. A World Bank programme document (2004) has +25.2, 32.9, 14.8 and 26.7% for 2000–03, as the WEO;
		// the World Bank’s index has +40.2, 41.5, 9.4 and 29.8%.
		area: 'GH',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [1999, 2004],
		chain: 'end',
		replaced:
			'Replaces the World Bank’s figures for these years, which disagree with Ghana’s official inflation.',
		tier: () => 'B'
	},
	{
		// R-109. The World Bank’s own country strategy (2007) has +6.4% for 2004; its index has −1.7%.
		area: 'MV',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [2002, 2005],
		chain: 'end',
		replaced:
			'Replaces the World Bank’s figures for these years, which miss the price rise of 2004.',
		tier: () => 'B'
	},
	{
		// R-109. 2003 is +4.8% in the IMF’s months and the WEO, +0.8% in the World Bank’s years.
		area: 'GE',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [2002, 2002],
		chain: 'end',
		replaced:
			'The World Bank’s index drops by 4% between 2002 and 2003, which its months do not show.',
		tier: () => 'B'
	},
	{
		// R-109. The IMF has no months from April 1994 to March 1995.
		area: 'RW',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [1994, 1995],
		replaced: 'Replaces the World Bank’s figure for 1995, which covers April to December only.',
		tier: () => 'C',
		scope: () => 'The IMF has no monthly prices from April 1994 to March 1995.'
	},
	{
		// R-109. The government’s 2004 report has +5.3% for 2002 and +2.37% for 2003; the World Bank +7.8 and +0.5%.
		area: 'AL',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [2002, 2002],
		replaced: 'Replaces the World Bank’s figure for 2002, which is not the average of its months.',
		tier: () => 'B'
	},
	{
		// The World Bank series has no 1997–98 and resumes in 1999 37% below 1996: a change of base,
		// since the WEO (one series from 1980, matching the World Bank's yearly changes within 2.4
		// points over 1991–96 and 0.4 over 1999–2004) rises 26% over 1996–99. Bridged with the WEO, chained at 1999; the
		// World Bank years before are moved to join it at 1996.
		area: 'LS',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [1997, 1998],
		chain: 'end',
		replaced:
			'The World Bank series has no data for these years and resumes in 1999 on a different base.',
		tier: () => 'B'
	},
	{
		// The Statistical Office's own join across the 1945–46 hyperinflation: opening forint prices
		// (August 1946) were 3.7 times 1938's in pengő. The index is in constant units, and the lineage
		// turns 4 × 10²⁹ pengő into a forint. Other official figures are a little lower: 3.5 (1948
		// yearbook) and 3.43 (National Bank), both against August 1939. 1945 waits for monthly data (M6).
		area: 'HU',
		source: 'marton-2012',
		where: 'table 2, p. 378 (opening prices of 1946, 1938 = 1, forints per pengő)',
		values: { 1938: 1, 1946: 3.7 * 4e29 },
		separate: [1938, 1946],
		tier: (y) => (y === 1938 ? 'B' : 'C'), // 1938 is only the base; crossing to 1946 is C
		scope: () =>
			'It compares controlled prices: opening forint prices were set by decree. Official comparisons range from 3.4 to 3.7 times pre-war prices.'
	},
	{
		// 1952 = 100 to 1960, then 1960 = 100 to 1968 (part I, table 7), then 1968 = 100 (part II, table 14).
		area: 'HU',
		source: 'marton-2012',
		where: 'table 7, p. 385, and part II, table 14, p. 492 (all items)',
		// prettier-ignore
		values: {
			1952: 100, 1953: 99.6, 1954: 94.7, 1955: 93.9, 1956: 93.0, 1957: 95.2, 1958: 95.5,
			1959: 94.3, 1960: 94.9,
			...Object.fromEntries(
				[100.9, 101.4, 100.8, 101.2, 101.9, 103.1, 103.5, 103.2].map((v, i) => [1961 + i, v * 0.949])
			),
			...Object.fromEntries(
				[101.4, 102.8, 104.8, 107.8].map((v, i) => [1969 + i, v * 1.032 * 0.949])
			)
		},
		replaces: [1953, 1971],
		chain: 'end',
		replaced:
			'Replaces Clio Infra’s figures, which are blank in six of these years and have prices up 13% in 1956, where the official index has −1%.',
		tier: () => 'B',
		scope: () => 'Most prices were set by the state, and shortages don’t show in the index.'
	},
	{
		// R-028. Marton (2012), table 3, p. 381 (1946 = 100): 151 in 1949, 262 in 1952. The years between are Clio
		// Infra's (152.0 and 271.4), with the difference spread evenly between those points. Chained at 1952; 1946
		// and the years before it move with it, so 1946 stays 3.7 times 1938.
		area: 'HU',
		source: 'marton-2012',
		where: 'table 3, p. 381 (1946 = 100)',
		// prettier-ignore
		values: {
			1946: 100, 1947: 112.0524, 1948: 117.0826, 1949: 151, 1950: 157.572, 1951: 190.4574, 1952: 262
		},
		replaces: [1947, 1951],
		chain: 'end',
		tier: () => 'C',
		scope: (y) =>
			y === 1949
				? undefined
				: 'Between 1946, 1949 and 1952, the changes are Clio Infra’s, fitted to the official figures.'
	},
	{
		// Budapest, base 1913, shifted to 1929 = 100; food, fuel and light, clothing and rent (A–D).
		// No 1944 figure. Clio Infra follows this index (within about a point a year, 1925–43), so
		// it extends the run to 1924 and 1944; 1945's hyperinflation (Clio: +21,616%) is left out.
		// The 1938 figure is shared with the entry above, which joins it to the forint.
		area: 'HU',
		source: 'lon-syb-1942-44',
		where: 'table 95, p. 198 (cost of living, Budapest, 1929 = 100)',
		values: {
			1929: 100,
			1930: 90.5,
			1931: 85.7,
			1932: 83.3,
			1933: 77.3,
			1934: 75.8,
			1935: 77.7,
			1936: 82.0,
			1937: 87.3,
			1938: 87.8,
			1939: 86.5,
			1940: 93.8,
			1941: 110.7,
			1942: 128.9,
			1943: 151.8
		},
		separate: [1924, 1944],
		tier: () => 'B',
		scope: () => 'The index covers Budapest only, and excludes miscellaneous items.'
	},
	{
		// The same Budapest index on 1914 = 100 (1924 carries a footnote, so the run starts in
		// 1925); chained to the 1942/44 figures at 1929 (Clio Infra leaves 1929 blank).
		area: 'HU',
		source: 'lon-syb-1931-32',
		where: 'table 135 a), p. 317 (cost of living, Budapest)',
		values: { 1925: 109, 1926: 102, 1927: 111, 1928: 117, 1929: 117 },
		separate: [1924, 1929],
		tier: () => 'B',
		scope: () => 'The index covers Budapest only, and excludes miscellaneous items.'
	},
	{
		// R-020, the user's decision of 2026-12-19. Benő Gál's index for the trade unions, in paper korona.
		// Yearly averages worked out from Botos's monthly changes, chained between the year-end levels in the
		// entry below, with the closing error (1%, 12% and 3%) spread evenly. 1925: December 1924, June 1925
		// and Botos's fall of 9.5% over the year. The arithmetic is in R-020's derive-east-europe.py.
		// It replaces Clio Infra's 1924, which is the level of December, after prices had tripled.
		area: 'HU',
		source: 'botos-2015',
		where:
			'tables 6–9, pp. 118–132 (monthly changes), between the year-end levels in The Cost of Living in Foreign Countries (1927), table 43, p. 207',
		values: { 1922: 13_932.3, 1923: 221_704.6, 1924: 1_636_329.4, 1925: 2_000_184 },
		separate: [1922, 1925],
		tier: () => 'C',
		scope: () =>
			'Budapest only. This year’s average is worked out from monthly changes. Rents were held down, so anyone outside rent control paid more.'
	},
	{
		// The same index, from its levels at each year's end (July 1914 = 100). 1915–20: the mean of a steady
		// rise between two Decembers; 1914 from July; 1921 through July (Botos: −7.82%, then +47.54%).
		area: 'HU',
		source: 'nicb-1927',
		where: 'table 43, p. 207 (Budapest, July 1914 = 100)',
		values: {
			1914: 107.8,
			1915: 159.4,
			1916: 227.8,
			1917: 351.1,
			1918: 554.1,
			1919: 1264,
			1920: 3072.3,
			1921: 4407.5,
			1922: 13_932.3
		},
		separate: [1914, 1922],
		tier: () => 'D',
		scope: () =>
			'Budapest only. This year’s average is estimated from year-end figures. Rents were frozen and many prices controlled, so people often paid more.'
	},
	{
		// Southern Rhodesia, 6 towns, shifted to 1929 = 100 (original base Aug. 1939; the 1938/39
		// yearbook's provisional 1938 is 89.0). Footnote 2: food, fuel and light, and rent until
		// June 1941, all items from July 1941. No database has Rhodesian prices before 1980 except
		// Clio Infra, whose 1930s changes differ from this index (1938: −2.9% against +2.6%), so
		// this run starts the series and Clio extends it (1945–2007, and back to 1926).
		area: 'ZW',
		source: 'lon-syb-1942-44',
		where: 'table 95, p. 196 (cost of living, Southern Rhodesia, 6 towns, 1929 = 100)',
		values: {
			1929: 100,
			1930: 99.7,
			1931: 96.3,
			1932: 91.7,
			1933: 87.4,
			1934: 86.2,
			1935: 85.4,
			1936: 84.7,
			1937: 87.5,
			1938: 89.8,
			1939: 90.4,
			1940: 91.5,
			1941: 95,
			1942: 101,
			1943: 107,
			1944: 111
		},
		separate: [1926, 2007],
		tier: () => 'B',
		scope: (y) =>
			y < 1941
				? 'The index covers six towns, and only food, fuel and light, and rent.'
				: y === 1941
					? 'The index covers six towns; from July 1941 it covers all items (before, only food, fuel and light, and rent).'
					: 'The index covers six towns.'
	},
	{
		// Cairo, base Jan. 1913–July 1914, shifted to 1929 = 100 (one decimal); the 1942/44
		// yearbook (table 95, p. 196) rounds to whole numbers and gives 87 for both 1938 and 1939,
		// so 1939 is taken as no change. Clio Infra follows this index to 1920 and from 1939 but
		// not between (86 against 148 in 1930 on 1914 = 100). Must come before the 1931/32 entry,
		// which chains to its 1929.
		area: 'EG',
		source: 'lon-syb-1938-39',
		where:
			'table 122, p. 234 (cost of living, Cairo, 1929 = 100), joined to 1939 through the 1942/44 yearbook (table 95, p. 196: 87 for both 1938 and 1939)',
		values: {
			1929: 100,
			1930: 98.0,
			1931: 91.4,
			1932: 87.4,
			1933: 82.8,
			1934: 84.1,
			1935: 86.1,
			1936: 86.1,
			1937: 85.4,
			1938: 86.7,
			1939: 86.7
		},
		replaces: [1929, 1938],
		chain: 'end',
		replaced: EGYPT_REPLACED,
		tier: () => 'B',
		scope: () => 'The index covers Cairo only.'
	},
	{
		// Cairo, 1914 = 100 (base Jan. 1913–July 1914). Its 1931 average (121) is a misprint: the
		// months run 134–142, and the 1932/33 yearbook (table 125, p. 270) prints 138.
		area: 'EG',
		source: 'lon-syb-1931-32',
		where: 'table 135 a), p. 316 (cost of living, Cairo, 1914 = 100)',
		values: {
			1920: 237,
			1921: 196,
			1922: 176,
			1923: 162,
			1924: 161,
			1925: 165,
			1926: 160,
			1927: 153,
			1928: 152,
			1929: 151
		},
		replaces: [1921, 1928],
		chain: 'end',
		replaced: EGYPT_REPLACED,
		tier: () => 'B',
		scope: () => 'The index covers Cairo only.'
	},
	{
		// 16 towns, 1923 = 100 (italic: a base later than 1914). Clio Infra rises 3% over 1923–31
		// where this index falls 24%. Discontinued after 1931 (absent from the 1932/33 yearbook);
		// the Banco de la República's food index carries it on (next entry). It appears to be that bank's
		// index too, so food only (R-017).
		area: 'CO',
		source: 'lon-syb-1931-32',
		where: 'table 135 a), p. 316 (cost of living, 16 towns, 1923 = 100)',
		values: {
			1923: 100,
			1924: 100,
			1925: 102,
			1926: 125,
			1927: 112,
			1928: 117,
			1929: 112,
			1930: 87,
			1931: 76
		},
		replaces: [1924, 1931],
		replaced:
			'Replaces Clio Infra’s figures, which rise 3% over 1923–1931 where this index falls 24%.',
		tier: () => 'B',
		scope: () => 'The index appears to cover food only, in 16 towns.'
	},
	{
		// R-017: 15 foods in 16 towns. The Contraloría's food index for Bogotá has the same turns.
		area: 'CO',
		source: 'banrep-revista',
		where: 'nos. 98 (p. 440) and 110 (p. 451), and 1939, p. 307 (food prices, 1923 = 100)',
		values: { 1931: 70, 1932: 57, 1933: 58, 1934: 81, 1935: 84, 1936: 90, 1937: 91 },
		replaces: [1932, 1936],
		chain: 'end',
		replaced:
			'Replaces Clio Infra’s figures, which show prices rising 38% in 1933, where this index and another for Bogotá rise 2%.',
		tier: () => 'C',
		scope: () => 'The index covers food only: 15 foods in 16 towns, unweighted.'
	},
	// R-017: one Bangkok index from 1938 to 1960, from three printings, latest first.
	{
		area: 'TH',
		source: 'un-syb-1961',
		where: 'table 162, p. 485 (consumer prices, Bangkok, all items, 1953 = 100)',
		values: {
			1952: 90,
			1953: 100,
			1954: 100,
			1955: 105,
			1956: 111,
			1957: 118,
			1958: 124,
			1959: 119,
			1960: 118
		},
		replaces: [1953, 1959],
		chain: 'end',
		replaced: 'Replaces Clio Infra’s figures, which fall 7% in 1954 and are blank for 1957.',
		tier: () => 'B',
		scope: () => 'The index covers clerical workers and civil servants in Bangkok only.'
	},
	{
		area: 'TH',
		source: 'th-syb-1945-55',
		where:
			'vol. 2, chapter XIV, table 3, p. 502 (cost of living, Bangkok, 1948 = 100; the mean of the months)',
		values: { 1948: 100, 1949: 96.1667, 1950: 99, 1951: 110.1667, 1952: 121.1667, 1953: 134.75 },
		replaces: [1948, 1952],
		chain: 'end',
		replaced: 'Replaces Clio Infra’s figures.',
		tier: () => 'B',
		scope: () => 'The index covers low-salaried workers in Bangkok only.'
	},
	{
		area: 'TH',
		source: 'ibrd-thailand-1950',
		where: 'p. 15 (cost of living, Bangkok, April 1938 to March 1939 = 100)',
		values: {
			1938: 100,
			1939: 100,
			1940: 113,
			1941: 131,
			1942: 177,
			1943: 225,
			1944: 470,
			1945: 902,
			1946: 1070,
			1947: 1250,
			1948: 1250
		},
		replaces: [1938, 1947],
		chain: 'end',
		replaced:
			'Replaces Clio Infra’s figures, which show prices rising 18% in 1945, where this index rises 92%.',
		tier: (y) => (y === 1939 || y === 1943 ? 'D' : y < 1946 ? 'C' : 'B'),
		scope: (y) =>
			[
				'The index covers Bangkok only, and may understate wartime prices.',
				y === 1939
					? 'This year’s figure is the UN’s, a whole number the same as 1938’s.'
					: y === 1942
						? 'This year’s figure is from Ingram, as printed by Huff (2020), p. 344; the UN’s yearbooks agree.'
						: y === 1943
							? 'This year’s figure is an estimate from the UN yearbooks’ whole numbers, which allow 218–228; Ingram gives 265.'
							: undefined
			]
				.filter(Boolean)
				.join(' ')
	},
	{
		// Milan, July 1914 = 100, in lire (the next column, a gold index from 1928, moves the same:
		// 145, 149, 145). Replaces Clio Infra's 1929, which rises 33% and then falls 25%;
		// chained at 1928 and 1930.
		area: 'IT',
		source: 'lon-syb-1931-32',
		where: 'table 135 a), p. 317 (cost of living, Milan, 1914 = 100)',
		values: { 1928: 530, 1929: 545, 1930: 530 },
		replaces: [1929, 1929],
		replaced:
			'Replaces Clio Infra’s figure for 1929, which shows prices rising 33% and then falling 25%.',
		tier: () => 'B',
		scope: () => 'The index covers Milan only.'
	},
	{
		// Bogotá, February 1937 = 100 (italic series, footnote 1). Clio Infra's index follows the
		// same series but leaves 1941 blank (taken as 0%); the yearbook shows a 1.3% fall.
		// 1944/1937 agrees with Clio within 0.4%, so 1938–43 are replaced, chained at 1937 and 1944.
		area: 'CO',
		source: 'lon-syb-1942-44',
		where: 'table 95, p. 196 (cost of living, Bogotá, yearly averages)',
		values: {
			1937: 100.6,
			1938: 113.3,
			1939: 118.3,
			1940: 114.6,
			1941: 113.1,
			1942: 122.8,
			1943: 142.3,
			1944: 171.2
		},
		replaces: [1938, 1943],
		replaced:
			'Replaces Clio Infra’s figures, which leave 1941 blank (taken as no change); the yearbook shows prices falling 1.3% that year.',
		tier: () => 'B',
		scope: () => 'The index covers Bogotá only.'
	},
	{
		// Athens only before 1960 (footnote 15). Replaces Clio Infra's 1955–57, which fall 25% and
		// then rise 41%; chained at 1954 and 1958.
		area: 'GR',
		source: 'un-syb-1961',
		where: 'table 162, p. 482 (consumer prices, all items, 1953 = 100)',
		values: { 1953: 100, 1954: 115, 1955: 122, 1956: 126, 1957: 129, 1958: 131, 1959: 134 },
		replaces: [1955, 1957],
		replaced:
			'Replaces Clio Infra’s figures for 1955–1957, which show prices falling 25% and then rising 41%.',
		tier: () => 'B',
		scope: () => 'The index covers Athens only.'
	},
	{
		// Seoul; footnote 2: excluding rent before 1955. Replaces 1952–59, which Clio Infra's
		// −20% for 1960 had put out of line with the World Bank index; chained at 1960.
		area: 'KR',
		source: 'un-syb-1961',
		where: 'table 162, p. 483 (consumer prices, Seoul, all items, 1953 = 100)',
		values: {
			1952: 66,
			1953: 100,
			1954: 137,
			1955: 231,
			1956: 284,
			1957: 350,
			1958: 339,
			1959: 353,
			1960: 382
		},
		replaces: [1951, 1959],
		replaced:
			'Replaces Clio Infra’s figures, which a 20% fall in 1960 (not in the yearbook) had put out of line with the World Bank index.',
		tier: () => 'B',
		scope: (y) => `The index covers Seoul${y < 1955 ? ' and excludes rent before 1955' : ''}.`
	},
	{
		// R-174: Kim and Park's index, as Jeon reprints it; by its abstract it rests on monthly surveys of
		// the wholesale prices of consumer goods. It joins the colonial years, which nothing did before, to the later ones.
		area: 'KR',
		source: 'jeon-2019',
		where: 'table 3, p. 22 (consumer prices, Seoul, 1936 = 1)',
		values: {
			1936: 1,
			1937: 1.06,
			1938: 1.198,
			1939: 1.337,
			1940: 1.434,
			1941: 1.491,
			1942: 1.621,
			1943: 1.841,
			1944: 2.211,
			1945: 14.57,
			1946: 148.3,
			1947: 383.7,
			1948: 643.9,
			1949: 853,
			1950: 1475,
			1951: 7585,
			1952: 16997
		},
		replaces: [1936, 1951],
		chain: 'end',
		tier: (y) => ([1945, 1946, 1947, 1951].includes(y) ? 'D' : 'C'),
		scope: (y) =>
			`Worked out by Kim and Park (2007) from wholesale prices of consumer goods in Seoul.${y >= 1940 && y <= 1945 ? ' It rose little until 1945, under wartime price controls, so it probably understates what people paid.' : ''}`
	},
	{
		// Iraq's Central Statistical Organization index, as compiled by ESCWA from the CSO's
		// Annual Abstract of Statistics and IMF IFS. The 13th issue (1992) prints no values for
		// 1987–1990, so 1987 is the last published year.
		area: 'IQ',
		source: 'escwa-sa-1989',
		where: 'table VIII-5, p. 145 (consumer prices, general index, 1980 = 100)',
		values: {
			1978: 77.8,
			1979: 85.5,
			1980: 100,
			1981: 111.4,
			1982: 136.0,
			1983: 152.4,
			1984: 164.3,
			1985: 171.3,
			1986: 173.5,
			1987: 197.8
		},
		tier: () => 'A'
	},
	{
		// Bandar Seri Begawan; footnote 2: excluding rent. The 1980 column is blank.
		area: 'BN',
		source: 'un-syb-1981',
		where: 'table 37, p. 169 (Brunei, Bandar Seri Begawan, all items, 1970 = 100)',
		values: { 1977: 162, 1978: 165, 1979: 169 },
		tier: () => 'B',
		scope: () => 'The index covers Bandar Seri Begawan only and excludes rent.'
	},
	{
		// Aruba was part of the Netherlands Antilles until 1986. Footnote 20: "Curaçao, Aruba
		// and Bonaire; beginning 1983, Curaçao and Bonaire" (footnote 13: linked to the former
		// series). 1980–84 matches Aruba's own index (+25.0% vs +24.6%).
		area: 'AW',
		source: 'un-syb-1985',
		where: 'table 26, p. 117 (Netherlands Antilles, all items, 1980 = 100)',
		values: { 1980: 100, 1981: 112, 1982: 119, 1983: 122, 1984: 125 },
		tier: (y) => (y >= 1983 ? 'C' : 'B'),
		scope: (y) =>
			y >= 1983
				? 'Aruba was part of the Netherlands Antilles; from 1983 that index covers Curaçao and Bonaire only, so this year uses neighbouring islands’ prices.'
				: 'Aruba was part of the Netherlands Antilles; this is the index for Curaçao, Aruba and Bonaire together.'
	},
	{
		// IMF Country Report 96/44, table 15: the expatriate index ("for expatriates only",
		// table 1, footnote 1), 1989 = 100. 1990 is derived from the 1991 change (+6.8%).
		// Its yearly changes are the IMF's consumer prices for Djibouti, so the WEO 1990s
		// values are this index too.
		area: 'DJ',
		source: 'imf-cr-96-44',
		where: 'table 15, p. 15 (expatriate consumer price index, general index, 1989 = 100)',
		values: { 1989: 100, 1990: 113.7 / 1.068, 1991: 113.7, 1992: 117.6, 1993: 122.8, 1994: 130.8 },
		tier: () => 'C',
		scope: (y) =>
			`${EXPAT}${y === 1990 ? ' The 1990 value is derived from the 1991 change (+6.8%).' : ''}`
	}
];

/** Djibouti's consumer prices in the 1990s cover expatriate households only. */
export const EXPAT =
	'The index covers expatriate households only (the IMF’s consumer prices for Djibouti then), standing in for national prices.';

/**
 * Years from which an economy's main series is not chained to the years before: the World Bank
 * series has an older run left on its own base, with missing years between, so the two runs
 * can't be compared. The build fails on any gap that implies prices fell more than 10% unless
 * it is listed here.
 *   - Iraq: 1960–1978 on its own base (1975 ≈ 100), 1990 on at 2010 = 100. ESCWA fills to 1987.
 *   - Djibouti: 1979–1987 (1987 = 123) doesn't fit the expatriate index from 1989 (IMF CR 96/44)
 *     and the WEO, chained at 2000; nothing covers 1988.
 *   - Macau: 1939–1952 on 1939 = 100 (R-112); nothing covers 1953–1987.
 *   - Portugal's African colonies (R-114), from 1939: Mozambique to 1976 (1977–79 have only an assumed
 *     2% a year), Angola to 1962, Guinea-Bissau to 1952, São Tomé to 1953. Cape Verde, to 1978, is
 *     joined below (CPI_JOINS).
 *   - Zimbabwe: the index up to 2007 is in Zimbabwe dollars, and from 2009 in US dollars. The two are
 *     joined below (CPI_JOINS).
 *   - Bulgaria: nothing printed covers 1948–51, only a chart (R-020); the user chose to leave them blank.
 */
export const CPI_BREAKS: Record<string, number[]> = {
	AL: [1989],
	AO: [1990],
	CV: [1980],
	GW: [1975],
	// R-021: no change is printed across the currency reform of November 2009 (north-korea-prices.ts).
	KP: [2010],
	MZ: [1980],
	ST: [1986],
	// R-021: the Falklands' index without rent stops in 1988; the one with rent starts in 1990.
	FK: [1990],
	BG: [1952],
	IQ: [1990],
	MO: [1988],
	// R-067: Kyoto's prices have nothing for 1763–1790; they really fell about 12% across it.
	JP: [1791],
	RO: [1950],
	DJ: [1989],
	ZW: [2009],
	// R-124: Bukhara's prices of 1862–71 in roubles and tenga, and Saigon's to 1973 in piastres.
	UZ: [1991],
	VN: [1980],
	// R-154: nothing covers 1949–52, and Czechoslovakia changed its money in June 1953.
	CZ: [1953],
	// R-021: Aden's index of 1965–67 has a base of its own, and nothing covers 1968 and 1969.
	YD: [1970]
};

/**
 * Breaks bridged by an estimate: prices in year `years[1]` were `ratio` times those of `years[0]`,
 * in one unit throughout. Conversions across it are rated `tier`, D by default, and show the note.
 */
export interface CpiJoin {
	at: number;
	years: [from: number, to: number];
	ratio: number;
	/** D unless the join rests on an index with both sides on one base. */
	tier?: Tier;
	note: string;
}

/**
 * Zimbabwe, 1996 to 2011, through US dollars. In 1996 the market set the rate (10.0137 per US
 * dollar), and from 2009 prices were in US dollars, so what is missing is how far dollar prices rose.
 * Three estimates (2011 / 1996):
 *   - 1.39: price levels relative to the United States (World Bank PA.NUS.PPP × 2,498.7242: 0.5383
 *     and 0.5201), times US consumer prices (71.93 and 103.16). Used: it is the middle one.
 *   - 2.01: GDP in current over constant US dollars (World Bank).
 *   - 0.77: the household consumption deflator in US dollars (Penn World Table 11.0).
 * The anchor is before 2001: from then official prices and market rates part, and price levels
 * taken from them (the 2005 survey's among them) are several times out.
 */
const ZW_DOLLAR_PRICES = (0.5201 / 0.5383) * (103.1568 / 71.9312);
/** First dollars in a US dollar from 2009: three redenominations, then 250 to 1. */
const ZW_UNITS = 1000 * 1e10 * 1e12 * 250;

export const CPI_JOINS: Record<string, CpiJoin> = {
	// R-029. The Bank of Greece's index has 1938 = 100 in new drachmas, 1,895.7 in 1945 (sources/older-inflations.ts).
	// The check: Athens's cost of living in the UN yearbook is 101 in 1938 and 17,586 in 1947, 174.1 times;
	// through this join 1947 is about 167 times 1938.
	GR: {
		at: 1945,
		years: [1938, 1945],
		ratio: 18.957 * 50e9,
		tier: 'C',
		note: 'Prices up to 1943 are joined to those from 1945 by the Bank of Greece’s price index, which is on a pre-war base both before and after the reform of November 1944: 1945 was 19 times 1938 in new drachmas, each worth 50 billion old ones. The UN’s index for Athens agrees within 5% over 1938–47.'
	},
	// R-020, the user's decision of 2026-12-19. Warsaw, 1937 = 100: 98 in 1938 (un-syb-1951, p. 429) and 7,597 in
	// 1945 (un-syb-1948, p. 368, footnote 11: "1937–1948: original base 1937 = 100"), in złoty throughout.
	PL: {
		at: 1945,
		years: [1938, 1945],
		ratio: 7597 / 98,
		note: 'No index covers Poland year by year in 1940–44. Prices up to 1939 are joined to those from 1945 by the UN’s index for Warsaw, which has both sides of the war on one base: 1945 was 77.5 times 1938. Its 1945 covers part of the year. The Polish statistical office’s index of free-market prices has 87 times.'
	},
	// R-135, the user's decision of 2026-12-20: 99 in 1957 and 101 in 1960 (un-syb-14, p. 483).
	// R-020, proposed 2026-12-24. The yearbook of 1956, table 16, pp. 78–79, prices 80 goods in state shops in
	// both 1939 (old leva) and 1952 (new leva). The geometric mean of the 80 ratios, at 25 old leva a new
	// one, is 12.78 (food 11.98, other goods 13.59; the median 13.64); derived. Through this join 1952 is
	// 2.0 times 1947; the chart of Simeonova-Ganeva et al. (2023, p. 248) reads about 1.7.
	BG: {
		at: 1952,
		years: [1939, 1952],
		ratio: 12.78,
		note: 'No index spans the war and the currency reform of 1952. Prices up to 1947 are joined to those from 1952 by the state-shop prices of 80 goods in Bulgaria’s yearbook for 1956: what cost 100 old leva in 1939 cost about 51 new ones, or 1,280 old, in 1952. The goods are not weighted, and a published chart suggests about 15% less, so treat a result across 1948–51 as rough.'
	},
	// R-078: the geometric mean over 22 goods priced in Shanghai in both years (19,135.9 old renminbi for
	// one fabi of 1937), in fabi. The user chose to join them, at D (2026-12-17).
	CN: {
		at: 1950,
		years: [1937, 1950],
		ratio: 19_135.9 * 3_000_000 * 100_000,
		note: 'No index spans the change from the gold yuan to the renminbi in 1949. Prices in 1950 are joined to those of 1937 by the wholesale prices of 22 goods in Shanghai: what cost one yuan in 1937 cost about 19,100 old renminbi in 1950. Other estimates run from 15,000 to 28,000, so a result across 1949 could be out by half.'
	},
	// R-114: only 1979 has no index. The UN's deflator for the whole economy (un-ama) gives 1979, the
	// IMF's World Economic Outlook 1980. The user chose to join them, at D (2026-12-18).
	CV: {
		at: 1980,
		years: [1978, 1980],
		ratio: 1.0955 * 1.15071305,
		note: 'No index covers Cape Verde in 1979. Prices up to 1978 are joined to those from 1980 by an estimate: a rise of 9.5% in 1979, the UN’s figure for the whole economy, then the IMF’s 15.1% in 1980. Prices had risen 44% in 1978, so the true rise could be about a third larger.'
	},
	ZW: {
		at: 2009,
		years: [1996, 2011],
		ratio: (ZW_DOLLAR_PRICES * ZW_UNITS) / 10.0137,
		note: 'No index spans the end of the old Zimbabwean dollar. Prices before 2008 are joined to those from 2009 by an estimate: between 1996, when the market set the exchange rate, and 2011, prices in US dollars rose 39%, going by the World Bank’s price levels. Other estimates run from a fall of 23% to a doubling, so a result across 2008 could be out by half.'
	}
};
