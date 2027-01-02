/**
 * Hand-curated corrections to the history data, from the data audit. Each entry states why it
 * exists; the validation check (validate.ts) is there to catch new problems of the same kind.
 */
import {
	CHINA_1945,
	GOLD_YUAN_FALL,
	MANCHURIA_1945,
	ORI_END,
	PEIPING_1945,
	PIASTRE_1961,
	PIASTRE_1962,
	R174_PEGS
} from './sources/gap-years-r174.js';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { worstTier } from '../../src/lib/domain/reliability.js';
import {
	beyer1823,
	dargent2021,
	BOOKS,
	becker1968,
	book,
	citeText,
	daiIchi1909,
	doc,
	factbook,
	gouge1852,
	lemkin,
	logofet1911,
	masalsky1913,
	mccullough1983,
	mccullough1984,
	mulhall1869,
	novaScotia1864,
	read,
	sapequesPress,
	schroeder1905,
	type Citation,
	wiki,
	wolbers1861,
	stipriaan1993,
	eyma1802,
	fabius1917,
	bisReport,
	butlin1953,
	flatt1988,
	commercialRelations1856,
	commercialRelations,
	garciaCompendio,
	garciaCompendio5,
	garciaModerna,
	armas2001,
	bcrpSeries,
	newfoundlandAct1862,
	schoenrich1918,
	statesman1899,
	little2017,
	pacificIslandsMonthly,
	knapman1987,
	agote1887,
	lewellin1833,
	macgregor1833,
	surinameOrdinances,
	lans1842,
	graham1988,
	deleage1887
} from './cite.js';
import {
	GUADELOUPE,
	MARTINIQUE,
	MARTINIQUE_ORDERS,
	REUNION,
	stepAverage,
	yearlyPremiums
} from './island-premiums.js';
import { MANILA_1954 } from './sources/city-prices.js';
import {
	COLOMBIA_1921,
	COLOMBIA_1930,
	EAST_GERMANY_1951,
	SIAM_FOOD,
	CUBA_COD_1932,
	SIAM_RICE_1931,
	SIAM_RICE_EXPORTS,
	VENEZUELA_1921
} from './sources/second-pass-prices.js';
import { CUBA_NOTE_YEARS } from './sources/cuba-notes.js';
import { DENIZET_1861 } from './sources/guadeloupe-carried.js';
import { FIVE_GOURDES } from './sources/haiti-fx.js';
import { DOLLARS_PER_POUND, haitiWarYear } from './sources/haiti-war.js';
import { AMSTERDAM_AGIO, MCCUSKER_AGIO_CITE } from './sources/mccusker.js';
import type { CurrencyId, EconomyId, Tier } from '../../src/lib/domain/types.js';

type Point = { value: number; source: string; tier: Tier; note?: string };
type Points = Map<number, Point>;

/**
 * Clio Infra series in another unit than the rest, found by checking every country against the
 * Federal Reserve's table of New York rates (1943, table 173) and against cited fixed rates. Its
 * figures are multiplied by `times`, or are per pound sterling and taken to the dollar with its own
 * sterling rate.
 */
export const CLIO_UNITS: {
	area: string;
	years: [number, number];
	times: number | 'per pound';
	note: string;
}[] = [
	{
		area: 'BE',
		years: [1927, 1940],
		times: 5,
		note: 'Clio Infra gives these years in belgas, the unit of 5 francs that foreign exchange was quoted in: multiplied by 5. The Federal Reserve’s New York rates, also in belgas, are the same.'
	},
	{
		area: 'BG',
		years: [1919, 1939],
		times: 10,
		note: 'Clio Infra’s figures are a tenth of what New York quoted in every year from 1922 to 1938 (Federal Reserve, Banking and Monetary Statistics, 1943, table 173, p. 665): multiplied by 10.'
	},
	{
		area: 'AR',
		years: [1899, 1933],
		times: 1 / 0.44,
		note: 'Clio Infra gives these years in gold pesos. The paper peso, the one people used, was worth 0.44 of one by law from 1899 (League of Nations, Statistical Year-Book 1941/42, p. 182): divided by 0.44. The League’s own figures for 1934 on are in paper pesos, and match.'
	},
	{
		area: 'PE',
		years: [1919, 1921],
		times: 10,
		note: 'Clio Infra gives these years in libras, worth 10 soles (League of Nations, Statistical Year-Book 1929, p. 236): multiplied by 10.'
	},
	...['VE', 'SV'].map((area) => ({
		area,
		years: [1920, 1934] as [number, number],
		times: 'per pound' as const,
		note: 'Clio Infra’s figure for this year is the price of a pound sterling, not of a dollar (it falls to the dollar’s in 1936, when the rate hadn’t changed): divided by the pound’s rate in dollars.'
	})),
	{
		area: 'BR',
		years: [1879, 1941],
		times: 1000,
		note: 'Clio Infra gives milréis, of 1,000 réis: multiplied by 1,000.'
	},
	...(
		[
			['CL', 1e6],
			['UY', 1e9]
		] as const
	).map(([area, times]) => ({
		area,
		years: [1952, 1956] as [number, number],
		times,
		note: `Clio Infra divides these years’ rates by ${times.toLocaleString('en')}, for the zeros dropped since: multiplied back.`
	})),
	{
		area: 'RO',
		years: [1919, 1940],
		times: 10,
		note: 'Clio Infra’s figures are a tenth of what New York quoted (League of Nations, Statistical Year-Book 1929, p. 234, and 1938/39, p. 229) and of its own to the pound: multiplied by 10.'
	},
	{
		// Shanghai taels; 0.715 to the dollar in 1928 by the League's own figures for the two.
		area: 'CN',
		years: [1914, 1926],
		times: 1 / 0.72,
		note: 'From the Shanghai tael, which Clio Infra gives and foreign exchange was quoted in. The yuan was 0.72 of one (Wikipedia, “Yuan (currency)”).'
	}
];

/**
 * Clio Infra's rates to the pound, for years without a rate to the dollar: taken to the dollar with
 * the pound's own rate. Each series was checked year by year against our rates where they overlap
 * (within 3% apart from wars), or against the sources named here. Only the years listed are used.
 *
 * Left out, because the unit isn't the currency's or can't be told:
 *   - Mexico 1822–53 (4.00–4.21 per pound): makes the peso worth 17% more than the US dollar, a coin
 *     with about as much silver. It follows the price of silver, so perhaps pence per ounce of pesos.
 *     FX_PEGS and sources/us-mint.ts have it instead.
 *   - Argentina: 1846–63 an unidentified unit (not pesos per pound); 1864–83 pesos oro per pound
 *     (Agote's 1883 London quotes agree within 0.5%); 1884 (4.511) fits nothing; 1885–98 gold
 *     pesos, when the paper peso people used floated against gold (sources/williams.ts has that).
 *   - Cuba 1849–83: mixed units. 1849–72 is 12–25% stronger than the gold peso (5.35 per pound,
 *     Roldán de Montaud 2004, p. 24); 1869–74 follows the bank notes' premium; 1875–83 neither
 *     (R-030). FX_PEGS gives 1859–71 by gold instead.
 *   - Belgium before 1844 (about 12), Switzerland before 1852 (about 10.9) and Jamaica in 1840 (1.71): an older money.
 *   - France 1796–97: the years when paper money collapsed.
 */
/**
 * Market rates to the pound before 1800, used only by the methods that follow exchange rates
 * (itc, cti, ref): "by weight of metal" keeps the coins' metal (R-054, the user's decision of
 * 2026-12-13, option B). Clio Infra's file as fetched under CC0 (version 3.1).
 */
export const MARKET_POUND: {
	area: string;
	id: CurrencyId;
	years: [from: number, to: number][];
	/** Units of `id` per pound in `year`, from Clio's figure; undefined leaves the year out. */
	rate: (v: number, year: number) => number | undefined;
	note: (year: number) => string;
}[] = [
	{
		area: 'NL',
		id: 'NLG',
		years: [[1638, 1775]],
		rate: (v, y) =>
			AMSTERDAM_AGIO[y] === undefined ? undefined : v * (1 + AMSTERDAM_AGIO[y] / 100),
		note: (y) =>
			`London’s rate on Amsterdam (Denzel, via Clio Infra), in the Bank of Amsterdam’s money, turned into current guilders by that year’s agio of ${AMSTERDAM_AGIO[y]}%. ${citeText(MCCUSKER_AGIO_CITE)}.`
	},
	{
		area: 'FR',
		id: 'X-XLT',
		// Not John Law's years, when the livre's metal changed within months, nor after 1788.
		years: [
			[1663, 1715],
			[1727, 1788]
		],
		rate: (v) => v,
		note: () => 'London’s rate on Paris, in livres tournois (Denzel, via Clio Infra).'
	}
];

export const CLIO_POUND: {
	area: string;
	id: CurrencyId;
	years: [from: number, to: number];
	/** Units of `id` per pound, from Clio's figure. */
	rate?: (v: number) => number;
	note?: string;
	/** The note's source, cited after it and checked by `pnpm data:citations`. */
	cite?: Citation;
}[] = [
	{
		area: 'AR',
		id: 'ARM',
		years: [1906, 1914],
		rate: (v) => v / 0.44,
		note: 'Clio Infra gives gold pesos. The paper peso, the one people used, was worth 0.44 of one by law from 1899 (League of Nations, Statistical Year-Book 1941/42, p. 182): divided by 0.44.'
	},
	{ area: 'AU', id: 'X-AUP', years: [1910, 1918] },
	{ area: 'BE', id: 'BEF', years: [1844, 1914] },
	{ area: 'BO', id: 'BOL', years: [1909, 1913] },
	{ area: 'CA', id: 'CAD', years: [1858, 1899] },
	{ area: 'CH', id: 'CHF', years: [1852, 1914] },
	{ area: 'DE', id: 'X-DEG', years: [1873, 1878] },
	{ area: 'DK', id: 'DKK', years: [1875, 1898] },
	{
		area: 'EG',
		id: 'X-EGQ',
		years: [1869, 1884],
		rate: (v) => v * 100,
		note: 'Clio Infra gives pounds of 100 piastres: multiplied by 100. In 1839 the sovereign was rated at 97.5 piastres (Wikipedia, “Egyptian pound”).'
	},
	{ area: 'EG', id: 'EGP', years: [1885, 1914] },
	{
		area: 'ES',
		id: 'ESP',
		years: [1868, 1898],
		rate: (v) => v * 5,
		note: 'Clio Infra gives pesos of 5 pesetas: multiplied by 5. The result is within about 3% of the pesetas per pound charted by the Bank of Spain (Estudios de Historia Económica 47, p. 44).'
	},
	{
		// London quoted Madrid in pence: “41 5/8 41 7/8 Pence for 1 peso” (Money and Banking,
		// “Characteristics of the Chief Markets for Foreign Bills”, chestofbooks.com).
		area: 'ES',
		id: 'ESP',
		years: [1899, 1914],
		rate: (v) => (240 / v) * 5,
		note: 'Clio Infra gives these years the way London quoted them, in pence per peso of 5 pesetas: turned into pesetas per pound. The result is within about 4% of the pesetas per pound charted by the Bank of Spain (Estudios de Historia Económica 47, p. 44).'
	},
	{ area: 'FI', id: 'X-FIR', years: [1865, 1912] },
	{ area: 'FR', id: 'X-FRR', years: [1801, 1878] },
	{ area: 'IN', id: 'INR', years: [1835, 1899] },
	{ area: 'IT', id: 'ITL', years: [1862, 1914] },
	{ area: 'JM', id: 'X-JMP', years: [1841, 1899] },
	{ area: 'JP', id: 'JPY', years: [1871, 1878] },
	{ area: 'MX', id: 'MXP', years: [1886, 1899] },
	{ area: 'NL', id: 'NLG', years: [1813, 1878] },
	{ area: 'SE', id: 'SEK', years: [1873, 1906] },
	// Decimal from 1857, at 105 new gulden to 100 old. The krone, at 2 to the gulden, from 1892; Clio
	// goes over to it in 1900, and has it per dollar from then.
	{ area: 'AT', id: 'X-AHG', years: [1858, 1892] },
	{
		area: 'AT',
		id: 'X-AHK',
		years: [1892, 1899],
		rate: (v) => v * 2,
		note: 'Clio Infra still gives gulden, of 2 kronen: multiplied by 2.'
	},
	{
		area: 'PT',
		id: 'X-PTR',
		years: [1801, 1910],
		rate: (v) => v * 1000,
		note: 'Clio Infra gives milréis, of 1,000 réis: multiplied by 1,000.'
	},
	// Silver and then credit roubles. To 1838 (about 22 to the pound) it gives paper assignats, 3½ to one.
	{ area: 'RU', id: 'X-RUE', years: [1839, 1913] },
	{
		area: 'BR',
		id: 'X-BRS',
		years: [1808, 1914],
		rate: (v) => v * 1000,
		note: 'Clio Infra gives milréis, of 1,000 réis: multiplied by 1,000.'
	},
	{ area: 'CL', id: 'X-CLS', years: [1827, 1918] },
	{ area: 'UY', id: 'X-UYN', years: [1871, 1918] },
	{
		// Silver, like the thaler: 3 marks banco became 4.5 gold marks, and 3 gold marks a thaler.
		area: 'DE',
		id: 'X-DET',
		years: [1821, 1872],
		rate: (v) => v / 2,
		note: 'Clio Infra gives marks banco of Hamburg, where Germany’s foreign exchange was traded. Two were a thaler: 3 marks banco became 4.5 gold marks in 1873, and a thaler 3.'
	},
	{ area: 'DK', id: 'X-DKR', years: [1819, 1874] },
	{
		area: 'SE',
		id: 'X-SER',
		years: [1804, 1857],
		rate: (v) => v * 1.5,
		note: 'Clio Infra gives riksdaler banco, each worth 1½ of the riksdaler prices were in: multiplied by 1.5.'
	},
	{ area: 'SE', id: 'X-SER', years: [1858, 1872] },
	{
		area: 'EE',
		id: 'X-EEM',
		years: [1924, 1927],
		rate: (v) => v * 100,
		note: 'Clio Infra gives units of 100 marks: multiplied by 100.'
	},
	{ area: 'EE', id: 'X-EER', years: [1928, 1940] },
	{ area: 'LV', id: 'X-LVT', years: [1924, 1940] },
	{ area: 'LT', id: 'X-LTS', years: [1925, 1940] },
	{ area: 'TR', id: 'X-OTK', years: [1790, 1843] },
	{
		area: 'TR',
		id: 'X-OTL',
		years: [1844, 1914],
		rate: (v) => v / 100,
		note: 'Clio Infra gives kuruş, 100 to the lira: divided by 100.'
	},
	{ area: 'TR', id: 'X-OTL', years: [1921, 1922] },
	{ area: 'TR', id: 'TRL', years: [1922, 1924] },
	// 1891 (24) is far from the years around it (35 and 36).
	{ area: 'IR', id: 'X-IRQ', years: [1825, 1890] },
	{ area: 'IR', id: 'X-IRQ', years: [1892, 1914] },
	{
		area: 'CN',
		id: 'X-CNT',
		years: [1857, 1897],
		// R-039: the gazetteer dates the change to Xianfeng 7, 1857.
		note: 'Shanghai taels of account (guiyuan), in which Shanghai’s foreign trade was reckoned from 1857; before, it was reckoned in Spanish dollars.',
		cite: book(
			'shanghai-gazetteer',
			127,
			'上海对外贸易原以本洋（西班牙银元）为标准货币，咸丰七年起货币收付一律采用规元'
		)
	},
	{ area: 'CN', id: 'X-CNT', years: [1930, 1932] },
	{ area: 'SG', id: 'X-SSD', years: [1898, 1938] },
	{ area: 'SG', id: 'X-MYD', years: [1945, 1952] },
	{ area: 'MU', id: 'MUR', years: [1877, 1914] },
	{ area: 'VN', id: 'X-ICP', years: [1888, 1916] }
];

/** Years when a currency lost most of its value, and no price index says so: an average tells little. */
export const FX_COLLAPSES: { id: CurrencyId; years: [number, number]; note: string }[] = [
	{
		id: 'X-ATK',
		years: [1919, 1923],
		note: 'The krone was collapsing: a dollar cost 227 on average in 1920 and 71,069 in 1923. A year’s average says little about any one day.'
	},
	{
		id: 'X-HUK',
		years: [1919, 1925],
		note: 'The korona was collapsing: a dollar cost 455 on average in 1921 and 71,429 in 1925. A year’s average says little about any one day.'
	},
	{
		// Clio Infra's 1914–16 (3.11, 12.58, 22.01) are paper pesos of the Revolution. Coin held its
		// value: "The U.S. dollar was worth 2.00 silver pesos from 1905 to 1929" (Wikipedia, "Mexican
		// peso"). See EXPLAINED_MOVES fx.MXP:1917 for the paper's collapse.
		id: 'MXP',
		years: [1914, 1916],
		note: 'This is the rate of the Revolution’s paper money, which was collapsing: a dollar cost 3.11 paper pesos on average in 1914 and 22.01 in 1916, while silver coin held at about 2. A year’s average says little about any one day.'
	},
	{
		id: 'X-PLM',
		years: [1919, 1924],
		note: 'The marka was collapsing: a dollar cost 180 on average in 1920 and 7,249 in 1922. A year’s average says little about any one day.'
	}
];

/**
 * From 1862 to 1878 the United States used paper dollars that weren't exchanged for gold. Our pound
 * and US prices are in those (the pound was $7.49 in 1865), but Clio Infra's other dollar rates go over to
 * gold dollars, from 1864 or 1865: a guilder that year would be worth two thirds as much through the
 * dollar as through the pound. Its rates to the pound replace them (CLIO_POUND).
 */
const GOLD_DOLLARS = ['BEF', 'CHF', 'JPY', 'NLG', 'X-FRR', 'X-DEG'].map((id) => ({
	id,
	years: [1862, 1878] as [number, number],
	source: 'clio-fx',
	why: 'Clio Infra gives gold dollars for most of 1862–78, when the pound’s rate and US prices are in paper ones. Its rates to the pound replace them.'
}));

/**
 * Exchange-rate observations that are wrong in the source and have no sourced replacement yet.
 * Leaving the year out is better than a wrong number: conversions then say no rate is available.
 */
export const FX_EXCLUDE: {
	id: CurrencyId;
	years: [number, number];
	/** The source to drop, or '*' for every source (they share the error). */
	source: string;
	/** With '*': a source to keep, which supplies the replacement (pwt-xr). */
	keep?: string;
	/** Evidence from the data itself, or a claim supported by `cite`. */
	why: string;
	cite?: Citation;
}[] = [
	...GOLD_DOLLARS,
	// R-111: yearly rates that average only part of the year, because the IMF's months (which the
	// World Bank and BIS copy) start late or have a gap.
	...(
		[
			[
				'VNN',
				1985,
				'',
				'The databases average August to December 1985, which mixes the old dong with the new one of 14 September, worth ten. FX_PEGS has the official rate.'
			],
			[
				'VND',
				1985,
				'',
				'The databases average August, at the old dong’s rate, with September to December. FX_PEGS has the official rate from 15 September.'
			],
			[
				'ATS',
				1950,
				'',
				'The IMF’s 19.996 mixes several rates. FX_PEGS has the one most trade used.'
			],
			[
				'IQD',
				2003,
				'',
				'The IMF’s months lack July to September 2003. FX_PEGS has the central bank’s own average.'
			],
			[
				'UAK',
				1992,
				'un-ama',
				'The IMF’s only month of 1992 is December, when the rate was far above the year’s average.'
			],
			[
				'RUR',
				1992,
				'un-ama',
				'The IMF’s months of 1992 start in June, and the rouble lost most of its value that year.'
			],
			[
				'SUR',
				1992,
				'un-ama',
				'The IMF’s months of 1992 start in June, and the rouble lost most of its value that year.'
			],
			[
				'MNT',
				1990,
				'un-ama',
				'The IMF’s months start in July 1990, when the rate rose from about 3 to 5.63.'
			],
			['MDL', 1994, 'un-ama', 'The IMF’s months of 1994 start in May.'],
			['STD', 1991, 'un-ama', 'The IMF’s months lack November 1991.'],
			['TWD', 1983, 'pwt-xr', 'The BIS’s months start in October 1983.']
		] as const
	).map(([id, y, keep, why]) => ({
		id,
		years: [y, y] as [number, number],
		source: '*',
		...(keep ? { keep } : {}),
		why
	})),
	{
		id: 'X-KHL',
		years: [1974, 1974],
		source: '*',
		why: '391.125 is the mean of January to August (five months at 375, three at 418): the series have no month after that, and the riel fell to 1,100 on 18 September (R-107)'
	},
	{
		id: 'X-NIR',
		years: [1946, 1987],
		source: '*',
		keep: 'reinhart-parallel',
		why: 'The IMF, and so everyone who uses its figures, gives 1.46 times the córdoba’s official rate in these years (10.30 per dollar in the 1960s, when it was 7.05): changing the units went wrong. Reinhart and Rogoff have the right ones.'
	},
	{
		id: 'X-DET',
		years: [1700, 1873],
		source: 'clio-fx',
		why: 'Clio Infra’s dollar rates for Germany go from marks banco to thalers and gold dollars without saying so. Its rates to the pound replace them.'
	},
	{
		id: 'X-PLM',
		years: [1923, 1924],
		source: 'clio-fx',
		why: 'Clio Infra’s figures (62,700, then 3.6 million) aren’t averages of years in which a dollar went from 18,000 marks to 9 million.'
	},
	{
		id: 'X-PLL',
		years: [1924, 1924],
		source: 'clio-fx',
		why: 'Clio Infra’s figure (3.6 million) is in marks.'
	},
	{
		id: 'X-GTP',
		years: [1920, 1925],
		source: 'clio-fx',
		why: 'Clio Infra’s figures (1.2 to 2.9) aren’t pesos per dollar, of which there were about 60 (League of Nations, Statistical Year-Book 1929, p. 231).'
	},
	{
		id: 'X-NIR',
		years: [1920, 1938],
		source: 'clio-fx',
		why: 'Clio Infra’s figures (3.5 to 5) are the price of a pound sterling: the córdoba was about a dollar (League of Nations, Statistical Year-Book 1929, p. 231).'
	},
	{
		id: 'X-ATC',
		years: [1925, 1925],
		source: 'clio-fx',
		why: 'Clio Infra’s figure (11,849) mixes kronen and schillings.'
	},
	{
		id: 'X-ATK',
		years: [1920, 1920],
		source: 'clio-fx',
		why: 'Clio Infra’s figure (516) is above the dollar’s highest price in New York in any month of the year, about 455 kronen (Federal Reserve Bulletin, January 1921, p. 130).'
	},
	{
		id: 'X-ATK',
		years: [1925, 1925],
		source: 'clio-fx',
		why: 'Clio Infra’s figure (11,849) mixes kronen and schillings.'
	},
	{
		id: 'X-HUK',
		years: [1926, 1926],
		source: 'clio-fx',
		why: 'Clio Infra’s figure (5.69) is in pengő, which began in 1927.'
	},
	{
		id: 'X-RSO',
		years: [1941, 1941],
		source: 'clio-fx',
		why: 'Clio Infra’s 44.64 for Serbia in 1941 is the Yugoslav dinar’s rate before the invasion (44.56 in the Federal Reserve’s figures). The Serbian dinar began in May 1941, at the occupation’s 20 to the Reichsmark (FX_PEGS).'
	},
	{
		id: 'X-RUE',
		years: [1918, 1924],
		source: 'clio-fx',
		why: 'Clio Infra has 7.32 to the dollar for 1918 and 7.14 for 1919, steady through the civil war. No source checked confirms that anyone could trade at it.'
	},
	{
		id: 'X-GQP',
		years: [1969, 1974],
		source: '*',
		why: 'As the ekwele’s, next: the CFA franc’s rate, 1,040 to the dollar in 1969 where the peseta was 70.'
	},
	{
		id: 'GQE',
		years: [1975, 1984],
		source: '*',
		why: 'The World Bank and the BIS have the CFA franc’s rate for years before Equatorial Guinea used it. At the changeover’s 4 to 1 that made 857 ekwele to the dollar in 1975, when one was one Spanish peseta, 57 to the dollar (IMF, FX_PEGS).'
	},
	{
		id: 'X-ARC',
		years: [1879, 1881],
		source: 'clio-fx',
		why: 'Clio Infra gives gold pesos (1.04 to the dollar). Gold stood at about 30 paper pesos to one of them (Agote 1887, p. 379).'
	},
	{
		id: 'ARM',
		years: [1885, 1898],
		source: 'clio-fx',
		why: 'Clio Infra gives gold pesos. Until the 1899 law the paper peso floated against them, and fell to about a third of one.'
	},
	{
		id: 'BGM',
		years: [1952, 1954],
		source: '*',
		keep: 'stjb-1955',
		why: 'The databases carry 1962’s rate (1.17 new leva, 11.70 of these) back through years when the lev was 6.80 to the dollar (sources/german-yearbooks.ts).'
	},
	{
		id: 'BGM',
		years: [1955, 1961],
		source: '*',
		keep: 'stjb-ddr-1957',
		why: 'The databases carry 1962’s rate (1.17 new leva, 11.70 of these) back through years when the lev was 6.80 to the dollar (sources/german-yearbooks.ts).'
	},
	// Found against West Germany’s parity tables and Reinhart and Rogoff’s monthly rates (2026-12-04).
	{
		id: 'CAD',
		years: [1945, 1950],
		source: 'bis-fx',
		why: 'The BIS has US dollars per Canadian dollar (0.91) until September 1950 and Canadian per US dollar after.'
	},
	{
		id: 'BRL',
		years: [1994, 1994],
		source: 'wb-fx',
		why: 'The World Bank’s average includes months 19% too high (see UNIT_RESTATEMENTS).'
	},
	{
		id: 'BRR',
		years: [1994, 1994],
		source: 'wb-fx',
		why: 'The World Bank’s average includes months 19% too high (see UNIT_RESTATEMENTS).'
	},
	{
		id: 'MXP',
		years: [1954, 1954],
		source: '*',
		keep: 'fed-bms-1941-1970',
		why: 'The IMF and the BIS have 12.50 for the whole year: until 19 April the rate was 8.65.'
	},
	{
		id: 'ECS',
		years: [1950, 1950],
		source: '*',
		keep: 'stjb-1955',
		why: 'The IMF has the rate of the last month, 15.00, for the whole year: until December it was 13.50.'
	},
	{
		id: 'ISJ',
		years: [1950, 1950],
		source: '*',
		keep: 'reinhart-parallel',
		why: 'The IMF’s “averages” for 1950–56 are year-end rates here, not averages: the króna was devalued in March.'
	},
	{
		id: 'KRO',
		years: [1950, 1953],
		source: '*',
		keep: 'reinhart-parallel',
		why: 'The IMF’s “averages” for 1950–56 are year-end rates here, not averages.'
	},
	{
		id: 'KRH',
		years: [1953, 1955],
		source: '*',
		keep: 'reinhart-parallel',
		why: 'The IMF’s “averages” for 1950–56 are year-end rates here, not averages: 180 dates from December 1953 and 500 from August 1955.'
	},
	{
		id: 'BOL',
		years: [1950, 1959],
		source: '*',
		keep: 'reinhart-parallel',
		why: 'The IMF’s “averages” for 1950–56 are year-end rates here, not averages (190 to the dollar until December 1956, then about 7,750). The BIS rounds its figures after dropping the zeros of later redenominations, which leaves one digit.'
	},
	{
		id: 'PES',
		years: [1950, 1956],
		source: '*',
		keep: 'reinhart-parallel',
		why: 'The IMF’s “averages” for 1950–56 are year-end rates here, not averages.'
	},
	{
		id: 'LBP',
		years: [1948, 1956],
		source: '*',
		keep: 'reinhart-parallel',
		why: 'The parity of 1948–49 was nominal. The IMF’s “averages” for 1950–56 are year-end rates here, not averages.'
	},
	{
		id: 'VEB',
		years: [1950, 1956],
		source: '*',
		keep: 'reinhart-parallel',
		why: 'The IMF’s figures wander between 3.20 and 3.75 while the rate was fixed at 3.35.'
	},
	{
		id: 'TRL',
		years: [1950, 1959],
		source: '*',
		keep: 'reinhart-parallel',
		why: 'The BIS rounds its figures after dropping the zeros of later redenominations, which leaves one digit: 3 for 2.80, and for 1957–59 too, when the rate rose to 9.02.'
	},
	{
		id: 'IRR',
		years: [1955, 1957],
		source: '*',
		keep: 'reinhart-parallel',
		why: 'The parity of 32.25 was nominal: by 1956 buyers paid 75.75, which became the parity in May 1957.'
	},
	{
		id: 'X-CLS',
		years: [1952, 1956],
		source: 'clio-fx',
		why: 'Clio Infra has 62 for 1952 and 71 to 336 after, where the official rate was 31, then 110 from October 1953.'
	},
	{
		id: 'EGP',
		years: [1920, 1941],
		source: 'clio-fx',
		why: 'Clio Infra’s figures are 100 times too high (piastres, not pounds). The fixed rate to sterling replaces them.'
	},
	{
		id: 'GTQ',
		years: [1925, 1935],
		source: 'clio-fx',
		why: 'Clio Infra has 2.91 and 5.1 to the dollar, where the quetzal equalled it.'
	},
	{
		id: 'VEB',
		years: [1935, 1935],
		source: 'clio-fx',
		why: 'Clio Infra’s figure mixes a rate per pound with one per dollar (see CLIO_UNITS).'
	},
	{
		id: 'SVC',
		years: [1935, 1935],
		source: 'clio-fx',
		why: 'Clio Infra’s figure mixes a rate per pound with one per dollar (see CLIO_UNITS).'
	},
	{
		id: 'X-BSP',
		years: [1940, 1949],
		source: '*',
		why: 'The BIS and the IMF carry the rate after September 1949 (US$2.80) back through years when the pound was US$4.03.'
	},
	{
		id: 'XPF',
		years: [1950, 1956],
		source: 'imf-fx',
		why: 'The IMF carries on the rate that ended in September 1949 (49.60), when the franc was fixed to the French one at 5.50.'
	},
	{
		id: 'TPE',
		years: [1960, 1975],
		source: 'wb-fx',
		why: 'The World Bank’s figure is 1, for the US dollars East Timor uses now.'
	},
	{
		// The registered par: 50, then 300 from 1952. Stojanović (2008, pp. 206–207) puts a realistic
		// rate at about 450 at the end of 1950 and free rates at 600 to 2,000 in 1952–54.
		id: 'X-YUF',
		years: [1950, 1960],
		source: 'imf-fx',
		why: 'The IMF gives the registered par, far from the rates most transactions used. The settlement rate replaces it from 1955 (wb-yugoslavia-1961).',
		cite: wiki('Yugoslav dinar', [
			'this was only applicable to a limited number of transactions',
			'a system of multiple exchange rates with differing levels of government intervention applied'
		])
	},
	{
		id: 'YUM',
		years: [1997, 2000],
		source: 'wb-fx',
		why: 'The World Bank’s values are year-end rates, not averages: 5.91, 10.03 and 11.66 are the National Bank’s last lists of 1997, 1998 and 1999. Averages of the official peg replace them (nby-lists).'
	},
	{
		id: 'X-DER',
		years: [1924, 1924],
		source: 'clio-fx',
		why: 'Clio Infra’s 1924 value (3.6 × 10¹² per dollar) is about 10¹² times its own 1925 value (4.2): a unit mix-up. The Federal Reserve’s 1943 table replaces it (fed-bms-1914-1941).'
	},
	{
		id: 'X-DER',
		years: [1941, 1941],
		source: 'clio-fx',
		why: 'Clio Infra’s 19.7 per dollar is about 8× its own 1940 value, far from New York’s 2.50 for the first half of 1941 (fed-bms-1914-1941), which replaces it.'
	},
	{
		id: 'X-DEP',
		years: [1923, 1923],
		source: 'clio-fx',
		why: 'Clio Infra has 5.6 × 10¹¹ marks per dollar; the official average of the months in Berlin, 534,914 million, replaces it (reichsamt-1925).',
		cite: wiki(
			'Rentenmark',
			'The conversion rate was set by Schacht on November 20, when the Papiermark fell to 4.2 trillion'
		)
	},
	{
		id: 'GWE',
		years: [1948, 1976],
		source: 'wb-fx',
		why: 'The World Bank gives the CFA franc’s rate (identical to Senegal’s), though Guinea-Bissau joined it only in 1997. The BIS has the country’s own rate.',
		cite: wiki(
			'Guinea-Bissau peso',
			'In 1997, in an effort to stop high inflation, Guinea-Bissau adopted the CFA franc'
		)
	},
	{
		id: 'GWE',
		years: [1948, 1976],
		source: 'imf-fx',
		why: 'The IMF gives the CFA franc’s rate (identical to Senegal’s), though Guinea-Bissau joined it only in 1997. The BIS has the country’s own rate.',
		cite: wiki(
			'Guinea-Bissau peso',
			'In 1997, in an effort to stop high inflation, Guinea-Bissau adopted the CFA franc'
		)
	},
	{
		id: 'GWP',
		years: [1975, 1997],
		source: 'wb-fx',
		why: 'The World Bank gives the CFA franc’s rate (identical to Senegal’s), though Guinea-Bissau joined it only in 1997. The BIS has the country’s own rate.',
		cite: wiki(
			'Guinea-Bissau peso',
			'In 1997, in an effort to stop high inflation, Guinea-Bissau adopted the CFA franc'
		)
	},
	{
		id: 'GWE',
		years: [1952, 1956],
		source: 'clio-fx',
		why: 'Clio Infra has 0.83 per dollar, where the Portuguese escudo, which it equalled, was 28.75 (as the BIS has it from 1957). The Portuguese rate replaces it (FX_PEGS).',
		cite: wiki('Portuguese Guinean escudo', 'It was equal to the Portuguese escudo')
	},
	{
		// R-106.
		id: 'AFA',
		years: [1994, 2001],
		source: '*',
		why: 'The IMF’s dataset, which the World Bank and BIS copy, has 36.57 per dollar for 1995 and about 47.5 for 1996–2001, where the official rate was 1,000 at the end of 1994 and 3,000 from April 1996. Those figures look like new afghanis, worth 1,000 old ones. R174_CROSS has the free market’s rates in Kabul for these years.',
		cite: book(
			'imf-areaer-1995',
			3,
			'the official buying and selling exchange rates for the U.S. dollar were Af 1,000 and Af 1,025'
		)
	},
	{
		id: 'IQD',
		years: [1971, 1971],
		source: '*',
		why: 'The sources switch to a later unit during 1971 (see UNIT_RESTATEMENTS): the 1971 figure (935.6) mixes the two.',
		keep: 'un-ama'
	},
	{
		id: 'IQD',
		years: [1991, 2002],
		source: '*',
		keep: 'pwt-xr',
		why: 'After the Gulf War the official rate (0.31 per dollar) was nominal: the market paid hundreds to thousands of dinars per dollar. The Penn World Table’s market rates replace the official ones.',
		cite: factbook(
			1995,
			'Iraq',
			'black-market rate (March 1995) US$1 = 1200 Iraqi dinars; semi-official rate US$1 = 650 Iraqi dinars'
		)
	},
	{
		id: 'VEF',
		years: [2012, 2015],
		source: '*',
		keep: 'growthlab-2016',
		why: 'The official rate was nominal, about 6 bolívares when the black market asked up to 518. The black market’s average replaces it, and the World Bank’s factor.',
		cite: wiki(
			'Venezuelan bolívar',
			'In November 2013, it was almost one-tenth that of the official fixed exchange rate of Bs.F 6.30 per US dollar.'
		)
	},
	{
		id: 'VEF',
		years: [2016, 2017],
		source: '*',
		keep: 'xjp-ve',
		why: 'The official rate was nominal: 9.975 per dollar in 2017, when the parallel market asked 5,000 to 111,000. The parallel market’s average replaces it.',
		cite: wiki('Venezuelan bolívar', [
			'The central bank stuck to the pegged subsidised exchange rate until January 2018, which was overpriced so people began using parallel exchange rates despite a ban on publishing them.',
			'In November 2013, it was almost one-tenth that of the official fixed exchange rate of Bs.F 6.30 per US dollar.'
		])
	},
	{
		id: 'X-VEL',
		years: [2018, 2019],
		source: '*',
		keep: 'xjp-ve',
		why: 'The BIS has no rates from August 2018 to May 2019, so its averages cover January to July 2018 (in the old unit) and June to December 2019 only.'
	},
	{
		id: 'VES',
		years: [2021, 2021],
		source: '*',
		keep: 'xjp-ve',
		why: 'The BIS average (2,104,581) mixes two units: nine months in the bolívar of 2018 and three in that of October 2021.'
	},
	{
		id: 'ZWG',
		years: [2024, 2024],
		source: '*',
		keep: 'wb-dec-fx',
		why: 'The official average (3,266) mixes two units: the dollar until April 2024 and the ZiG after.'
	},
	{
		// R-024: the reviewed rates are in FX_PEGS. 1958 averages two official rates; from 1972 the
		// databases' figures mix the basic rate with the free market's, and 1976 spans two currencies.
		id: 'X-LRK',
		years: [1955, 1976],
		source: '*',
		why: 'The databases’ figures for the royal kip are replaced by the official rates their sources give; for 1958 and 1972–76 they mix rates or currencies.'
	},
	{
		id: 'LRD',
		years: [1974, 1974],
		source: '*',
		why: 'The sources switch to a later unit during 1974 (see UNIT_RESTATEMENTS): the 1974 figure (23.7) mixes the two.'
	},
	{
		// R-016: replaced by market rates (FX_PEGS).
		id: 'LRD',
		years: [1986, 1994],
		source: '*',
		why: 'The sources give the official parity (1.00) or a constant 46.44. The parity was nominal: from late 1985 most dealings were at a parallel rate, which stands in its place.',
		cite: book(
			'imf-liberia-sr-1988',
			9,
			'while a much larger share of transactions is carried out in a parallel exchange market'
		)
	}
];

const span = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

/**
 * Years for which the World Bank's alternative conversion factor (PA.NUS.ATLS) is used instead of the
 * official average, because that was nominal, covered part of the year or mixed two units:
 *   - Iran: one of several rates, kept at about 70 to 1992 and 1,750 to 2001; then 42,000 from 2018.
 *   - Lebanon: 1,507.5 until February 2023, long after the peg had gone.
 *   - Burma/Myanmar: tied to the SDR at about 6 until April 2012, a fraction of the market's.
 *   - Sudan and Yemen: official rates that stood still for years and then jumped.
 *   - Syria: 11.2 until 2010, when nearly everything went at about 50; nominal again from 2020.
 */
export const DEC_YEARS: Record<string, number[]> = {
	IR: [...span(1987, 2001), ...span(2018, 2023)],
	LB: span(2020, 2023),
	MM: span(1960, 2012),
	SD: span(2012, 2020),
	SY: [...span(1987, 2010), ...span(2020, 2022)],
	VE: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2021],
	YE: [2017, 2018, 2019],
	ZW: [2024]
};

/** From here on it also fills years without an official average, except where it isn't a rate at all. */
export const DEC_RECENT = 2018;
/** Liberia's is for its US dollars; Zimbabwe's and Venezuela's are handled above. */
export const DEC_NOT_RECENT: ReadonlySet<string> = new Set(['LR', 'VE', 'ZW', 'KP', 'CU']);

/**
 * Economies whose index is extended past the World Bank's last year with the IMF World Economic
 * Outlook: without it, their recent history would stop in the middle of high inflation.
 */
export const WEO_TAIL = ['VE', 'ZW'];

/**
 * The premium (%) the Banque de la Guadeloupe asked for bills on Paris at 90 days, by the date each
 * rate began, from its council's minutes (Schnakenbourg 1991, pp. 42–71; 1995, p. 35, n. 126). The
 * August 1895 and November 1904 steps are dated in the text, the rest in its notes (R-104). July 1885 to
 * November 1887 is from the colonial banks' yearly reports (island-premiums.ts).
 */
const GUADELOUPE_STEPS: [from: string, percent: number][] = [
	['1884-01-01', 1],
	['1884-06-09', 2],
	['1885-01-02', 5],
	['1885-03-10', 2],
	['1885-07-06', 3],
	['1886-05-01', 2],
	['1886-09-03', 3],
	['1887-01-26', 2],
	['1887-08-19', 3],
	['1887-11-01', 2],
	['1891-01-01', 2],
	['1891-06-30', 2.5],
	['1892-02-16', 2],
	['1892-10-25', 2.5],
	['1893-02-03', 2],
	['1893-10-01', 2.5],
	['1894-02-16', 2],
	['1894-08-03', 2.5],
	['1895-03-16', 3],
	['1895-04-13', 5],
	['1895-08-10', 7],
	['1896-06-19', 10],
	['1897-02-10', 15],
	['1897-03-30', 30],
	['1898-04-25', 28],
	['1898-07-13', 26],
	['1899-02-15', 21],
	['1899-06-21', 19],
	['1900-03-10', 17],
	['1901-01-22', 13],
	['1901-07-05', 12],
	['1903-01-21', 10],
	['1903-05-08', 8],
	['1903-06-29', 6],
	['1904-11-23', 3]
];

const schnak = (page: number, quote: string | string[]) => book('schnakenbourg-1991', page, quote);
const GUADELOUPE_CITES: Record<number, Citation> = {
	1884: book(
		'schnakenbourg-1995',
		35,
		'La prime des traites sur France est portée par la Banque de 1 à 2 % en Juin 1884'
	),
	1885: book('schnakenbourg-1995', 35, "puis à 5 % au début de l'année suivante"),
	1886: book(
		'buffon-1979',
		284,
		'le taux sera ramené à 3 % (juillet 1885), puis à 2 % (mai 1886).'
	),
	1887: read(
		'Commission de surveillance des banques coloniales. Rapport au Président de la République sur les opérations des banques coloniales, exercice 1887–1888, p. 14',
		'https://gallica.bnf.fr/ark:/12148/bpt6k5835430t',
		"qui était d'abord de 2 p. 0/0, a été porté à 3 p. 0/0 le 19 août 1887, puis ramené à 2 p. 0/0 le 1er novembre suivant."
	),
	1891: schnak(42, "la prime n'est alors portée qu'à 2,5 %"),
	1892: schnak(42, 'ramener au taux habituel (de 2 %) la prime des mandats'),
	1893: schnak(42, 'de ramener comme chaque année le taux de la prime à 2 %'),
	1894: schnak(49, 'diminue la prime des mandats à 2 % en Février 1894'),
	1895: schnak(50, 'il se contente de porter le change de 2,5 à 3 %'),
	1896: schnak(56, 'sur ses mandats de 7 à 10 %'),
	1897: schnak(59, 'de porter le change à 30 % à 90 jours'),
	1898: schnak(62, 'ramenant ainsi le taux à 90 jours à 26 %'),
	1899: schnak(64, 'retient le chiffre médian et fixe à 21 % le change à 90'),
	1900: schnak(65, 'le change à 17 %'),
	1901: schnak(65, 'la prime des traites à 13 %'),
	1902: schnak(70, "le change demeure fixé à 12 % jusqu'à la fin de l'année"),
	1903: schnak(70, 'abaissé à 10 % dès Janvier'),
	1904: schnak(71, 'la prime des traites est ramenée à 3 % à 90 jours')
};
const MARKET_GAP: Record<number, string> = {
	1893: ' The rise in October is the bank’s yearly habit, not a dated decision.',
	1896: ' Outside the bank, which rationed its bills, they cost 10–12% early in the year and 17–18% from September.',
	1897: ' Outside the bank, which rationed its bills and stopped selling them for nearly four months, they cost 18% in January and up to 35% late in the year.'
};
/** The Antilles' banks in the crisis of 1857–58 and after it. */
const DENIZET_1860 = book('denizet-1899', 169, [
	'le taux du change monte à 15 et 18 % à la Martinique, 15 à 16 % à la Guadeloupe',
	'en 1860, le change est revenu à 2 % aux Antilles'
]);
/** What the rate was for: later reports give it at sight only. */
const islandBasis = (id: string, year: number) =>
	year > (id === 'X-REF' ? 1919 : 1929) ? 'at sight' : 'at 90 days';
const ISLAND_TIER: Partial<Record<Tier, string>> = {
	C: ' Part of the year rests on the middle of rates the report doesn’t date, or on those of the years beside it.',
	D: ' The report gives widely different rates without their dates; their middle.'
};
const REVUE_MARITIME_1876 = read(
	'Revue maritime et coloniale, vol. 50 (Paris, 1876), p. 480, Réunion’s report for 1874–75',
	'https://archive.org/details/revuemaritimeet01goog/page/n490',
	'Au départ du courrier du mois de juillet, la prime des traites sur France, à 90 jours de vue, était de 8 1/2 p. 100, contre 7 1/2 p. 100 en août 1874.'
);
const REUNION_PREMIUM: {
	years: [number, number];
	percent: number;
	tier: Tier;
	how: string;
	cite: Citation;
}[] = [
	{
		years: [1839, 1852],
		percent: 0,
		tier: 'C',
		how: 'Taken at par. A local ordinance of 16 July 1839 put the island’s accounts into francs; its bank opened in 1853.',
		cite: doc('liganda-re', 'French Franc (1795) at 1 : 1')
	},
	// R-174: years without a rate, at the middle of the premiums on either side.
	{
		years: [1853, 1853],
		percent: 1.7,
		tier: 'D',
		how: 'An estimate: no premium was found for this year. 1.7% is the middle of par to 1852 and 3½% in 1854.',
		cite: book('fuma-1998', 172, 'subissaient une dépréciation de 3 à 4%')
	},
	{
		years: [1856, 1873],
		percent: 5.2,
		tier: 'D',
		how: 'An estimate: no premium was found for these years. 5.2% is the middle of 3% in 1855 and 7½% in August 1874.',
		cite: REVUE_MARITIME_1876
	},
	{
		years: [1876, 1877],
		percent: 16.5,
		tier: 'D',
		how: 'An estimate: no premium was found for these years. 16.5% is the middle of 8½% in July 1875 and 25% in 1878.',
		cite: REVUE_MARITIME_1876
	},
	{
		years: [1938, 1943],
		percent: 0.5,
		tier: 'D',
		how: 'An estimate: no premium was found for these years. ½% is the middle of 1% in 1937 and par in 1944. Martinique’s money orders cost ½ to 1%.',
		cite: book(
			'buffon-2002',
			62,
			'Trésor permet désormais, sans frais, les transferts de fonds entre les'
		)
	},
	{
		years: [1854, 1854],
		percent: 3.5,
		tier: 'D',
		how: 'In the coin shortage of 1854 the bank’s notes lost 3 to 4%; the middle.',
		cite: book('fuma-1998', 172, 'subissaient une dépréciation de 3 à 4%')
	},
	{
		years: [1855, 1855],
		percent: 3,
		tier: 'D',
		how: 'After the shortage of 1854 the premium fell back to 3%, on silver coin.',
		cite: book('fuma-1998', 174, 'l’agio de change retombera à 3% sur les monnaies d’argent')
	},
	// R-104: the colony's official report for 1874–75, read on the page image.
	{
		years: [1874, 1874],
		percent: 7.5,
		tier: 'C',
		how: 'The premium on the bank’s bills on France at 90 days’ sight was 7½% in August 1874; one date, not the year’s average.',
		cite: REVUE_MARITIME_1876
	},
	{
		years: [1875, 1875],
		percent: 8.5,
		tier: 'C',
		how: 'The premium on the bank’s bills on France at 90 days’ sight was 8½% in July 1875; one date, not the year’s average.',
		cite: REVUE_MARITIME_1876
	},
	{
		years: [1879, 1879],
		percent: 10,
		tier: 'D',
		how: 'The premium was near 25% until the rupee was demonetised in the spring of 1879, then 2 or 3%: four months at 25% and eight at 2½%, 10% (derived). The month of the turn is taken from the decrees of April and May 1879.',
		cite: book('denizet-1899', 176, 'A partir de 1879 le change avait baissé à 2 ou 3 %,')
	},
	{
		years: [1878, 1878],
		percent: 25,
		tier: 'D',
		how: 'The premium on Paris was 25% until it fell suddenly in 1879.',
		cite: book('renaud-1899', 118, 'le change baissa subitement de 25 0/0 à 2 ou 3 0/0')
	},
	{
		years: [1944, 1945],
		percent: 0,
		tier: 'C',
		how: 'From 1 July 1944 a state bank issued the notes and moved money to France free of charge: at par, until the CFA franc of 26 December 1945.',
		cite: book(
			'buffon-2002',
			62,
			'Trésor permet désormais, sans frais, les transferts de fonds entre les'
		)
	}
];
const GUADELOUPE_PREMIUM: {
	years: [number, number];
	percent: number;
	tier: Tier;
	how: string;
	cite: Citation;
}[] = [
	...Object.entries(GUADELOUPE_CITES).map(([y, cite]) => {
		const year = Number(y);
		const percent = stepAverage(GUADELOUPE_STEPS, year);
		return {
			years: [year, year] as [number, number],
			percent,
			tier: (MARKET_GAP[year] ? 'C' : 'B') as Tier,
			how: `The Banque de la Guadeloupe’s premium on bills on Paris at 90 days, from its council’s minutes: ${percent.toFixed(1)}% on average, each rate weighted by the days it held.${MARKET_GAP[year] ?? ''}`,
			cite
		};
	}),
	{
		years: [1853, 1854],
		percent: 3,
		tier: 'D',
		how: 'Before the reform of April 1855 the premium on bills on France ran from 2% in the sugar season (February to July) to 4% out of it; the middle. It rose to 7% before the reform.',
		cite: book('buffon-1979', 170, 'époque de la pénurie des moyens de remise')
	},
	{
		years: [1858, 1858],
		percent: 15.5,
		tier: 'D',
		how: 'In the crisis of 1857–58 the exchange on Paris rose to 15 or 16%; the middle, its height rather than an average.',
		cite: DENIZET_1860
	},
	{
		years: [1859, 1859],
		percent: 11,
		tier: 'D',
		how: 'Some time after the reform of April 1855 the premium on bills reached 10 to 12%; the middle, dated here by the writers of 1858–1859. One of them gives 12 to 14%.',
		cite: book(
			'buffon-1979',
			171,
			'la prime sur les traites, sur les monnaies, atteignit de 10 à 12 %.'
		)
	},
	{
		years: [1860, 1860],
		percent: 2,
		tier: 'C',
		how: 'After the crisis of 1857–58 the exchange on Paris was back at 2% in 1860.',
		cite: DENIZET_1860
	},
	{
		years: [1861, 1861],
		percent: 1,
		tier: 'C',
		how: 'By 30 June 1861 the bank had drawn more than 8 million francs on the Comptoir d’escompte at a premium of less than 1%; 1 is the ceiling.',
		cite: DENIZET_1861
	},
	{
		years: [1883, 1883],
		percent: 1,
		tier: 'C',
		how: 'The Banque de la Guadeloupe’s premium on bills on Paris at 90 days was 1% until June 1884.',
		cite: book('buffon-1979', 283, 'de 1 % à 2 % en juin 1884')
	},
	...[1888, 1890].map((year) => ({
		years: [year, year] as [number, number],
		percent: 2,
		tier: 'B' as Tier,
		how: 'The Banque de la Guadeloupe’s premium on bills on Paris at 90 days was 2% on 30 June, its usual rate from 1887 to 1894.',
		cite: book('buffon-1979', 290, ['Taux de change', '30 juin 1888'])
	})),
	{
		years: [1889, 1889],
		percent: 2,
		tier: 'B',
		how: 'The Banque de la Guadeloupe’s premium on bills on Paris stayed at 2% all year.',
		cite: schnak(42, "prime à 2 % pendant toute l'intercampagne")
	}
];

/** The gold onza in pounds sterling (R-129): 27 g at 875 thousandths against the sovereign's 7.32238 g fine. */
const ONZA = (27 * 0.875) / 7.32238;

type Peg = {
	id: CurrencyId;
	to: CurrencyId;
	ratio: number;
	years: [number, number];
	tier?: Tier;
	note: string;
	cite: Citation;
	/** The other sources of a figure worked out from several. */
	also?: Citation[];
};

/** Guilders of Suriname's card money to 100 Dutch guilders, by year (van Stipriaan 1993, R-129). */
const SURINAME_PER_100: Record<number, number> = {
	...{ 1816: 158, 1817: 175, 1818: 173, 1819: 185, 1820: 200, 1821: 250, 1822: 260, 1823: 280 },
	1825: 301
};

/** A year between two dated rates in guilders to the pound, at an even yearly fall (R-136). */
const surinameEstimate = (
	year: number,
	[y0, r0]: [number, number],
	[y1, r1]: [number, number],
	direction: string,
	ends: Citation[]
): Peg => {
	const ratio = r0 * (r1 / r0) ** ((year - y0) / (y1 - y0));
	return {
		id: 'X-SRC',
		to: 'GBP',
		ratio,
		years: [year, year],
		tier: 'D',
		note: `An estimate: about ${ratio.toFixed(0)} guilders of card money to the pound sterling. No rate for the year was found. It lies on an even fall between ${r0} in ${y0} and ${r1} in ${y1} (derived). ${direction} A book of 1823 says the paper fell to 48 at some time after the British came back in 1804, without a year.`,
		cite: beyer1823(
			64,
			'nach der zweyten englischen Besitznahme, fiel es auf 48 fl. pr. Pf. Sterl.'
		),
		also: ends
	};
};

/** Pence sterling for a paper sol, 90-day bills on London, yearly (Banco Central de Reserva del Perú, R-136). */
const PENCE_PER_PAPER_SOL: Record<number, number> = {
	...{ 1875: 37, 1876: 27.67, 1877: 22.45, 1878: 25.51, 1879: 16.78, 1880: 5.61 },
	...{ 1881: 2.63, 1882: 2.31, 1883: 2.15, 1884: 2.06, 1885: 2.01 }
};
/** Paper soles for a silver one, yearly (the same). */
const PAPER_PER_SILVER_SOL: Record<number, number> = {
	...{ 1875: 1.11, 1876: 1.37, 1877: 1.75, 1878: 1.59, 1879: 2.37, 1886: 26.13 }
};
/** Pence sterling for a silver sol, as the paper one (the same). */
const PENCE_PER_SILVER_SOL: Record<number, number> = {
	...{ 1882: 40, 1883: 38.28, 1884: 38.29, 1885: 36.53, 1886: 34.71, 1887: 34.56, 1888: 34.61 },
	...{ 1889: 33.05, 1890: 36.7, 1891: 35.21, 1892: 30.44, 1893: 25.88, 1894: 23.63, 1895: 23.93 },
	...{ 1896: 22.73, 1897: 22.86, 1898: 23.09, 1899: 23.09, 1900: 23.98 }
};
/** A row as the bank prints it: “1882 40,00”. */
const bcrpRow = (year: number | string, value: number) =>
	`${year} ${value.toFixed(2).replace('.', ',')}`;
const solPeg = (
	id: string,
	year: number,
	pence: number,
	tier: Tier,
	note: string,
	cite: Citation
): Peg => ({
	id,
	to: 'GBP',
	ratio: 240 / pence,
	years: [year, year],
	tier,
	note,
	cite
});
/** Colombian pesos per US gold dollar, the peso of 10 décimos (Mejía & Parra-Montoya 2022, Table 1, R-136). */
const COLOMBIA_PESO: Record<number, string> = {
	1853: '1.017',
	1854: '1.020',
	1855: '1.023',
	1856: '0.994',
	1857: '1.009',
	1858: '1.040',
	1859: '1.054',
	1860: '1.025',
	1861: '1.011',
	1862: '1.015',
	1863: '1.046',
	1864: '1.070',
	1865: '1.072',
	1866: '1.058',
	1867: '1.052',
	1868: '1.049',
	1869: '1.046',
	1870: '1.043'
};
/** Paper pesos of the Banco Nacional per US dollar (the same). */
export const COLOMBIA_PAPER: Record<number, string> = {
	1886: '1.438',
	1887: '1.819',
	1888: '2.087',
	1889: '1.995',
	1890: '2.000',
	1891: '1.927',
	1892: '2.002',
	1893: '2.346',
	1894: '2.759',
	1895: '2.714',
	1896: '2.466',
	1897: '2.555',
	1898: '3.005',
	1899: '4.500',
	1900: '10.916',
	1901: '28.117',
	1902: '74.748',
	1903: '99.902',
	1904: '102.121',
	1905: '104.741'
};
/** The silver peso of 0.900 per US gold dollar while silver fell, before the paper parted from it (the same). */
const COLOMBIA_SILVER_FALLING: Record<number, string> = {
	1876: '1.089',
	1877: '1.067',
	1878: '1.096',
	1879: '1.096',
	1880: '1.050',
	1881: '1.059',
	1882: '1.094',
	1883: '1.172',
	1884: '1.145',
	1885: '1.145'
};
/** Silver pesos of 0.900 per US dollar, once the paper had parted from them (the same). */
export const COLOMBIA_SILVER: Record<number, string> = {
	1886: '1.187',
	1887: '1.330',
	1888: '1.324',
	1889: '1.384',
	1890: '1.474',
	1891: '1.444',
	1892: '1.473',
	1893: '1.689',
	1894: '2.139',
	1895: '2.309',
	1896: '2.222',
	1897: '2.257',
	1898: '2.215',
	1899: '2.410'
};
/** Gold pesos per US dollar (the same). */
const COLOMBIA_GOLD: Record<number, string> = {
	1905: '1.047',
	1906: '1.068',
	1915: '1.088',
	1916: '1.047',
	1917: '1.017',
	1918: '0.947'
};
/** Paper pesos for 100 gold pesos in Paraguay, the year's average (Campos 1918, table after p. 40, read on the image, R-136). */
const PARAGUAY_PAPER: Record<number, number> = {
	...{ 1893: 600, 1894: 650, 1895: 660, 1896: 600, 1897: 650, 1898: 700, 1899: 750, 1900: 820 },
	...{ 1901: 850, 1902: 950, 1903: 950, 1904: 1000, 1905: 1050, 1906: 1100, 1907: 1200 },
	...{ 1908: 1400, 1909: 1600, 1910: 1450, 1911: 1270, 1912: 1500, 1913: 1550, 1914: 2000 },
	...{ 1915: 4000, 1916: 4000 }
};
/** The gold peso of five francs, 1.6129 g at .900 (Campos, p. 40), to the pound sterling. */
const GOLD_PESO_PER_POUND = 7.32238 / (1.6129 * 0.9);
/** Iceland's money after the First World War, by the head of its statistical office (R-014). */
const THORSTEINSSON = (page: number, quote: string): Citation =>
	read(
		`Thorsteinsson, T. (1928). Island under og efter Verdenskrigen. Copenhagen: Gad, p. ${page}`,
		'https://archive.org/details/EconomicSocialHi0004Carn_x1l2',
		quote
	);
const paraguayHandbook = (page: number, quote: string): Citation =>
	read(
		`Schurz, W. L. (1920). Paraguay: A Commercial Handbook. US Department of Commerce, Special Agents Series 199, p. ${page}`,
		'https://archive.org/details/paraguayacommer00commgoog',
		quote
	);
const mulhall1892 = (page: number, quote: string): Citation =>
	read(
		`Mulhall, M. G., & Mulhall, E. T. (1892). Handbook of the River Plate (6th ed.), p. ${page}`,
		'https://archive.org/details/handbookofriverp00mulhuoft',
		quote
	);
const mejia = (page: number, quote: string | string[]) => book('mejia-parra-2022', page, quote);
const mejiaPage = (year: number) => (year <= 1870 ? 139 : year <= 1912 ? 140 : 141);
/** Colombia's pesos and Paraguay's, in the years no other source covers (R-136). */
/**
 * What Paraguay's law of 31 July 1871 held the old notes to have lost against gold by the end of
 * each year before and during the war, in per cent (R-136). Used from 1861, as the user decided. Rahi has 85 for 1869.
 */
const PARAGUAY_WAR_LOSS: Record<number, number> = {
	1861: 25,
	1862: 30,
	1863: 35,
	1864: 40,
	1865: 60,
	1866: 70,
	1867: 75,
	1868: 80,
	1869: 88,
	1870: 90
};
const COLOMBIA_PARAGUAY: Peg[] = [
	...Object.entries(COLOMBIA_PESO).map(([y, v]): Peg => {
		const greenback = Number(y) >= 1862;
		return {
			id: 'COP',
			to: greenback ? 'GBP' : 'USD',
			ratio: greenback ? Number(v) * 4.8665 : Number(v),
			years: [Number(y), Number(y)],
			tier: greenback ? 'C' : 'B',
			note: `${v} pesos of 10 décimos to the dollar, the year’s average.${greenback ? ' The figure is for the gold dollar, so it is taken to the pound at the gold par of 4.8665 (derived): the US dollar was then paper.' : ''}`,
			cite: mejia(mejiaPage(Number(y)), `${y} ${v}`)
		};
	}),
	...Object.entries(COLOMBIA_PAPER).map(([y, v]): Peg => ({
		id: 'X-COB',
		to: 'USD',
		ratio: Number(v),
		years: [Number(y), Number(y)],
		tier: 'B',
		note: `${v} paper pesos of the Banco Nacional to the US dollar, the year’s average.`,
		cite: mejia(140, `${y} ${v}`)
	})),
	...Object.entries(COLOMBIA_SILVER_FALLING).map(([y, v]): Peg => {
		const greenback = Number(y) <= 1878;
		return {
			id: 'COP',
			to: greenback ? 'GBP' : 'USD',
			ratio: greenback ? Number(v) * 4.8665 : Number(v),
			years: [Number(y), Number(y)],
			tier: 'C',
			note: `The silver peso of 0.900, ${v} to the dollar, partly inferred from the coins’ legal equivalents. The legal peso was gold, five French francs, but silver was the money in use.${greenback ? ' The figure is for the gold dollar, so it is taken to the pound at the gold par of 4.8665 (derived): the US dollar was then paper.' : ''}`,
			cite: mejia(140, Number(y) < 1880 ? `${y} ${v}` : [String(y), v])
		};
	}),
	...Object.entries(COLOMBIA_SILVER).map(([y, v]): Peg => ({
		id: 'COP',
		to: 'USD',
		ratio: Number(v),
		years: [Number(y), Number(y)],
		tier: 'C',
		note: `The silver peso of 0.900, ${v} to the US dollar, partly inferred from the coins’ legal equivalents. Everyday money was the paper peso, listed separately.`,
		cite: mejia(140, `${y} ${COLOMBIA_PAPER[Number(y)]} ${v}`)
	})),
	...Object.entries(COLOMBIA_GOLD).map(([y, v]): Peg => ({
		id: 'COP',
		to: 'USD',
		ratio: Number(v),
		years: [Number(y), Number(y)],
		tier: 'B',
		note: `${v} gold pesos to the US dollar, the year’s average.${Number(y) < 1907 ? ' The old paper, at 100 to the gold peso, is listed separately.' : ''}`,
		cite: mejia(mejiaPage(Number(y)), Number(y) < 1907 ? [String(y), v] : `${v}`)
	})),
	{
		id: 'X-PYP',
		to: 'GBP',
		ratio: 17.2 / ONZA,
		years: [1856, 1859],
		tier: 'C',
		note: 'The decree of 6 June 1856 rated the gold onza at 17 pesos 2 reales in state notes, of 10 reales to the peso: 5.33 pesos to the pound by the coins’ gold (derived).',
		cite: book('campos-1918', 34, "1/17,2 de l'once")
	},
	{
		id: 'X-PYP',
		to: 'GBP',
		ratio: 4.9 / Math.sqrt(0.6 * 0.8),
		years: [1860, 1860],
		tier: 'D',
		note: 'The paper peso was worth 60 to 80 hard centavos: their geometric mean, 69, with the sovereign at 4.90 hard pesos in Buenos Aires in 1875 (derived). Campos’s premium of 25% on gold about 1860 agrees with the higher figure.',
		cite: read(
			'Mulhall, M. G. and E. T. (1876). Manual de las repúblicas del Plata. Buenos Aires, p. 329',
			'https://archive.org/details/manualdelasrep00mulh/page/329',
			'papel moneda, que valia de 60 á 80 centavos fuertes por peso'
		)
	},
	...Object.entries(PARAGUAY_WAR_LOSS).map(([y, loss]): Peg => ({
		id: 'X-PYP',
		to: 'GBP',
		ratio: GOLD_PESO_PER_POUND / (1 - loss / 100),
		years: [Number(y), Number(y)],
		tier: 'D',
		note: `The law of 31 July 1871, for settling old debts, held that the notes had lost ${loss}% by ${y === '1870' ? 'March 1870, when they ceased to be money' : `the end of ${y}`}. The value is what was left, in gold pesos of five francs (derived). It is a legal scale set afterwards, not a market rate.${y === '1869' ? ' Another account of the law has 85%.' : ''}`,
		cite: read(
			'Pusineri Scala, C. A., Las monedas que circularon en el Paraguay durante la guerra de la Triple Alianza, citing the Registro Oficial for 1871, p. 224',
			'https://www.portalguarani.com/801_carlos_a_pusineri_scala/14342_las_monedas_que_circularon_en_el_paraguay_durante_la_guerra_de_la_triple_alianza_carlos_alberto_pusineri_scala_.html',
			y === '1870' ? 'al 19 – III – 1870 90 %' : `al 31 - XII - ${y} ${loss} %`
		)
	})),
	{
		id: 'X-PYP',
		to: 'GBP',
		ratio: GOLD_PESO_PER_POUND,
		years: [1871, 1875],
		tier: 'B',
		note: 'The decree of 14 January 1871 made the peso five francs, and the notes kept perfect parity with gold: 5.04 to the pound by the coins’ gold (derived).',
		cite: book('campos-1918', 35, 'maintinrent une parité')
	},
	{
		id: 'X-PYP',
		to: 'GBP',
		ratio: 5,
		years: [1876, 1879],
		tier: 'D',
		note: 'A yearbook’s “average rate of exchange”, 4 shillings, which is also the legal value of 1871. Campos infers that the notes began to fall against gold in 1875, but gives no rate, so the peso may have been worth less.',
		cite: read(
			'Martin, F. (1881). The Statesman’s Year-Book. London: Macmillan, p. 559',
			'https://archive.org/details/statesmansyearbo1881londuoft/page/559',
			'The Peso, or Dollar = 100 Centenas . Average rate of exchange, 4s.'
		)
	},
	{
		id: 'X-PYP',
		to: 'GBP',
		ratio: 5,
		years: [1880, 1888],
		tier: 'D',
		note: 'About five pesos to the pound in the 1880s. The banks could redeem their notes in silver, which had lost a fifth or more against gold, so the peso may have been worth less.',
		cite: read(
			'Prado, M. L. F. do (2024). Política económica en tiempos de escasez: un estudio del Paraguay en la década de 1870. Paraguay desde las Ciencias Sociales 14, p. 29',
			'https://publicaciones.sociales.uba.ar/index.php/revistaparaguay/article/download/9629/8646',
			'en la década de 1880, tenía un tipo de cambio de aproximadamente cinco a uno con la moneda inglesa'
		)
	},
	{
		id: 'X-PYP',
		to: 'GBP',
		ratio: 1.32 * GOLD_PESO_PER_POUND,
		years: [1889, 1889],
		tier: 'D',
		note: '132 paper pesos for 100 in gold, the level held from the spring until the autumn, with the gold peso at five francs (derived). At the end of October it was 170.',
		cite: read(
			'Ashwell, W., La crisis de 1890: el colapso de los bancos privados de emisión',
			'https://www.portalguarani.com/617_washington_ashwell__/15297_la_crisis_de_1890_el_colapso_de_los_bancos_privados_de_emision__por_washington_ashwell.html',
			'hasta llegar a 132 pesos fuertes, para estabilizarse a ese nivel'
		)
	},
	{
		id: 'X-PYP',
		to: 'GBP',
		ratio: (Math.sqrt(170 * 200) / 100) * GOLD_PESO_PER_POUND,
		years: [1890, 1890],
		tier: 'D',
		note: 'Between 170 paper pesos for 100 in gold in October 1889 and a little over 200 at the end of 1890: their geometric mean, 184, with the gold peso at five francs (derived). The banks stopped redeeming their notes during the year.',
		cite: read(
			'Ashwell, W., La crisis de 1890: el colapso de los bancos privados de emisión',
			'https://www.portalguarani.com/617_washington_ashwell__/15297_la_crisis_de_1890_el_colapso_de_los_bancos_privados_de_emision__por_washington_ashwell.html',
			'Hacia fines de 1890 sobrepasó la cotización de 200 pesos por 100 $ oro'
		)
	},
	{
		id: 'X-PYP',
		to: 'GBP',
		ratio: 1700 / 51,
		years: [1891, 1891],
		tier: 'C',
		note: 'Derived from the year’s public spending, 1,700,000 paper pesos or £51,000: 33.3 to the pound.',
		cite: mulhall1892(647, '1700,000 = 51,000')
	},
	{
		id: 'X-PYP',
		to: 'GBP',
		ratio: Math.sqrt(30 * 35),
		years: [1892, 1892],
		tier: 'C',
		note: 'Between 30 and 35 paper pesos to the pound during the year; the value is their geometric mean (derived).',
		cite: mulhall1892(647, 'The rate of exchange in 1892 has varied from $30 to 35 per £1 sterling')
	},
	...Object.entries(PARAGUAY_PAPER).map(([year, v]): Peg => {
		const y = Number(year);
		// Asunción quoted gold through Buenos Aires, where 0.44 of a gold peso was a paper one from 1899.
		const ar = y >= 1900;
		return {
			id: 'X-PYP',
			to: ar ? 'ARM' : 'GBP',
			ratio: ar ? (v / 100) * 0.44 : (v / 100) * GOLD_PESO_PER_POUND,
			years: [y, y],
			tier: 'B',
			note: `${v.toLocaleString('en')} paper pesos for 100 in gold, the year’s average, ${ar ? 'with the Argentine paper peso at 0.44 of the gold one' : 'with the gold peso at five francs'} (derived).`,
			cite: read(
				'Campos, A. R. (1918). La question monétaire du Paraguay (thesis, University of Paris), table after p. 40',
				'https://archive.org/details/IA41547105_0077',
				`Prix moyen de l’année: ${year} … ${v}`
			)
		};
	}),
	{
		id: 'X-PYP',
		to: 'ARM',
		ratio: Math.sqrt(33.29 * 38.4) * 0.44,
		years: [1917, 1917],
		tier: 'C',
		note: 'Between 33.29 and 38.40 paper pesos to the gold peso during the year: their geometric mean, with the Argentine paper peso at 0.44 of the gold one (derived).',
		cite: paraguayHandbook(181, '1917 … 33.29 … 38.40')
	},
	{
		id: 'X-PYP',
		to: 'ARM',
		ratio:
			((34.33 +
				34.2 +
				31.79 +
				27.29 +
				25.02 +
				26.21 +
				27.36 +
				27.15 +
				26.33 +
				25.29 +
				24.72 +
				21.36) /
				12) *
			0.44,
		years: [1918, 1918],
		tier: 'B',
		note: 'From 34.33 paper pesos to the gold peso in January to 21.36 in December: the mean of the monthly averages, with the Argentine paper peso at 0.44 of the gold one (derived).',
		cite: paraguayHandbook(181, 'Average 1918: January … 34.33 … December … 21.36')
	},
	{
		id: 'X-PYP',
		to: 'ARM',
		ratio: ((17.94 + 18.03 + 18.43 + 17.82 + 18.03 + 19.19 + 18.86 + 19.07 + 19.54) / 9) * 0.44,
		years: [1919, 1919],
		tier: 'B',
		note: '18.55 paper pesos to the gold peso, the mean of the monthly averages for January to September, with the Argentine paper peso at 0.44 of the gold one (derived).',
		cite: paraguayHandbook(181, 'Average 1919: January … 17.94 … September … 19.54')
	},
	{
		id: 'X-PYP',
		to: 'ARM',
		ratio: Math.sqrt(19.54 * 0.44 * 14),
		years: [1920, 1920],
		tier: 'D',
		note: 'No average was found for the year. The value lies between 8.60 to the Argentine paper peso in September 1919 (19.54 to the gold one, at 0.44; Schurz 1920, p. 181) and 14.0 in January 1921: their geometric mean (derived).',
		cite: book('lon-memorandum-1926', 250, 'Number of Paraguayan pesos for one')
	},
	{
		id: 'X-PYP',
		to: 'USD',
		ratio: (41 + 43 + 40.8 + 42.9 + 48.1 + 47.7 + 51.6 + 51.4 + 52.2 + 51.5 + 52.8 + 54.9) / 12,
		years: [1921, 1921],
		tier: 'B',
		note: '48.16 paper pesos to the US dollar, the mean of the twelve monthly averages (derived). They were reckoned through Buenos Aires’s rate on New York.',
		cite: book('lon-memorandum-1926', 250, 'Number of Paraguayan pesos for one')
	},
	{
		id: 'X-PYP',
		to: 'USD',
		ratio: (51.3 + 49.8 + 49.8 + 51 + 49 + 50.8 + 52.1 + 52.4 + 53.3 + 52.8 + 52.1 + 50.3) / 12,
		years: [1922, 1922],
		tier: 'B',
		note: '51.23 paper pesos to the US dollar, the mean of the twelve monthly averages (derived). They were reckoned through Buenos Aires’s rate on New York.',
		cite: book('lon-memorandum-1926', 250, 'Number of Paraguayan pesos for one')
	},
	{
		id: 'X-PYP',
		to: 'ARM',
		ratio: (7.5 * 18.75 + 4.5 * 25) / 12,
		years: [1935, 1935],
		tier: 'C',
		note: 'The official rate, 18.75 to the Argentine paper peso until 17 August 1935 and then 25: the year’s mean (derived). There was also a free rate.',
		cite: book('lon-yearbook-1936-37', 220, 'was raised on August 17th, 1935, to 25')
	},
	{
		id: 'X-PYP',
		to: 'ARM',
		ratio: Math.sqrt(35 * 61.5),
		years: [1936, 1936],
		tier: 'D',
		note: 'The official rate went from 35 to the Argentine paper peso on 1 February 1936 to 61.50 at a date not given: their geometric mean (derived). A later yearbook gives 51 buying and 60.50 selling from February.',
		cite: book('lon-yearbook-1936-37', 220, 'on February 1st, 1936, to 35 and later to 61.50')
	},
	{
		id: 'X-PYP',
		to: 'ARM',
		ratio: 159.07 * 0.44,
		years: [1937, 1940],
		tier: 'C',
		note: '159.07 paper pesos to the Argentine gold peso from 1937, so 70 to the paper one at 0.44 (derived). Another yearbook has the change from 61.50 to 70.70 only in July 1938.',
		cite: book('lon-yearbook-1942-44', 204, 'which was 159.07 from 1937')
	},
	{
		id: 'X-PYP',
		to: 'ARM',
		ratio: 175 * 0.44,
		years: [1941, 1943],
		tier: 'B',
		note: '175 paper pesos to the Argentine gold peso from 10 February 1941, so 77 to the paper one at 0.44 (derived).',
		cite: book('lon-yearbook-1942-44', 204, 'was raised on February 10th, 1941 to 175')
	},
	{
		id: 'PYG',
		to: 'USD',
		ratio: 100 / 32.26,
		years: [1943, 1943],
		tier: 'B',
		note: '32.26 US cents a guaraní in December 1943, its first quotation.',
		cite: read(
			'League of Nations, Money and Banking 1942/44 (Geneva, 1945), Table IX, p. 75',
			'https://archive.org/details/dli.ernet.29662',
			'Paraguay … Guarani … 32.26 … 32.36'
		)
	},
	{
		id: 'PYG',
		to: 'USD',
		ratio: 100 / 32.36,
		years: [1944, 1944],
		tier: 'B',
		note: '32.36 US cents a guaraní in November 1944.',
		cite: read(
			'League of Nations, Money and Banking 1942/44 (Geneva, 1945), Table IX, p. 75',
			'https://archive.org/details/dli.ernet.29662',
			'Paraguay … Guarani … 32.26 … 32.36'
		)
	},
	{
		id: 'PYG',
		to: 'USD',
		ratio: 100 / 32.36,
		years: [1945, 1945],
		tier: 'C',
		note: 'The rate of November 1944, 32.36 US cents, carried on: it is the same, 3.09 to the dollar, in 1946.',
		cite: read(
			'League of Nations, Money and Banking 1942/44 (Geneva, 1945), Table IX, p. 75',
			'https://archive.org/details/dli.ernet.29662',
			'Paraguay … Guarani … 32.26 … 32.36'
		)
	}
];

/** Peru's silver sol (PES) from the end of the franc rate to the gold standard, and the paper sol beside it. */
const PERU_SOLES: Peg[] = [
	...Object.entries(PENCE_PER_PAPER_SOL).map(([y, pence]) =>
		solPeg(
			'X-PEB',
			Number(y),
			pence,
			'B',
			`${pence} pence for a paper sol in 90-day bills on London, the year’s figure.`,
			bcrpSeries('CD12048DA', bcrpRow(y, pence))
		)
	),
	solPeg(
		'X-PEB',
		1886,
		34.71 / 26.13,
		'C',
		'Derived: 26.13 paper soles to the silver sol, which was 34.71 pence. In October 1886 the official rate was 25.50 and the free one 33.33.',
		bcrpSeries('CD12047DA', bcrpRow(1886, 26.13))
	),
	solPeg(
		'X-PEB',
		1887,
		34.56 / 26.13,
		'D',
		'An estimate: 1886’s 26.13 paper soles to the silver sol, carried to the notes’ last year, as no figure for it was found.',
		bcrpSeries('CD12047DA', bcrpRow(1886, 26.13))
	),
	...[1875, 1876, 1877, 1878, 1879]
		.map((y) => [y, PENCE_PER_PAPER_SOL[y]!, PAPER_PER_SILVER_SOL[y]!] as const)
		.map(([y, paper, agio]) =>
			solPeg(
				'PES',
				y,
				paper * agio,
				'C',
				`The silver sol. Derived: ${agio} paper soles to the silver one, at ${paper} pence each. The paper sol is listed separately.`,
				bcrpSeries('CD12047DA', bcrpRow(y, agio))
			)
		),
	solPeg(
		'PES',
		1880,
		39,
		'C',
		'The silver sol, at 39 pence in March 1880. The paper sol is listed separately.',
		armas2001(76, 'sol de plata se cotizaba a 39 peniques')
	),
	...Object.entries(PENCE_PER_SILVER_SOL).map(([y, pence]) =>
		solPeg(
			'PES',
			Number(y),
			pence,
			'B',
			`${pence} pence for a silver sol in 90-day bills on London, the year’s figure.${Number(y) < 1888 ? ' The paper sol is listed separately.' : ''}`,
			bcrpSeries('CD12049DA', bcrpRow(y, pence))
		)
	)
];

const EKWELE_PAR =
	'The ekuele replaced the Equatorial Guinean peseta and was at par with the Spanish peseta';
/** Ekwele to the Spanish peseta (IMF, _Exchange Arrangements_ 1981, 1982 and 1985). */
const EKWELE_PEGS: Peg[] = [
	{
		years: [1975, 1976],
		ratio: 1,
		tier: 'A',
		note: 'Derived from a fixed rate. One ekwele was one Spanish peseta.',
		cite: book('imf-areaer-1981', 152, EKWELE_PAR)
	},
	{
		years: [1977, 1977],
		ratio: 1,
		tier: 'C',
		note: 'One ekwele was one Spanish peseta until 12 July 1977, when the peseta was devalued. The rest of the year had a rate against a basket of currencies, which the source doesn’t give, and most exchange dealings stopped.',
		cite: book('imf-areaer-1981', 152, EKWELE_PAR)
	},
	{
		years: [1978, 1978],
		ratio: 1,
		tier: 'D',
		note: 'Rough: no rate was found for this year, when the ekwele was held to a basket of currencies and most exchange dealings had stopped. It was at par with the Spanish peseta until July 1977 and again from August 1979.',
		cite: book(
			'imf-areaer-1981',
			152,
			'on the basis of a fixed relationship between the ekuele and a currency basket'
		)
	},
	{
		years: [1979, 1979],
		ratio: 1,
		tier: 'C',
		note: 'At par with the Spanish peseta from 6 August 1979. From 9 April it had been 90 to the special drawing right, about the same; the rate before that isn’t given.',
		cite: book('imf-areaer-1981', 152, [
			'the ekuele was pegged to the SDR at the rate of EK 90 = SDR 1',
			'From August 6, 1979 to June 20, 1980 the ekuele was pegged at par to the Spanish peseta'
		])
	},
	{
		years: [1980, 1980],
		// 172 days at 1 and 194 at 2.
		ratio: (172 + 194 * 2) / 366,
		tier: 'B',
		note: 'One to the Spanish peseta until 20 June 1980 and two from the 21st: 1.53 by the days of the year (derived).',
		cite: book(
			'imf-areaer-1981',
			152,
			'On June 21, 1980 the ekuele was depreciated to a rate of EK 1 = Pta 0.5'
		)
	},
	{
		years: [1981, 1984],
		ratio: 2,
		tier: 'A',
		note: 'Derived from a fixed rate. Two ekwele were one Spanish peseta.',
		cite: book(
			'imf-areaer-1985',
			193,
			'is pegged to the Spanish peseta at a rate of EK 1 = Pta 0.5'
		)
	}
].map((p) => ({ id: 'GQE', to: 'ESP', ...p }) as Peg);

/** Paper pesos of Buenos Aires to the gold onza, mean for the year, as Agote prints it (R-129). */
const PESOS_PER_ONZA: Record<number, number> = {
	...{ 1827: 56.5, 1828: 50, 1829: 79 + 1 / 6, 1830: 118, 1831: 111.5, 1832: 111.875 },
	...{ 1833: 120.375, 1834: 118.5, 1835: 118.625, 1836: 118.75, 1837: 130.875, 1838: 147 },
	...{ 1839: 254, 1840: 374.0625, 1842: 277.25, 1843: 265.25, 1844: 224.25, 1845: 248.75 },
	...{ 1846: 362.5, 1847: 350.75, 1848: 353.125, 1849: 306, 1850: 247.5, 1851: 299.125 },
	...{ 1852: 274.25, 1853: 311.375, 1854: 321.25, 1855: 339.5, 1856: 347, 1857: 336.5 },
	...{ 1858: 364.75, 1859: 351.5, 1860: 344.5, 1861: 386, 1862: 409, 1863: 427 }
};
/** The same for the gold peso, a sixteenth of an onza, in which gold was quoted from November 1863. */
const PESOS_PER_FUERTE: Record<number, number> = {
	...{ 1864: 28.81, 1865: 27.41, 1877: 30.37, 1878: 31.97, 1879: 32.3, 1880: 30.17 }
};
const AGOTE_TITLE = 'Cotizaciones de onzas de oro y pesos fuertes en la Bolsa de Buenos Aires';
const onzaNote = (pesos: string) =>
	`${pesos} paper pesos to the gold onza on the Buenos Aires exchange, the year’s average; the onza held the gold of 3.2264 sovereigns (derived).`;
const fuerteNote = (pesos: string) =>
	`${pesos} paper pesos to the gold peso on the Buenos Aires exchange, the year’s average; the sovereign was 4.90 gold pesos (derived).`;

/** Agote's yearly means; his months' mean where the printed one is more than 2.5% from it: 1826, 1841 and 1866. */
const BUENOS_AIRES_PAPER: Peg[] = [
	...Object.entries(PESOS_PER_ONZA).map(([y, pesos]) => ({
		year: Number(y),
		ratio: pesos / ONZA,
		tier: 'B' as Tier,
		note: onzaNote(String(Math.round(pesos * 10) / 10))
	})),
	...Object.entries(PESOS_PER_FUERTE).map(([y, pesos]) => ({
		year: Number(y),
		ratio: pesos * 4.9,
		tier: 'B' as Tier,
		note: fuerteNote(String(pesos))
	})),
	{
		year: 1826,
		ratio: 28.9 / ONZA,
		tier: 'C' as Tier,
		note: `${onzaNote('28.9')} The average is of the twelve months (derived), as the printed one, 30, doesn’t fit them. The price rose from 17 in January to 51 in December.`
	},
	{
		year: 1841,
		ratio: 308.1 / ONZA,
		tier: 'C' as Tier,
		note: `${onzaNote('308.1')} The average is of the eleven months given (derived), as the printed one, 353, doesn’t fit them.`
	},
	{
		year: 1866,
		ratio: 25.06 * 4.9,
		tier: 'B' as Tier,
		note: `${fuerteNote('25.06')} The average is of the twelve months (derived), as the printed one, 24.35, doesn’t fit them.`
	},
	{
		year: 1876,
		ratio: 28.6 * 4.9,
		tier: 'C' as Tier,
		note: `${fuerteNote('28.6')} The average is derived: 25 for January to April, when the bank still changed notes for gold, and the quoted months from May.`
	},
	{
		year: 1881,
		ratio: 27.4 * 4.9,
		tier: 'B' as Tier,
		note: `${fuerteNote('27.4')} The average is of the daily prices by month, January to October (derived). The peso was replaced on 4 November, at 25.`
	}
].map(({ year, ratio, tier, note }) => ({
	id: 'X-ARC',
	to: 'GBP',
	ratio,
	years: [year, year],
	tier,
	note,
	cite:
		year === 1881
			? agote1887(380, ['Precio del oro', '1881'])
			: agote1887(year < 1849 ? 378 : 379, AGOTE_TITLE)
}));

/** R-124: the Bulletin économique de l'Indochine, read page by page in HathiTrust's viewer. */
const indochinaBulletin = (year: number, page: number, id: string, seq: number, quote: string) =>
	read(
		`Bulletin économique de l’Indochine, ${year}, p. ${page}`,
		`https://babel.hathitrust.org/cgi/pt?id=${id}&seq=${seq}`,
		quote
	);

/**
 * Currencies pegged to another at a cited ratio (units of `id` per unit of `to`), for years no
 * source covers: the rate is the anchor's, times the ratio, rated B (Secondary) at best, or `tier`.
 */
/**
 * R-136: index units of account, by the yearly average of their daily values in the national
 * currency (US dollars per SDR for the SDR), from each issuer's own series. The averages are in
 * sources/index-units.json, derived from the series named in each citation. A first year with only
 * part of a year's values (the UF from August 1977, the UPAC from September 1972, the UDI from April 1995, the UI from June
 * 2002, the UP from May 2018) is the average of those months, against the currency's average for
 * the whole year.
 */
const INDEX_UNITS = JSON.parse(
	readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), 'sources/index-units.json'), 'utf8')
) as Record<'CLF' | 'MXV' | 'UYI' | 'UYW' | 'XDR' | 'COU' | 'X-COA', Record<string, number>>;
const INDEX_UNIT_SOURCES = {
	CLF: {
		to: 'CLP',
		first: 1977,
		local: 'pesos',
		cite: read(
			'Banco Central de Chile, Indicadores diarios: Unidad de Fomento (UF), daily values 1977–2025',
			'https://si3.bcentral.cl/Indicadoressiete/secure/IndicadoresDiarios.aspx?Idioma=es-es',
			'Unidad de Fomento (UF)'
		)
	},
	MXV: {
		to: 'MXN',
		first: 1995,
		local: 'pesos',
		cite: read(
			'Banco de México, Sistema de Información Económica, cuadro CP150, series SP68257, “Valor de UDIS”, daily from 4 April 1995',
			'https://www.banxico.org.mx/SieInternet/consultarDirectorioInternetAction.do?sector=8&accion=consultarCuadro&idCuadro=CP150&locale=es',
			'Valor de UDIS'
		)
	},
	UYI: {
		to: 'UYU',
		first: 2002,
		local: 'pesos',
		cite: read(
			'Instituto Nacional de Estadística (Uruguay), Serie histórica de la Unidad Indexada (UI), daily from June 2002',
			'https://www.gub.uy/instituto-nacional-estadistica/datos-y-estadisticas/estadisticas/series-historicas-ui',
			'Unidad Indexada'
		)
	},
	UYW: {
		to: 'UYU',
		first: 2018,
		local: 'pesos',
		cite: read(
			'Instituto Nacional de Estadística (Uruguay), Unidad Previsional (UP), daily from 30 April 2018',
			'https://www.gub.uy/instituto-nacional-estadistica/datos-y-estadisticas/estadisticas/series-historicas-up',
			'Unidad Previsional - UP'
		)
	},
	COU: {
		to: 'COP',
		first: 2000,
		local: 'pesos',
		cite: read(
			'Banco de la República (Colombia), series 850, “Unidad de Valor Real (UVR)”, pesos per UVR, daily from 1 January 2000',
			'https://suameca.banrep.gov.co/descarga-multiple-de-datos/',
			'Unidad de Valor Real (UVR)'
		)
	},
	'X-COA': {
		to: 'COP',
		first: 1972,
		local: 'pesos',
		cite: read(
			'Banco de la República (Colombia), series 90, “Unidad de poder adquisitivo constante (UPAC)”, pesos per UPAC, daily from 15 September 1972 to 31 December 1999',
			'https://suameca.banrep.gov.co/descarga-multiple-de-datos/',
			'Unidad de poder adquisitivo constante (UPAC)'
		)
	},
	XDR: {
		to: 'USD',
		first: 1970,
		local: '',
		cite: read(
			'International Monetary Fund, Exchange Rates (ER): United States, SDRs per US dollar, period average (XDR_USD, PA_RT)',
			'https://data.imf.org/en/datasets/IMF.STA:ER',
			'historical exchange rate data between the US Dollar, Special Drawing Rights (SDR)'
		)
	}
} as const;
const INDEX_UNIT_PEGS: Peg[] = (
	Object.keys(INDEX_UNIT_SOURCES) as (keyof typeof INDEX_UNIT_SOURCES)[]
).flatMap((id) => {
	const { to, first, local, cite } = INDEX_UNIT_SOURCES[id];
	return Object.entries(INDEX_UNITS[id]).map(([y, value]) => {
		const year = Number(y);
		return {
			id,
			to,
			ratio: id === 'XDR' ? value : 1 / value,
			years: [year, year] as [number, number],
			tier: 'A' as Tier,
			note:
				id === 'XDR'
					? `The IMF’s average for ${year}: ${value.toFixed(4)} SDR to the US dollar.`
					: `The average of the daily values in ${year}${year === first ? ', from the first' : ''}: ${value.toLocaleString('en', { maximumFractionDigits: 4 })} ${local} (derived).`,
			cite
		};
	});
});

/**
 * R-136: Ecuador's UVC, worked out from its rule: each day it rose with the consumer price index of
 * the month before last, UVC(t) = UVC(end of last month) × (IPC(t−1) / IPC(t−2))^(d/m), from 10,000
 * sucres on 28 May 1993 (Suárez Giordano 1994, p. 166; Wikipedia), on the IMF's monthly index for
 * Ecuador. Yearly averages of the daily values (derived); 1993 from June. The result for October
 * 1993, 10,957, agrees with the article's “cerca de S/.1.100.000” for 100 UVC that month.
 */
const UVC_SUCRES: [year: number, sucres: number][] = [
	[1993, 10864.65],
	[1994, 13093.01],
	[1995, 16131.41],
	[1996, 20001.34],
	[1997, 26040.27],
	[1998, 35005.33],
	[1999, 52681.21]
];
const UVC_PEGS: Peg[] = UVC_SUCRES.map(([year, sucres]) => ({
	id: 'ECV',
	to: 'ECS',
	ratio: 1 / sucres,
	years: [year, year] as [number, number],
	tier: 'C' as Tier,
	note: `Derived from the UVC’s rule and the IMF’s consumer price index for Ecuador: ${Math.round(sucres).toLocaleString('en')} sucres on average in ${year}${year === 1993 ? ', from June' : ''}. No published series of its values was found.`,
	cite: read(
		'Suárez Giordano, L. (1994). La unidad de valor constante (UVC). Ecuador Debate 31, pp. 165–168',
		'https://repositorio.flacsoandes.edu.ec/bitstream/10469/6613/1/RFLACSO-ED31-11-Suarez.pdf',
		'La Unidad de Valor Constante (UVC) es una medida que'
	)
}));

/** Grams in a troy ounce and in a grain. */
const OZ_G = 31.1034768;
const GRAIN_G = 0.06479891;
/** Pages of St John's Hayti (1884), read on the page images (R-136). */
const stJohn = (page: number, quote: string): Citation =>
	read(
		`St John, S. (1884). Hayti, or the Black Republic. London: Smith, Elder, p. ${page}`,
		`https://archive.org/details/haytiorblackrepu00stjo/page/${page}`,
		quote
	);
const pean = (part: 2 | 3, quote: string): Citation =>
	read(
		`Péan, L. (2013). Monnaie, économie et pouvoir en Haïti, part ${part} of 4. AlterPresse`,
		`https://www.alterpresse.org/Monnaie-economie-et-pouvoir-en-Haiti-${part === 2 ? 'deuxieme' : 'troisieme'}-de-quatre-parties`,
		quote
	);
/**
 * Haiti's paper gourdes (R-136). The rates are per silver dollar or per Spanish doubloon of 16 dollars,
 * and the doubloon goes to the pound by its gold (ONZA): against the US dollar itself the greenbacks of
 * 1862–78 would distort them. St John was the British minister there from 1863.
 */
const haiti = (
	id: string,
	years: [number, number],
	ratio: number,
	tier: Tier,
	note: string,
	cite: Citation
): Peg => ({ id, to: 'GBP', ratio, years, tier, note, cite });
/** The US minister's history of Haiti's money, 6 November 1872 (Foreign Relations, 1873, pp. 447–452; R-136). */
const HAITI_PAR =
	'under Petion, and in the first years of Boyer’s administration, the Haytien gourde or dollar circulated in this republic at par with the American or Spanish silver dollar';
/** Ardouin sat in Boyer's senate and council. Read on the page images (R-136). */
const ardouin = (page: number, quote: string): Citation =>
	read(
		`Ardouin, B. (1860). Études sur l’histoire d’Haïti, vol. 11. Paris: Dezobry, Magdeleine, p. ${page}`,
		'https://archive.org/details/etudessurlhistoi11ardo',
		quote
	);
const DOUBLOON_NOTE =
	'The pound is reckoned by the gold in the Spanish doubloon of 16 dollars (derived).';
const herald = (date: string, page: number, quote: string): Citation =>
	read(
		`New York Herald, ${formatHeraldDate(date)}, p. ${page} (Library of Congress, Chronicling America)`,
		`https://www.loc.gov/resource/sn83030313/${date}/ed-1/?sp=${page}`,
		quote
	);
const formatHeraldDate = (iso: string): string =>
	new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC'
	});
/** A market letter in a Dutch paper's trade column (Delpher). */
const dutchLetter = (paper: string, article: string, quote: string): Citation =>
	read(
		`${paper} (Delpher, National Library of the Netherlands)`,
		`https://www.delpher.nl/nl/kranten/view?coll=ddd&identifier=ddd:${article}`,
		quote
	);
/** 1866 and the civil war: the averages of the months in haiti-war.ts (R-136, 2026-12-25). */
const HAITI_WAR: Peg[] = [
	haiti(
		'X-HTA',
		[1866, 1866],
		haitiWarYear(1866) * DOLLARS_PER_POUND,
		'C',
		`About ${haitiWarYear(1866).toFixed(1)} paper gourdes to the dollar, mostly in bills on Europe: 264 to 284 gourdes to the doubloon from February to April, 356 in June, 292 to 297 in September and October, and 400 on 23 December (the average of eleven months; derived). Silver dollars cost 23¼ to 24 that day. ${DOUBLOON_NOTE}`,
		dutchLetter(
			'Opregte Haarlemsche Courant, 28 January 1867',
			'010528534:mpeg21:a0009',
			'Ps. 400 ⅌ Doubl, Dollars, Ps. 23¼ à 24'
		)
	),
	haiti(
		'X-HTA',
		[1867, 1867],
		haitiWarYear(1867) * DOLLARS_PER_POUND,
		'C',
		`About ${haitiWarYear(1867).toFixed(0)} paper gourdes to the dollar: 25 in January (in bills), 30 when President Geffrard fell in March, 34 in September, 31 in October and 37 to 38 in December (the average of the year’s months, derived; only five have a reading, and the others are set between them). The 30 is the US minister’s: ${citeText(doc('frus-1873-205', 'thirty gourdes to the American silver dollar at the fall of Geffrard'))} ${DOUBLOON_NOTE}`,
		herald('1867-09-29', 5, 'thirty-four Haytian paper dollars for one Spanish silver dollar')
	),
	haiti(
		'X-HTA',
		[1868, 1868],
		haitiWarYear(1868) * DOLLARS_PER_POUND,
		'D',
		`About ${haitiWarYear(1868).toFixed(0)} paper gourdes to the silver dollar, the average of the year’s months (derived), but it fell fourfold as the civil war went on: 29 in February, 55 in July and 130 in December. Nine months have a reading; the others are set between them. ${DOUBLOON_NOTE}`,
		herald(
			'1868-11-08',
			3,
			'Exchange here remains at $100 to the Spanish dollar, the Haytien dollar being worth one cent.'
		)
	),
	haiti(
		'X-HTA',
		[1869, 1869],
		haitiWarYear(1869) * DOLLARS_PER_POUND,
		'D',
		`Rough: about ${(Math.round(haitiWarYear(1869) / 10) * 10).toLocaleString('en-GB')} paper gourdes to the dollar, the average of the year’s months (derived), but it moved thirtyfold: 135 in January, about 260 in April, 1,000 in July and 4,000 in December, as President Salnave fell. This is the government’s paper; the rebels’ was worth more, 300 to 600 to the dollar. ${DOUBLOON_NOTE}`,
		dutchLetter(
			'Nieuwe Rotterdamsche Courant, 18 August 1869',
			'010117206:mpeg21:a0085',
			'Koffie 5800 Gourdes genoteerd. Katoen 100 dito. Koers 1000 dito.'
		)
	)
];
const HAITI_PAPER: Peg[] = [
	haiti(
		'X-HTA',
		[1842, 1842],
		44 / ONZA,
		'D',
		`The middle of two rates for the doubloon (derived): 40 paper gourdes in trade early in the year, by Ardouin, who sat in the president’s council, and 48, by Péan. The treasury redeemed the ten-gourde notes at 50. ${DOUBLOON_NOTE}`,
		ardouin(202, 'bien que dans le commerce on en fît l’échange à 40 gourdes')
	),
	haiti(
		'X-HTA',
		[1843, 1843],
		4 * DOLLARS_PER_POUND,
		'D',
		`Four paper gourdes to the dollar. ${DOUBLOON_NOTE}`,
		pean(3, '4 gourdes pour un dollar en 1843')
	),
	haiti(
		'X-HTA',
		[1847, 1847],
		4.5 * DOLLARS_PER_POUND,
		'D',
		`About 4½ paper gourdes to the dollar when Soulouque came to power, in March 1847; Péan has 5 for the year. ${DOUBLOON_NOTE}`,
		stJohn(342, 'on the accession of Soulouque to power, the exchange was about 4½ to 1')
	),
	haiti(
		'X-HTA',
		[1848, 1848],
		25,
		'D',
		'25 paper gourdes to the pound, the rate St John gives for the year’s budget.',
		stJohn(338, 'exchange $25 to £1')
	),
	haiti(
		'X-HTA',
		[1849, 1849],
		40,
		'D',
		'40 paper gourdes to the pound, the rate St John gives for the budget of the year the empire was set up.',
		stJohn(338, 'exchange $40 to £1')
	),
	haiti(
		'X-HTA',
		[1853, 1853],
		253 / ONZA,
		'D',
		`253 paper gourdes to the doubloon. ${DOUBLOON_NOTE}`,
		pean(3, 'd’une parité de 253 gourdes pour un doublon en 1853')
	),
	haiti(
		'X-HTA',
		[1856, 1856],
		278 / ONZA,
		'D',
		`278 paper gourdes to the doubloon. ${DOUBLOON_NOTE}`,
		pean(3, 'la parité passe à 278 gourdes en 1856')
	),
	haiti(
		'X-HTA',
		[1858, 1858],
		18 * DOLLARS_PER_POUND,
		'D',
		`18 paper gourdes to the dollar. ${DOUBLOON_NOTE}`,
		stJohn(342, 'until, in 1858, it was 18 to 1')
	),
	haiti(
		'X-HTA',
		[1859, 1859],
		20 * DOLLARS_PER_POUND,
		'D',
		`20 paper gourdes to the dollar. ${DOUBLOON_NOTE}`,
		pean(3, '20 gourdes pour un dollar en 1859')
	),
	haiti(
		'X-HTA',
		[1863, 1863],
		12.5 * DOLLARS_PER_POUND,
		'C',
		`12½ paper gourdes to the dollar, after the finances were put in order. ${DOUBLOON_NOTE}`,
		stJohn(342, 'the exchange in 1863 was more favourable, being 12½ to 1')
	),
	haiti(
		'X-HTA',
		[1865, 1865],
		17 * DOLLARS_PER_POUND,
		'C',
		`17 paper gourdes to the dollar, after the year’s troubles. ${DOUBLOON_NOTE}`,
		stJohn(342, 'the troubles which succeeded in 1865 sent it to 17 to 1')
	),
	...HAITI_WAR,
	haiti(
		'X-HTB',
		[1870, 1871],
		300 * DOLLARS_PER_POUND,
		'D',
		`300 to the silver dollar, the rate at which the paper was withdrawn in 1872. It agrees with the start: ten old gourdes to one, when the old stood at 3,000 to the dollar. ${DOUBLOON_NOTE}`,
		stJohn(
			340,
			'all paper money was withdrawn at an exchange of 300 to 1, and American silver dollars substituted'
		)
	),
	haiti(
		'HTG',
		[1872, 1880],
		4.8665,
		'D',
		'The gourde as the American dollar in coin, which replaced the paper: 4.8665 to the pound by the dollar’s gold (derived). Notes of 1875 and later may have passed for less.',
		stJohn(
			343,
			'Until lately the American dollar and its fractions, with a plentiful bronze currency, sufficed for all wants.'
		)
	)
];
/** Danish coin in the West Indies (Sømod), for the West Indian rigsdaler and its daler (R-136). */
const somod = (quote: string | string[]): Citation =>
	read(
		'Sømod, J. Mønter fra Dansk Vestindien. Dansk Mønt',
		'https://www.danskmoent.dk/soemod/dvisom2.htm',
		quote
	);
/** The gold doubloon of 27.45 g in the interior's pesos of 8 reales (Djenderedjian, Martirén and Moyano). */
const imbroglio = (page: number, quote: string | string[]): Citation =>
	read(
		`Djenderedjian, J., Martirén, J. L., & Moyano, D. (2021). Un imbroglio monetario. Desarrollo Económico 61(233), p. ${page}`,
		'https://revistas.ides.org.ar/index.php/desarrollo-economico/article/download/135/35',
		quote
	);
/** Pesos of small cut silver to the doubloon at Buenos Aires, measured on the article's chart. */
const MACUQUINA_PER_ONZA: Record<number, number> = {
	1827: 17.69,
	1828: 17.63,
	1829: 17.49,
	1830: 17.44,
	1831: 17.76,
	1832: 17.59,
	1833: 17.58,
	1834: 17.23,
	1835: 17.23,
	1836: 17.52,
	1837: 17.55,
	1838: 18.07,
	1839: 18.07,
	1840: 17.52,
	1842: 17.23,
	1843: 17.31,
	1844: 18.1,
	1845: 18.93,
	1846: 19.28,
	1847: 18.27,
	1848: 17.61,
	1849: 17.9,
	1850: 18.01
};
/** Bolivian pesos to the doubloon at Rosario, the article's table 1; 1855 and 1863 are its interpolations. */
const ROSARIO_PER_ONZA = [
	18, 18.03, 18.06, 18.25, 18.32, 18.21, 18.49, 18.81, 21.1, 20.83, 20.56, 21.28, 20.5, 20.78,
	21.06, 21.01, 21.06, 21.18, 21.04, 21.06, 21.04, 21.11, 21.5, 21.56, 22.14, 22, 21.68, 21.86
];
const argentineReal = (
	years: [number, number],
	pesos: number,
	tier: Tier,
	how: string,
	cite: Citation
): Peg => ({
	id: 'X-ARE',
	to: 'GBP',
	ratio: (8 * pesos) / ONZA,
	years,
	tier,
	note: `${how} Eight reales to the peso; the pound is reckoned by the gold in the doubloon (derived).`,
	cite
});
const candler = (page: number, quote: string): Citation =>
	read(
		`Candler, J. (1842). Brief Notices of Hayti: with its Condition, Resources, and Prospects. London: Ward, p. ${page}`,
		'https://archive.org/details/briefnoticesofha00cand_1',
		quote
	);
/** The smaller currencies' missing years (R-136). */
const HAITI_BETWEEN: [[number, number], number, number, string, Citation][] = [
	[
		[1844, 1846],
		4,
		4.5,
		'4 gourdes to the dollar in 1843 and 4½ in 1847',
		stJohn(342, 'on the accession of Soulouque to power, the exchange was about 4½ to 1')
	],
	[
		[1850, 1852],
		40 / DOLLARS_PER_POUND,
		253 / 16,
		'40 gourdes to the pound in 1849 and 253 to the doubloon in 1853',
		pean(3, 'd’une parité de 253 gourdes pour un doublon en 1853')
	],
	[
		[1854, 1855],
		253 / 16,
		278 / 16,
		'253 gourdes to the doubloon in 1853 and 278 in 1856',
		pean(3, 'la parité passe à 278 gourdes en 1856')
	],
	[
		[1857, 1857],
		278 / 16,
		18,
		'278 gourdes to the doubloon in 1856 and 18 to the dollar in 1858',
		stJohn(342, 'until, in 1858, it was 18 to 1')
	],
	[
		[1860, 1862],
		20,
		12.5,
		'20 gourdes to the dollar in 1859 and 12½ in 1863',
		stJohn(342, 'the exchange in 1863 was more favourable, being 12½ to 1')
	],
	[
		[1864, 1864],
		12.5,
		17,
		'12½ gourdes to the dollar in 1863 and 17 in 1865',
		stJohn(342, 'the troubles which succeeded in 1865 sent it to 17 to 1')
	]
];
const SMALLER_GAPS: Peg[] = [
	...Object.entries(MACUQUINA_PER_ONZA).map(([y, pesos]) =>
		argentineReal(
			[Number(y), Number(y)],
			pesos,
			'C',
			`${pesos.toFixed(2)} pesos of small cut silver (plata macuquina) to the gold doubloon at Buenos Aires, the year’s average, measured on a chart.`,
			imbroglio(64, 'Cotizaciones de las distintas monedas de plata en relación a la onza de oro')
		)
	),
	argentineReal(
		[1841, 1841],
		(17.52 + 17.23) / 2,
		'D',
		'No quotation; the middle of the years on either side, 17.52 and 17.23 pesos of small cut silver to the gold doubloon.',
		imbroglio(64, 'Cotizaciones de las distintas monedas de plata en relación a la onza de oro')
	),
	argentineReal(
		[1851, 1853],
		18,
		'D',
		'No quotation; 18 pesos to the gold doubloon, as at Buenos Aires in 1850 and at Rosario in 1854. Mixed small silver with Bolivian and Córdoba coin was at about 19.5 in 1851.',
		imbroglio(69, 'hispanoamericana de oro en pesos bolivianos en Buenos Aires, Rosario (Santa Fe)')
	),
	...ROSARIO_PER_ONZA.map((pesos, i) => {
		const year = 1854 + i;
		const filled = year === 1855 || year === 1863;
		return argentineReal(
			[year, year],
			pesos,
			filled ? 'D' : 'C',
			`${pesos} pesos to the gold doubloon at Rosario${filled ? ', interpolated by the authors' : ''}: the Bolivian peso of debased silver, the usual coin of the provinces outside Buenos Aires.${year >= 1863 ? ' At Tucumán it was worth less.' : ''}`,
			imbroglio(
				69,
				'hispanoamericana de oro en pesos bolivianos en Buenos Aires, Rosario (Santa Fe)'
			)
		);
	}),
	{
		id: 'X-VIR',
		to: 'XAG',
		ratio: OZ_G / (0.64 * 25.28),
		years: [1808, 1848],
		tier: 'C',
		note: 'Derived from its silver. 125 West Indian rigsdaler were 100 rigsdaler courant, and 125 courant were 100 specie, so 100 West Indian were 64 specie of 25.28 g of silver: 16.18 g each (derived). The islands were in British hands in the Napoleonic wars, and Denmark’s paper money of those years did not reach them.',
		cite: somod([
			'125 rigsdaler vestindisk kurant var lig 100 rigsdaler dansk kurant.',
			'125 rigsdaler dansk kurant var lig 100 specier.'
		])
	},
	{
		id: 'X-VIR',
		to: 'USD',
		ratio: 100 / 64,
		years: [1849, 1849],
		tier: 'C',
		note: 'Derived from the rate at the change of 1849: 100 West Indian rigsdaler to 64 dollars.',
		cite: somod('100 rigsdaler vestindisk kurant = 64 dalere (dollars)')
	},
	{
		id: 'X-MQF',
		to: 'X-FRR',
		ratio: 1.055,
		years: [1854, 1854],
		tier: 'D',
		note: 'Before the decree of 23 April 1855 the exchange was 5 or 6%; the middle, taken for 1854. A French franc cost 1.055 Martinique francs (derived).',
		cite: book('basiege-1860', 10, 'le change était de 5 ou 6 0/0')
	},
	{
		id: 'X-GPF',
		to: 'X-FRR',
		ratio: 1.07,
		years: [1855, 1855],
		tier: 'D',
		note: 'The premium on bills on France had reached 7% before the reform of April 1855; one date, not the year’s average, and the figure is Martinique’s writer’s. A French franc cost 1.07 Guadeloupe francs (derived).',
		cite: book('buffon-1979', 170, 'elle avait atteint le taux de 7 %')
	},
	{
		id: 'X-GPF',
		to: 'X-FRR',
		ratio: 1.0075,
		years: [1938, 1943],
		tier: 'D',
		note: 'No rate found for these years: the bank’s premium on francs in Paris had been 0.75% from 1930 to 1937 and is taken to have stayed. Martinique’s charge on money orders ran from 0.87% down to 0.50% in the same years. A French franc cost 1.0075 Guadeloupe francs (derived).',
		cite: yearlyPremiums(GUADELOUPE, 1937, 1937)[0]!.cite
	},
	haiti(
		'X-HTA',
		[1826, 1826],
		1.25 * DOLLARS_PER_POUND,
		'C',
		`Spanish dollars stood at a premium of 25% “or more” in Haitian money, for the money sent to France in 1826, so 1.25 gourdes to the dollar. ${DOUBLOON_NOTE}`,
		read(
			'Mackenzie, C. (1830). Notes on Haiti, made during a residence in that republic, vol. 2. London: Colburn and Bentley, p. 196',
			'https://archive.org/details/notesonhaitimade02mack',
			'the Spanish dollars bearing a premium of twenty-five per cent or more'
		)
	),
	haiti(
		'X-HTA',
		[1837, 1837],
		2.5 * DOLLARS_PER_POUND,
		'D',
		`The Haitian gourde was worth 40 sous when the Spanish one was worth 100, so 2.5 to the dollar, in the years before the debt to France was settled in 1838; taken here for 1837. St John has the doubloon at 40 gourdes under Boyer, the same rate. ${DOUBLOON_NOTE}`,
		pean(2, 'la gourde haïtienne qui ne valait que 40 sous')
	),
	haiti(
		'X-HTA',
		[1820, 1825],
		DOLLARS_PER_POUND,
		'C',
		`Par with the Spanish dollar, before the paper money of 1826: the doubloon went “from 16 to 1 (par) to 40 to 1” because of it (St John, 1884, p. 337), and the US minister’s history of 1872 agrees. In 1820–21 a Spanish dollar was usually changed for four gourdins, the quarter gourde, though they were light. ${DOUBLOON_NOTE}`,
		read(
			'Ritter, C. (1836). Naturhistorische Reise nach der westindischen Insel Hayti. Stuttgart: Hallberger, p. 145',
			'https://archive.org/details/naturhistorische00ritt_0',
			'wenn man einen spanischen Thaler wechseln läßt, vier haytische Gourtins'
		)
	),
	haiti(
		'X-HTA',
		[1838, 1839],
		37 * (DOLLARS_PER_POUND / 16),
		'C',
		`37 Haitian dollars to the Spanish doubloon, the mean rate of the two years; Candler makes it “about twelve” to the pound. ${DOUBLOON_NOTE}`,
		candler(
			104,
			'the mean current rate of exchange for those years, of thirty-seven Haytien dollars'
		)
	),
	haiti(
		'X-HTA',
		[1841, 1841],
		46 * (DOLLARS_PER_POUND / 16),
		'D',
		`Two visitors’ rates for the doubloon: 48 paper dollars “often” (Candler, early 1841), and 42, 44 or 45 gourdes (Schœlcher, 1843, p. 276). The middle of 44 and 48 (derived). ${DOUBLOON_NOTE}`,
		candler(117, 'will often readily purchase in the market forty-eight dollars in paper')
	),
	haiti(
		'X-HTA',
		[1813, 1817],
		DOLLARS_PER_POUND,
		'D',
		`Par with the Spanish dollar under President Pétion, by the US minister’s history of the money, written in 1872. The coins held only a third of the dollar’s silver, and were widely counterfeited for that reason; Bulmer-Thomas’s (2012) 3 gourdes to the dollar by about 1820 is probably that proportion rather than a rate paid. ${DOUBLOON_NOTE}`,
		doc('frus-1873-205', HAITI_PAR)
	),
	haiti(
		'X-HTA',
		[1818, 1819],
		DOLLARS_PER_POUND,
		'C',
		`Par with Spain’s money in the seven years after President Pétion’s death in 1818, by Ardouin, who worked out a pension owed for them. The US minister’s history of the money (1872) agrees. ${DOUBLOON_NOTE}`,
		ardouin(330, 'la monnaie nationale, à cette époque, était au pair de celle-là')
	),
	haiti(
		'X-HTA',
		[1827, 1836],
		Math.sqrt(1.25 * 2.5) * DOLLARS_PER_POUND,
		'D',
		`No rate found: the middle of 1.25 gourdes to the Spanish dollar in 1826 and 2.5 about 1837 (derived). The paper was already losing value in February 1828, when the police forbade treating it differently from coin. ${DOUBLOON_NOTE}`,
		read(
			'Ardouin, B. (1860). Études sur l’histoire d’Haïti, vol. 10. Paris: Dezobry, Magdeleine, p. 79',
			'https://archive.org/details/etudessurlhistoi10ardo',
			'pour défendre de faire aucune différence entre ces billets de caisse et les espèces monnayées'
		)
	),
	haiti(
		'X-HTA',
		[1840, 1840],
		Math.sqrt(37 * 46) / ONZA,
		'D',
		`No rate found: the middle of 37 gourdes to the doubloon in 1838–39 and 46 in 1841 (derived). ${DOUBLOON_NOTE}`,
		candler(
			104,
			'the mean current rate of exchange for those years, of thirty-seven Haytien dollars'
		)
	),
	...HAITI_BETWEEN.map(([years, a, b, between, cite]) =>
		haiti(
			'X-HTA',
			years,
			Math.sqrt(a * b) * DOLLARS_PER_POUND,
			'D',
			`No rate found: the middle of the rates on either side, ${between} (derived). ${DOUBLOON_NOTE}`,
			cite
		)
	),
	{
		id: 'X-DOR',
		to: 'USD',
		ratio: 3.5,
		years: [1845, 1846],
		tier: 'D',
		note: 'No rate found: between the issue rate of 1844, 50 paper pesos to the gold doubloon or about 3.1 to the silver peso, and the customs’ rate of April 1847, 4 (derived). The market may have been lower. The silver peso is taken as one US dollar, as the US report on tariffs of 1856 did.',
		cite: garciaCompendio5(337, 'se cobraran en moneda nacional á razon de cuatro por uno')
	},
	{
		id: 'X-DOR',
		to: 'USD',
		ratio: 10,
		years: [1847, 1847],
		tier: 'D',
		note: 'Two deputies told Congress that year that the paper peso was worth ten centavos, so 10 to the silver peso. The customs took it at 4 from April and 6 from July. The silver peso is taken as one US dollar, as the US report on tariffs of 1856 did.',
		cite: read(
			'President of the Dominican Republic, message no. 4184 to the Senate on the currency (October 1946), p. 26, quoting Heneken and Rojas',
			'https://memoriahistorica.senadord.gob.do/bitstreams/0f3f6eed-1861-49ad-8286-144aa85499e9/download',
			'es decir, de diez centavos'
		)
	},
	{
		id: 'X-DOR',
		to: 'USD',
		ratio: Math.sqrt((400 / 3) * 250),
		years: [1859, 1860],
		tier: 'D',
		note: 'No rate found for the ordinary paper: the middle of 133 to the silver peso in September 1858 and 250 in March 1861 (derived). President Báez’s repudiated notes were taken far lower, at 2,000 and then 500. The silver peso is taken as one US dollar, as the US report on tariffs of 1856 did.',
		cite: garciaCompendio(
			400,
			'al precio de doscientos cincuenta pesos nacionales por un peso fuerte'
		)
	},
	{
		id: 'X-GPF',
		to: 'X-FRR',
		ratio: 1.07,
		years: [1856, 1856],
		tier: 'D',
		note: 'No rate found for Guadeloupe: Martinique’s premium on French coin at the beginning of the year, 7%, the same as both islands’ in 1855. A French franc cost 1.07 Guadeloupe francs (derived).',
		cite: book('basiege-1860', 5, [
			"cote l'argent français à 7 p. 100",
			"Ceci se passait au commencement de l'année 1856."
		])
	},
	{
		id: 'X-GPF',
		to: 'X-FRR',
		ratio: 1 + (0.07 + 0.155) / 2,
		years: [1857, 1857],
		tier: 'D',
		note: 'No dated rate found: the middle of the premium of 7% in 1855 and 15.5% in the crisis of 1858 (derived). It reached 10 to 12% some time between. A French franc cost 1.113 Guadeloupe francs (derived).',
		cite: book(
			'buffon-1979',
			171,
			'la prime sur les traites, sur les monnaies, atteignit de 10 à 12 %.'
		)
	},
	{
		id: 'X-DOR',
		to: 'GBP',
		ratio: 50 / ONZA,
		years: [1844, 1844],
		tier: 'D',
		note: `The paper was first issued at 50 pesos to the Spanish gold doubloon, by the Spanish treasury’s report of 1861; the rate of issue, taken for 1844. ${DOUBLOON_NOTE}`,
		cite: read(
			'Escolano Giménez, L. A. La política financiera de la administración española en Santo Domingo, 1861–1863, p. 4',
			'https://www.institutomora.edu.mx/amec/XVIII_Congreso/Luis%20Alfonso%20Escolano.pdf',
			'en relación de 50$ por onza de oro española'
		)
	}
];
/** Rates of the First World War and of Canada before it, in years the main series leave out (R-136). */
const EARLY_1900S: Peg[] = [
	{
		id: 'CAD',
		to: 'USD',
		ratio: 1,
		years: [1900, 1908],
		tier: 'B',
		note: 'Both dollars were on the gold standard at the same weight, $4.86⅔ to the pound, and stayed within 1% of each other in the years on either side (derived).',
		cite: wiki('Canadian dollar', 'The gold standard was temporarily abandoned during World War I')
	},
	...(
		[
			[1915, 4.12, 4.36],
			[1916, 4.24, 4.93],
			[1917, 4.92, 5.18],
			[1918, 5.01, 5.65]
		] as const
	).map(([y, low, high]): Peg => ({
		id: 'PES',
		to: 'USD',
		ratio: 10 / ((low + high) / 2),
		years: [y, y],
		tier: 'C',
		note: `The libra of ten soles was between ${low.toFixed(2)} and ${high.toFixed(2)} US dollars at sight on New York: the middle (derived). The bank’s two series have their titles, lowest and highest, the wrong way round.`,
		cite: bcrpSeries('CD12083DA', bcrpRow(y, high))
	})),
	...Object.entries({
		1914: '2,10',
		1915: '2,16',
		1916: '2,27',
		1917: '2,44',
		1918: '2,35',
		1919: '2,11',
		1920: '2,38'
	}).map(([y, v]): Peg => ({
		id: 'ECS',
		to: 'USD',
		ratio: Number(v.replace(',', '.')),
		years: [Number(y), Number(y)],
		tier: 'C',
		note: `${v.replace(',', '.')} sucres to the dollar, the year’s average.${Number(y) >= 1918 ? ' Another account has higher official rates: 2.80 in 1918 and 4.00 in 1920.' : ''}`,
		cite: read(
			'Naranjo, M., El patrón oro en el Ecuador, 1898–1932, Cuestiones Económicas, Banco Central del Ecuador, Anexo 6, from Arosemena (1990)',
			'https://estudioseconomicos.bce.fin.ec/index.php/RevistaCE/article/download/84/186',
			[y, v]
		)
	})),
	...(
		[
			[1918, 20.25, 1919, 1336, '20·25'],
			[1919, 22, 1921, 1373, '22']
		] as const
	).map(([y, rate, edition, page, printed]): Peg => ({
		id: 'VEB',
		to: 'GBP',
		ratio: rate,
		years: [y, y],
		tier: 'B',
		note: `${rate} bolívares to the pound, the year’s average, against 25.25 at par.`,
		cite: read(
			`The Statesman’s Year-Book, ${edition}, p. ${page}`,
			`https://archive.org/details/statesmansyearbo${edition}londuoft/page/${page}`,
			`in ${y} the average rate of exchange was ${printed} bolivars to the 1l.`
		)
	})),
	{
		id: 'VEB',
		to: 'USD',
		ratio: (11 * 5.325 + 5.18) / 12,
		years: [1915, 1915],
		tier: 'C',
		note: 'Sight drafts on New York: the middle of 5.30 and 5.35 for eleven months and 5.18 for December (derived), against 5.20 at par.',
		cite: read(
			'US Bureau of Foreign and Domestic Commerce, Supplement to Commerce Reports, no. 48b, 29 December 1916, p. 3',
			'https://archive.org/details/supplementtoc48191617unit',
			'During the most of 1915 the price of sight drafts on New York varied from 5.35 to 5.30, but in December, because of heavy exports, it dropped to 5.18'
		)
	},
	{
		id: 'VEB',
		to: 'USD',
		ratio: 5.18,
		years: [1916, 1916],
		tier: 'D',
		note: 'An estimate: the rate of December 1915, which the US consul called slightly below the par of 5.20. For 1916 he gives no figure, only that the rate was steady and slightly in Venezuela’s favour.',
		cite: read(
			'US Bureau of Foreign and Domestic Commerce, Supplement to Commerce Reports, no. 48a, 31 December 1917, p. 3',
			'https://archive.org/details/supplementtoc48191731unit',
			'New York rates remaining slightly and European rates greatly in favor of Venezuela'
		)
	},
	{
		id: 'VEB',
		to: 'USD',
		ratio: 5.14,
		years: [1917, 1917],
		tier: 'C',
		note: 'The middle of 5.08, the lowest it could reach while gold could be imported, and the par of 5.20 (derived). Written of Puerto Cabello.',
		cite: read(
			'US Bureau of Foreign and Domestic Commerce, Supplement to Commerce Reports, no. 48a, 20 March 1919, p. 27',
			'https://archive.org/details/supplementto48191920unit',
			'the possibility of importing gold prevented the rate from going below 5.08, in comparison with a nominal par of 5.20'
		)
	}
];
/** For money tied to the mark, 1922–23: the average is Berlin's, and its caveat goes with it (R-007). */
const MARK_COLLAPSE =
	'The mark was collapsing: a dollar cost 105 on average in 1921 and 1,886 in 1922. A year’s average says little about any one day.';

const YEMEN_FREE_MARKET = read(
	'World Bank, Yemen Arab Republic: economic development (30 June 1973), table 9.2',
	'https://documents.worldbank.org/curated/en/353491468168546015/pdf/multi0page.pdf',
	[
		'FREE MARKET EXCHANGE RATE OF YEMENI RIAL, 1965-72',
		'Averages of daily buying rates operative in Sanaa'
	]
);

export const FX_PEGS: Peg[] = [
	...R174_PEGS,
	// R-171: the Sana'a market's rate for the Yemeni rial, before the UN's figures of 1973–89.
	{
		id: 'YER',
		to: 'USD',
		ratio: 1.4,
		years: [1964, 1964],
		tier: 'D',
		note: 'An estimate: in early 1970 a dollar cost 5.62 rials, “four times its level in 1964” (derived). The official rate was 1.07.',
		cite: read(
			'World Bank, report EMA-25a (16 October 1970), p. 35',
			'https://documents.worldbank.org/curated/en/463271468170362225/pdf/multi0page.pdf',
			'By the beginning of 1970 the price of foreign exchange had increased to four times its level in 1964'
		)
	},
	...(
		[
			[1965, 68.4],
			[1966, 47.3],
			[1967, 48.6],
			[1968, 32.5],
			[1969, 22.5],
			[1970, 17.7],
			[1971, 19.2],
			[1972, 20.0]
		] as const
	).map(([year, cents]): Peg => ({
		id: 'YER',
		to: 'USD',
		ratio: 100 / cents,
		years: [year, year],
		tier: 'B',
		note: `The free market at Sana’a: ${cents} US cents to the rial, the year’s average of the banks’ daily buying rates.`,
		cite: YEMEN_FREE_MARKET
	})),
	...HAITI_PAPER,
	...EARLY_1900S,
	...SMALLER_GAPS,
	// R-016 (2026-12-24): Liberia's market rates, 1986–94. The official parity of 1.00 was nominal (FX_EXCLUDE).
	{
		id: 'LRD',
		to: 'USD',
		ratio: 1.4,
		years: [1986, 1986],
		tier: 'C',
		note: 'A market rate, averaged from dated ones (derived): 1.1 to 1.2 to the dollar early in the year, 1.65 in August and about 1.3 early in 1987. The official rate stayed at 1.00.',
		cite: book(
			'imf-liberia-sr-1987',
			6,
			'the discount for the Liberian coin reached a high of about 65 percent in August 1986, but subsequently narrowed to about 30 percent in April/May 1987'
		)
	},
	{
		id: 'LRD',
		to: 'USD',
		ratio: 1.5,
		years: [1987, 1987],
		tier: 'C',
		note: 'A market rate, averaged from dated ones (derived): about 1.3 to the dollar until May, 1.45 about July and 2 toward the end of the year. The official rate stayed at 1.00.',
		cite: book(
			'imf-liberia-sr-1988',
			9,
			'The rate in the parallel market depreciated from about L$1.3 per US$1 in early 1987 to about L$2 per US$1 toward the end of the year.'
		)
	},
	{
		id: 'LRD',
		to: 'USD',
		ratio: 2.1,
		years: [1988, 1988],
		tier: 'C',
		note: 'A market rate, averaged from dated ones (derived): about 2 to the dollar in May, 2.3 in October and 2.2 at the end of the year. The official rate stayed at 1.00.',
		cite: book(
			'imf-liberia-red-1988',
			28,
			'In May 1988, the Liberian coin traded at about a 100 percent discount'
		)
	},
	{
		id: 'LRD',
		to: 'USD',
		ratio: 2.4,
		years: [1989, 1989],
		tier: 'C',
		note: 'A market rate, averaged from dated ones (derived): 2.5 to the dollar in January, 2.3 in August and about 2.5 at the end of the year. The official rate stayed at 1.00.',
		cite: book(
			'imf-liberia-red-1989',
			40,
			'By August 1989, the Liberian dollar had depreciated to Lib.$2.3 per US$1.'
		)
	},
	{
		id: 'LRD',
		to: 'USD',
		ratio: 5,
		years: [1990, 1990],
		tier: 'D',
		note: 'A rough estimate of the market rate, interpolated (derived) between about 2.5 to the dollar at the end of 1989 and 8 in January 1991; the rate fell sharply for a time in July, as the civil war reached Monrovia. Two figures for the end of the year, 3.25 and over 1,000, don’t fit the rates after it and are left out. The official rate stayed at 1.00.',
		cite: book('usbm-myb-1990-africa', 117, [
			'dollar traded for well in excess of L$1,000.00',
			'compared with about L$2.50 at yearend 1989'
		])
	},
	{
		id: 'LRD',
		to: 'USD',
		ratio: 8,
		years: [1991, 1991],
		tier: 'C',
		note: 'A market rate: 8 to the dollar in January and in May, and 6 to 10 over the year. The official rate stayed at 1.00.',
		cite: book(
			'usbm-myb-1991-africa',
			142,
			'This discount reportedly ranged from about L$6.00 to L$10.00 per US$1.00 during the year.'
		)
	},
	{
		id: 'LRD',
		to: 'USD',
		ratio: 6.5,
		years: [1992, 1992],
		tier: 'C',
		note: 'The market rate: the IMF staff’s estimate of the year’s average. The official rate stayed at 1.00.',
		cite: book('imf-liberia-ebs-93-142', 2, 'compared with an estimated $6.5, on average, in 1992')
	},
	{
		id: 'LRD',
		to: 'USD',
		ratio: 36,
		years: [1993, 1993],
		tier: 'D',
		note: 'A rough estimate of the market rate, interpolated (derived): 27 to 30 to the dollar in the first quarter (IMF), 45 at the end of the year (R. Carver, “Liberia: What Hope for Peace?”, Writenet for UNHCR, 1994). The official rate stayed at 1.00.',
		cite: book(
			'imf-liberia-ebs-93-142',
			2,
			'During the first quarter of 1993, the parallel rate depreciated to Liberian $27-30 per U.S. dollar'
		)
	},
	{
		id: 'LRD',
		to: 'USD',
		ratio: 47,
		years: [1994, 1994],
		tier: 'D',
		note: 'A rough estimate of the Liberty note’s market rate: midway (derived) between about 43 to the dollar in the middle of the year and 51 in October and November. The older J.J. Roberts note was worth more. The official rate stayed at 1.00.',
		cite: book(
			'imf-liberia-ebs-94-165',
			4,
			'the parallel rate of the Liberty to the U.S. dollar is about 43:1'
		)
	},
	// The Genevan franc, by its silver (2026-12-25).
	{
		id: 'X-CHR',
		to: 'XAG',
		ratio: OZ_G / 4.5,
		years: [1839, 1851],
		tier: 'A',
		note: 'Derived from its silver by law: 200 francs to the kilogram of silver .900 fine, 4.5 g each, as in France.',
		cite: doc('liganda-chge', [
			"Franc: 4'500.00mg AG fine",
			'200 Francs to the kilogram of 0.900 silver'
		])
	},
	// Currencies named in other currencies' articles (2026-12-20).
	{
		id: 'X-SAH',
		to: 'XAG',
		ratio: OZ_G / (24.055 * 0.917),
		years: [1916, 1925],
		tier: 'C',
		note: 'Derived from its silver: the weight of the Ottoman 20 kuruş, at .917 fine. The Saudi riyal of 1928, which replaced the mejidie, weighed 24.055 g (Statesman’s Year-Book 1930); 22.06 g fine (derived).',
		cite: wiki(
			'Hejaz riyal',
			'The riyal was a silver coin the same weight as the Ottoman 20 kuruş coin but was minted in .917 fineness rather than .830 fineness.'
		)
	},
	{
		id: 'X-SAN',
		to: 'XAG',
		ratio: OZ_G / (24.055 * 0.917),
		years: [1925, 1927],
		tier: 'C',
		note: 'Derived from its silver, the Hejaz riyal’s (24.055 g at .917, 22.06 g fine).',
		cite: wiki(
			'Saudi riyal',
			'because the first Saudi riyal had the same specifications as the Hejaz riyal'
		)
	},
	{
		id: 'X-XTR',
		to: 'X-RUE',
		ratio: 1,
		years: [1918, 1918],
		tier: 'C',
		note: 'At par with the Russian ruble, as the first notes of 1918 were. A par, not a market rate; the Armenian, Azerbaijani and Georgian rubles replaced it at par from 1919, whose rate is the bazaar’s.',
		cite: wiki('Transcaucasian ruble', 'This ruble was equivalent to the Russian ruble.')
	},
	{
		id: 'X-PLF',
		to: 'X-DEP',
		ratio: 1,
		years: [1914, 1921],
		tier: 'B',
		note: 'Danzig’s notes were Papiermark, at par with Germany’s until the gulden replaced them in October 1923.',
		cite: wiki(
			'Papiermark',
			'The Papiermark was also used in the Free City of Danzig until it was replaced by the Danzig Gulden in late 1923.'
		)
	},
	{
		id: 'X-PLF',
		to: 'X-DEP',
		ratio: 1,
		years: [1922, 1923],
		tier: 'D',
		note: `Danzig’s notes were Papiermark, at par with Germany’s until the gulden replaced them in October 1923. ${MARK_COLLAPSE}`,
		cite: wiki(
			'Papiermark',
			'The Papiermark was also used in the Free City of Danzig until it was replaced by the Danzig Gulden in late 1923.'
		)
	},
	{
		id: 'X-ITQ',
		to: 'X-FRR',
		ratio: 1,
		years: [1812, 1813],
		tier: 'B',
		note: 'Equal to the French franc and the Italian lira.',
		cite: wiki('Neapolitan lira', 'was equal to the Italian lira and French franc')
	},
	{
		id: 'X-ITF',
		to: 'X-FRR',
		ratio: 1,
		years: [1805, 1808],
		tier: 'B',
		note: 'Equal to the French franc, beside which it circulated.',
		cite: doc('itwiki-franco-lucca', 'Aveva lo stesso valore del franco francese')
	},
	{
		id: 'X-MYN',
		to: 'MXP',
		ratio: 1,
		years: [1882, 1897],
		tier: 'C',
		note: 'Derived from a fixed rate. At par with the Straits’ dollar, which before the Straits dollar of 1898 was the Mexican silver dollar; so taken at the Mexican peso.',
		cite: wiki(
			'British North Borneo dollar',
			'The dollar had remained at par with the Straits dollar (and its successor the Malayan dollar)'
		)
	},
	{
		id: 'X-MYN',
		to: 'X-SSD',
		ratio: 1,
		years: [1898, 1938],
		tier: 'B',
		note: 'Derived from a fixed rate. At par with the Straits dollar.',
		cite: wiki(
			'British North Borneo dollar',
			'The dollar had remained at par with the Straits dollar (and its successor the Malayan dollar)'
		)
	},
	{
		id: 'X-MYN',
		to: 'X-MYD',
		ratio: 1,
		years: [1939, 1952],
		tier: 'B',
		note: 'Derived from a fixed rate. At par with the Malayan dollar.',
		cite: wiki(
			'British North Borneo dollar',
			'The dollar had remained at par with the Straits dollar (and its successor the Malayan dollar)'
		)
	},
	{
		id: 'X-MNZ',
		to: 'X-CNU',
		ratio: 1,
		years: [1921, 1925],
		tier: 'D',
		note: 'Its intended rate, at par with the Chinese silver dollar. Few of the notes circulated, and travellers reported them of little use in trade, so its market value may have been lower.',
		cite: wiki('Mongolian dollar', 'It was intended to replace the Chinese yuan at par')
	},
	{
		id: 'X-SOL',
		to: 'ITL',
		ratio: 1,
		years: [1925, 1940],
		tier: 'B',
		// Wikipedia has the colony's own coins circulating beside Italy's. The colonial yearbooks of 1927 to 1935 say
		// they were struck but not put into circulation, and Sessa (2021, p. 8) that they never were (R-167).
		note: 'Italy’s lira, the only legal tender from 1 July 1925. Silver coins of 5 and 10 lire were struck for the colony, dated 1925, but the colonial yearbooks from 1927 to 1935 say it had not been necessary to put them into circulation.',
		cite: book('annuario-colonie-1927', 464, [
			'la sola moneta legale',
			'sono state coniate, ma non è stato necessario di porle in circolazione, nuove monete d’argento'
		]),
		also: [
			book(
				'annuario-colonie-1935',
				803,
				'sono state coniate, ma non è stato necessario porre in circolazione'
			)
		]
	},
	{
		id: 'X-SOL',
		to: 'GBP',
		ratio: 480,
		years: [1941, 1941],
		tier: 'B',
		// R-203: not Italy's official rate (71.25 to the pound), which Rennell calls fictitious.
		note: 'The British occupation’s rate, set for all Italy’s African territories in March 1941: 480 lire to the pound, or 24 to the East African shilling. Italy’s official rate had been 71.25, but bazaars in the region were already giving over 300.',
		cite: doc('rennell-1948-africa', [
			'Italian lira was fixed in March, 1941, at 480',
			'1 shilling East African = 1/- = 24 lire',
			'71.25 lire',
			'had brought the rate'
		])
	},
	{
		id: 'X-INQ',
		to: 'XAG',
		ratio: OZ_G / (166.477 * GRAIN_G),
		years: [1806, 1818],
		tier: 'B',
		note: 'Derived from its silver: the Madras Arcot rupee of the Fort St George mint held 166.477 grains of fine silver (10.79 g) until the Madras rupee of 1818.',
		cite: book('chalmers-1893', 337, [
			'Prior  to  1818  the  Madras  Arcot  rupee,  of  the  Fort  St.  George  Mint',
			'contained  166.477  grains  of  fine  silver'
		])
	},
	{
		id: 'X-CNK',
		to: 'XAG',
		ratio: OZ_G / 37.8,
		years: [1854, 1933],
		tier: 'C',
		note: 'Derived from its weight, 37.8 g of silver, taken as fine.',
		cite: wiki(
			'Liang (currency)',
			"the Haiguan (海關; hǎiguān; 'customs') liang 37.8 grams (1.22 ozt)"
		)
	},
	// R-122: the Montenegrin perper. 1915, when its paper began to fall, is in gap-years-r174.ts.
	{
		id: 'X-MEP',
		to: 'X-AHK',
		ratio: 1,
		years: [1906, 1914],
		tier: 'C',
		note: 'Taken at par with the Austro-Hungarian krone, to which its coins were made equal in 1906. A par, not a market rate.',
		cite: book('fabris-2015', 9, 'being 100 Para = 100 Hellers, i.e. 1 Krone')
	},
	{
		id: 'X-MEP',
		to: 'X-AHK',
		ratio: 2,
		years: [1916, 1917],
		tier: 'C',
		note: 'Paper money. Austria-Hungary, occupying Montenegro, set two paper perpera to the krone on 16 June 1916; coins stayed at one krone. An official rate: the paper’s real worth was probably lower.',
		cite: doc(
			'novakovic-perper',
			'predviđen je kurs u odnosu 1 kruna = 1 kovani perper (srebrni, nikleni, bakarni novac) ili dva papirna perpera'
		)
	},
	{
		id: 'X-MEP',
		to: 'X-AHK',
		ratio: 2,
		years: [1918, 1918],
		tier: 'D',
		note: 'Paper money, at the rate Austria-Hungary set as occupier in June 1916. An official rate: the paper’s real worth was probably lower. After the occupation ended, the new Yugoslav state took a paper dinar as two paper kronen or five paper perpera, so 2½ perpera to the krone (derived).',
		cite: doc('novakovic-perper', [
			'predviđen je kurs u odnosu 1 kruna = 1 kovani perper (srebrni, nikleni, bakarni novac) ili dva papirna perpera',
			'papirni dinar vrijedi dvije papirne krune, a pet papirnih perpera'
		])
	},
	// R-129 (2026-12-19): the Americas. Buenos Aires's paper is valued from the gold onza, 27 g at 875 thousandths
	// (Casarino, p. 107), which is 3.22638 sovereigns of 7.32238 g fine.
	{
		id: 'X-NSC',
		to: 'GBP',
		ratio: 240 / 216,
		years: [1789, 1833],
		tier: 'C',
		note: 'Derived from a fixed rate. The Halifax rating, 5 shillings to the Spanish dollar of 4s 6d sterling: 1.111 to the pound sterling. A par of account, not a market rate.',
		cite: book('chalmers-1893', 188, 'the Halifax rating of 5')
	},
	{
		id: 'X-NSC',
		to: 'GBP',
		ratio: 1.25,
		years: [1834, 1859],
		tier: 'B',
		note: 'Derived from a fixed rate. £125 of Nova Scotia’s currency to £100 sterling: the sovereign was rated at 25 shillings by the act of 1836. The change came in by steps from 1834 and was complete in 1837.',
		cite: mccullough1983(
			89,
			'The change was apparently complete in 1837 and from that date until Nova Scotia adopted decimal currency in 1860 the par was £125'
		)
	},
	{
		id: 'X-NSD',
		to: 'GBP',
		ratio: 5,
		years: [1860, 1870],
		tier: 'A',
		note: 'Derived from a fixed rate. The colony’s law made the sovereign five dollars.',
		cite: novaScotia1864(
			320,
			'a sovereign, being of full weight at the rate of one pound sterling or five dollars'
		)
	},
	{
		id: 'X-PEC',
		to: 'GBP',
		ratio: 240 / 216,
		years: [1789, 1824],
		tier: 'C',
		note: 'Derived from a fixed rate. Five shillings to the Spanish dollar of 4s 6d sterling: 1.111 to the pound sterling. A par of account, not a market rate.',
		cite: book('chalmers-1893', 195, 'lawful money of this island')
	},
	{
		id: 'X-PEC',
		to: 'GBP',
		ratio: (10 / 9 + 6 / 5) / 2,
		years: [1825, 1826],
		tier: 'D',
		note: 'Rough. The currency was worth a tenth to a sixth less than sterling, so 1.11 to 1.2 to the pound: the middle is used.',
		cite: macgregor1833(
			545,
			'These prices are in Halifax currency, nominally more, but always one tenth, and sometimes one sixth, less in value than British sterling'
		)
	},
	{
		id: 'X-PEC',
		to: 'GBP',
		ratio: 5.5 / (50 / 12),
		years: [1827, 1827],
		tier: 'C',
		note: 'The market took the Spanish dollar of 4s 2d sterling at 5s 6d of the island’s currency from 1826 or 1827: 1.32 to the pound sterling. Official books kept it at five shillings.',
		cite: mccullough1984(192, 'rose to 5s. 6d. currency in 1826 or 1827')
	},
	{
		id: 'X-PEC',
		to: 'GBP',
		ratio: (10 / 9) * 1.2,
		years: [1828, 1828],
		tier: 'C',
		note: 'Bills on England cost 20% over the par of 1.111 to the pound sterling.',
		cite: mccullough1984(191, 'Bills of exchange on England brought a 20% premium')
	},
	{
		id: 'X-PEC',
		to: 'GBP',
		ratio: 5.5 / (50 / 12),
		years: [1829, 1832],
		tier: 'C',
		note: 'The market took the Spanish dollar of 4s 2d sterling at 5s 6d of the island’s currency from 1826 or 1827: 1.32 to the pound sterling. Official books kept it at five shillings.',
		cite: mccullough1984(192, 'rose to 5s. 6d. currency in 1826 or 1827')
	},
	{
		id: 'X-PEC',
		to: 'GBP',
		ratio: 1.325,
		years: [1833, 1833],
		tier: 'C',
		note: 'The sovereign fetched 26 to 27 shillings of the island’s currency: the middle is used.',
		cite: lewellin1833(
			26,
			'Sovereigns, also, answer well, yielding twenty-six to twenty-seven shillings currency'
		)
	},
	{
		id: 'X-PEC',
		to: 'GBP',
		ratio: 6 / (50 / 12),
		years: [1834, 1834],
		tier: 'C',
		note: 'The dollar of 4s 2d sterling was raised to six shillings of the island’s currency in 1833 or 1834: 1.44 to the pound sterling.',
		cite: graham1988(13, 'In 1833 or 1834 the dollar was again raised, to 6s currency')
	},
	{
		id: 'X-PEC',
		to: 'GBP',
		ratio: 1.45,
		years: [1835, 1835],
		tier: 'C',
		note: 'By about 1835 the commercial rate was £140 to £150 of the island’s currency to £100 sterling: the middle is used.',
		cite: mccullough1983(
			90,
			'about 1835 the commercial exchange rate was about £140-50 currency to £100 sterling'
		)
	},
	{
		id: 'X-PEC',
		to: 'GBP',
		ratio: (10 / 9) * 1.3,
		years: [1836, 1843],
		tier: 'C',
		note: 'Bills on England cost about 30% over the par of 1.111 to the pound sterling. The sovereign passed at 29 to 30 shillings.',
		cite: mccullough1984(
			193,
			'From 1836 to 1848 sterling bills on England traded at about a 30% premium which, added to the par of one-ninth, amounted to a 44% difference'
		)
	},
	{
		id: 'X-PEC',
		to: 'GBP',
		ratio: 1.5,
		years: [1844, 1848],
		tier: 'C',
		note: 'The sovereign settled at 30 shillings of the island’s currency about 1844. Bills on England cost a little less, about 1.44 to the pound.',
		cite: graham1988(
			14,
			'The market rate of sovereigns fluctuated between 29s and 30s currency until settling at the higher rate about 1844'
		)
	},
	{
		id: 'X-PEC',
		to: 'GBP',
		ratio: 1.5,
		years: [1849, 1870],
		tier: 'B',
		note: 'Derived from a fixed rate. The act of 1849 rated the sovereign at 30 shillings.',
		cite: mccullough1983(84, 'in 1848 Prince Edward Island adopted a par of £150 currency')
	},
	{
		id: 'X-CAL',
		to: 'USD',
		ratio: 6,
		years: [1792, 1840],
		tier: 'C',
		note: 'Derived from a fixed rate. Livres went on as a money of account in Lower Canada, at six to the Spanish dollar, to which the US dollar was equal.',
		cite: mccullough1983(
			86,
			'Six livres, money of account, was equal to one dollar in both Halifax currency and Quebec currency; hence 24 livres was equal to £1 Halifax currency'
		)
	},
	...BUENOS_AIRES_PAPER,
	// The peso fuerte: a sixteenth of the gold onza, and from 1864 at the sovereign's 4.90.
	{
		id: 'X-ARF',
		to: 'GBP',
		ratio: 16 / ONZA,
		years: [1826, 1863],
		tier: 'C',
		note: 'A sixteenth of the gold onza, which held the gold of 3.2264 sovereigns: 4.96 to the pound (derived). Pesos fuertes counted at 16 to the onza agree with its price in paper in most years from 1826 to 1851. Wikipedia has 17 to the onza, which would make the peso 6% less.',
		cite: agote1887(378, AGOTE_TITLE)
	},
	{
		id: 'X-ARF',
		to: 'GBP',
		ratio: 4.9,
		years: [1864, 1881],
		tier: 'B',
		note: 'Derived from a fixed rate. The sovereign was taken for 4.90 pesos fuertes.',
		cite: mulhall1869(156, 'the sovereign being taken for $4 90c. silver, or for $122½ paper')
	},
	{
		id: 'X-GQP',
		to: 'ESP',
		ratio: 1,
		years: [1969, 1975],
		tier: 'A',
		note: 'Derived from a fixed rate. One Guinean peseta was one Spanish peseta; the IMF’s table of 1972 has both at 70 to the dollar.',
		cite: book('imf-ar-1972', 61, ['Equatorial Guinea', 'peseta', '70.0000'])
	},
	{
		id: 'X-XRU',
		to: 'USD',
		ratio: 50,
		years: [1960, 1962],
		tier: 'A',
		note: 'The par value agreed with the IMF, 50 to the dollar, level with the Belgian franc.',
		cite: book('imf-ar-1962', 230, ['Ruanda-Urundi', 'parity with Belgian franc', '50.000 0'])
	},
	{
		id: 'X-XRU',
		to: 'USD',
		ratio: 50,
		years: [1963, 1964],
		tier: 'B',
		note: 'The par value of 1962, carried on: the World Bank has both countries’ francs at 50 to the dollar in 1964, when they took this one at par.',
		cite: book('imf-ar-1962', 230, ['Ruanda-Urundi', 'parity with Belgian franc', '50.000 0'])
	},
	// The ekwele on the Spanish peseta, by the IMF's account.
	...EKWELE_PEGS,
	{
		id: 'X-ARC',
		to: 'GBP',
		ratio: 122.5,
		years: [1867, 1875],
		tier: 'B',
		note: 'Derived from a fixed rate. From 1867 until May 1876 the province’s bank changed 25 paper pesos for a gold peso, and the sovereign was 4.90 gold pesos.',
		cite: mulhall1869(156, 'the sovereign being taken for $4 90c. silver, or for $122½ paper')
	},
	{
		id: 'X-SRC',
		to: 'NLG',
		ratio: 1.2,
		years: [1792, 1798],
		tier: 'D',
		note: 'Rough. 120 guilders of Suriname to 100 Dutch guilders, one figure given for all of 1750–99. The cards were falling by the end: before 1799 coin cost 30% more than they did.',
		cite: stipriaan1993(441, ['Nf. 100 = Sf …', '1750-1799 120'])
	},
	{
		id: 'X-SRC',
		to: 'USD',
		ratio: 2.75,
		years: [1799, 1799],
		tier: 'C',
		note: 'The rate fixed when Britain took the colony under its protection: 55 stuivers, 2.75 guilders, to the Spanish dollar, to which the US dollar was equal. Coin had already been fetching 30% more than the cards.',
		cite: wolbers1861(490, 'een piaster werd gesteld op 55 stuivers')
	},
	{
		id: 'X-SRC',
		to: 'GBP',
		ratio: 12 * 1.05,
		years: [1800, 1802],
		tier: 'C',
		note: 'Bills on London cost 12 guilders to the pound sterling and 5% more, 12.6 in all, under the British protectorate of 1799–1802. From a letter by a councillor of the colony, written when it ended.',
		cite: eyma1802(
			382,
			'De wisselkoers was aanstonds f 12— met 5 pc Agio en in Amsterdam circa f 10—10 zodat de Eygenaaren meer dan f 2— p. r £ stg verloren'
		)
	},
	...[1803, 1804, 1805].map((y) =>
		surinameEstimate(
			y,
			[1802, 12.6],
			[1806, 24],
			'The year 1806 is itself a later scholar’s reading. If the fall came only after May 1804, the paper was worth more than this in 1803–04.',
			[fabius1917(486, 'In 1806 moest voor een pond sterling reeds ƒ24.- papier gegeven worden')]
		)
	),
	{
		id: 'X-SRC',
		to: 'GBP',
		ratio: 24,
		years: [1806, 1806],
		tier: 'D',
		note: 'Rough. 24 guilders of card money to the pound sterling. A later scholar gives the year 1806 to the customs officers’ figure, which comes from papers of early 1807.',
		cite: fabius1917(486, 'In 1806 moest voor een pond sterling reeds ƒ24.- papier gegeven worden')
	},
	{
		id: 'X-SRC',
		to: 'GBP',
		ratio: 24,
		years: [1807, 1807],
		tier: 'C',
		note: '24 guilders of card money to the pound sterling, by the customs officers’ account; it had been 12.',
		cite: wolbers1861(
			555,
			'in plaats van ƒ12,— voor een pond sterling thans ƒ24.— moest worden betaald'
		)
	},
	...[1808, 1809, 1810].map((y) =>
		surinameEstimate(
			y,
			[1807, 24],
			[1811, 48],
			'If 48 was reached before 1811, the paper was worth less than this.',
			[
				wolbers1861(
					555,
					'in plaats van ƒ12,— voor een pond sterling thans ƒ24.— moest worden betaald'
				),
				wolbers1861(
					625,
					'dat ƒ48 kaartengeld gelijk stond met een pond sterling of ƒ12 dus als 4 tot 1'
				)
			]
		)
	),
	{
		id: 'X-SRC',
		to: 'GBP',
		ratio: 48,
		years: [1811, 1811],
		tier: 'C',
		note: '48 guilders of card money to the pound sterling. Wolbers also gives 45 for the same time, and a quick recovery to 25.',
		cite: wolbers1861(
			625,
			'dat ƒ48 kaartengeld gelijk stond met een pond sterling of ƒ12 dus als 4 tot 1'
		)
	},
	{
		id: 'X-SRC',
		to: 'GBP',
		ratio: 40,
		years: [1812, 1812],
		tier: 'D',
		note: 'About 40 guilders of card money to the pound sterling (derived): in October, 10,000 guilders were “not much more” than £250.',
		cite: wolbers1861(
			566,
			'dat evenwel bij den toenmaligen wisselkoers niet veel meer dan 250 pond sterling bedroeg'
		)
	},
	{
		id: 'X-SRC',
		to: 'GBP',
		ratio: 25,
		years: [1813, 1813],
		tier: 'C',
		note: '25 guilders of card money to the pound sterling. Wolbers says it fell “in a short time” to this; his source is letters of October 1812 and July 1813.',
		cite: wolbers1861(564, 'daalde in korten tijd tot ƒ25')
	},
	{
		id: 'X-SRC',
		to: 'NLG',
		ratio: 1.2,
		years: [1814, 1814],
		tier: 'D',
		note: 'A premium of 20% on Dutch money, 14 years before 1828.',
		cite: lans1842(178, 'de agio, die in 14 jaren tijds van 20 % tot op 215 % gestegen was')
	},
	{
		id: 'X-SRC',
		to: 'NLG',
		ratio: Math.sqrt(1.2 * 1.25),
		years: [1815, 1815],
		tier: 'D',
		note: 'An estimate: no rate for the year was found. It lies between premiums on Dutch money of 20% in 1814 and 25% when the Dutch took the colony back in February 1816 (derived). A book of 1823 says instead that the paper rose only after that, to 150 for 100 Dutch guilders in 1816, so it may be shown too high here.',
		cite: wolbers1861(
			625,
			'tijdens de overgave der kolonie aan Nederland de agio op het kaartengeld slechts 25 procent bedroeg'
		),
		also: [beyer1823(64, 'so stieg auch der Werth dieses Papiergeldes')]
	},
	...Object.entries(SURINAME_PER_100).map(([y, n]): Peg => ({
		id: 'X-SRC',
		to: 'NLG',
		ratio: n / 100,
		years: [Number(y), Number(y)],
		tier: 'B',
		note: `${n} guilders of Suriname to 100 Dutch guilders, for the year. A colonial almanac’s dated rates and a book of 1823 agree closely where they have the year.`,
		cite: stipriaan1993(441, ['Nf. 100 = Sf …', `${y} ${n}`])
	})),
	{
		id: 'X-SRC',
		to: 'NLG',
		ratio: 3,
		years: [1824, 1824],
		tier: 'B',
		note: 'A premium of 200% on Dutch money: the “present value” in a tariff set by the government on 9 December.',
		cite: surinameOrdinances(
			1092,
			'volgens de tegenwoordige geldswaarde of tegen eene Agio van 200 percent'
		)
	},
	{
		id: 'X-SRC',
		to: 'NLG',
		ratio: 3.1,
		years: [1826, 1826],
		tier: 'B',
		note: '310 guilders of Suriname to 100 Dutch guilders, the rate at which the cards were exchanged from 1 January 1827. In 1826 it also touched 327.',
		cite: wolbers1861(
			626,
			'drie honderd tien Surinaamsch tot honderd gulden Nederlandsch Courant-geld'
		)
	},
	{
		id: 'X-TXD',
		to: 'USD',
		ratio: 1,
		years: [1837, 1837],
		tier: 'C',
		note: 'The Republic’s first treasury notes stood at or near par with coin for some months.',
		cite: gouge1852(
			229,
			'these notes were kept at par with specie, or nearly at par, for several months'
		)
	},
	{
		id: 'X-TXD',
		to: 'USD',
		ratio: 1 / 0.8,
		years: [1838, 1838],
		tier: 'C',
		note: 'The treasury notes stood at 80 cents in the dollar in November.',
		cite: gouge1852(118, 'in November, 1838, the notes were at eighty cents in the dollar')
	},
	{
		id: 'X-TXD',
		to: 'USD',
		ratio: 1 / 0.375,
		years: [1839, 1839],
		tier: 'C',
		note: 'The new notes, the “red backs”, were worth 37½ cents in the dollar in the spring.',
		cite: gouge1852(
			229,
			'When first issued, in the spring of 1839, they were worth thirty-seven and a-half cents in the dollar'
		)
	},
	{
		id: 'X-TXD',
		to: 'USD',
		ratio: 12 / (2 * 0.25 + 3 * 0.2 + 7 / 6),
		years: [1840, 1840],
		tier: 'C',
		note: 'About 19 cents in the dollar: the year’s average (derived) of the auditor’s scale for treasury notes, 25 cents to March, 20 to June, then 16⅔.',
		cite: gouge1852(269, ['March, 1840, to June, 1840', 'After June, 1840'])
	},
	{
		id: 'X-TXD',
		to: 'USD',
		ratio: 1 / 0.135,
		years: [1841, 1841],
		tier: 'C',
		note: 'The “red backs” were worth 12 to 15 cents in the dollar: the middle is used. That winter they fell to 2.',
		cite: gouge1852(229, 'in 1841 they were worth no more than twelve to fifteen cents')
	},
	{
		id: 'X-TXD',
		to: 'USD',
		ratio: 1 / 0.3,
		years: [1842, 1842],
		tier: 'D',
		note: 'Exchequer bills, which replaced the “red backs”, were worth 30 cents in the dollar for much of the year.',
		cite: gouge1852(
			119,
			'never above fifty cents, and for a great part of the year was worth but thirty cents in the dollar'
		)
	},
	{
		id: 'X-TXD',
		to: 'USD',
		ratio: 1 / 0.6,
		years: [1843, 1843],
		tier: 'C',
		note: 'Exchequer bills at Galveston stood at 60 cents in the dollar in the quarter to 31 October. Elsewhere they stood at 60 to 100.',
		cite: gouge1852(279, 'RATES OF VALUE OF EXCHEQUER BILLS, JULY 31, 1843, TO JULY 31, 1844')
	},
	{
		id: 'X-TXD',
		to: 'USD',
		ratio: 10 / (1 + 0.8 + 1 + 0.8 + 0.7 + 0.6 + 0.5 + 0.6 + 0.75 + 0.8),
		years: [1844, 1844],
		tier: 'C',
		note: 'Exchequer bills at Galveston: the mean of the ten values given for the three quarters to 31 July, from 50 to 100 cents in the dollar.',
		cite: gouge1852(279, 'RATES OF VALUE OF EXCHEQUER BILLS, JULY 31, 1843, TO JULY 31, 1844')
	},
	{
		id: 'X-TXD',
		to: 'USD',
		ratio: 6 / (0.8 + 0.9 + 0.8 + 0.9 + 0.95 + 1),
		years: [1845, 1845],
		tier: 'C',
		note: 'Exchequer bills at Galveston: the mean of the six values given for August 1844 to October 1845, from 80 to 100 cents in the dollar.',
		cite: gouge1852(
			280,
			'From August 1, 1844, to October 31, 1845 (fifteen months), the value of exchequer bills was as follows'
		)
	},
	{
		id: 'X-TXD',
		to: 'USD',
		ratio: 1,
		years: [1846, 1846],
		tier: 'B',
		note: 'On 13 May 1846 the new state made exchequer bills receivable for all taxes, beside the coins of the United States: a dollar for a dollar.',
		cite: gouge1852(
			286,
			'All coins made current by the laws of the United States, and the exchequer bills of the Republic of Texas, declared to be receivable in payment of all taxes and revenues.'
		)
	},
	// R-124: Vietnam's quan of 600 zinc cash, and the tengas of Bukhara, Khiva and Kokand.
	{
		id: 'X-VNQ',
		to: 'XAG',
		ratio: 2 / (24.04 / 31.1034768),
		years: [1812, 1818],
		tier: 'D',
		note: 'Derived from 2 strings to the Spanish dollar, by a book of 1812 on earlier years; it was the same in 1819. No rate dated in these years was found.',
		cite: read(
			'La Bissachère (1812). État actuel du Tunkin, de la Cochinchine, vol. 1. Paris: Galignani, p. 206',
			'https://archive.org/details/tatactueldutunk00bissgoog',
			'dont une n’est estimée qu’une demi-piastre'
		)
	},
	{
		id: 'X-VNQ',
		to: 'XAG',
		ratio: 2 / (24.04 / 31.1034768),
		years: [1819, 1820],
		tier: 'C',
		note: 'Derived from 2 strings to the Spanish dollar in the bazaars of Saigon, the dollar taken as 24.04 g of fine silver. The government took it at only 1.8.',
		cite: read(
			'White, J. (1823). History of a Voyage to the China Sea. Boston: Wells and Lilly, p. 241',
			'https://archive.org/details/historyavoyaget00whitgoog',
			'the dollar is always worth two quans'
		)
	},
	{
		id: 'X-VNQ',
		to: 'XAG',
		ratio: 1.9 / (24.04 / 31.1034768),
		years: [1821, 1821],
		tier: 'D',
		note: 'Derived from 1.9 strings to the Spanish dollar, between the 2 of 1819–20 and the 1.8 of 1822. No rate dated in this year was found.',
		cite: read(
			'Crawfurd, J. (1830). Journal of an Embassy to the Courts of Siam and Cochin China, 2nd ed., vol. 2, pp. 326–327',
			'https://archive.org/details/journalanembass03crawgoog',
			'considered equal to two kwans and eight mas'
		)
	},
	{
		id: 'X-VNQ',
		to: 'XAG',
		ratio: 2.8 / ((578.67 * 0.06479891) / 31.1034768),
		years: [1822, 1822],
		tier: 'C',
		note: 'Derived from a silver ingot that passed for 2.8 strings and held 578.67 grains of fine silver, by assay at Calcutta: 1.8 strings to the Spanish dollar. The government took the dollar at 1.5.',
		cite: read(
			'Crawfurd, J. (1830). Journal of an Embassy to the Courts of Siam and Cochin China, 2nd ed., vol. 2, pp. 326–327',
			'https://archive.org/details/journalanembass03crawgoog',
			'considered equal to two kwans and eight mas'
		)
	},
	{
		id: 'X-VNQ',
		to: 'XAG',
		ratio: 2 / (24.04 / 31.1034768),
		years: [1823, 1832],
		tier: 'D',
		note: 'Derived from 2 strings to the Spanish dollar, between the 1.8 of 1822 and the 2.2 of 1833. No rate dated in these years was found.',
		cite: read(
			'Roberts, E. (1837). Embassy to the Eastern Courts of Cochin-China, Siam, and Muscat. New York: Harper, p. 222',
			'https://archive.org/details/embassytoeastern00robe',
			'about twenty quans, equal to eleven dollars'
		)
	},
	{
		id: 'X-VNQ',
		to: 'XAG',
		ratio: 2.2 / (24.04 / 31.1034768),
		years: [1833, 1833],
		tier: 'D',
		note: 'Derived from 2.2 strings to the Spanish dollar, the middle of two prices at Vũng Lấm (Phú Yên): 20 strings for 11 dollars, and 2 for 80 cents.',
		cite: read(
			'Roberts, E. (1837). Embassy to the Eastern Courts of Cochin-China, Siam, and Muscat. New York: Harper, p. 222',
			'https://archive.org/details/embassytoeastern00robe',
			'about twenty quans, equal to eleven dollars'
		)
	},
	{
		id: 'X-VNQ',
		to: 'XAG',
		ratio: 2.7 / (24.04 / 31.1034768),
		years: [1834, 1838],
		tier: 'D',
		note: 'Derived from 2.7 strings to the Spanish dollar, between the 2.2 of 1833 and the 3.2 of 1839. No rate dated in these years was found.',
		cite: read(
			'Roberts, E. (1837). Embassy to the Eastern Courts of Cochin-China, Siam, and Muscat. New York: Harper, p. 222',
			'https://archive.org/details/embassytoeastern00robe',
			'about twenty quans, equal to eleven dollars'
		)
	},
	{
		id: 'X-VNQ',
		to: 'XAG',
		ratio: 5 / (37.75 / 31.1034768),
		years: [1839, 1839],
		tier: 'D',
		note: 'Derived from 5 strings of zinc cash to the ounce (lượng) of silver at Huế in 1839, the ounce taken as 37.75 g of fine silver.',
		cite: schroeder1905(337, 'L’once d’argent était estimée cinq ligatures de zinc.')
	},
	{
		id: 'X-VNQ',
		to: 'XAG',
		ratio: 3.1 / (24.04 / 31.1034768),
		years: [1840, 1844],
		tier: 'D',
		note: 'Derived from 3.1 strings to the Spanish dollar, between the 3.2 of 1839 and the 3 of 1845. No rate dated in these years was found.',
		cite: read(
			'Itier, J. (1853). Journal d’un voyage en Chine en 1843, 1844, 1845, 1846, vol. 3. Paris: Dauvin et Fontaine, p. 50',
			'https://archive.org/details/journaldunvoyage03itie',
			'la piastre vaut au change habituel trois quan'
		)
	},
	{
		id: 'X-VNQ',
		to: 'XAG',
		ratio: 3 / (24.04 / 31.1034768),
		years: [1845, 1845],
		tier: 'C',
		note: 'Derived from 3 strings to the Spanish dollar, the usual rate at Tourane (Đà Nẵng). The bazaar gave French visitors only 2.',
		cite: read(
			'Itier, J. (1853). Journal d’un voyage en Chine en 1843, 1844, 1845, 1846, vol. 3. Paris: Dauvin et Fontaine, p. 50',
			'https://archive.org/details/journaldunvoyage03itie',
			'la piastre vaut au change habituel trois quan'
		)
	},
	{
		id: 'X-VNQ',
		to: 'XAG',
		ratio: 2.9 / (24.04 / 31.1034768),
		years: [1846, 1848],
		tier: 'D',
		note: 'Derived from 2.9 strings to the Spanish dollar, between the 3 of 1845 and the 2.8 of 1849. No rate dated in these years was found.',
		cite: read(
			'Itier, J. (1853). Journal d’un voyage en Chine en 1843, 1844, 1845, 1846, vol. 3. Paris: Dauvin et Fontaine, p. 50',
			'https://archive.org/details/journaldunvoyage03itie',
			'la piastre vaut au change habituel trois quan'
		)
	},
	{
		id: 'X-VNQ',
		to: 'XAG',
		ratio: 2 / ((1.6 * 165 * 0.06479891) / 31.1034768),
		years: [1849, 1849],
		tier: 'C',
		note: 'Derived from 2 strings to the king’s silver dollar, worth 1.6 rupees of 165 grains of fine silver: about 2.8 to the Spanish dollar. It fluctuated “very much”.',
		cite: read(
			'Gutzlaff, K. (1849). Geography of the Cochin-Chinese Empire. Journal of the Royal Geographical Society 19, p. 127',
			'https://archive.org/details/in.gov.ignca.25225',
			'ordinarily two kwan are exchanged for one Tambak tran'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-FRR',
		ratio: 1,
		years: [1850, 1850],
		tier: 'D',
		note: 'Derived from about 1 franc to the string in Tonkin: a bishop there put a French charity’s income at 300,000 strings, which his biographer gives as 300,000 francs. In 1851 it was 250,000.',
		cite: read(
			'Launay, A. (1893). Mgr Retord et le Tonkin catholique. Lyon: Vitte, p. 309',
			'https://archive.org/details/mgrretordetleton00laun',
			'le total de l’argent réuni a atteint le chiffre de 30 fois dix mille ligatures'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-FRR',
		ratio: 1 / 1.1,
		years: [1851, 1857],
		tier: 'D',
		note: 'Derived from 1.10 francs to the string in Tonkin, between the 1 franc or so of 1850 and the 1.20 of 1858. No rate dated in these years was found.',
		cite: read(
			'Launay, A. (1893). Mgr Retord et le Tonkin catholique. Lyon: Vitte, p. 425',
			'https://archive.org/details/mgrretordetleton00laun',
			'A cette époque, la ligature valait environ 1 fr. 20 de notre monnaie'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-FRR',
		ratio: 1 / 1.2,
		years: [1858, 1858],
		tier: 'D',
		note: 'Derived from about 1.20 francs to the string in Tonkin in the summer of 1858, by a biographer’s note of 1893.',
		cite: read(
			'Launay, A. (1893). Mgr Retord et le Tonkin catholique. Lyon: Vitte, p. 425',
			'https://archive.org/details/mgrretordetleton00laun',
			'A cette époque, la ligature valait environ 1 fr. 20 de notre monnaie'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-FRR',
		ratio: 1,
		years: [1859, 1860],
		tier: 'D',
		note: 'Derived from 1 franc to the string in Cochinchina when the French arrived, as a book of 1878 recalled it.',
		cite: read(
			'Luro, É. (1878). Le pays d’Annam. Paris: Leroux, p. 178',
			'https://archive.org/details/lepaysdannamtud00lurogoog',
			'A notre arrivée en Cochinchine, la ligature valait un franc'
		)
	},
	{
		id: 'X-VNQ',
		to: 'MXP',
		ratio: 4.5,
		years: [1861, 1861],
		tier: 'C',
		note: 'Derived from 4½ strings to the Mexican dollar at Saigon, in a French naval surgeon’s letter of 1861.',
		cite: read(
			'Letters of Ph. Aude, naval surgeon, with the editor’s notes. Bulletin des Amis du Vieux Hué, vol. 19, no. 1 (January–March 1932), p. 75',
			'https://archive.org/details/40BAVH',
			'il faut quatre ligatures et demie pour faire la valeur d’une piastre'
		)
	},
	{
		id: 'X-VNQ',
		to: 'MXP',
		ratio: 5,
		years: [1862, 1862],
		tier: 'C',
		note: 'Derived from the par of 5 strings to the Mexican dollar in Cochinchina. The market moved between 4, rarely, and 6½.',
		cite: read(
			'Grammont, L. de (1863). Onze mois de sous-préfecture en Basse-Cochinchine, p. 191',
			'https://archive.org/details/onzemoisdesousp01gramgoog',
			'au pair, il en faut cinq pour faire une piastre'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-FRR',
		ratio: 1,
		years: [1863, 1868],
		tier: 'C',
		note: 'Derived from the French Treasury’s rate in Cochinchina from 1 July 1863 to the end of 1868: 1 franc to the string. The market had 4½ to 6½ strings to the Mexican dollar in 1862–63.',
		cite: read(
			'Lacroix, D. (1900). Numismatique annamite. Saigon, p. 209',
			'https://archive.org/details/india.history.resource.110904',
			'entrerait dans les caisses publiques ou en sortirait au taux invariable de 1 franc'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-FRR',
		ratio: 1 / 0.95,
		years: [1869, 1870],
		tier: 'D',
		note: 'Derived from 95 centimes to the string in Cochinchina, between the 1 franc of 1868 and the 90 centimes of 1871. No rate dated in these years was found.',
		cite: read(
			'Benoist (1874). Notes sur l’inspection de Rach-Gia. Revue maritime et coloniale 41, p. 72',
			'https://archive.org/details/revuemaritimeet00cologoog',
			'29,122 ligatures 3t, soit 26,200 fr. 7 c.'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-FRR',
		ratio: 1 / 0.9,
		years: [1871, 1871],
		tier: 'C',
		note: 'Derived from 90 centimes to the string in the accounts of a district of Cochinchina, Rạch Giá, for the season of 1871–72.',
		cite: read(
			'Benoist (1874). Notes sur l’inspection de Rach-Gia. Revue maritime et coloniale 41, p. 72',
			'https://archive.org/details/revuemaritimeet00cologoog',
			'29,122 ligatures 3t, soit 26,200 fr. 7 c.'
		)
	},
	{
		id: 'X-VNQ',
		to: 'MXP',
		ratio: 6.5,
		years: [1872, 1874],
		tier: 'C',
		note: 'Derived from the middle of 6 to 7 strings of zinc cash to the silver dollar, in Bình Thuận (Annam). It moved with the province and the season.',
		cite: schroeder1905('281–282', 's’échangeait contre six à sept ligatures de zinc')
	},
	{
		id: 'X-VNQ',
		to: 'MXP',
		ratio: 6.5,
		years: [1875, 1878],
		tier: 'D',
		note: 'Derived from 6½ strings to the silver dollar in Cochinchina, between the 6 or so of 1871–72 and the 7 of 1879. No rate dated in these years was found.',
		cite: read(
			'Benoist (1874). Notes sur l’inspection de Rach-Gia. Revue maritime et coloniale 41, p. 72',
			'https://archive.org/details/revuemaritimeet00cologoog',
			'29,122 ligatures 3t, soit 26,200 fr. 7 c.'
		)
	},
	{
		id: 'X-VNQ',
		to: 'MXP',
		ratio: 7,
		years: [1879, 1879],
		tier: 'C',
		note: 'Derived from the middle of 6½ to 7½ strings to the silver dollar, in Saigon. It moved with the province and the season.',
		cite: schroeder1905(
			'312–313',
			'En 1879, le change était de six et demie à sept, et parfois même sept ligatures et demie'
		)
	},
	{
		id: 'X-VNQ',
		to: 'MXP',
		ratio: 7,
		years: [1880, 1880],
		tier: 'D',
		note: 'Derived from the middle of 6½ to 7½ strings to the Mexican dollar in Saigon, in a report on 1879 printed in 1880.',
		cite: read(
			'Chambre de commerce de Saigon (1880). Compte-rendu des travaux de la Chambre depuis sa création, p. 47',
			'https://archive.org/details/sc_0000885460_00000001367235',
			'est aujourd’hui de 6 1/2 à 7 et parfois même 7 1/2'
		)
	},
	{
		id: 'X-VNQ',
		to: 'MXP',
		ratio: 400 / 60,
		years: [1881, 1881],
		tier: 'C',
		note: 'Derived from 400 strings to 60 Mexican dollars, “a little more than fifteen cents” each, in the ports open to foreign trade. The paper was read in Shanghai in December 1881.',
		cite: read(
			'Toda, E. (1882). Annam and its minor currency. Journal of the North-China Branch of the Royal Asiatic Society 17; separate print, p. 32',
			'https://archive.org/details/toda1',
			'is worth a little more than fifteen cents of a dollar'
		)
	},
	{
		id: 'X-VNQ',
		to: 'MXP',
		ratio: (5.5 + 8.8) / 2,
		years: [1882, 1882],
		tier: 'D',
		note: 'Derived from the middle of two rates at Haiphong: 5½ strings to the Mexican dollar in early July, and 8.8 some time before. At Quy Nhơn, in Annam, it was 7½ and 8½.',
		cite: read(
			'Viénot, H. (1883). Voyage au Tonquin. Bulletin de la Société normande de géographie 5, pp. 13–14',
			'https://archive.org/details/voyageautonquin00vien',
			'Actuellement, il est de 5 ligatures 5 tiens'
		)
	},
	{
		id: 'X-VNQ',
		to: 'MXP',
		ratio: 8,
		years: [1883, 1883],
		tier: 'D',
		note: 'Derived from Hanoi’s “eight strings and some tiền” to the silver dollar, taken as 8, as a book of 1905 recalled it. Towns of Tonkin gave 6.1 to 7.1 about two years later.',
		cite: schroeder1905(
			312,
			'autrefois (1883) elle se changeait facilement contre huit ligatures et quelques tiền'
		)
	},
	{
		id: 'X-VNQ',
		to: 'MXP',
		ratio: 7.3,
		years: [1884, 1884],
		tier: 'D',
		note: 'Derived from 7.3 strings to the silver dollar in Tonkin, between the 8 of 1883 and the 6.7 of 1885. No rate dated in this year was found.',
		cite: read(
			'Paulus, A. (1885). L’Indo-Chine française contemporaine, vol. II, p. 617',
			'https://archive.org/details/lindochinefrana00paulgoog',
			'Il est actuellement de 6,1 à Bac-Ninh'
		)
	},
	{
		id: 'X-VNQ',
		to: 'MXP',
		ratio: 46.8 / 7,
		years: [1885, 1885],
		tier: 'C',
		note: 'Derived from the mean of seven towns of Tonkin, 6.1 to 7.1 strings to the silver dollar. It moved with the province and the season.',
		cite: read(
			'Paulus, A. (1885). L’Indo-Chine française contemporaine, vol. II, p. 617',
			'https://archive.org/details/lindochinefrana00paulgoog',
			'Il est actuellement de 6,1 à Bac-Ninh'
		)
	},
	{
		id: 'X-VNQ',
		to: 'MXP',
		ratio: 6.9,
		years: [1886, 1889],
		tier: 'D',
		note: 'Derived from 6.9 strings to the silver dollar in Tonkin, between the 6.7 of 1885 and the 7.1 of 1890. In some provinces of Annam it was 7 to 9 in the late 1880s.',
		cite: read(
			'Lanessan, J.-L. de (1889). L’Indo-Chine française. Paris: Alcan, p. 358',
			'https://archive.org/details/lindochinefrana00lanegoog',
			'aujourd’hui il en faut 7, 8 et même 9 dans certaines provinces de l’Annam'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 106 / 15,
		years: [1890, 1890],
		tier: 'C',
		note: 'Derived from the mean of 15 places in Tonkin in early March, 5 to 7.7 strings to the piastre. It moved with the province and the season.',
		cite: sapequesPress('L’Avenir du Tonkin, 1 March 1890', 'Hanoï 7,3')
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 7.5,
		years: [1891, 1893],
		tier: 'D',
		note: 'Derived from 7½ strings to the piastre in Tonkin, between the 7.1 of 1890 and the 8 of 1894. No rate dated in these years was found.',
		cite: read(
			'Note sur la circulation monétaire et les moyens d’échange dans les colonies françaises et pays de protectorat (Melun, 1894), p. 34',
			'https://gallica.bnf.fr/ark:/12148/bpt6k1473560/f35.item',
			'Sept à huit ligatures équivalent à une piastre'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 8,
		years: [1894, 1894],
		tier: 'C',
		note: 'Derived from 7 to 8 strings to the piastre in Tonkin, at the upper figure: Hanoi gave 8.2 to 8.4 that August. In Annam it was 8 to 10.',
		cite: read(
			'Note sur la circulation monétaire et les moyens d’échange dans les colonies françaises et pays de protectorat (Melun, 1894), p. 34',
			'https://gallica.bnf.fr/ark:/12148/bpt6k1473560/f35.item',
			'Sept à huit ligatures équivalent à une piastre'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 8,
		years: [1895, 1895],
		tier: 'D',
		note: 'Derived from 8 strings to the piastre, the rate of 1894 in Tonkin and of June 1896 at Huế. No rate dated in this year was found.',
		cite: sapequesPress(
			'L’Extrême-Orient, 25 June 1896',
			'La piastre, c’est-à-dire 8 ligatures de sapèques'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 8,
		years: [1896, 1896],
		tier: 'C',
		note: 'Derived from 8 strings to the piastre at Huế in June. An official atlas has 7½ to 8 for the year; Tonkin’s press had 6.7 to 6.8 in March. From here on the rates are Annam’s, where the string stayed in use. In Tonkin zinc coin ran out and the string rose: 4½ to the piastre by 1908, 2 in the 1920s.',
		cite: sapequesPress(
			'L’Extrême-Orient, 25 June 1896',
			'La piastre, c’est-à-dire 8 ligatures de sapèques'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 8,
		years: [1897, 1898],
		tier: 'D',
		note: 'Derived from 8 strings to the piastre in Annam, the rate of 1896 and about that of 1899. No rate for Annam dated in these years was found. Hanoi had 6 in 1898.',
		cite: sapequesPress(
			'L’Extrême-Orient, 25 June 1896',
			'La piastre, c’est-à-dire 8 ligatures de sapèques'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 8,
		years: [1899, 1899],
		tier: 'C',
		note: 'Derived from 8 strings to the piastre in Annam, in the average cost of growing cotton across its provinces. In Tonkin it was 7½.',
		cite: indochinaBulletin(
			1899,
			300,
			'hvd.32044106343304',
			108,
			'Soit en piastres 65/8 = 8 piastres environ'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 8,
		years: [1900, 1900],
		tier: 'D',
		note: 'Derived from 8 strings to the piastre, the rate of 1899. A handbook of 1900 has 8 to 10 in the village markets of Annam, and 7 to 9 for Indochina as a whole. Tonkin had 6.',
		cite: read(
			'Nicolas, P. (1900). Notices sur l’Indo-Chine, p. 184',
			'https://archive.org/details/noticessurlindoc00nico_0/page/n221',
			'Suivant les cours des marchés de villages, la piastre vaut de 8 à 10 ligatures'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 7.5,
		years: [1901, 1902],
		tier: 'D',
		note: 'Derived from 7½ strings to the piastre in Annam, between the 8 of 1900 and the 7 of the next years. No rate for Annam dated in these years was found. Tonkin had 5 in 1901.',
		cite: read(
			'Baffeleuf, A. (1910). Les impôts en Annam. Paris, p. 17',
			'https://archive.org/details/IA41552425_0031/page/n22',
			'En moyenne 7 ligatures valent une piastre'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 7,
		years: [1903, 1909],
		tier: 'D',
		note: 'Derived from 7 strings to the piastre, the average “of these last years” in a book of 1910 on Annam’s taxes. The court’s minister of finance from 1903 fixed the same rate for its accounts and salaries. In Tonkin the string was worth more: 4½ to the piastre in 1908.',
		cite: read(
			'Baffeleuf, A. (1910). Les impôts en Annam. Paris, p. 17',
			'https://archive.org/details/IA41552425_0031/page/n22',
			'En moyenne 7 ligatures valent une piastre'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 7,
		years: [1910, 1910],
		tier: 'C',
		note: 'Derived from 7 strings to the piastre, the average at Thanh Hóa, in Annam. In Tonkin it was about 4.3.',
		cite: indochinaBulletin(
			1910,
			576,
			'coo.31924079432070',
			630,
			'la piastre valant sept ligatures en moyenne'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 7,
		years: [1911, 1911],
		tier: 'D',
		note: 'Derived from about 7 strings to the piastre at Thanh Hóa, in Annam, in a volume of 1911 on the harvest of 1910. In Tonkin it was 4.2 to 4.5.',
		cite: indochinaBulletin(
			1911,
			528,
			'coo.31924079432088',
			556,
			'7 ligatures environ à la piastre'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 8,
		years: [1912, 1912],
		tier: 'D',
		note: 'Derived from 8 strings to the piastre at one port of Annam, Bồng Sơn. Thanh Hóa had about 7 the year before. In Tonkin it was 3.2 to 3.5.',
		cite: indochinaBulletin(1912, 729, 'coo.31924079432096', 753, '1 $ 00 = 8 ligatures')
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 7,
		years: [1913, 1923],
		tier: 'D',
		note: 'Derived from 7 strings to the piastre in Annam, between the 8 of 1912 and the 6 of about 1924. No rate for Annam dated in these years was found. In Tonkin it fell from 3¾ to 2.',
		cite: read(
			'Huỳnh Côn (1924). Mémoires de Son Excellence Huỳnh-Côn, ancien ministre des rites à la Cour d’Annam, p. 96',
			'https://babel.hathitrust.org/cgi/pt?id=uc1.c005365477&seq=112',
			'Tandis qu’il est de sept à Hué, il n’est que de cinq à Hà-Tĩnh'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: (7 + 5) / 2,
		years: [1924, 1924],
		tier: 'D',
		note: 'Derived from the middle of two towns of Annam: 7 strings to the piastre at Huế and 5 at Hà Tĩnh, by a former minister of finance. Carrying coin from one to the other could turn the two round. In Tonkin it was 2.',
		cite: read(
			'Huỳnh Côn (1924). Mémoires de Son Excellence Huỳnh-Côn, ancien ministre des rites à la Cour d’Annam, p. 96',
			'https://babel.hathitrust.org/cgi/pt?id=uc1.c005365477&seq=112',
			'Tandis qu’il est de sept à Hué, il n’est que de cinq à Hà-Tĩnh'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 6.5,
		years: [1925, 1931],
		tier: 'D',
		note: 'Derived from 6½ strings to the piastre in Annam, between the 6 of about 1924 and the 6½ of 1932. No rate for Annam dated in these years was found. In Tonkin it was 2, by the official yearbook and a report of a theft in 1931.',
		cite: read(
			'Huỳnh Côn (1924). Mémoires de Son Excellence Huỳnh-Côn, ancien ministre des rites à la Cour d’Annam, p. 96',
			'https://babel.hathitrust.org/cgi/pt?id=uc1.c005365477&seq=112',
			'Tandis qu’il est de sept à Hué, il n’est que de cinq à Hà-Tĩnh'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 6.5,
		years: [1932, 1932],
		tier: 'C',
		note: 'Derived from 6½ strings to the piastre around Huế early in the year. At Thanh Hóa, when taxes were paid, 7 was the most allowed, and the market would have gone to 9 or 10.',
		cite: read(
			'Letters of Ph. Aude, naval surgeon, with the editor’s notes. Bulletin des Amis du Vieux Hué, vol. 19, no. 1 (January–March 1932), p. 76',
			'https://archive.org/details/40BAVH',
			'actuellement il est, dans les environs de Hué, 6, 5'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 7,
		years: [1933, 1933],
		tier: 'C',
		note: 'Derived from Annam’s 7 strings to the piastre, paid in copper coins of 6 or 10 zinc cash.',
		cite: sapequesPress(
			'L’Éveil économique de l’Indochine, 5 February 1933',
			'la piastre qui vaut sept ligatures, représente la valeur de 420 grandes sapèques ou de 700 petites'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 6.5,
		years: [1934, 1934],
		tier: 'C',
		note: 'Derived from the rate fixed for Annam by royal ordinance on 21 February 1934. The market gave 7½ to over 8 strings.',
		cite: sapequesPress(
			'L’Éveil économique de l’Indochine, 1 April 1934',
			'est fixé à six ligatures et demie'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: 6,
		years: [1935, 1937],
		tier: 'D',
		note: 'Derived from 6 strings to the piastre in Annam. The official rate went from 6½ in 1934 to 6 by 1939, and the market’s from about 7¾ to 4½. No rate dated in these years was found.',
		cite: sapequesPress(
			'L’Avenir du Tonkin, 11 September 1939',
			'Il y a déjà un an et plus qu’il est tombé à quatre cent cinquante sapèques'
		)
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: (450 * 6) / 600,
		years: [1938, 1939],
		tier: 'D',
		note: 'Derived from 450 brass coins, of 6 zinc cash each, to the piastre near Thanh Hóa, in Annam, for over a year before September 1939. The official rate was 600. When war broke out it fell to 350.',
		cite: sapequesPress(
			'L’Avenir du Tonkin, 11 September 1939',
			'Il y a déjà un an et plus qu’il est tombé à quatre cent cinquante sapèques'
		)
	},
	...(
		[
			[1940, 1941, 'D', '.'],
			[1942, 1942, 'D', '. Practically nobody could change piastres into dollars.'],
			[
				1945,
				1945,
				'E',
				'. It could be several times out. Practically nobody could change piastres into dollars.'
			]
		] as const
	).map(([from, to, tier, end]): Peg => ({
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: (350 * 6) / 600,
		years: [from, to],
		tier,
		note: `An estimate: 350 brass coins, of 6 zinc cash each, to the piastre, what it fell to in Annam when war broke out in September 1939, carried on${end}`,
		cite: sapequesPress(
			'L’Avenir du Tonkin, 11 September 1939',
			'la piastre ne vaut plus que trois cent cinquante sapèques'
		)
	})),
	{
		id: 'X-UZB',
		to: 'XAG',
		ratio: 31.1034768 / (3.36 * 0.96),
		years: [1789, 1812],
		tier: 'D',
		note: 'Derived from the coin of the reform of 1785: 3.36 g, 96% silver. A traveller of 1820 wrote that the khan of the time kept to his father’s good coin. No rate dated in these years was found.',
		cite: read(
			'Davidovich, E. A., Rtveladze, E. V. and Moosvi, S. (2003). Monetary systems and prices. In History of Civilizations of Central Asia, vol. V. Paris: UNESCO, p. 447–448',
			'https://web.archive.org/web/20210514160337/https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_V%20silk%20road_monetary%20systems%20and%20prices.pdf',
			'This was the weight of a dirham – 3.36 g'
		)
	},
	{
		id: 'X-UZB',
		to: 'XAG',
		ratio: 31.1034768 / 3.42,
		years: [1813, 1819],
		tier: 'D',
		note: 'Derived from the 3.42 g of silver of 1820. In April 1813 a traveller found the same khan’s silver coin at about 21 to the gold tilla, as in 1820.',
		cite: read(
			'Izzet Ullah, transl. H. H. Wilson (1843). Travels beyond the Himalaya. Journal of the Royal Asiatic Society 7, p. 332',
			'https://archive.org/details/jstor-25207596',
			'passes for about twenty-one tangas'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-FRR',
		ratio: 1 / 0.76,
		years: [1820, 1820],
		tier: 'C',
		note: 'Derived from 76 centimes to the tenga, a Russian embassy’s approximate value: 3.4 g of silver.',
		cite: read(
			'Meyendorff, G. de (1826). Voyage d’Orenbourg à Boukhara, fait en 1820. Paris: Dondey-Dupré, p. 212',
			'https://archive.org/details/voyagedorenbour00pandgoog',
			'76 centimes'
		)
	},
	{
		id: 'X-UZB',
		to: 'XAG',
		ratio: 31.1034768 / 3.5,
		years: [1821, 1833],
		tier: 'D',
		note: 'Derived from 3.5 g of silver, between the 3.4 g of 1820 and the 3.6 g of 1834. No rate in tenga dated in these years was found.',
		cite: read(
			'Meyendorff, G. de (1826). Voyage d’Orenbourg à Boukhara, fait en 1820. Paris: Dondey-Dupré, p. 212',
			'https://archive.org/details/voyagedorenbour00pandgoog',
			'vaut 16 francs ou 21 tongas'
		)
	},
	{
		id: 'X-UZB',
		to: 'XAG',
		ratio: 31.1034768 / ((0.72 / 3.59) * 17.996),
		years: [1834, 1834],
		tier: 'D',
		note: 'Derived from 72 kopeks in paper, in a Russian envoy’s report of 1834, at 3.59 paper rubles to the silver one (the app’s value for that year): 20 kopeks in silver, 3.61 g.',
		cite: read(
			'Демезон, П. И. (1834). Отчет о поездке в Бухару, as published in Записки о Бухарском ханстве (1983)',
			'https://vostlit.narod.ru/Texts/rus4/Demeson/text2.htm',
			'В 1 тилла—21 таньга'
		)
	},
	{
		id: 'X-UZB',
		to: 'XAG',
		ratio: 31.1034768 / 3.56,
		years: [1835, 1840],
		tier: 'D',
		note: 'Derived from 3.56 g of silver, between the 3.61 g of 1834 and the 3.51 g of 1841. No rate dated in these years was found.',
		cite: read(
			'Демезон, П. И. (1834). Отчет о поездке в Бухару, as published in Записки о Бухарском ханстве (1983)',
			'https://vostlit.narod.ru/Texts/rus4/Demeson/text2.htm',
			'В 1 тилла—21 таньга'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: (21 * 3.5) / 14.35,
		years: [1841, 1841],
		tier: 'C',
		note: 'Derived from 21 tenga to the tilla of 14 rubles 35 kopeks in paper, at 3½ paper rubles to the silver one: 19½ kopeks.',
		cite: read(
			'Khanikoff, N. (1845). Bokhara: its Amir and its People. London: Madden, p. 147',
			'https://archive.org/details/india.history.resource.40316',
			['1 tillah = 21 tanga.', '14 rubles 35 kopecs']
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 5,
		years: [1842, 1849],
		tier: 'D',
		note: 'Derived from 20 kopeks, the rate about 1850; it was 19½ in 1841. No rate dated in these years was found.',
		cite: read(
			'Небольсин, П. И. (1856). Очерки торговли России с странами Средней Азии, Хивой, Бухарой и Коканом, second part, p. 15',
			'https://archive.org/details/nebolsinpiocherkitorgovlirossiisstran63',
			'По этому расчету и тяньга ходитъ въ 20 русскихъ коп. серебромъ'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 5,
		years: [1850, 1850],
		tier: 'C',
		note: 'Derived from 20 kopeks in silver, at 4 rubles to a tilla of about 20 tenga. The book gives no year for it; its prices end in 1850.',
		cite: read(
			'Небольсин, П. И. (1856). Очерки торговли России с странами Средней Азии, Хивой, Бухарой и Коканом, second part, p. 15',
			'https://archive.org/details/nebolsinpiocherkitorgovlirossiisstran63',
			'По этому расчету и тяньга ходитъ въ 20 русскихъ коп. серебромъ'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 5,
		years: [1851, 1868],
		tier: 'D',
		note: 'Derived from 20 kopeks, the rate both about 1850 and in 1869. No rate dated in these years was found.',
		cite: read(
			'Небольсин, П. И. (1856). Очерки торговли России с странами Средней Азии, Хивой, Бухарой и Коканом, second part, p. 15',
			'https://archive.org/details/nebolsinpiocherkitorgovlirossiisstran63',
			'По этому расчету и тяньга ходитъ въ 20 русскихъ коп. серебромъ'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 5,
		years: [1869, 1876],
		tier: 'C',
		note: 'Derived from 20 kopeks, the value Russia gave the tenga in Turkestan in 1869 and its usual rate. From 1877 the paper ruble fell, and the market gave more.',
		cite: doc(
			'schuyler-turkistan-1',
			'By a decree of the Ministry of Finance in 1869 the value of a tenga was fixed at twenty kopeks'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 100 / 21,
		years: [1877, 1877],
		tier: 'C',
		note: 'Derived from 21 kopeks, “at the rate of 1877”.',
		cite: read(
			'Newspaper article on the tea trade of Bukhara, Туркестанский сборник, vol. 195, p. 14',
			'https://archive.org/details/turkestan-collection',
			'по курсу 1877 года, составляетъ 21 коп.'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 400 / 116,
		years: [1878, 1878],
		tier: 'C',
		note: 'Derived from 400 tenga as 116 paper rubles, 29 kopeks each, in June 1878. The paper ruble had fallen in the war with Turkey.',
		cite: read(
			'Яворский, И. Л. Путешествие русского посольства по Авганистану и Бухарскому ханству, vol. 1, p. 86',
			'https://archive.org/details/turkestan-collection',
			'прислалъ мнѣ 400 тенегъ вознагражденія (116 р. по курсу)'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 500 / 147.5,
		years: [1879, 1879],
		tier: 'C',
		note: 'Derived from 100 rubles in Bukharan silver, 500 tenga, at 145 to 150 paper rubles in March 1879: 29½ kopeks. In another town the paper ruble stood lower still.',
		cite: read(
			'Яворский, И. Л. Путешествие русского посольства по Авганистану и Бухарскому ханству, vol. 2, p. 353',
			'https://archive.org/details/turkestan-collection',
			'за сто рублей бухарскимъ серебромъ даютъ 145 р. и даже 150 р. кредитн.'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 100 / 27,
		years: [1880, 1883],
		tier: 'D',
		note: 'Derived from 27 kopeks, between the 29½ of 1879 and the 25 of 1884. No rate dated in these years was found.',
		cite: read(
			'Лессар, П. М. Юго-западная Туркмения, p. 54, in Туркестанский сборник, vol. 367',
			'https://archive.org/details/turkestan-collection',
			'4 тенге составляютъ 1 кредитн. рубль'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 4,
		years: [1884, 1884],
		tier: 'C',
		note: 'Derived from 4 tenga to the paper ruble, 25 kopeks, in the Sarik Turkmens’ country, where Bukharan money was used.',
		cite: read(
			'Лессар, П. М. Юго-западная Туркмения, p. 54, in Туркестанский сборник, vol. 367',
			'https://archive.org/details/turkestan-collection',
			'4 тенге составляютъ 1 кредитн. рубль'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 240 / 55.2,
		years: [1885, 1885],
		tier: 'C',
		note: 'Derived from a soldier’s yearly pay of 240 tenga, 55 rubles 20 kopeks “at the rate”: 23 kopeks. The traveler set out in 1885, and the book gives no date for the figure.',
		cite: read(
			'Ржевуский, А. Из Мерва в Бухару, p. 29, in Туркестанский сборник, vol. 420 (1907)',
			'https://archive.org/details/turkestan-collection',
			'240 тенги въ годъ, что составляетъ по курсу 55 руб. 20 коп.'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 100 / 24,
		years: [1886, 1886],
		tier: 'D',
		note: 'Derived from 24 kopeks, between the 23 of 1885 and the 24½ of 1887. No rate dated in these years was found.',
		cite: read(
			'Клемм, В. (1887). Современное состояние торговли в Бухарском ханстве, p. 6, in Туркестанский сборник, vol. 540',
			'https://archive.org/details/turkestan-collection',
			'за 4 руб. кредитныхъ даютъ 16⅓ тен.'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 49 / 12,
		years: [1887, 1887],
		tier: 'C',
		note: 'Derived from 16⅓ tenga for 4 paper rubles: 24½ kopeks. The rate could change several times a day.',
		cite: read(
			'Клемм, В. (1887). Современное состояние торговли в Бухарском ханстве, p. 6, in Туркестанский сборник, vol. 540',
			'https://archive.org/details/turkestan-collection',
			'за 4 руб. кредитныхъ даютъ 16⅓ тен.'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 100 / 22,
		years: [1888, 1889],
		tier: 'D',
		note: 'Derived from 22 kopeks, between the 24½ of 1887 and the 20 taken for 1890. No rate dated in these years was found.',
		cite: read(
			'Клемм, В. (1887). Современное состояние торговли в Бухарском ханстве, p. 6, in Туркестанский сборник, vol. 540',
			'https://archive.org/details/turkestan-collection',
			'за 4 руб. кредитныхъ даютъ 16⅓ тен.'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 5,
		years: [1890, 1892],
		tier: 'D',
		note: 'Derived from 20 kopeks, the usual rate, which speculators in silver were starting to drive down: it was 16 by 1894.',
		cite: becker1968(158, 'the rate of exchange on Bukharan tangas was usually around 20 kopeks')
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 100 / 18,
		years: [1893, 1893],
		tier: 'D',
		note: 'Derived from 18 kopeks, between the 20 usual before and the 16 of 1894. The market moved between 14½ and 20 from this year to 1900.',
		cite: logofet1911(
			70,
			'съ 1893 и по 1900 годъ колебаніе теньги на Бухарскомъ рынкѣ достигало отъ 14½ до 20 коп.'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 100 / 16,
		years: [1894, 1894],
		tier: 'C',
		note: 'Derived from the rate by 1894. The market moved between 14½ and 20 kopeks from 1893 to 1900.',
		cite: becker1968(158, 'drove the tanga’s rate of exchange down to 16 kopeks by 1894')
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 100 / 15,
		years: [1895, 1895],
		tier: 'C',
		note: 'Derived from 15 kopeks, between the year’s lowest, 14½, and December’s 15½ (42 tenga as 6 rubles 51 kopeks). The State Bank offered 12.',
		cite: read(
			'Правительственный вестник, 1896, in Туркестанский сборник, vol. 433 (1907), p. 20',
			'https://archive.org/details/turkestan-collection',
			'пудъ хлопка стоилъ 42 теньги (по курсу 6 руб. 51 коп.)'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 100 / 16,
		years: [1896, 1896],
		tier: 'C',
		note: 'Derived from 16 kopeks, from a file of the Russian administration in Uzbekistan’s state archive.',
		cite: read(
			'Хакимова, К. З. (1984). Фонд «Канцелярии кушбеги эмира Бухарского», Письменные памятники Востока 1976–1977, p. 222',
			'https://www.orientalstudies.ru/rus/images/pdf/journals/PPV_1976-1977_1984_12_khakimova.pdf',
			'В 1896 г. танга стоила 16 коп.'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 100 / 15.5,
		years: [1897, 1898],
		tier: 'D',
		note: 'Derived from 15½ kopeks, between the 16 of 1896 and the 15 to 15.4 of 1899. No rate was found for these years. A later account has the market anywhere from 14½ to 20 kopeks between 1893 and 1900.',
		cite: logofet1911(
			70,
			'съ 1893 и по 1900 годъ колебаніе теньги на Бухарскомъ рынкѣ достигало отъ 14½ до 20 коп.'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 100 / 15,
		years: [1899, 1899],
		tier: 'C',
		note: 'Derived from the State Bank’s 15 kopeks. The market had 15.4.',
		cite: becker1968(159, 'In 1899 the State Bank raised its purchase price to 15 kopeks')
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 100 / 15,
		years: [1900, 1900],
		tier: 'C',
		note: 'Derived from 15 kopeks, the State Bank’s price from 1899 and “approximately the current rate” in April 1901.',
		cite: becker1968(
			160,
			'a fixed rate of exchange for the tanga at 15 kopeks, approximately the current rate'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 100 / 15,
		years: [1901, 1913],
		tier: 'B',
		note: 'Derived from 15 kopeks, fixed for the whole khanate in April 1901 at Russia’s demand.',
		cite: logofet1911(71, 'обязательно исчислялась во всемъ Ханствѣ въ 15 коп.')
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 100 / 15,
		years: [1914, 1916],
		tier: 'C',
		note: 'Derived from 15 kopeks, at which Russia bought and sold the tenga from 1901. The tenga of account was still worth that in 1917, but the silver coin had come to pass for more.',
		cite: becker1968(
			161,
			'After 1901 the tanga was stable as a result of Russia’s buying and selling of Bukharan currency at the fixed price'
		)
	},
	{
		id: 'X-UZB',
		to: 'X-RUE',
		ratio: 100 / 15,
		years: [1917, 1918],
		tier: 'C',
		note: 'Derived from 100 paper rubles as 667 tenga, by a Bukharan official writing after three years of war. This is the tenga prices were counted in: the silver coin passed for ten of them.',
		cite: read(
			'Мирза Салимбек, Тарих-и Салими, transl. Н. К. Норкулов (Tashkent, 2009), p. 225',
			'https://archive.org/details/2009_20261107',
			'за сто русских рублей, то есть за шестьсот шестдесят семь тенег'
		)
	},
	{
		id: 'X-UZB',
		to: 'XAG',
		ratio: OZ_G / (2.88 * 0.04),
		years: [1919, 1919],
		tier: 'D',
		note: 'Derived from the emir’s paper tenga at 4% of the silver coin in the middle of the year, and the coin’s 2.88 g of silver. The paper fell from about 12% to 1% during the year. The 1% puts some 82 paper rubles to a gold one, near the 66 of September 1920 in the new government’s table: Bukhara’s paper kept more of its value than Russia’s.',
		cite: read(
			'Бухара в государственном хозяйственном плане на 1923–1924 год (1923), p. 28',
			'https://archive.org/details/buharavgosudarstvennomhozjajstvennomplan63',
			'в 1919 году в Бухаре циркулировали уже бумажные теньги, равнявшиеся в начале года около 12 проц., в средине—4%, в конце 1 проц. металлической теньги'
		)
	},
	{
		id: 'X-UZB',
		to: 'XAG',
		ratio: OZ_G / (2.88 * 0.01),
		years: [1920, 1920],
		tier: 'D',
		note: 'Derived from the emir’s paper tenga at 1% of the silver coin at the end of 1919, and the coin’s 2.88 g of silver. It was much the same when the emirate fell in September 1920, by the new government’s own table: about 66 of its rubles to a gold one, with the tenga at 15 kopeks. The paper fell fast after that.',
		cite: read(
			'Бухара в государственном хозяйственном плане на 1923–1924 год (1923), p. 28',
			'https://archive.org/details/buharavgosudarstvennomhozjajstvennomplan63',
			'в конце 1 проц. металлической теньги'
		)
	},
	{
		id: 'X-UZV',
		to: 'XAG',
		ratio: 31.1034768 / (17.996 / 7),
		years: [1819, 1819],
		tier: 'C',
		note: 'Derived from a tilla of 28 tenga worth 4 silver rubles of 17.996 g of fine silver: 2.57 g, or 14.3 kopeks. The Russian original of 1822 gives the rubles, and “almost fifteen” kopeks to the tenga; the translation has 5.375 pence.',
		cite: read(
			'Muraviev, N. (1871). Journey to Khiva through the Turcoman Country, 1819–20. Calcutta, part II, ch. III',
			'https://archive.org/details/dli.csl.8787',
			['The tilla contains 14 “Abass,”', 'Two tengas make a Khivan Abass']
		)
	},
	{
		id: 'X-UZV',
		to: 'XAG',
		ratio: OZ_G / (17.996 / 7),
		years: [1820, 1837],
		tier: 'D',
		note: 'Derived from 14.3 kopeks in silver, the value both in 1819 and in 1838. No rate dated in these years was found. An account of 1830 also has about half a paper ruble.',
		cite: read(
			'Хива и река Аму-Дарья, p. 59, in Туркестанский сборник, vol. 50 (1873)',
			'https://archive.org/details/turkestan-collection',
			'1 таньга почти равна нашей полтинѣ ассиг.'
		)
	},
	{
		id: 'X-UZV',
		to: 'XAG',
		ratio: OZ_G / (17.996 / 7),
		years: [1838, 1838],
		tier: 'C',
		note: 'Derived from half a ruble in paper, at 3½ to the silver ruble of 17.996 g: 14.3 kopeks. The rate moved constantly, and silver had fallen against gold in Khiva in 1837–38.',
		cite: read(
			'Хива и река Аму-Дарья, p. 59, in Туркестанский сборник, vol. 50 (1873)',
			'https://archive.org/details/turkestan-collection',
			'1 таньга почти равна нашей полтинѣ ассиг.'
		)
	},
	{
		id: 'X-UZV',
		to: 'XAG',
		ratio: OZ_G / (17.996 / 7),
		years: [1839, 1839],
		tier: 'D',
		note: 'Derived from 14.3 kopeks in silver, as in 1838. The 6 pence of 1840 is a little more. No rate dated in this year was found.',
		cite: read(
			'Хива и река Аму-Дарья, p. 59, in Туркестанский сборник, vol. 50 (1873)',
			'https://archive.org/details/turkestan-collection',
			'1 таньга почти равна нашей полтинѣ ассиг.'
		)
	},
	{
		id: 'X-UZV',
		to: 'GBP',
		ratio: 40,
		years: [1840, 1840],
		tier: 'C',
		note: 'Derived from 6 pence, as a British officer sent to Khiva in 1840 valued it. He counted a tilla, 28 tenga, as 13 to 14 shillings: 5½ to 6 pence.',
		cite: read(
			'Abbott, J. (1843). Narrative of a Journey from Heraut to Khiva, Moscow, and St. Petersburgh, vol. I, p. 338',
			'https://archive.org/details/narrativeofjourn01abbouoft',
			'silver coins of the value of 6d. each'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 100 / 13.5,
		years: [1841, 1841],
		tier: 'D',
		note: 'Derived from 13½ kopeks in silver, between the 14½ of 1840 and the 12½ of 1842. No rate dated in this year was found.',
		cite: read(
			'Basiner, Th. F. J. (1848). Naturwissenschaftliche Reise durch die Kirgisensteppe nach Chiwa. St. Petersburg, p. 244',
			'https://archive.org/details/beitrgezurkennt00wrangoog',
			'Ein russischer Silberrubel galt 4 Abbas oder 8 Karatänga'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 8,
		years: [1842, 1842],
		tier: 'C',
		note: 'Derived from 8 black tenga to the silver ruble: 12½ kopeks. The white tenga, a larger coin, was 18¾.',
		cite: read(
			'Basiner, Th. F. J. (1848). Naturwissenschaftliche Reise durch die Kirgisensteppe nach Chiwa. St. Petersburg, p. 244',
			'https://archive.org/details/beitrgezurkennt00wrangoog',
			'Ein russischer Silberrubel galt 4 Abbas oder 8 Karatänga'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 5,
		years: [1843, 1849],
		tier: 'D',
		note: 'Derived from 20 kopeks in silver, between the white tenga’s 18¾ of 1842 and the 21.7 of about 1850. The figures to 1842 are for the smaller black tenga, so the step from 1842 is a change of coin, not a rise. No rate dated in these years was found.',
		cite: read(
			'Basiner, Th. F. J. (1848). Naturwissenschaftliche Reise durch die Kirgisensteppe nach Chiwa. St. Petersburg, p. 244',
			'https://archive.org/details/beitrgezurkennt00wrangoog',
			'Ak-tänga oder Sitscherik, eine Silbermünze = ¾ Abbas oder 18¾ K. S.'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 16 / 3.465,
		years: [1850, 1850],
		tier: 'C',
		note: 'Derived from a tilla of 16 tenga at 3.43 to 3.50 rubles in silver, the middle: 21.7 kopeks. The tilla was sometimes valued at 4.30. The book gives no year for it; its prices end in 1850.',
		cite: read(
			'Небольсин, П. И. (1856). Очерки торговли России с странами Средней Азии, Хивой, Бухарой и Коканом, second part, p. 15–16',
			'https://archive.org/details/nebolsinpiocherkitorgovlirossiisstran63',
			'Цѣнность ея отъ 3 р. 43 коп. сер. до 3 р. 50 к. сер.'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 100 / 21,
		years: [1851, 1857],
		tier: 'D',
		note: 'Derived from 21 kopeks, between the 21.7 of about 1850 and the 20 of 1858. No rate dated in these years was found.',
		cite: read(
			'Небольсин, П. И. (1856). Очерки торговли России с странами Средней Азии, Хивой, Бухарой и Коканом, second part, p. 15–16',
			'https://archive.org/details/nebolsinpiocherkitorgovlirossiisstran63',
			'Цѣнность ея отъ 3 р. 43 коп. сер. до 3 р. 50 к. сер.'
		)
	},
	{
		id: 'X-UZV',
		to: 'GBP',
		ratio: 240 / 7,
		years: [1858, 1858],
		tier: 'C',
		note: 'Derived from about 7 pence, reported by the Russian mission of 1858: about 20 kopeks.',
		cite: read(
			'Kühlewein, E., Narrative of a Journey to Khiva, in Michell, J. and R. (1865). The Russians in Central Asia, p. 42',
			'https://archive.org/details/cu31924023159621',
			'the tenga, equal to about sevenpence'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 5,
		years: [1859, 1862],
		tier: 'D',
		note: 'Derived from 20 kopeks, the rate of 1858. In 1863 a traveller’s figure in francs comes to a little less. No rate dated in these years was found.',
		cite: read(
			'Небольсин, П. И. (1856). Очерки торговли России с странами Средней Азии, Хивой, Бухарой и Коканом, second part, p. 15–16',
			'https://archive.org/details/nebolsinpiocherkitorgovlirossiisstran63',
			'Цѣнность ея отъ 3 р. 43 коп. сер. до 3 р. 50 к. сер.'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-FRR',
		ratio: 1 / 0.75,
		years: [1863, 1863],
		tier: 'C',
		note: 'Derived from 75 centimes, as a traveller in Khiva in 1863 valued it: about 7 pence.',
		cite: read(
			'Vámbéry, A. (1868). Sketches of Central Asia, p. 239',
			'https://archive.org/details/sketchesofcentra00vm',
			'one tenge, seventy-five cent.'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 5,
		years: [1864, 1869],
		tier: 'D',
		note: 'Derived from 20 kopeks, between a traveller’s figure for 1863, a little lower, and 21.9 in 1870. No rate dated in these years was found.',
		cite: read(
			'Костенко, Л. Ф. (1870). Средняя Азия и водворение в ней русской гражданственности, pp. 246–247',
			'https://babel.hathitrust.org/cgi/pt?id=njp.32101068579067&seq=268',
			'Хивинская тилля еще меньше и цѣнится въ 3 р. 50 к.'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 16 / 3.5,
		years: [1870, 1870],
		tier: 'C',
		note: 'Derived from a tilla of 16 tenga valued at 3.50 rubles: 21.9 kopeks. A Russian officer’s book of 1870 gives it, and says the coin was a little larger than Bukhara’s, which passed at 20.',
		cite: read(
			'Костенко, Л. Ф. (1870). Средняя Азия и водворение в ней русской гражданственности, pp. 246–247',
			'https://babel.hathitrust.org/cgi/pt?id=njp.32101068579067&seq=268',
			'Хивинская тилля еще меньше и цѣнится въ 3 р. 50 к.'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 100 / 21,
		years: [1871, 1872],
		tier: 'D',
		note: 'Derived from 21 kopeks, between the 21.9 of 1870 and the 20 of 1873. No rate dated in these years was found.',
		cite: read(
			'Костенко, Л. Ф. (1870). Средняя Азия и водворение в ней русской гражданственности, pp. 246–247',
			'https://babel.hathitrust.org/cgi/pt?id=njp.32101068579067&seq=268',
			'Хивинская тилля еще меньше и цѣнится въ 3 р. 50 к.'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 5,
		years: [1873, 1875],
		tier: 'C',
		note: 'Derived from 20 kopeks, at which Russian silver passed in 1873. In 1875 a tilla of 9 tenga was worth about 1.80 rubles, the same.',
		cite: doc(
			'macgahan-1874',
			'twenty kopecks, about sevenpence of English money, passed readily for one'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 5,
		years: [1876, 1881],
		tier: 'D',
		note: 'Derived from 20 kopeks, the rate both in 1875 and in 1882. No rate dated in these years was found.',
		cite: read(
			'Lansdell, H. (1885). Russian Central Asia, vol. 2, p. 324',
			'https://archive.org/details/russiancentrala00lansgoog',
			'for 32 tengas, which they called 12s. 10d. a batman'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 5,
		years: [1882, 1882],
		tier: 'C',
		note: 'Derived from a price near Khiva in 1882: 32 tenga, or 12s. 10d., with the ruble at 2s.: 20 kopeks each.',
		cite: read(
			'Lansdell, H. (1885). Russian Central Asia, vol. 2, p. 324',
			'https://archive.org/details/russiancentrala00lansgoog',
			'for 32 tengas, which they called 12s. 10d. a batman'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 100 / 19,
		years: [1883, 1886],
		tier: 'D',
		note: 'Derived from 19 kopeks, between the 20 of 1882 and the 17.28 of the early 1890s. No rate dated in these years was found.',
		cite: read(
			'Почекаев, Р. Ю. (2020). Российский фактор правового развития Средней Азии: 1717–1917, p. 198',
			'https://doi.org/10.17323/978-5-7598-1989-9',
			'с 1887 г. начал активно чеканить таньгу'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 100 / 18,
		years: [1887, 1889],
		tier: 'D',
		note: 'Derived from 18 kopeks, between the 19 taken for 1886 and the 17.28 of the early 1890s. From 1887 much coin was struck for Russian cotton buyers and for the khan, and the rate began to fall. No rate dated in these years was found.',
		cite: read(
			'Ю. О. Я. (about 1908). Хивинская теньга в связи с недавним прошлым теньгового вопроса, Туркестанский сборник, vol. 464, p. 126',
			'https://archive.org/details/turkestan-collection',
			'одновременно началъ падать ея курсъ'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 100 / 17.28,
		years: [1890, 1892],
		tier: 'D',
		note: 'Derived from 17.28 kopeks, given for the early 1890s. The rate was steady until 1892.',
		cite: read(
			'Почекаев, Р. Ю. (2020). Российский фактор правового развития Средней Азии: 1717–1917, p. 198',
			'https://doi.org/10.17323/978-5-7598-1989-9',
			'в Хиве — 17,28 коп. за 1 таньгу'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 100 / 14,
		years: [1893, 1893],
		tier: 'D',
		note: 'Derived from 14 kopeks, to which the coin fell from 17 or 18 during the year as silver lost value. The year’s average was higher.',
		cite: read(
			'Почекаев, Р. Ю. (2020). Российский фактор правового развития Средней Азии: 1717–1917, p. 200',
			'https://doi.org/10.17323/978-5-7598-1989-9',
			'хивинская таньга снизилась с 17—18 до 14 коп.'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 100 / 14.5,
		years: [1894, 1894],
		tier: 'C',
		note: 'Derived from 14½ kopeks, the rate used by a Russian official who questioned borrowers and lenders near Khiva in November 1894. Lenders wrote the coin down at 20.',
		cite: read(
			'Шкапский, О. (1898). Аму-Дарьинские кулаки пред судом шариата и казиев, Русская мысль 1898, no. 7–8, p. 126, in Туркестанский сборник, vol. 419 (1907)',
			'https://archive.org/details/turkestan-collection',
			'считая курсъ теньги въ 14,5 копеекъ'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 7.5,
		years: [1895, 1895],
		tier: 'C',
		note: 'Derived from 1½ rubles in tenga for one paper ruble, as the report of the Russian district’s head had it: 13.3 kopeks. This was the lowest point.',
		cite: read(
			'Ю. О. Я. (about 1908). Хивинская теньга в связи с недавним прошлым теньгового вопроса, Туркестанский сборник, vol. 464, p. 126',
			'https://archive.org/details/turkestan-collection',
			'дошло въ 1895 году до 1 рубля 50 коп. за рубль кредитный'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 100 / 14,
		years: [1896, 1896],
		tier: 'D',
		note: 'Derived from 14 kopeks, between the 13.3 of 1895 and the 14½ of 1897. The fall stopped this year and a slow rise began.',
		cite: read(
			'Ю. О. Я. (about 1908). Хивинская теньга в связи с недавним прошлым теньгового вопроса, Туркестанский сборник, vol. 464, p. 126',
			'https://archive.org/details/turkestan-collection',
			'Въ 1896 году паденіе курса пріостановилось'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 6.875,
		years: [1897, 1897],
		tier: 'C',
		note: 'Derived from 1.35 to 1.40 rubles in tenga for one paper ruble at the end of the year: about 14½ kopeks. Tax collectors gave only 12½.',
		cite: read(
			'Ю. О. Я. (about 1908). Хивинская теньга в связи с недавним прошлым теньгового вопроса, Туркестанский сборник, vol. 464, p. 126',
			'https://archive.org/details/turkestan-collection',
			'въ концѣ 1897 года колеблется между 1 рублемъ 35 коп. и 1 рублемъ 40 коп. за одинъ кредитный рубль'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 100 / 16,
		years: [1898, 1898],
		tier: 'D',
		note: 'Derived from 16 kopeks, on the rise from 14½ at the end of 1897 to 20 about the start of 1900. No rate dated in this year was found.',
		cite: read(
			'Ю. О. Я. (about 1908). Хивинская теньга в связи с недавним прошлым теньгового вопроса, Туркестанский сборник, vol. 464, p. 128',
			'https://archive.org/details/turkestan-collection',
			'приблизительно къ началу 1900 года, хивинская теньга въ своихъ курсовыхъ колебаніяхъ достигла 20 коп.'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 100 / 18,
		years: [1899, 1899],
		tier: 'D',
		note: 'Derived from 18 kopeks, on the rise from 14½ at the end of 1897 to 20 about the start of 1900. No rate dated in this year was found.',
		cite: read(
			'Ю. О. Я. (about 1908). Хивинская теньга в связи с недавним прошлым теньгового вопроса, Туркестанский сборник, vol. 464, p. 128',
			'https://archive.org/details/turkestan-collection',
			'приблизительно къ началу 1900 года, хивинская теньга въ своихъ курсовыхъ колебаніяхъ достигла 20 коп.'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 100 / 19.5,
		years: [1900, 1902],
		tier: 'C',
		note: 'Derived from the bazaars’ 19 to 20 kopeks, when the Russian treasury took the coin at 14. A traveler’s fish prices, printed in 1902, have 18.',
		cite: read(
			'Ю. О. Я. (about 1908). Хивинская теньга в связи с недавним прошлым теньгового вопроса, Туркестанский сборник, vol. 464, p. 127',
			'https://archive.org/details/turkestan-collection',
			'не соотвѣтствовалъ дѣйствительной котировкѣ кружка теньги на биржѣ, т. е. на базарахъ (19—20 коп.)'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 5,
		years: [1903, 1913],
		note: 'Derived from the market’s rate, about 20 kopeks (19 to 20½ in one account). Russian treasuries took it at 15. It rose each year to 20 or more from August to November, when cotton was bought, and dipped in January, February and June.',
		cite: masalsky1913('серебряная теньга, стоимостью на наши деньги около 20 коп.')
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 5,
		years: [1914, 1917],
		tier: 'D',
		note: 'Derived from 5 tenga to the ruble, the rate about 1913 and again on the khanate’s notes of 1918. No rate dated in these years was found, and the ruble was falling, so the silver coin may have passed for more.',
		cite: read(
			'Богословская, И. и Голендер, Б. (2009). Хорезмийские шелковые деньги, San’at 2009/4',
			'https://sanat.orexca.com/2009-rus/2009-4-2/bogoslovskaya_golender/',
			'5 таньга приравнивались 1 российскому рублю'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 5,
		years: [1918, 1919],
		// D like the ruble's own (X-RUE), whose collapse it shares (R-007).
		tier: 'D',
		note: 'Derived from the khanate’s own notes, which gave their value in both units: 500 tenga, 100 rubles. This is the paper tenga, not the silver coin. The ruble was collapsing: 20 paper rubles bought a gold one in late 1918, and 523 a year later. The notes began only in the autumn of 1918, while silver tenga were still struck. No market rate for them was found.',
		cite: read(
			'Богословская, И. и Голендер, Б. (2009). Хорезмийские шелковые деньги, San’at 2009/4',
			'https://sanat.orexca.com/2009-rus/2009-4-2/bogoslovskaya_golender/',
			'5 таньга приравнивались 1 российскому рублю'
		)
	},
	{
		id: 'X-UZV',
		to: 'X-RUE',
		ratio: 5,
		years: [1920, 1920],
		// D like the ruble's own, as in 1918–19.
		tier: 'D',
		note: 'Derived from 5 tenga to the ruble, as on the khanate’s copper coins of 1919: 3 rubles, 15 tenga. The issues went on in 1920, in rubles, and the khanate fell in February. The ruble lost most of its value in the year, and no market rate for Khiva’s paper was found. By the rates for other notes in the region, it may have been worth from half to six times this.',
		cite: read(
			'Юровский, Л. Н. (1928). Денежная политика советской власти (1917–1927), p. 173',
			'https://archive.org/details/jurovskijlndenezhnajapolitikasovetskoj8',
			'эти выпуски продолжались в 1920 и 1921 гг.'
		)
	},
	{
		id: 'X-UZQ',
		to: 'XAG',
		ratio: 31.1034768 / ((3.42 * 21) / 150),
		years: [1813, 1813],
		tier: 'D',
		note: 'Derived from 150 tenga to the gold tilla of Bukhara, which was about 21 tenga of 3.42 g there: 0.48 g of silver. This was a copper coin plated with silver. The later silver coin was worth about seven times as much.',
		cite: read(
			'Izzet Ullah, transl. H. H. Wilson (1843). Travels beyond the Himalaya. Journal of the Royal Asiatic Society 7, p. 326',
			'https://archive.org/details/jstor-25207596',
			'A gold tila of Bokhara sells at Kokan for 150 tangas, the coin of the country, which is a copper coin washed or plated with silver'
		)
	},
	{
		id: 'X-UZQ',
		to: 'XAG',
		ratio: 31.1034768 / ((3.42 * 21) / 150),
		years: [1814, 1819],
		tier: 'D',
		note: 'Derived from the rate of 1813, 0.48 g of silver, for the same copper coin plated with silver. In 1820 Umar Khan took a new title and, by a history of 1886, put it on the coin; silver tenga with that title are known. No rate dated in these years was found.',
		cite: read(
			'Izzet Ullah, transl. H. H. Wilson (1843). Travels beyond the Himalaya. Journal of the Royal Asiatic Society 7, p. 326',
			'https://archive.org/details/jstor-25207596',
			'A gold tila of Bokhara sells at Kokan for 150 tangas, the coin of the country, which is a copper coin washed or plated with silver'
		)
	},
	{
		id: 'X-UZQ',
		to: 'XAG',
		ratio: 31.1034768 / 3.35,
		years: [1820, 1828],
		tier: 'D',
		note: 'Derived from 21 tenga to the gold tilla under Umar Khan, which makes the new silver coin worth about 3.35 g of silver; 20 to a tilla in 1830 give the same. By weight it was more, 4.0 to 4.6 g, or about 3.1 g in a collectors’ checklist. No rate dated in these years was found.',
		cite: read(
			'Davidovich, E. A., Rtveladze, E. V. and Moosvi, S. (2003). Monetary systems and prices. In History of Civilizations of Central Asia, vol. V. Paris: UNESCO, p. 449–450',
			'https://web.archive.org/web/20210514160337/https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_V%20silk%20road_monetary%20systems%20and%20prices.pdf',
			'high-quality silver tangas, weighing 4.0–4.6 g'
		)
	},
	{
		id: 'X-UZQ',
		to: 'XAG',
		ratio: 31.1034768 / 3.14,
		years: [1829, 1840],
		tier: 'D',
		note: 'Derived from the 17.4 kopeks of 1841, 3.14 g of silver. In 1829–30 the coin weighed 3.73 g, of unknown fineness, and 20 made a gold tilla of 4.27 g, which allows 3.35 g at most. The khan often changed its size.',
		cite: read(
			'Записки о Коканском ханстве хорунжего Потанина (1830 год), pp. 277–278, in Туркестанский сборник, vol. 384',
			'https://archive.org/details/turkestan-collection',
			'имѣетъ 20 тенегъ'
		)
	},
	{
		id: 'X-UZQ',
		to: 'X-RUE',
		ratio: (21 * 3.5) / 12.82,
		years: [1841, 1841],
		tier: 'C',
		note: 'Derived from 21 tenga to the tilla of 12 rubles 82 kopeks in paper, at 3½ paper rubles to the silver one: 17.4 kopeks.',
		cite: read(
			'Обозрение Кокандского ханства в нынешнем его состоянии, p. 211, in Туркестанский сборник, vol. 374 (1883)',
			'https://archive.org/details/turkestan-collection',
			'На наши ассигнаціи теньга стоитъ 61 копейку съ небольшимъ'
		)
	},
	{
		id: 'X-UZQ',
		to: 'X-RUE',
		ratio: 100 / 19,
		years: [1842, 1849],
		tier: 'D',
		note: 'Derived from 19 kopeks, between the 17.4 of 1841 and the 20 of about 1850. No rate dated in these years was found.',
		cite: read(
			'Обозрение Кокандского ханства в нынешнем его состоянии, p. 211, in Туркестанский сборник, vol. 374 (1883)',
			'https://archive.org/details/turkestan-collection',
			'На наши ассигнаціи теньга стоитъ 61 копейку съ небольшимъ'
		)
	},
	{
		id: 'X-UZQ',
		to: 'X-RUE',
		ratio: 5,
		years: [1850, 1850],
		tier: 'C',
		note: 'Derived from 20 kopeks in silver, at 4 rubles to a tilla of 20 tenga. At times it passed at 21½. The book gives no year for it; its prices end in 1850.',
		cite: read(
			'Небольсин, П. И. (1856). Очерки торговли России с странами Средней Азии, Хивой, Бухарой и Коканом, second part, p. 15',
			'https://archive.org/details/nebolsinpiocherkitorgovlirossiisstran63',
			'она считается равною по временамъ 20, а иногда и 21½ коп. серебр. Въ одной тилля считается 20 тяньга'
		)
	},
	{
		id: 'X-UZQ',
		to: 'X-RUE',
		ratio: 5,
		years: [1851, 1865],
		tier: 'D',
		note: 'Derived from 20 kopeks, the rate both about 1850 and in 1866. No rate dated in these years was found.',
		cite: read(
			'Небольсин, П. И. (1856). Очерки торговли России с странами Средней Азии, Хивой, Бухарой и Коканом, second part, p. 15',
			'https://archive.org/details/nebolsinpiocherkitorgovlirossiisstran63',
			'она считается равною по временамъ 20, а иногда и 21½ коп. серебр. Въ одной тилля считается 20 тяньга'
		)
	},
	{
		id: 'X-UZQ',
		to: 'X-RUE',
		ratio: 5,
		years: [1866, 1868],
		tier: 'C',
		note: 'Derived from a tilla of 20 tenga at 3.80 to 4 rubles: 19 to 20 kopeks.',
		cite: read(
			'Пашино, П. И. (1868). Туркестанский край в 1866 году, p. 155',
			'https://archive.org/details/1866-1868',
			['равняется 20 серебрянымъ', '3 р. 80 к. и 4 руб.']
		)
	},
	{
		id: 'X-UZQ',
		to: 'X-RUE',
		ratio: 5,
		years: [1869, 1876],
		note: 'Derived from 20 kopeks, fixed by Russia’s Ministry of Finance in 1869, at which its treasury took the coin. The silver was worth only 16¾ kopeks.',
		cite: doc(
			'schuyler-turkistan-1',
			'By a decree of the Ministry of Finance in 1869 the value of a tenga was fixed at twenty kopeks'
		)
	},
	// R-119: Asia and Africa.
	{
		id: 'X-INO',
		to: 'INR',
		ratio: 7 / 6,
		years: [1904, 1930],
		tier: 'C',
		note: 'Derived from 7 Hyderabad rupees to 6 Indian, 116⅔ to 100. The Imperial Gazetteer has “between 115 and 116” in 1909, after the new coin of 1904 steadied the rate.',
		cite: doc('igi-hyderabad-1909', 'The rate now stands at between 115 and 116 to')
	},
	{
		id: 'X-INO',
		to: 'INR',
		ratio: 7 / 6,
		years: [1931, 1950],
		tier: 'B',
		note: 'Derived from 7 Hyderabad rupees to 6 Indian, the rate of an official double price in 1931 and the legal one of 1950. The market had 116½ to 116¾ for 100 in July 1949.',
		cite: doc('census-hyderabad-1931', 'Price B.G. Rs. 6 or O.S. Rs. 7')
	},
	{
		id: 'X-INO',
		to: 'INR',
		ratio: 7 / 6,
		years: [1951, 1959],
		tier: 'C',
		note: 'Derived from the legal rate of 1950, 7 Hyderabad rupees to 6 Indian, at which the old money passed and was called in.',
		cite: wiki('Hyderabadi rupee', [
			'with the relationship of 7 Hyderabadi rupees = 6 Indian rupees being used',
			'not demonetised until 1959'
		])
	},
	{
		id: 'X-KRJ',
		to: 'JPY',
		ratio: 5,
		years: [1894, 1896],
		tier: 'C',
		note: 'Derived from the coinage law of August 1894: 5 yang to the silver yen. The Statesman’s Year-Book of 1896 has the same, about 500 cash to the yen.',
		cite: daiIchi1909(6, '1 yang to the 20 sen silver piece, and 5 yang to the 1 yen silver')
	},
	{
		id: 'X-KRJ',
		to: 'JPY',
		ratio: (203.5 * 5) / 100,
		years: [1905, 1905],
		tier: 'C',
		note: 'Derived from January 1905: 203 or 204 “won” of nickel coin, of 5 yang each, to 100 yen. Nickel fell to 250 in June and was back at 203 in August. The old copper cash was worth about twice as much: 1.8 to 2 rin each.',
		cite: daiIchi1909(107, 'could purchase no more than 203 or 204 won of the nickel coin')
	},
	{
		id: 'X-KRW',
		to: 'JPY',
		ratio: 1,
		years: [1905, 1910],
		note: 'Derived from a fixed rate. One won was one Japanese yen.',
		cite: wiki('Korean Empire won', 'The won was equivalent to the Japanese yen')
	},
	{
		id: 'X-TZS',
		to: 'INR',
		ratio: 1 / 2.125,
		years: [1882, 1907],
		tier: 'C',
		note: 'Derived from a fixed value: 2 rupees 2 annas to the dollar (ryal), as the Statesman’s Year-Book has it in 1896.',
		cite: doc('syb-1896', 'The dollar has a fixed value of 2 rupees 2 annas')
	},
	{
		id: 'X-TZZ',
		to: 'INR',
		ratio: 1,
		years: [1908, 1935],
		note: 'Derived from a fixed rate. One Zanzibar rupee was one Indian rupee, which was legal tender there without limit (Blue Book 1919).',
		cite: wiki('Zanzibari rupee', 'The Zanzibari rupee remained equal to the Indian rupee')
	},
	{
		id: 'X-KER',
		to: 'INR',
		ratio: 1,
		years: [1906, 1919],
		note: 'Derived from a fixed rate. An order of 1905 made the silver rupee of British India the standard coin of East Africa and Uganda.',
		cite: book('east-africa-currency-1905', 22, [
			'The silver rupee of British India, of the standard weight',
			'shall be the standard coin of the Protectorates'
		])
	},
	{
		id: 'X-KER',
		to: 'INR',
		ratio: 1,
		years: [1920, 1920],
		tier: 'C',
		note: 'Taken at par with the Indian rupee, on which it was based. In March 1920 it was fixed at about 2s 4d, before the florin replaced it at 2s.',
		cite: doc(
			'syb-1913',
			'The currency is based on the Indian rupee, and consists of silver rupees'
		)
	},
	{
		id: 'X-XTB',
		to: 'INR',
		ratio: 3,
		years: [1906, 1908],
		tier: 'C',
		note: 'Derived from 3 tangkas to the Indian rupee, in 1906. It was 3½ by 1909.',
		cite: doc('walsh-1906', 'three of them exchange for an Indian rupee')
	},
	// The srang by the rate it was called in at (R-166). For 1909–37, by the tangka, see R174_PEGS.
	{
		id: 'X-XTS',
		to: 'CNY',
		ratio: 50,
		years: [1959, 1959],
		tier: 'C',
		note: 'The rate at which China’s authorities called in the notes, from 10 August 1959.',
		cite: wiki('Tibetan srang', 'at a rate of 50 paper srang per yuan')
	},
	{
		id: 'SAR',
		to: 'GBP',
		ratio: 10,
		years: [1928, 1928],
		tier: 'C',
		note: 'Derived from the par of 1928: 10 riyals to the gold pound. It was not a market rate: the coin’s silver was worth about half as much.',
		cite: doc('syb-1934', 'Ten Riyals = £1 (gold) at par')
	},
	// 1929–42 and 1944–51 are in sources/gap-years-r174.ts.
	{
		id: 'SAR',
		to: 'USD',
		ratio: 1 / 0.3,
		years: [1943, 1943],
		note: 'Derived from the price the United States and Britain agreed on for riyals: 30 US cents each.',
		cite: doc(
			'frus-1943-v4-983',
			'Payment for the riyals would be made at the rate of 30 U.S. cents per riyal'
		)
	},
	// R-120: Danzig's gulden was a twenty-fifth of a pound by law; the League's yearly rates start in 1928.
	{
		id: 'X-PLD',
		to: 'GBP',
		ratio: 25,
		years: [1925, 1927],
		tier: 'C',
		note: 'Danzig held the gulden at 25 to the pound sterling.',
		cite: doc('liganda-pldz', 'Fixed British Pound at 1 : 25')
	},
	// R-011: the same for exporters all year; the basic rate of 14.40 ended on 6 October.
	{
		id: 'ATS',
		to: 'USD',
		ratio: 21.36,
		years: [1950, 1950],
		tier: 'C',
		note: 'The rate for exports and most imports: 40% at 14.40 schillings and 60% at 26.00. Essential imports paid 14.40 until October, and tourists got 26.00.',
		cite: book('bis-ar-1950', 157, [
			'exporters of merchandise receive an effective rate of Sch. 21.36 = $1',
			'the premium rate of Sch. 26 = $1 is applied'
		])
	},
	// R-013: the remaining Asian gaps (OTHER-ASIA-REPORT.md there has each source and its checks).
	{
		id: 'X-ICP',
		to: 'USD',
		ratio: 1.93,
		years: [1923, 1923],
		tier: 'A',
		note: 'The average price in piastres of sight drafts on New York, sold by the Banque de l’Indochine in Saigon.',
		cite: book('asi-1923-29', 206, [
			'Valeur du dollar-or en piastres (moyenne par mois) de 1923',
			'1,93 1,92 1,77 1,84 1,99'
		])
	},
	{
		id: 'X-ICP',
		to: 'USD',
		ratio: 1.92,
		years: [1924, 1924],
		tier: 'A',
		note: 'The average price in piastres of sight drafts on New York, sold by the Banque de l’Indochine in Saigon.',
		cite: book('asi-1923-29', 206, [
			'Valeur du dollar-or en piastres (moyenne par mois) de 1923',
			'1,93 1,92 1,77 1,84 1,99'
		])
	},
	{
		id: 'X-ICP',
		to: 'USD',
		ratio: 1.77,
		years: [1925, 1925],
		tier: 'A',
		note: 'The average price in piastres of sight drafts on New York, sold by the Banque de l’Indochine in Saigon.',
		cite: book('asi-1923-29', 206, [
			'Valeur du dollar-or en piastres (moyenne par mois) de 1923',
			'1,93 1,92 1,77 1,84 1,99'
		])
	},
	{
		id: 'X-ICP',
		to: 'USD',
		ratio: 1.84,
		years: [1926, 1926],
		tier: 'A',
		note: 'The average price in piastres of sight drafts on New York, sold by the Banque de l’Indochine in Saigon.',
		cite: book('asi-1923-29', 206, [
			'Valeur du dollar-or en piastres (moyenne par mois) de 1923',
			'1,93 1,92 1,77 1,84 1,99'
		])
	},
	{
		id: 'X-ICP',
		to: 'USD',
		ratio: 1.99,
		years: [1927, 1927],
		tier: 'A',
		note: 'The average price in piastres of sight drafts on New York, sold by the Banque de l’Indochine in Saigon.',
		cite: book('asi-1923-29', 206, [
			'Valeur du dollar-or en piastres (moyenne par mois) de 1923',
			'1,93 1,92 1,77 1,84 1,99'
		])
	},
	{
		id: 'X-ICP',
		to: 'USD',
		ratio: 2.01,
		years: [1928, 1928],
		tier: 'A',
		note: 'The average price in piastres of sight drafts on New York, sold by the Banque de l’Indochine in Saigon.',
		cite: book('asi-1923-29', 206, [
			'Valeur du dollar-or en piastres (moyenne par mois) de 1923',
			'1,93 1,92 1,77 1,84 1,99'
		])
	},
	{
		id: 'X-ICP',
		to: 'USD',
		ratio: 2.22,
		years: [1929, 1929],
		tier: 'A',
		note: 'The average price in piastres of sight drafts on New York, sold by the Banque de l’Indochine in Saigon.',
		cite: book('asi-1923-29', 206, [
			'Valeur du dollar-or en piastres (moyenne par mois) de 1923',
			'1,93 1,92 1,77 1,84 1,99'
		])
	},
	{
		id: 'X-ICP',
		to: 'USD',
		ratio: 2.56,
		years: [1930, 1930],
		tier: 'A',
		note: 'The average price in piastres of sight drafts on New York, sold by the Banque de l’Indochine in Saigon.',
		cite: book('asi-1923-29', 206, [
			'Valeur du dollar-or en piastres (moyenne par mois) de 1923',
			'1,93 1,92 1,77 1,84 1,99'
		])
	},
	{
		id: 'X-ICP',
		to: 'USD',
		ratio: 5.18 / 3.25,
		years: [1917, 1917],
		tier: 'B',
		note: 'Derived from the official rate. The colony’s yearbook gives the piastre in gold francs (3.25), reckoned at 5.18 to the gold dollar.',
		cite: book('asi-1913-22', 155, 'francs-or, (1) moyenne par mois, de 1913 a 1922')
	},
	{
		id: 'X-ICP',
		to: 'USD',
		ratio: 5.18 / 3.92,
		years: [1918, 1918],
		tier: 'B',
		note: 'Derived from the official rate. The colony’s yearbook gives the piastre in gold francs (3.92), reckoned at 5.18 to the gold dollar.',
		cite: book('asi-1913-22', 155, 'francs-or, (1) moyenne par mois, de 1913 a 1922')
	},
	{
		id: 'X-ICP',
		to: 'USD',
		ratio: 5.18 / 4.58,
		years: [1919, 1919],
		tier: 'B',
		note: 'Derived from the official rate. The colony’s yearbook gives the piastre in gold francs (4.58), reckoned at 5.18 to the gold dollar.',
		cite: book('asi-1913-22', 155, 'francs-or, (1) moyenne par mois, de 1913 a 1922')
	},
	{
		id: 'X-ICP',
		to: 'USD',
		ratio: 5.18 / 4.19,
		years: [1920, 1920],
		tier: 'B',
		note: 'Derived from the official rate. The colony’s yearbook gives the piastre in gold francs (4.19), reckoned at 5.18 to the gold dollar.',
		cite: book('asi-1913-22', 155, 'francs-or, (1) moyenne par mois, de 1913 a 1922')
	},
	{
		id: 'X-ICP',
		to: 'USD',
		ratio: 5.18 / 2.64,
		years: [1921, 1921],
		tier: 'B',
		note: 'Derived from the official rate. The colony’s yearbook gives the piastre in gold francs (2.64), reckoned at 5.18 to the gold dollar.',
		cite: book('asi-1913-22', 155, 'francs-or, (1) moyenne par mois, de 1913 a 1922')
	},
	{
		id: 'X-ICP',
		to: 'USD',
		ratio: 5.18 / 2.82,
		years: [1922, 1922],
		tier: 'B',
		note: 'Derived from the official rate. The colony’s yearbook gives the piastre in gold francs (2.82), reckoned at 5.18 to the gold dollar.',
		cite: book('asi-1913-22', 155, 'francs-or, (1) moyenne par mois, de 1913 a 1922')
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: 1.28,
		years: [1932, 1932],
		tier: 'C',
		note: 'Derived from the market rate against the Indian rupee, an annual average among money changers.',
		cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1932 1.28'])
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: 1.29,
		years: [1933, 1933],
		tier: 'C',
		note: 'Derived from the market rate against the Indian rupee, an annual average among money changers.',
		cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1933 1.29'])
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: 1.31,
		years: [1934, 1934],
		tier: 'C',
		note: 'Derived from the market rate against the Indian rupee, an annual average among money changers.',
		cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1934 1.31'])
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: 1.44,
		years: [1937, 1937],
		tier: 'C',
		note: 'Derived from the market rate against the Indian rupee, an annual average among money changers.',
		cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1937 1.44'])
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: 1.44,
		years: [1938, 1938],
		tier: 'C',
		note: 'Derived from the market rate against the Indian rupee, an annual average among money changers.',
		cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1938 1.44'])
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: 1.48,
		years: [1939, 1939],
		tier: 'C',
		note: 'Derived from the market rate against the Indian rupee, an annual average among money changers.',
		cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1939 1.48'])
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: 1.28,
		years: [1941, 1941],
		tier: 'C',
		note: 'Derived from the market rate against the Indian rupee, an annual average among money changers.',
		cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1941 1.28'])
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: 1.24,
		years: [1942, 1942],
		tier: 'C',
		note: 'Derived from the market rate against the Indian rupee, an annual average among money changers.',
		cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1942 1.24'])
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: 0.96,
		years: [1943, 1943],
		tier: 'C',
		note: 'Derived from the market rate against the Indian rupee, an annual average among money changers.',
		cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1943 0.96'])
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: 0.91,
		years: [1944, 1944],
		tier: 'C',
		note: 'Derived from the market rate against the Indian rupee, an annual average among money changers.',
		cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1944 0.91'])
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: 0.83,
		years: [1945, 1945],
		tier: 'C',
		note: 'Derived from the market rate against the Indian rupee, an annual average among money changers.',
		cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1945 0.83'])
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: 0.71,
		years: [1946, 1946],
		tier: 'C',
		note: 'Derived from the market rate against the Indian rupee, an annual average among money changers.',
		cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1946 0.71'])
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: 0.84,
		years: [1947, 1947],
		tier: 'C',
		note: 'Derived from the market rate against the Indian rupee, an annual average among money changers.',
		cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1947 0.84'])
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: 1.03,
		years: [1948, 1948],
		tier: 'C',
		note: 'Derived from the market rate against the Indian rupee, an annual average among money changers.',
		cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1948 1.03'])
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: 1.04,
		years: [1949, 1949],
		tier: 'C',
		note: 'Derived from the market rate against the Indian rupee, an annual average among money changers.',
		cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1949 1.04'])
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: 1.04,
		years: [1950, 1950],
		tier: 'C',
		note: 'Derived from the market rate against the Indian rupee, an annual average among money changers.',
		cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1950 1.04'])
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: 1.09,
		years: [1951, 1951],
		tier: 'C',
		note: 'Derived from the market rate against the Indian rupee, an annual average among money changers. From 1952 the rates are official.',
		cite: book('nrb-wp-3', 12, ['Data are obtained from Pant (1964) for 1926 - 1959.', '1951 1.09'])
	},
	{
		id: 'AFA',
		to: 'INR',
		ratio: 4,
		years: [1935, 1935],
		tier: 'C',
		note: 'Derived from a fixed rate. In 1935 the Bank-e-Millie fixed the afghani at 4 to the Indian rupee, beside a free market in Kabul.',
		cite: wiki('Afghan afghani', [
			'Bank-e-Millie agreed to exchange afghani at Afs. 4 against 1 Indian rupee in 1935.',
			'such a preferential official fixed exchange rate continued to be practiced.'
		])
	},
	{
		id: 'AFA',
		to: 'INR',
		ratio: 4,
		years: [1936, 1946],
		tier: 'C',
		note: 'Derived from a fixed rate: the official rate of 4 to the Indian rupee, carried forward. A free market in Kabul differed.',
		cite: wiki('Afghan afghani', [
			'Bank-e-Millie agreed to exchange afghani at Afs. 4 against 1 Indian rupee in 1935.',
			'such a preferential official fixed exchange rate continued to be practiced.'
		])
	},
	{
		id: 'AFA',
		to: 'INR',
		ratio: 4,
		years: [1947, 1948],
		tier: 'D',
		note: 'Derived from a fixed rate: the official rate of 4 to the Indian rupee of 1935, carried forward. By 1949 the official rate was 14.00 to the US dollar, about 6% more than this gives.',
		cite: wiki('Afghan afghani', [
			'Bank-e-Millie agreed to exchange afghani at Afs. 4 against 1 Indian rupee in 1935.',
			'such a preferential official fixed exchange rate continued to be practiced.'
		])
	},
	{
		id: 'AFA',
		to: 'USD',
		ratio: (291 * 14 + 74 * 16.8) / 365,
		years: [1949, 1949],
		tier: 'C',
		note: 'The official buying rate: 14.00 to the US dollar, and 16.80 from 19 October. The year’s average weighted by days (derived). A free market in Kabul differed.',
		cite: book('imf-ar-1950', 88, ['AFGHANISTAN', 'Afghani 5.952 7.143'])
	},
	{
		id: 'AFA',
		to: 'USD',
		ratio: 16.8,
		years: [1950, 1952],
		tier: 'C',
		note: 'The official buying rate, 16.80 to the US dollar from 19 October 1949, carried forward: the IMF has the same rate in 1955. On Kabul’s free market a dollar cost more than twice as much, 36.50, in January 1953.',
		cite: book('imf-ar-1950', 88, ['AFGHANISTAN', 'Afghani 5.952 7.143'])
	},
	// R-174 (2027-01-01): the Indies guilder's own peg to the pound, before and after the occupation.
	{
		id: 'X-NIG',
		to: 'GBP',
		ratio: 7.6,
		years: [1941, 1941],
		tier: 'C',
		note: 'Pegged to the pound from May 1940 at 7.58 to 7.62, taken at the middle. It held until the Japanese invasion early in 1942.',
		cite: book('bis-ar-1941', 40, [
			'the guilder of the Dutch East Indies was pegged to sterling at the rate of',
			'7.58-7.62 = £1, and this rate has been maintained ever since'
		])
	},
	{
		id: 'X-NIG',
		to: 'GBP',
		ratio: 7.6,
		years: [1945, 1945],
		tier: 'C',
		note: 'The pre-war rate, 7.60 to the pound, set again in September 1945 when the guilder came back. It was thought too high. Japanese notes still circulated in Java and were worth far less.',
		cite: read(
			'Bank for International Settlements, 15th Annual Report, 1945, pp. 95–96',
			'https://www.bis.org/publications/annual-report-1945.pdf',
			[
				'The exchange value of the last-mentioned currency was fixed in the Anglo-Dutch monetary agreement (of September 1945) at the old rate of Fl. 7.60 = £1',
				'the Dutch East Indian guilder was given too high an exchange value'
			]
		)
	},
	{
		id: 'X-NIG',
		to: 'NLG',
		ratio: 1,
		years: [1946, 1949],
		tier: 'C',
		note: 'At par with the Netherlands guilder, in the areas under Dutch control. The Republic of Indonesia had its own rupiah, which was worth far less.',
		cite: book(
			'imf-ar-1950',
			53,
			'the official exchange rate of that area had been kept at par with'
		)
	},
	{
		id: 'MOP',
		to: 'PTE',
		ratio: 1 / 5,
		years: [1950, 1966],
		tier: 'C',
		note: 'Derived from a fixed rate. The pataca was 5 Portuguese escudos from September 1949 to 1967.',
		cite: read(
			'Wikipedia, “Macanese pataca”, the table of its pegs',
			'https://en.wikipedia.org/wiki/Macanese_pataca',
			'1949 5 Portuguese escudos 1967 4.75 Portuguese escudos'
		)
	},
	{
		id: 'X-SVP',
		to: 'USD',
		ratio: 60,
		years: [1962, 1965],
		tier: 'C',
		note: 'What nearly all trade was done at from 1 January 1962: the official 35 with five sevenths on top, as a tax on buyers of dollars and a premium for sellers. A limited free market gave 73.50.',
		cite: PIASTRE_1962
	},
	{
		id: 'X-SVP',
		to: 'USD',
		ratio: (168 * 60 + 197 * 118) / 365,
		years: [1966, 1966],
		tier: 'C',
		note: '60 to the dollar to mid-June, then 118: the official rate of 80 plus a surtax of 38. The year’s average weighted by days (derived).',
		cite: book('frb-ifdp-9', 5, ['thus establishing an actual exchange rate of VN$118 per U.S.$1'])
	},
	{
		id: 'X-SVP',
		to: 'USD',
		ratio: 275,
		years: [1971, 1971],
		tier: 'D',
		note: 'The rate for imports paid with American aid, from October 1970. The official parity stayed at 118, for government transfers only, and the black market gave 350 to 435.',
		cite: book(
			'frb-ifdp-9',
			10,
			'continues to be the official parity rate, but it applies only to governmental transfers and student expenditures'
		)
	},
	{
		id: 'X-SVP',
		to: 'USD',
		ratio: (410 + 465) / 2,
		years: [1972, 1972],
		tier: 'D',
		note: 'The middle of the rates at the start and end of the year, about 410 and 465 (derived). The first is the financial rate of December 1971 (Federal Reserve, IFDP 9, p. 11), the second the BIS’s.',
		cite: read(
			'Bank for International Settlements, US dollar exchange rates (WS_XRU), Viet Nam, end of period',
			'https://data.bis.org/topics/XRU',
			'1972 0.115669'
		)
	},
	{
		id: 'X-SVP',
		to: 'USD',
		ratio: (465 + 550) / 2,
		years: [1973, 1973],
		tier: 'D',
		note: 'The middle of the rates at the start and end of the year, about 465 and 550 (derived). Both from the BIS’s year-end figures.',
		cite: read(
			'Bank for International Settlements, US dollar exchange rates (WS_XRU), Viet Nam, end of period',
			'https://data.bis.org/topics/XRU',
			'1973 0.136812'
		)
	},
	{
		id: 'X-SVP',
		to: 'USD',
		ratio: (550 + 685) / 2,
		years: [1974, 1974],
		tier: 'D',
		note: 'The middle of the rates at the start and end of the year, about 550 and 685 (derived). Both from the BIS’s year-end figures.',
		cite: read(
			'Bank for International Settlements, US dollar exchange rates (WS_XRU), Viet Nam, end of period',
			'https://data.bis.org/topics/XRU',
			'1974 0.170394'
		)
	},
	{
		id: 'X-SVP',
		to: 'USD',
		ratio: 755,
		years: [1975, 1975],
		tier: 'C',
		note: 'The rate in the IMF’s table for 30 June 1975, the last before the currency was replaced that September.',
		cite: book('imf-ar-1975', 70, '755.00')
	},
	{
		id: 'X-VNL',
		to: 'USD',
		ratio: 1.85,
		years: [1976, 1976],
		tier: 'C',
		note: 'The official rate on 30 June 1976.',
		cite: book('imf-ar-1976', 72, 'South Viet-Nam dong 1.85')
	},
	{
		id: 'VNN',
		to: 'USD',
		ratio: 2.17,
		years: [1978, 1978],
		tier: 'C',
		note: 'The official rate at the new dong’s introduction on 3 May 1978.',
		cite: book('imf-areaer-1981', 446, 'equivalent to D 2.17 = US$1')
	},
	{
		id: 'VNN',
		to: 'USD',
		ratio: 2.023,
		years: [1979, 1979],
		tier: 'D',
		note: 'The middle of the BIS’s year-end figures for 1978 and 1979, 2.034 and 2.012 once put in the dong of the time (derived).',
		cite: read(
			'Bank for International Settlements, US dollar exchange rates (WS_XRU), Viet Nam, end of period',
			'https://data.bis.org/topics/XRU',
			'1979 0.25148'
		)
	},
	{
		id: 'VNN',
		to: 'USD',
		ratio: (309 * 2.012 + 57 * 2.379) / 366,
		years: [1980, 1980],
		tier: 'C',
		note: '2.012 to the dollar, the BIS’s figure for the end of 1979, to the change of 5 November, then 2.379. The year’s average weighted by days (derived).',
		cite: book(
			'imf-areaer-1981',
			446,
			'On November 5, 1980 the middle rate for the U.S. dollar was set at D 2.379 = US$1'
		)
	},
	{
		id: 'VNN',
		to: 'USD',
		ratio: ((186 * (2.379 + 2.8)) / 2 + 179 * 9.045) / 365,
		years: [1981, 1981],
		tier: 'C',
		note: 'The middle rate rose from 2.38 to 2.8 to the dollar by July, and was set at 9.045 on 6 July. The year’s average weighted by days (derived).',
		cite: book(
			'imf-areaer-1982',
			470,
			'was accordingly changed from D 2.8 per US$1 to D 9.045 per US$1'
		)
	},
	{
		id: 'VNN',
		to: 'USD',
		ratio: (9.045 + 9.66) / 2,
		years: [1982, 1982],
		tier: 'C',
		note: 'The middle of the rate set in July 1981, 9.045, and that of 31 December 1982, 9.660 (derived).',
		cite: book(
			'imf-areaer-1983',
			498,
			'On December 31, 1982 the middle rate for the U.S. dollar was D 9.660 = US$1'
		)
	},
	{
		id: 'MNT',
		to: 'USD',
		ratio: 5.3 / 1.314,
		years: [1943, 1949],
		tier: 'D',
		note: 'Derived from a stated rate: 1.314 Soviet roubles to the tögrög, with the rouble at 5.30 to the US dollar. The CIA’s handbook of 1956 gives the same result, US$0.248.',
		cite: book('cia-mongolia-1956', 2, 'One tugrik to 1.314 rubles')
	},
	{
		id: 'MNT',
		to: 'USD',
		ratio: 4,
		years: [1950, 1954],
		tier: 'C',
		note: 'The rate of 1955, carried back to the rouble’s change of 28 February 1950. The CIA’s handbook of 1956 counts the budget of 1952 at about the same.',
		cite: book('imf-ar-1950', 89, ['Feb 28 1950 Ruble 0.250 0.189 4.000 5.300'])
	},
	// R-107: 1974 over the whole year. 151 days at 375, 109 at 418, 13 at 1,100, 31 at 1,280, 30 at 1,475, 31 at 1,650.
	// R-111: 1985's and 2003's averages cover only part of the year (FX_EXCLUDE).
	{
		id: 'VNN',
		to: 'USD',
		ratio: 12.06,
		years: [1985, 1985],
		tier: 'C',
		note: 'The official rate when the new dong replaced it, on 14 September 1985; it was 10.28 in 1984. The dong couldn’t be freely exchanged: remittances got 150 from May.',
		cite: book('imf-areaer-1986', 542, 'as against a rate of D 12.06 = US$1 for the old dong')
	},
	{
		id: 'VND',
		to: 'USD',
		ratio: 15,
		years: [1985, 1985],
		tier: 'C',
		note: 'The official rate from 15 September, the day after the new dong’s introduction, to the end of the year. The dong couldn’t be freely exchanged: remittances got 150.',
		cite: book(
			'imf-areaer-1986',
			541,
			'the official exchange rate of the new dong in terms of the U.S. dollar was D 15 = US$1'
		)
	},
	{
		id: 'IQD',
		to: 'USD',
		ratio: 1936,
		years: [2003, 2003],
		tier: 'B',
		note: 'The market rate’s average over the year, from the Central Bank of Iraq. It ran from 2,354 in February to April to 1,211 in May, after the invasion.',
		cite: book('cbi-bulletin-2003', 35, 'Av.of 2003')
	},
	{
		id: 'X-KHL',
		to: 'USD',
		ratio: 689.2,
		years: [1974, 1974],
		tier: 'C',
		note: 'Derived: an average weighted by days. The official rate was 375, then 418 from June. From 18 September the riel had a market rate: 1,100, then the US Treasury’s 1,280 for October, 1,475 for November and 1,650 for December.',
		cite: book('us-treasury-rates-1974', 19, [
			'for November and December transactions',
			'Khmer Republic - Cambodian riels 1,475.'
		])
	},
	{
		id: 'X-KHL',
		to: 'USD',
		ratio: 1675,
		years: [1975, 1975],
		tier: 'D',
		note: 'The last market rate in the IMF’s table for 30 June 1975. The Khmer Rouge government abolished money that spring; there is no rate until the new riel of 1980.',
		cite: book('imf-ar-1975', 69, '1,675.00')
	},
	// R-024: the occupation złoty's official rate.
	{
		id: 'X-PLG',
		to: 'X-DER',
		ratio: 2,
		years: [1940, 1944],
		tier: 'C',
		note: `The official rate fixed by the occupation, 2 złoty to the Reichsmark. On the black market, where dealers risked prison, a dollar cost 30 to 200 złoty in 1940 and 75 to 165 in 1943. ${citeText(book('hanke-gg-2020', 124, 'Exchange of certain currencies on the black market in the General'))}`,
		cite: wiki('Polish złoty', 'The fixed exchange rate was 2 złoty per 1 Reichsmark.')
	},
	// R-095: the Croatian kuna at its official rate (the user's choice, 2026-12-16).
	{
		id: 'X-HRN',
		to: 'X-DER',
		ratio: 20,
		years: [1941, 1944],
		tier: 'C',
		note: `The official rate, 20 kunas to the Reichsmark, as Lemkin (1944) also gives it. A second, “state-stimulated” rate fell from 25 kunas at the end of 1941 to 37.50 (1942), 40 (1943), 80 (1944) and 120 on 6 May 1945. ${citeText(lemkin(52, '1 Reichsmark = 20.0 Croatian kuna'))}`,
		cite: wiki(
			'Independent State of Croatia kuna',
			'fixed to the Reichsmark with dual exchange rates, one fixed at 20 kuna = 1 RM'
		)
	},
	// R-095: the Serbian dinar at the occupation's rate (the user's choice, 2026-12-16).
	{
		id: 'X-RSO',
		to: 'X-DER',
		ratio: 20,
		years: [1941, 1944],
		tier: 'B',
		note: `The occupation’s rate, 20 dinars to the Reichsmark (0.05 Reichsmark to the dinar, April 1941; “in Serbia, the old parity remains in force”, the League of Nations, 1942), fixed by the German army’s proclamation to occupied Yugoslavia for the Yugoslav dinar, which the Serbian dinar replaced at par. (Wikipedia’s 250 dinars to the Reichsmark has no source.) ${citeText(lemkin(592, 'The rate of exchange is 100 dinars to 5 Reichsmarks.'))}`,
		cite: book('lon-yearbook-1941-42', 186, [
			'Yugoslavia: the Croat',
			'in Serbia, the old parity remains in force'
		])
	},
	// R-095: the karbovanets of the Reichskommissariat Ukraine at the occupation's rate.
	{
		id: 'X-UAO',
		to: 'X-DER',
		ratio: 10,
		years: [1942, 1944],
		tier: 'C',
		note: `The occupation’s rate, 10 karbovanets to the Reichsmark: the League of Nations gives the rouble in the occupied Soviet Union at 0.10 Reichsmark from June 1941, and the karbovanets at par with the rouble. What it bought fell faster: by the spring of 1944 it was nearly worthless, and from May 1944 it was widely refused (German Wikipedia, “Karbowanez”). ${citeText(book('lon-yearbook-1941-42', 186, 'Rouble = RM 0.10 (0.47)'))}`,
		cite: book(
			'lon-yearbook-1941-42',
			187,
			'in Ukraine, the Karbovanetz is equivalent to the rouble'
		)
	},
	// R-095: the yuans of Japan's client governments in China, at the rates the League gives (the
	// user's choice, 2026-12-16). The yen has no rates for 1942–1945, so these stop in 1941 for now.
	{
		id: 'X-CNM',
		to: 'JPY',
		ratio: 1,
		years: [1936, 1945],
		tier: 'B',
		note: 'Manchukuo’s yuan, taken off silver in October 1934, was tied to the Japanese yen at 1 yuan = 1 yen in September 1935.',
		cite: book('lon-yearbook-1941-42', 186, 'Manchuria yuan = Yen 1')
	},
	{
		id: 'X-CNF',
		to: 'JPY',
		ratio: 1,
		years: [1938, 1945],
		tier: 'B',
		note: 'The Federal Reserve Bank of China’s yuan, issued in Peking and Tientsin from March 1938, at par with the Japanese yen.',
		cite: book('lon-yearbook-1941-42', 186, 'Tientsin yuan = Yen 1')
	},
	{
		id: 'X-CNJ',
		to: 'JPY',
		ratio: 1,
		years: [1938, 1945],
		tier: 'B',
		note: 'The Mengjiang Bank’s yuan, issued in Kalgan from December 1937, at par with the Japanese yen from October 1938.',
		cite: book('lon-yearbook-1942-44', 202, 'Meng Chiang Yuan')
	},
	{
		id: 'X-CNN',
		to: 'JPY',
		ratio: 4,
		years: [1941, 1941],
		tier: 'C',
		note: 'The Central Reserve Bank’s yuan, issued in Nanking from January 1941, at 0.25 military yen from March 1941, and one Chinese (Chungking) yuan in December 1941; 0.20 military yen from March 1942 and 0.18 from May 1942 (the League of Nations, 1942/44, p. 202). The yen has no rate from then.',
		cite: book('lon-yearbook-1941-42', 186, ['Nanking yuan = Yen 0.25', 'Chungking yuan 1'])
	},
	// R-095: the two korunas that followed Czechoslovakia's, at their official rates.
	{
		id: 'X-CZB',
		to: 'X-DER',
		ratio: 10,
		years: [1939, 1940],
		tier: 'C',
		note: 'The occupation’s rate, 10 korunas to the Reichsmark.',
		cite: wiki(
			'Bohemian and Moravian koruna',
			'It was pegged to the Reichsmark at a rate of 1 Reichsmark = 10 koruna'
		)
	},
	{
		id: 'X-CZB',
		to: 'X-DER',
		ratio: 10,
		years: [1941, 1944],
		tier: 'C',
		note: 'The occupation’s rate, 10 korunas to the Reichsmark, at which the National Bank of Bohemia and Moravia valued its gold from 1 October 1940 (League of Nations).',
		cite: book(
			'lon-money-banking-1945',
			107,
			'since October 1st, 1940, at the rate of 1 crown = RM 0.10'
		)
	},
	// R-125: 11.62 from the start, by the Slovak central bank's history; Wikipedia's 10 until October
	// 1940 was only considered in Berlin. What changed on 1 October 1940 was the Protectorate's koruna,
	// from 1 to 1.162 Slovak ones (BIS 1941, p. 30).
	{
		id: 'X-SKS',
		to: 'X-DER',
		ratio: 11.62,
		years: [1939, 1944],
		tier: 'C',
		note: 'The official clearing rate, 11.62 korunas to the Reichsmark. It overvalued the mark: in Slovakia’s own prices a Reichsmark was worth far fewer korunas.',
		cite: book('nbs-central-banking-2013', 121, [
			'in the rate of 1 RM:11.62 Ks',
			'the overvalued clearing rate of the mark'
		])
	},
	// Older currencies (older-currencies.ts).
	...(
		[
			[
				'X-GBP-AU',
				1825,
				1909,
				'Australian pound',
				'A variety of pegs to sterling applied until December 1931'
			],
			[
				'X-GBP-NZ',
				1840,
				1932,
				'New Zealand pound',
				'Prior to this, New Zealand used the pound sterling since the Treaty of Waitangi in 1840.'
			],
			[
				'X-GBP-ZA',
				1825,
				1909,
				'South African pound',
				'sterling and its associated coinage became the currency of every British territory in Southern Africa'
			]
		] as const
	).map(([id, from, to, article, quote]) => ({
		id,
		to: 'GBP',
		ratio: 1,
		years: [from, to] as [number, number],
		note: 'The same pound as Britain’s. Banks charged a few percent to send money there or back.',
		cite: wiki(article, quote)
	})),
	// R-030 (the user's choice, 2026-12-13): Cuba's peso by its gold, 1.369 g fine, while its notes
	// held their value. Footnote 32 gives the peso as 1.52160681 g at 900 (though it calls the coin
	// silver); footnote 31's centén, 25 pesetas (7.258 g fine) and 5.30 pesos, gives the same.
	// Derived: the sovereign's 7.32238 g ÷ 1.36945 g. Clio's Cuba of 1849–83 mixes units (R-030).
	{
		id: 'CUP',
		to: 'GBP',
		ratio: (7.988052 * 11) / 12 / (1.52160681 * 0.9),
		years: [1859, 1871],
		tier: 'C',
		note: 'The peso by its gold, 1.369 g, against the pound’s 7.322 g: about 5.35 pesos to the pound. The Banco Español de La Habana’s notes held their value until 1872.',
		cite: book(
			'roldan-2004',
			24,
			'El peso fuerte, con 1.52160681 gramos de peso y ley de 900 milésimas, era la unidad monetaria.'
		)
	},
	// R-030 (the user's choice, 2026-12-14): from 1872 to 1892 the peso is the Banco Español's
	// notes, legal tender from 1872, at the gold parity above times what a gold peso cost in them
	// (sources/cuba-notes.ts; derived).
	...CUBA_NOTE_YEARS.map(({ year, note, cite, notes }) => ({
		id: 'CUP',
		to: 'GBP',
		ratio: ((7.988052 * 11) / 12 / (1.52160681 * 0.9)) * notes,
		years: [year, year] as [number, number],
		tier: 'C' as const,
		note,
		cite
	})),
	// R-030: 1893–95, after the war notes were withdrawn at the end of 1892, the peso was coin, so by its
	// gold again, as for 1859–71. In 1896–98 the war's notes (gold, then silver) fell by 20–50% within months
	// (Roldán pp. 173–177), but trade reckoned in gold pesos, so those years keep the gold peso, D.
	{
		id: 'CUP',
		to: 'GBP',
		ratio: (7.988052 * 11) / 12 / (1.52160681 * 0.9),
		years: [1893, 1895],
		tier: 'C',
		note: 'The peso by its gold, about 5.35 to the pound, once the war notes had been withdrawn at the end of 1892. Silver coin passed at a discount, on average 95% of gold in 1894 (Roldán, p. 182).',
		cite: book(
			'roldan-2004',
			24,
			'El peso fuerte, con 1.52160681 gramos de peso y ley de 900 milésimas, era la unidad monetaria.'
		)
	},
	{
		id: 'CUP',
		to: 'GBP',
		ratio: (7.988052 * 11) / 12 / (1.52160681 * 0.9),
		years: [1896, 1898],
		tier: 'D',
		note: 'Rough. The gold peso of wholesale trade and contracts, about 5.35 to the pound. Retail trade used silver, which passed at a discount: at about 80% of gold in late 1898 (Roldán, p. 182). The war’s notes fell far below both: 44.37% of gold officially in December 1897 (Roldán, p. 177).',
		cite: doc(
			'porter-1899',
			'the established basis is strictly gold, and in any commercial engagement the value is understood to be in Spanish gold, unless there is a specification to the contrary'
		)
	},
	// R-136 (2026-12-25): 1899–1914. US money was the official money, but Havana and the west went on
	// reckoning in the same gold peso (21.13 grains) until the law of 29 October 1914. Derived: the US
	// dollar's 23.22 grains ÷ 21.13.
	{
		id: 'CUP',
		to: 'USD',
		ratio: 23.22 / 21.13,
		years: [1899, 1914],
		tier: 'C',
		note: `The Spanish gold peso (peso oro español) in which Havana and the western provinces went on reckoning: 21.13 grains of gold against the US dollar’s 23.22, or about 1.10 to the dollar (derived). US money was the official money, and the east of the island used it. The quotation moved a little from day to day, and silver passed at its own discount. The peso of 1915 was a new one, equal to the dollar. ${citeText(
			read(
				'The Cuba Review (New York), vol. 5, 1907',
				'https://archive.org/details/cubareviewbullet05muns',
				'Spanish gold, worth 91 per cent. at present'
			)
		)}`,
		cite: read(
			'Johnson, W. F. (1920). The History of Cuba, vol. 5. New York: B. F. Buck',
			'https://www.gutenberg.org/ebooks/41267',
			'weighing 21.13 grains of fine gold (as a result of the 6% premium), and circulating in the form of current Spanish or French gold pieces, was taken as the standard'
		)
	},
	{
		id: 'X-PAP',
		to: 'GBP',
		ratio: 1,
		years: [1928, 1947],
		note: 'Derived from a fixed rate. One Palestine pound was one pound sterling.',
		cite: wiki('Palestine pound', '1:1 with sterling and divided into 1,000 mils')
	},
	{
		id: 'X-CNT',
		to: 'X-CNU',
		ratio: 0.72,
		years: [1914, 1920],
		note: 'Derived from a fixed rate. One yuan was 0.72 tael.',
		cite: wiki('Yuan (currency)', 'The yuan was valued at 0.72 tael')
	},
	{
		id: 'X-CNU',
		to: 'X-CNT',
		ratio: 1 / 0.72,
		years: [1927, 1927],
		note: 'Derived from a fixed rate. One yuan was 0.72 tael.',
		cite: wiki('Yuan (currency)', 'The yuan was valued at 0.72 tael')
	},
	{
		id: 'X-RSN',
		to: 'X-YUA',
		ratio: 1,
		years: [1920, 1920],
		tier: 'C',
		note: 'The Yugoslav dinar’s rate for the year, which replaced it one for one in 1920.',
		cite: wiki(
			'Serbian dinar',
			'In 1920, the Serbian dinar was replaced at par by the Yugoslav dinar'
		)
	},
	{
		id: 'X-RSN',
		to: 'X-FRR',
		ratio: 1,
		years: [1873, 1891],
		tier: 'C',
		note: 'Derived from a fixed rate. One Serbian dinar was one French franc; gold cost a little more.',
		cite: wiki(
			'Serbian dinar',
			'Between 1873 and 1894, the dinar was pegged at par to the French franc'
		)
	},
	{
		id: 'MXP',
		to: 'USD',
		ratio: 1,
		years: [1822, 1857],
		tier: 'C',
		note: 'Derived from a fixed rate. Mexican silver pesos passed as dollars in the United States until 1857.',
		cite: wiki('Mexican peso', 'were legal tender in the United States until 1857')
	},
	{
		id: 'BEF',
		to: 'X-FRR',
		ratio: 1,
		years: [1832, 1843],
		tier: 'C',
		note: 'Derived from a fixed rate. One Belgian franc was one French franc.',
		cite: wiki('Belgian franc', 'which was equivalent to the French franc')
	},
	{
		id: 'X-DZR',
		to: 'X-FRR',
		ratio: 1,
		years: [1848, 1899],
		tier: 'C',
		note: 'Derived from a fixed rate. One Algerian franc was one French franc.',
		cite: wiki('Algerian franc', 'It was equivalent to the French franc')
	},
	{
		id: 'X-BCF',
		to: 'BEF',
		ratio: 1,
		years: [1887, 1914],
		tier: 'C',
		note: 'Derived from a fixed rate. One Belgian Congo franc was one Belgian franc.',
		cite: wiki('Congolese franc', 'The francs were equal in value to the Belgian franc.')
	},
	{
		id: 'X-BSP',
		to: 'GBP',
		ratio: 1,
		years: [1838, 1899],
		tier: 'C',
		note: 'Derived from a fixed rate. One Bahamian pound was one pound sterling.',
		cite: wiki('Bahamian pound', 'It was equivalent to the pound sterling')
	},
	{
		id: 'X-MGC',
		to: 'X-FRR',
		ratio: 1 / 1.7,
		years: [1946, 1948],
		tier: 'B',
		note: 'Derived from a fixed rate. The CFA franc was worth 1.70 French francs from 26 December 1945 to 16 October 1948.',
		cite: wiki(
			'CFA franc',
			'Exchange rate: 26 December 1945 to 16 October 1948 – F.CFA 1 = 1.70 French franc.'
		)
	},
	{
		id: 'X-MGC',
		to: 'X-FRR',
		ratio: 1 / 2,
		years: [1949, 1959],
		tier: 'B',
		note: 'Derived from a fixed rate. The CFA franc was worth 2 French francs from 17 October 1948 to the end of 1959.',
		cite: wiki('CFA franc', '17 October 1948 to 31 December 1959 – F.CFA 1 = 2 French francs')
	},
	{
		id: 'X-MGC',
		to: 'FRF',
		ratio: 50,
		years: [1960, 1975],
		tier: 'B',
		note: 'Derived from a fixed rate. From 1 January 1960, 50 Madagascar–Comores CFA francs to the new French franc.',
		cite: wiki(
			'Comorian franc',
			'The new exchange rate was 1 Madagascar-Comores CFA franc = 0.02 French francs (50 Madagascar-Comores CFA francs = 1 French franc).'
		)
	},
	// R-097 (2026-12-16): colonial currencies (older-currencies.ts).
	{
		// R-104: 1/16 of the onza, 1.6915 g of gold at 0.875 (the Philippine peso article), against the
		// sovereign's 7.3224 g fine.
		id: 'X-PHF',
		to: 'GBP',
		ratio: 7.32238 / (1.6915 * 0.875),
		years: [1877, 1878],
		tier: 'D',
		note: 'Derived from the peso’s gold: a sixteenth of the gold onza, 1.48 g fine, about 48.5d sterling. In 1878 gold and silver still passed at their nominal values in Manila; in 1879 the peso’s exchange on London was 45d to 47d.',
		cite: doc('foreman-1906', 'In 1878 gold and silver were worth their nominal relative values.')
	},
	...(
		[
			[1879, 47, 45, '3/11 3/9'],
			[1880, 47.75, 45.75, '3/11-3/4 3/9-3/4'],
			[1881, 49.5, 47, '4/1-1/2 3/11'],
			[1882, 49, 47.5, '4/1 3/11-1/2'],
			[1883, 48.25, 45.5, '4/0-1/4 3/9-1/2'],
			[1884, 45.25, 43.75, '3/9-1/4 3/7-3/4'],
			[1885, 46.25, 44.5, '3/10-1/4 3/8-1/2'],
			[1886, 45.75, 43.5, '3/9-3/4 3/7-1/2'],
			[1887, 44.5, 39, '3/8-1/2 3/3'],
			[1888, 42.75, 38.75, '3/6-3/4 3/2-3/4'],
			[1889, 42.25, 39, '3/6-1/4 3/3']
		] as const
	).map(([year, high, low, printed]) => ({
		// R-104: the middle of Foreman's highest and lowest sight rates. For 1892 it gives 37.9d, where
		// Kemmerer's average is 37.8d.
		id: 'X-PHF' as const,
		to: 'GBP' as const,
		ratio: 480 / (high + low),
		years: [year, year] as [number, number],
		tier: 'C' as const,
		note: `The middle of the year’s highest and lowest sight rates on London, ${high}d and ${low}d sterling to the peso (Foreman).`,
		cite: doc('foreman-1906', `${year} ${printed}`)
	})),
	...(
		[
			[1890, 41.7],
			[1891, 40.6],
			[1892, 37.8],
			[1893, 34.5],
			[1894, 30.19],
			[1895, 27.5],
			[1896, 30.1],
			[1897, 25.1],
			[1898, 23.5],
			[1899, 24.1],
			[1900, 24.4],
			[1901, 24],
			[1902, 20.9],
			[1903, 20.6]
		] as const
	).map(([year, pence]) => ({
		// R-104: Manila's yearly averages on London (from the Hongkong and Shanghai Bank's records), each
		// checked against its twelve months; 1892 and 1896, unclear in the scan, are the months' averages.
		id: 'X-PHF' as const,
		to: 'GBP' as const,
		ratio: 240 / pence,
		years: [year, year] as [number, number],
		tier: 'B' as const,
		note: `The year’s average of Manila’s exchange on London, ${pence}d sterling to the peso, ${year < 1901 ? 'by bank bills at four months, which cost a little less than money at once' : 'by telegraphic transfer'}.${year < 1898 ? ' With Mexican pesos kept out, the peso passed above its silver.' : ' With Mexican pesos let in from 1898, the peso was worth little more than its silver.'}`,
		cite:
			year === 1894
				? book('kemmerer-1916', 251, 'average exchange rate was 30.19d., and the average bullion')
				: book('kemmerer-1905', 23, 'THE LONDON PRICE OF SILVER AND HONGKONG AND MANILA')
	})),
	...(
		[
			[1890, 82.3],
			[1891, 82.5],
			[1892, 78.8],
			[1893, 73.1],
			[1894, 65.8],
			[1895, 61.1]
		] as const
	).map(([year, cents]) => ({
		// R-104 (2026-12-17): the peso's market value, Kemmerer's yearly averages of Porto Rico's exchange
		// on New York (from the Spanish Bank of Porto Rico; 1890 from Fritz Lundt & Co. of Mayagüez).
		id: 'X-PRP' as const,
		to: 'USD' as const,
		ratio: 100 / cents,
		years: [year, year] as [number, number],
		tier: 'B' as const,
		note: `The year's average of Porto Rico's exchange on New York, ${cents} US cents to the peso. From 1886, with Mexican pesos dated after 1886 kept out, the peso passed on a fiduciary standard, above its silver.`,
		cite: book('kemmerer-1916-pr', year < 1892 ? 235 : 236, 'Year, average')
	})),
	{
		// R-104: the double eagle's current value, read on the page images; its silver is used on both sides.
		id: 'X-PRP',
		to: 'XAU',
		ratio: 1.05 * 20.671834,
		years: [1878, 1878],
		tier: 'C',
		note: 'The current value of US gold in Puerto Rico in 1878: 21 pesos for the coin of 20 dollars, 10.50 for that of 10 and 5.25 for that of 5, so 1.05 pesos to the gold dollar (the table’s “intrinsic value” is 20), at $20.671834 to the ounce of fine gold (derived).',
		cite: read(
			'Úbeda y Delgado, M. (1878). Isla de Puerto Rico: estudio histórico, geográfico y estadístico de la misma. San Juan, pp. 90–91',
			'https://archive.org/details/la-isla-de-puerto-rico-estudio-historico-y-geografico_202602',
			['Las monedas más corrientes son', 'La onza california', 'La media onza california']
		)
	},
	{
		id: 'X-PRP',
		to: 'ESP',
		ratio: 0.2,
		years: [1896, 1899],
		tier: 'C',
		note: 'Derived from a fixed rate. From the 1880s the peso was 100 centavos, equal to five pesetas, the value of the island’s own coins of 1895–96. Before them the Mexican peso’s silver is used to 1889, and the market rate on New York for 1890–1895 (Kemmerer).',
		cite: doc(
			'eswiki-peso-pr',
			'Para esa época el peso fue dividido en cien centavos los cuales eran equivalentes a cinco pesetas españolas.'
		)
	},
	{
		id: 'X-PRP',
		to: 'USD',
		ratio: 1 / 0.6,
		years: [1900, 1900],
		tier: 'A',
		note: 'Derived from a fixed rate. The Act of 12 April 1900 redeemed the peso at 60 US cents.',
		cite: doc('usc-48-755', 'at rate of 60 cents per peso')
	},
	// R-024 (2026-12-16): legal pars that fill the years before a currency's yearly rates begin.
	{
		// R-097 (2026-12-17).
		id: 'X-INF',
		to: 'INR',
		ratio: 1,
		years: [1835, 1954],
		tier: 'B',
		note: 'Derived from a fixed rate. From its reform of 1815 the French Indian rupee was equal to the Indian rupee; banknotes of the Banque de l’Indochine circulated beside British India’s coins. Before 1835 the Indian rupee has no yearly series here.',
		cite: wiki(
			'French Indian rupee',
			'It was equal to the Indian rupee issued by the Indian government.'
		)
	},
	{
		// R-097 (2026-12-17).
		id: 'X-TTD',
		to: 'GBP',
		ratio: 4.8,
		years: [1935, 1951],
		tier: 'B',
		note: 'Derived from a fixed rate. The Trinidad and Tobago dollar of account replaced pounds, shillings and pence in the government’s accounts from 1935, at the fixed rate of 4s 2d, 4.80 dollars to the pound.',
		cite: wiki('Trinidad and Tobago dollar', [
			'The Currency Interpretation Ordinance of 1934 replaced the system of pounds, shillings and pence with the dollar, retaining the fixed exchange rate of 1 dollar for every 4 shillings 2 pence.',
			'Government offices kept their accounts in British pounds, shillings, and pence until the year 1935.'
		])
	},
	{
		// R-097 (2026-12-17).
		id: 'X-PGM',
		to: 'X-DEG',
		ratio: 1,
		years: [1884, 1914],
		tier: 'B',
		note: 'Derived from a fixed rate. The New Guinean mark was equal to the German mark, which was legal tender beside it; the colony’s own coins of 1894 were demonetised in 1911. The Australian Treasury notes in marks of 1914–1915 have no stated rate.',
		cite: wiki(
			'New Guinean mark',
			'It was equal to the German Mark, which was also legal tender in the colony.'
		)
	},
	{
		id: 'THB',
		to: 'GBP',
		ratio: 21.75,
		years: [1902, 1902],
		tier: 'C',
		note: 'Derived from the rate at the change of 27 November 1902, when the baht left the silver basis at 21.75 to the pound and was then raised step by step to the peg of 13 in 1908.',
		cite: wiki('Thai baht', [
			'Until 27 November 1902, the baht was fixed on a purely silver basis, with 15 grams of silver to the baht.',
			'Beginning at 21.75 baht per British £, the currency rose in value until, in 1908, a fixed peg to the British pound sterling was established of 13 baht per £.'
		])
	},
	{
		id: 'X-VID',
		to: 'USD',
		ratio: 1,
		years: [1849, 1903],
		tier: 'D',
		note: 'Derived from a fixed rate. The daler (“English: dollar”) circulated as American half and quarter dollars of 1848–1850, countermarked for the islands, and the reform of 1904 converted the islands’ standard “from dollar (of 100 cents)” to the franc at 1 dollar = 5 francs (Danish Wikipedia, “Dansk Vestindien”: “Dette betød at man konverterede møntfoden fra dollar (à 100 cent) til den latinamerikanske møntfod franc (à 100 bit). Vekselkursen var i denne forbindelse 1 dollar = 5 franc.”). In 1849 the standard was changed “to the North American dollar” (Sømod: “at ændre møntfoden til den nordamerikanske dollar”), so it is taken at par.',
		cite: wiki('Danish West Indian daler', [
			'The daler (Danish, plural the same or dalere, English: dollar)',
			'half dollars with the years 1848, 1849 and 1850 and quarter dollars with the year 1849 were stamped with a crowned FRVII for circulation in the Danish West Indies'
		])
	},
	{
		id: 'X-LVU',
		to: 'X-DEP',
		ratio: 0.5,
		years: [1919, 1919],
		tier: 'C',
		note: 'Derived from a fixed rate. On 27 March 1919 the Latvian ruble was fixed at 2 German papiermarks (1 ostmark, 1.5 imperial rubles).',
		cite: wiki(
			'Latvian ruble',
			'On 27 March 1919 the exchange rates for the Latvian ruble were fixed at 1 ostmark, 2 papiermarks and 1.5 imperial rubles.'
		)
	},
	{
		id: 'X-GRP',
		to: 'X-FRR',
		ratio: 1 / 0.9,
		years: [1828, 1831],
		tier: 'D',
		note: 'Derived from a fixed rate, carried back. The drachma of 1832 replaced the phoenix at par, and is valued at 0.9 franc from 1832 (below); the phoenix is taken at the same. In 1831 the government issued 300,000 phoenixes in unbacked paper.',
		cite: wiki(
			'Phoenix (currency)',
			'In 1832, with the arrival of King Otto as King of Greece, the currency system was reformed and the Drachma was introduced to replace the Phoenix at par - 1 Drachma = 1 Phoenix.'
		)
	},
	{
		id: 'X-GTP',
		to: 'X-FRR',
		ratio: 0.2,
		years: [1870, 1870],
		tier: 'C',
		note: 'Derived from a fixed rate. In 1870 Guatemala pegged the peso at 5 French francs, the year before Young’s rates begin.',
		cite: wiki(
			'Guatemalan peso',
			'In 1870, the peso was pegged to the French franc at a rate of 1 peso = 5 francs.'
		)
	},
	{
		id: 'X-SKD',
		to: 'MXP',
		ratio: 1,
		years: [1858, 1897],
		tier: 'C',
		note: 'Derived from a fixed rate. The Sarawak dollar stood at par with the Straits Settlements’ dollar from its introduction; before the Straits dollar of 1898–1903, the Straits reckoned in Spanish and then Mexican silver dollars (Wikipedia, “Straits dollar”), so the Sarawak dollar is taken at the Mexican peso.',
		cite: wiki(
			'Sarawak dollar',
			'The dollar remained at par with the Straits dollar and its successor the Malayan dollar, the currency of Malaya and Singapore, from its introduction until both currencies were replaced by the Malaya and British Borneo dollar in 1953.'
		)
	},
	{
		id: 'X-FRR',
		to: 'USD',
		ratio: 24.057 / 4.5,
		years: [1795, 1800],
		tier: 'C',
		note: 'Derived from the two silver standards: the franc of 1795 held 4.5 g of fine silver, the US dollar 371.25 grains (24.057 g; the Coinage Act of 1792, cited in the dollar’s history), so 5.346 francs to the dollar. In the first years paper (assignats, then mandats) circulated beside the coin and was worth far less; this is the franc in silver. Both countries were bimetallic, at slightly different ratios.',
		cite: wiki(
			'French franc',
			'The decimal "franc" was established as the national currency by the National Convention of Revolutionary France in 1795 as a decimal unit (1 franc = 10 décimes = 100 centimes) of 4.5 g of fine silver.'
		)
	},
	{
		id: 'X-NPM',
		to: 'INR',
		ratio: 2.4,
		years: [1835, 1877],
		tier: 'C',
		note: 'The Kathmandu rate: 120 “mohar rupees” of two mohars each to 100 Indian rupees, so 2.4 mohars to the rupee. Hodgson gives the bazaar rate of 120 in 1831, Wright the same in 1877, and in 1876 the Indian rupee was “worth 1.2 mohar rupees”; it fluctuated from time to time. The mohar was about 80% silver by 1820 and still in 1866.',
		cite: read(
			'Rhodes, N. G., Gabrisch, K., & Valdettaro, C. (1989). The Coinage of Nepal from the Earliest Times until 1911. London: Royal Numismatic Society, p. 175',
			'https://archive.org/details/coinageofnepalfr0000ngrh',
			[
				'THE MOHAR RUPEE Two Nepalese silver mohars',
				'Generally, in Kathmandu, 120 mohar rupees were equal to 100 Indian rupees.'
			]
		)
	},
	// R-107, the user's choice of 2026-12-17: the central bank's 1.28 from 1878, not Rhodes's 1.20.
	{
		id: 'X-NPM',
		to: 'INR',
		ratio: 2.56,
		years: [1878, 1931],
		tier: 'C',
		note: 'Derived from 128 Nepalese rupees of two mohars to 100 Indian rupees, fixed in 1877 and held to 1932, says Nepal’s central bank; its table has 1.28 for each year from 1926. Landon (1928) puts the exchange at around 124, and the mint par at 120½.',
		cite: book('nrb-wp-3', 2, 'at 128 NC for 100 IC')
	},
	{
		id: 'X-ESE',
		to: 'X-FRR',
		ratio: 0.4,
		years: [1864, 1868],
		tier: 'C',
		note: 'Derived from a fixed rate. The silver escudo of 10 reales was replaced by the peseta at 2½ pesetas to the escudo when Spain joined the Latin Monetary Union, whose units were the franc’s; the escudo is taken at 2½ francs.',
		cite: wiki('Spanish escudo', [
			'The escudo replaced the real at a rate of 10 reales = 1 escudo.',
			'It was itself replaced by the peseta, at a rate of 2+1⁄2 pesetas = 1 escudo, when Spain joined the Latin Monetary Union.'
		])
	},
	{
		id: 'EGP',
		to: 'GBP',
		ratio: 0.975,
		years: [1885, 1889],
		tier: 'C',
		note: 'Derived from a fixed rate. The Egyptian pound was 100 piastres, and the tariff rated the sovereign at 97.5 piastres: 0.975 Egyptian pounds to the pound sterling.',
		cite: wiki('Egyptian pound', [
			'Each pound (Arabic: junayh, جُنَيْه) is divided into 100 piastres',
			'the British gold sovereign was rated at 97.5 piastres.'
		])
	},
	{
		id: 'EGP',
		to: 'GBP',
		ratio: 0.975,
		years: [1891, 1892],
		tier: 'C',
		note: 'Derived from a fixed rate, as Clio Infra has no figure for these two years. Its 1890 and 1893 are within 1% of it. The Egyptian pound was 100 piastres, and the tariff rated the sovereign at 97.5 piastres: 0.975 Egyptian pounds to the pound sterling.',
		cite: wiki('Egyptian pound', [
			'Each pound (Arabic: junayh, جُنَيْه) is divided into 100 piastres',
			'the British gold sovereign was rated at 97.5 piastres.'
		])
	},
	{
		id: 'HNL',
		to: 'X-HNP',
		ratio: 1,
		years: [1926, 1930],
		tier: 'C',
		note: 'Derived from a fixed rate. The lempira, provided for in 1926, was put into circulation in 1931 at par with the peso, then 2 to the US dollar.',
		cite: wiki('Honduran lempira', 'The lempira was introduced in 1931, replacing the peso at par.')
	},
	{
		id: 'X-FIR',
		to: 'X-RUE',
		ratio: 4,
		years: [1860, 1864],
		tier: 'C',
		note: 'Derived from a fixed rate. The markka of 1860 replaced the ruble at four to one and was tied to it until Finland’s silver standard of 1865.',
		cite: wiki('Finnish markka', [
			'The markka was introduced in 1860 by the Bank of Finland, replacing the Russian ruble at a rate of four markkaa to one ruble.',
			'one markka equalled one quarter of a rouble'
		])
	},
	{
		id: 'ISJ',
		to: 'DKK',
		ratio: 1,
		years: [1918, 1919],
		tier: 'C',
		note: 'Derived from a fixed rate. The Icelandic krona separated from the Danish krone in 1918 and followed it until early 1920; taken at par.',
		cite: wiki('Icelandic króna', [
			'The Icelandic krona separated from the Danish krone after the dissolution of the Scandinavian Monetary Union at the start of World War I and Icelandic sovereignty from Denmark in 1918.',
			'Iceland was forced to devalue the Icelandic krona in 1922 by 23% against the Danish krone'
		])
	},
	{
		// Statistics Iceland's later series (SOG18006) has 1.03 krónur to the Danish krone in 1920, but 7.32 to the dollar and
		// 25.90 to the pound, about 1.16 and 1.13 to the Danish krone (derived). They don't agree, so it isn't used (R-169).
		id: 'ISJ',
		to: 'DKK',
		ratio: 1,
		years: [1920, 1920],
		tier: 'C',
		note: 'The banks’ rate, held at par with the Danish krone all year by rationing foreign money. From the second half of the year the króna was also quoted below it, though not officially. Statistics Iceland’s later estimates for the year make foreign money 3% to 16% dearer and don’t agree with each other, so they are not used.',
		cite: THORSTEINSSON(
			40,
			'I hele Aaret 1920 blev der holdt Parikurs mellem den islandske og den danske Krone'
		)
	},
	{
		id: 'X-GRR',
		to: 'X-FRR',
		ratio: 1 / 0.9,
		years: [1832, 1867],
		tier: 'C',
		note: 'Derived from the coins’ silver. The drachma of 1832 was 4.5 g at 90%, 4.05 g of silver, against the franc’s 4.5 g: 0.9 franc, or 1.11 drachmas to the franc (derived), until the drachma was made equal to the franc in 1868.',
		cite: wiki('Modern drachma', [
			'The drachma coin weighed 4.5 g and contained 90% silver, with the 20 drachma coin containing 5.8 g of gold.',
			'In 1868, Greece joined the Latin Monetary Union, and the drachma became equal in weight and value to the French franc.'
		])
	},
	{
		id: 'THB',
		to: 'GBP',
		ratio: 13,
		years: [1908, 1918],
		tier: 'B',
		note: 'Derived from a fixed rate. In 1908 the baht was pegged to sterling at 13 to the pound.',
		cite: wiki(
			'Thai baht',
			'in 1908, a fixed peg to the British pound sterling was established of 13 baht per £.'
		)
	},
	{
		id: 'THB',
		to: 'GBP',
		ratio: 12,
		years: [1919, 1920],
		tier: 'C',
		note: 'Derived from a fixed rate. The peg was revised to 12 baht to the pound in 1919, followed by “a period of instability” before 11 baht in 1923.',
		cite: wiki(
			'Thai baht',
			'This was revised to 12 baht in 1919 and then, after a period of instability, to 11 baht in 1923.'
		)
	},
	{
		id: 'X-EGQ',
		to: 'GBP',
		ratio: 97.5,
		years: [1834, 1868],
		tier: 'C',
		note: 'Derived from a fixed rate. Egypt’s tariff rated the British sovereign at 97.5 piastres (so in 1839, when the piastre held 1.146 g of silver); the same rating stood when the Egyptian pound of 100 piastres was made the unit in 1885.',
		cite: wiki(
			'Egyptian pound',
			'In 1839, a piastre contained 1.146 grams of silver, and meanwhile the British gold sovereign was rated at 97.5 piastres.'
		)
	},
	{
		id: 'X-EGQ',
		to: 'GBP',
		ratio: 97.5,
		years: [1882, 1883],
		tier: 'C',
		note: 'Derived from a fixed rate, as Clio Infra has no figure for these two years: Egypt’s tariff rated the British sovereign at 97.5 piastres, before and after them. Clio’s 1881 and 1884 are within 1% of it.',
		cite: wiki(
			'Egyptian pound',
			'In 1839, a piastre contained 1.146 grams of silver, and meanwhile the British gold sovereign was rated at 97.5 piastres.'
		)
	},
	{
		id: 'X-NIG',
		to: 'NLG',
		ratio: 1,
		years: [1854, 1920],
		tier: 'C',
		note: 'Derived from a fixed rate. From 8 May 1854 Dutch money of 1847 and later was legal tender in the Indies, and Dutch guilders circulated beside the Indies coins of the same denominations; the Indies guilder is taken at par with the Dutch one. Exchange between Batavia and Amsterdam did not always stand at par.',
		cite: wiki('Netherlands Indies gulden', [
			'On 8 May 1854, the government announced that Dutch currency (of 1847 and later) was legal tender in the Indies.',
			'in earlier years regular Dutch coins of ƒ1⁄2, ƒ1 and ƒ2+1⁄2 had circulated alongside the Indies ones'
		])
	},
	// R-014: Mauritius between its silver years and the IMF's par.
	{
		id: 'MUR',
		to: 'INR',
		ratio: 1,
		years: [1915, 1933],
		tier: 'C',
		note: 'Derived from a fixed rate. The island’s rupee was the Indian rupee until 1934.',
		cite: read(
			'Colonial Office, Annual Report on Mauritius for 1931 (London: HMSO, 1932), Currency',
			'https://archive.org/details/b31411198',
			'The currency of the island is based on the Indian Rupee'
		)
	},
	{
		id: 'MUR',
		to: 'GBP',
		ratio: 40 / 3,
		years: [1934, 1947],
		tier: 'C',
		note: 'Derived from a fixed rate. From 1934 the rupee of Mauritius was worth 1s 6d sterling, 13⅓ to the pound. The reports read are for 1935 to 1938, and the IMF gives the same par in 1949; for 1939 to 1945 the rate is inferred from the years on either side.',
		cite: read(
			'Colonial Office, Annual Report on Mauritius for 1935 (London: HMSO, 1936), pp. 33–34',
			'https://archive.org/details/b31411228',
			'The local unit of currency is the Mauritius rupee, equivalent to 1s. 6d. sterling'
		)
	},
	{
		// R-014: 4.125 to the dollar at the Reichsmark's 2.50. A second check: the BIS's 1942 report has
		// the pengő raised by 21% in October 1941, and 5.058 ÷ 1.215 is 4.16.
		id: 'X-HUP',
		to: 'X-DER',
		ratio: 1.65,
		years: [1942, 1944],
		tier: 'D',
		note: 'Derived from a fixed rate. Hungary’s wartime clearing rate, 1.65 pengő to the Reichsmark, from a credit of 200 million marks entered as 330 million pengő. Nobody could change it to dollars at that.',
		cite: read(
			'League of Nations, Money and Banking 1942/44 (Geneva, 1945), p. 136',
			'https://archive.org/details/dli.ernet.29662',
			'the credit of 200 million reichsmarks (equivalent of 330 million pengö)'
		)
	},
	{
		id: 'LKR',
		to: 'INR',
		ratio: 1,
		years: [1872, 1884],
		tier: 'B',
		note: 'Derived from a fixed rate. Ceylon’s rupee was the Indian silver rupee: legal tender from 1869, and from 1 January 1872, decimalised into 100 cents, the island’s money of account and sole legal tender. Ceylon’s own notes, at par with the Indian rupee, came with the Paper Currency Ordinance of 1884.',
		cite: wiki('Sri Lankan rupee', [
			'The Indian rupee was formally established as the unlimited legal tender 18 June 1869.',
			'the rupee of 100 cents became Ceylon’s money of account and sole legal tender effective 1 January 1872'
		])
	},
	{
		id: 'GIP',
		to: 'GBP',
		ratio: 1,
		years: [1898, 1926],
		tier: 'B',
		note: 'Derived from a fixed rate. Gibraltar has used sterling since 1872, when its old system of reales ended; its own notes, from the First World War on, are pegged to sterling at par.',
		cite: wiki('Gibraltar pound', [
			'It is pegged to – and exchangeable with – British pound sterling at par value.',
			'Until 1872, the currency situation in Gibraltar was complicated'
		])
	},
	{
		id: 'MOP',
		to: 'HKD',
		ratio: 1,
		years: [1901, 1935],
		tier: 'C',
		note: 'Derived from a fixed rate. The pataca was introduced in 1894 as the equivalent of the Mexican peso, as was the Hong Kong dollar, and until 1935 it “fluctuated with the value of silver, just like the Hong Kong unit”. Taken at par with the Hong Kong dollar; the two silver units did not always trade exactly level.',
		cite: wiki('Macanese pataca', [
			'the pataca was introduced as a unit of account in Portuguese Macau and Portuguese Timor at a rate of 1 pataca = 450 réis, equivalent to the Mexican peso or Philippine peso.',
			'the Macau pataca fluctuated with the value of silver, just like the Hong Kong unit.'
		])
	},

	{
		id: 'CHF',
		to: 'X-FRR',
		ratio: 1,
		years: [1850, 1851],
		tier: 'B',
		note: 'Derived from a fixed rate. The Federal Coinage Act of 7 May 1850 made the franc Switzerland’s unit, at par with the French franc (4.5 g of fine silver).',
		cite: wiki('Swiss franc', [
			'which introduced the franc as the monetary unit of Switzerland.',
			'The Swiss franc was introduced at par with the French franc, at 4.5 g fine silver'
		])
	},
	{
		id: 'X-GRR',
		to: 'X-FRR',
		ratio: 1,
		years: [1868, 1876],
		tier: 'C',
		note: 'Derived from a fixed rate. Greece joined the Latin Monetary Union in 1868, and the drachma became equal to the franc in weight and value. Greek paper money was not always convertible, so the par is the legal value, not a market rate.',
		cite: wiki('Modern drachma', [
			'In 1868, Greece joined the Latin Monetary Union, and the drachma became equal in weight and value to the French franc.'
		])
	},
	{
		id: 'COP',
		to: 'X-FRR',
		ratio: 0.2,
		years: [1871, 1875],
		tier: 'C',
		note: 'Derived from a fixed rate. Colombia adopted the gold standard in 1871 with the peso at five French francs. Silver was the money in use, and from 1876, as it fell against gold, the silver peso’s own rate is used.',
		cite: wiki('Colombian peso', [
			'In 1871, Colombia adopted the gold standard, pegging the peso to the French franc at a rate of 1 peso = 5 francs.',
			'This peg only lasted until 1886, when convertibility was suspended.'
		])
	},
	{
		id: 'VEB',
		to: 'X-FRR',
		ratio: 1,
		years: [1879, 1886],
		tier: 'C',
		note: 'Derived from a fixed rate. The monetary law of 1879 defined the bolívar as 4.5 g of fine silver on the Latin Monetary Union’s principles: the franc’s standard.',
		cite: wiki('Venezuelan bolívar', [
			'The coin appeared in the monetary law of 1879, replacing the short-lived venezolano at a rate of five bolívares to one venezolano.',
			'Initially, the bolívar was defined on the silver standard, equal to 4.5 g fine silver, following the principles of the Latin Monetary Union.'
		])
	},
	{
		id: 'BGO',
		to: 'X-FRR',
		ratio: 1,
		years: [1881, 1889],
		tier: 'C',
		note: 'Derived from a fixed rate. The lev was introduced in 1881 equal to the French franc, its coins struck to the Latin Monetary Union’s specifications.',
		cite: wiki('Bulgarian lev', [
			"The lev was introduced as Bulgaria's currency in 1881 with a value equal to the French franc.",
			"Until 1916, Bulgaria's silver and gold coins were issued to the same specifications as those of the Latin Monetary Union."
		])
	},
	{
		id: 'HTG',
		to: 'X-FRR',
		ratio: 0.2,
		years: [1881, 1883],
		tier: 'C',
		note: 'Derived from a fixed rate. In 1881 the gourde was linked to the French franc at 5 francs to the gourde, and coining resumed. Paper money was issued again from 1884, and lost value.',
		cite: wiki('Haitian gourde', [
			'In 1881, the gourde was linked to the French franc',
			'coin production recommenced'
		])
	},
	{
		id: 'HTG',
		to: 'X-FRR',
		ratio: 0.2,
		years: [1884, 1884],
		tier: 'D',
		note: 'The par of 5 francs, carried on for a year. The state now issued paper money of its own, which may have passed a little below coin. The National Bank bought it back on time and kept it from falling far. No rate was found.',
		cite: deleage1887(
			183,
			'elle le fit avec régularité, et évita une trop grande dépréciation du papier.'
		)
	},
	{
		id: 'X-TON',
		to: 'GBP',
		ratio: 1,
		years: [1921, 1930],
		tier: 'C',
		note: 'Derived from a fixed rate. Tonga’s notes from 1921 were sterling notes, the Tongan pound, at par until it followed the Australian pound down.',
		cite: wiki('Tongan pound', [
			'This was supplemented from 1921 by sterling banknotes issued by the Tongan government which became the Tongan Pound.',
			'In 1936, one Tongan pound was devalued to be worth 16 shillings sterling, setting the Tongan pound equal to the Australian pound.'
		])
	},
	{
		id: 'X-TON',
		to: 'GBP',
		ratio: 1,
		years: [1931, 1935],
		tier: 'D',
		note: 'A nominal par, not its real worth. The notes were still sterling notes, but the Treasury paid them in Australian silver, which Tonga took as equal to British. In 1932, 20 Australian shillings were worth about 14 shillings in Britain. During 1935 the pound was fixed to Australia’s; the month isn’t known.',
		cite: pacificIslandsMonthly('26 August 1932', 6, 'nla.obj-311004145', [
			'Australian silver (which has been ranking at par with British silver)',
			'usually proves to be 20 Australian shillings, which are worth only 16½ shillings in New Zealand, and 14 shillings in Britain'
		])
	},
	{
		id: 'X-TON',
		to: 'GBP',
		ratio: 1.25,
		years: [1936, 1936],
		tier: 'C',
		note: 'The Australian pound’s rate, 1.25 to the pound sterling. Under the Treasury Notes Act of 1935 Tonga’s currency board fixed its pound to Australia’s, and by 2 February 1936 its terms for changing money were in the government gazette. The Reserve Bank dates the devaluation to 1936, so January may have been at par.',
		cite: little2017('3–4', [
			'the Commissioners of Currency decided to fix the Tongan pound to the Australian pound',
			'It took 1.25 Australian pounds to buy a pound sterling.',
			'Tongan government gazette, February 2, 1936: 5'
		])
	},
	// R-136: Peru's peso on London, in pence. Debased coin was the only money in use.
	{
		id: 'X-PEP',
		to: 'GBP',
		ratio: 240 / 46,
		years: [1840, 1840],
		tier: 'C',
		note: 'The peso in debased coin was valued at 46 pence sterling, so 5.22 to the pound (derived). A full peso was 48.',
		cite: flatt1988('in 1840 a peso of moneda feble was valued at 46 pence')
	},
	{
		id: 'X-PEP',
		to: 'GBP',
		ratio: 240 / 46,
		years: [1841, 1853],
		tier: 'D',
		note: 'No rate was found for these years. The 46 pence of 1840 is carried on: the coin was the same, its value fell only towards the end of the 1850s, and in 1854 it was still about 44 (derived). Its silver alone was worth about 38.',
		cite: flatt1988([
			'Toward the end of the decade, the value of moneda feble began to decline.',
			'in 1840 a peso of moneda feble was valued at 46 pence'
		])
	},
	{
		id: 'X-PEP',
		to: 'USD',
		ratio: 1 / 0.9,
		years: [1854, 1854],
		tier: 'C',
		note: 'The United States consul at Arica, in November 1854: about 90 US cents, so 1.11 to the dollar (derived).',
		cite: commercialRelations1856(
			3,
			464,
			'A Peruvian dollar varies but very little from 90 cents federal currency at any time in the year.'
		)
	},
	{
		id: 'X-PEP',
		to: 'USD',
		ratio: 1 / 0.825,
		years: [1855, 1856],
		tier: 'C',
		note: 'The United States consul at Callao, soon after the end of 1855: 80 to 85 US cents. The middle, 82.5, makes 1.21 to the dollar (derived).',
		cite: commercialRelations1856(
			1,
			695,
			'The dollar of Peru, in invoices of export to the United States, is now usually valued at from 80 to 85 cents of United States currency.'
		)
	},
	{
		id: 'X-PEP',
		to: 'GBP',
		ratio: 240 / 42,
		years: [1857, 1860],
		tier: 'C',
		note: 'The government sold its bills on London at 42 pence to the peso, 5.71 to the pound (derived), the value the law of 1857 gave it. The market’s rate was lower by the end of the decade.',
		cite: flatt1988([
			'The value of the Peruvian peso set by the law of 1857 was 42 pence',
			'the government maintained this value for the purchase of drafts'
		])
	},
	{
		id: 'X-PEP',
		to: 'GBP',
		ratio: 240 / 37,
		years: [1861, 1861],
		tier: 'B',
		note: 'The market’s rate in July, 37 pence sterling to the peso, so 6.49 to the pound (derived). In September, when the government stopped selling bills at 42 pence, it was 36½.',
		cite: flatt1988([
			'In July 1861, the actual value in exchange was usually 37 pence',
			'That month the value of the debased peso fell to 36 1/2 pence.'
		])
	},
	// R-136: the paper peso of the first Dominican Republic, per silver peso (peso fuerte). The silver peso is a US
	// dollar: “1 piastre = $1 = 100 cents, United States currency” (Commercial Relations, 1856, vol. 2, p. 341).
	{
		id: 'X-DOR',
		to: 'USD',
		ratio: 10,
		years: [1848, 1849],
		tier: 'D',
		note: 'The customs’ rate, 10 paper pesos to the silver one. García calls it illusory: the paper was worth less. The silver peso is taken as one US dollar, as the US report on tariffs of 1856 did.',
		cite: garciaCompendio(73, 'al ínfimo é ilusorio cambio de diez pesos nacionales por uno fuerte')
	},
	{
		id: 'X-DOR',
		to: 'USD',
		ratio: 20,
		years: [1850, 1850],
		tier: 'D',
		note: 'The customs’ rate from 3 May 1850, 20 paper pesos to the silver one. It was soon too low, and was doubled a year later. The silver peso is taken as one US dollar, as the US report on tariffs of 1856 did.',
		cite: garciaCompendio(68, 'en moneda nacional al respecto de veinte pesos por cada peso fuerte')
	},
	{
		id: 'X-DOR',
		to: 'USD',
		ratio: 40,
		years: [1851, 1853],
		tier: 'C',
		note: 'The customs’ rate from 2 June 1851, 40 paper pesos to the silver one, kept by the law of 13 June 1853. The silver peso is taken as one US dollar, as the US report on tariffs of 1856 did.',
		cite: garciaCompendio(73, 'en moneda nacional, á razón de cuarenta por uno')
	},
	{
		id: 'X-DOR',
		to: 'USD',
		ratio: 50,
		years: [1854, 1855],
		tier: 'C',
		note: 'The customs’ rate from 15 September 1854, 50 paper pesos to the silver one. The silver peso is taken as one US dollar, as the US report on tariffs of 1856 did.',
		cite: garciaCompendio(
			140,
			'fijando el valor de la moneda extrangera á razon de cincuenta pesos nacionales por un peso fuerte'
		)
	},
	{
		id: 'X-DOR',
		to: 'USD',
		ratio: 68.75,
		years: [1856, 1856],
		tier: 'C',
		note: 'The market’s rate when President Báez took office in 1856: 68¾ paper pesos to the silver one, or 1,100 to the gold ounce. The silver peso is taken as one US dollar, as the US report on tariffs of 1856 did.',
		cite: garciaCompendio(
			240,
			'Cuando el presidente Baez ingresó al poder en 1856, circulaba el peso fuerte en la república á razon de 68¾ unidades'
		)
	},
	{
		id: 'X-DOR',
		to: 'USD',
		ratio: 68.75,
		years: [1857, 1857],
		tier: 'D',
		note: 'The price at which Báez’s government sold its new notes from May 1857: 1,100 to the gold ounce, or 68¾ to the silver peso. The paper stood at 50 before, and collapsed after. The silver peso is taken as one US dollar, as the US report on tariffs of 1856 did.',
		cite: garciaCompendio(
			242,
			'ofrecerlos al público al precio fijo de 1.100 unidades por una onza'
		)
	},
	{
		id: 'X-DOR',
		to: 'USD',
		ratio: 400 / 3,
		years: [1858, 1858],
		tier: 'C',
		note: 'General Santana’s figures of September 1858: 40 million in paper were worth about 300,000 silver pesos, so 133 to one (derived). The silver peso is taken as one US dollar, as the US report on tariffs of 1856 did.',
		cite: garciaCompendio(
			308,
			'la suma total de papel moneda reconocida por el gobierno ascendía á cuarenta millones, que representaban poco mas ó menos trescientos mil pesos fuertes'
		)
	},
	{
		id: 'X-DOR',
		to: 'USD',
		ratio: 250,
		years: [1861, 1861],
		tier: 'B',
		note: 'The price at which all the paper was to be called in, by the decree of 16 March 1861, as Spain prepared to annex the country: 250 to the silver peso. The silver peso is taken as one US dollar, as the US report on tariffs of 1856 did.',
		cite: garciaCompendio(
			400,
			'al precio de doscientos cincuenta pesos nacionales por un peso fuerte'
		)
	},
	// R-136: the Dominican paper of 1865–70, per silver peso. Tied to the Mexican silver peso, not to the US dollar,
	// which was itself paper in these years.
	{
		id: 'X-DOT',
		to: 'MXP',
		ratio: 1,
		years: [1865, 1865],
		tier: 'D',
		note: 'The face value: the decree of 23 October 1865 issued the notes in silver pesos. No market rate was found, and older paper had already lost nearly all its value. The silver peso (peso fuerte) is taken as the Mexican one.',
		cite: garciaModerna(34, 'de un valor de cien mil pesos fuertes en billetes')
	},
	{
		id: 'X-DOT',
		to: 'MXP',
		ratio: Math.sqrt(1_250_000 / 175_000),
		years: [1866, 1866],
		tier: 'D',
		note: 'An estimate: no rate for the year was found. It is the middle (geometric mean, derived) of face value in October 1865 and about 7 to one in October 1867. The true figure could be up to 2.7 times higher or lower. A decree of 14 April let importers pay duties in these treasury notes at “the current price of the onza”, the gold coin, on the day, which suggests they no longer passed at face value.',
		cite: garciaModerna(
			78,
			'billetes del tesoro, debiendo conformarse, cuando lo hicieran en esta última, al precio corriente de la onza el día del pago'
		)
	},
	{
		id: 'X-DOT',
		to: 'MXP',
		ratio: 1_250_000 / 175_000,
		years: [1867, 1867],
		tier: 'C',
		note: 'The US consul’s figures of October 1867: $1,250,000 of paper could be redeemed for $150,000 to $200,000, so about 7 to one (derived, from the middle). The customs took it at 5 to one from July. The silver peso (peso fuerte) is taken as the Mexican one.',
		cite: commercialRelations(
			'1866–67',
			723,
			'The total amount of paper currency afloat is $1,250,000, nominally, and I suppose it could be redeemed to the entire satisfaction of the country to from $150,000 to $200,000.'
		)
	},
	{
		id: 'X-DOT',
		to: 'MXP',
		ratio: 400,
		years: [1868, 1869],
		tier: 'C',
		note: 'The rate the merchants of the capital agreed on 14 May 1868, when people no longer took the paper: 400 to the silver peso, for customs duties. The silver peso (peso fuerte) is taken as the Mexican one.',
		cite: garciaModerna(
			169,
			'se convino en que se admitiría el papel moneda en pago de derechos de importación y exportación, á razón de cuatrocientas unidades por un peso fuerte'
		)
	},
	{
		id: 'X-DOT',
		to: 'MXP',
		ratio: 400,
		years: [1870, 1870],
		tier: 'B',
		note: 'The final rate, fixed by the decree of 11 February 1870 for all the issues of 1865 to 1867: 400 to the silver peso. The “bank notes” of August 1867 were worth more, at 30. The silver peso (peso fuerte) is taken as the Mexican one.',
		cite: garciaModerna(
			190,
			'el decreto de 11 de febrero fijando definitivamente el cambio de cuatrocientas unidades papel por un peso fuerte'
		)
	},
	// R-136: the Dominican peso of 1877–1905: the Mexican silver dollar, then the country's own debased silver and paper.
	{
		id: 'X-DOS',
		to: 'MXP',
		ratio: 1,
		years: [1877, 1888],
		tier: 'D',
		note: 'The Mexican silver dollar, the main coin in use. Its exact standing in these years is not stated; carried back from the silver standard that ended in 1894.',
		cite: schoenrich1918(
			383,
			'coins of many countries, principally Mexican silver and Spanish gold, were in circulation'
		)
	},
	{
		id: 'X-DOS',
		to: 'MXP',
		ratio: 1,
		years: [1889, 1894],
		tier: 'C',
		note: 'The silver standard based on the Mexican dollar, until 1 July 1894.',
		cite: statesman1899(
			'On July 1st, 1894, the silver standard based on the Mexican dollar was abandoned, and the United States gold dollar was adopted as the standard'
		)
	},
	{
		id: 'X-DOS',
		to: 'MXP',
		ratio: 1,
		years: [1895, 1896],
		tier: 'D',
		note: 'Still taken as the Mexican silver dollar: the gold standard of 1894 was never coined, and the country’s own cheap silver, first struck in 1895, had driven the Mexican coin out by July 1897.',
		cite: statesman1899(
			'but no national money has yet (September, 1896) been coined in accordance with this law'
		)
	},
	{
		id: 'X-DOS',
		to: 'USD',
		ratio: (2.27 + 2.5 + 2.32) / 3,
		years: [1897, 1897],
		tier: 'C',
		note: 'The mean of three rates the US consul gave for July to September 1897 (derived): $2.27, $2.50 and $2.32 in Dominican money for $1 in gold.',
		cite: commercialRelations(
			'1896–97',
			764,
			'it has risen to 150 per cent—i. e., it took $2.50 in Dominican current money to buy $1 in American gold. To-day, the rate has dropped to 132 per cent'
		)
	},
	{
		id: 'X-DOS',
		to: 'USD',
		ratio: 3,
		years: [1898, 1898],
		tier: 'C',
		note: 'The rate the US consul gave in 1898: a premium of 200 per cent on gold, so $3 in Dominican money for $1.',
		cite: commercialRelations(
			'1898',
			753,
			'Notwithstanding the instability of the currency and the high rate of exchange (now 200 per cent)'
		)
	},
	{
		id: 'X-DOS',
		to: 'USD',
		ratio: 5,
		years: [1899, 1904],
		tier: 'C',
		note: 'The rate to which the peso fell after the debased coins and paper of 1895 to 1899: 5 to the gold dollar. Schoenrich gives no year for the fall; 1899, when President Heureaux was killed and his paper called in, is from a later history of the notes.',
		cite: schoenrich1918(384, 'The rate of exchange fell to five pesos for one dollar gold')
	},
	{
		id: 'X-DOS',
		to: 'USD',
		ratio: 5,
		years: [1905, 1905],
		tier: 'B',
		note: 'The legal rate: the law of 19 June 1905 made the US gold dollar the standard, at 5 pesos.',
		cite: schoenrich1918(
			384,
			'this is the rate legalized by the law of June 19, 1905, which made the American gold dollar the standard of the Dominican Republic'
		)
	},
	// R-136: Newfoundland's pound currency, the Spanish dollar at 5s. Wikipedia calls it equal to sterling; Chalmers and the
	// colony's own act of 1862 do not.
	{
		id: 'X-NFP',
		to: 'GBP',
		ratio: 1.2,
		years: [1825, 1844],
		tier: 'C',
		note: 'Chalmers’s “real par”, 120 pounds currency for 100 sterling. The nominal par was 115 pounds 7s 8d, because the dollar was officially overrated.',
		cite: book('chalmers-1893', 170, 'making the real par roughly 120')
	},
	{
		id: 'X-NFP',
		to: 'GBP',
		ratio: 1.2,
		years: [1845, 1855],
		tier: 'B',
		note: 'The sovereign at 24 shillings currency, in use from 1845 although the act that set it was disallowed.',
		cite: book('chalmers-1893', 171, 'the sovereign being regarded as equalling 24 s. currency')
	},
	{
		id: 'X-NFP',
		to: 'GBP',
		ratio: 1.2,
		years: [1856, 1864],
		tier: 'A',
		note: 'The legal rate: the sovereign at 24 shillings by the act of May 1856, which is 120 pounds currency for 100 sterling, as the act of 1862 says.',
		cite: newfoundlandAct1862(
			'One Hundred and Twenty Pounds Currency for every One Hundred Pounds Sterling'
		)
	},
	// R-136: Venezuela's peso of account. Tied to the pound from 1862, when the US dollar was paper.
	{
		id: 'X-VEP',
		to: 'USD',
		ratio: 1.25,
		years: [1830, 1831],
		tier: 'D',
		note: 'The rate of December 1832, carried back: the government had fixed the values of foreign coins in December 1830, but that table was not found.',
		cite: wiki(
			'Currency of Venezuela',
			'The government published a table December 30, 1830 fixing the value of foreign coin in terms of local macuquina.'
		)
	},
	{
		id: 'X-VEP',
		to: 'USD',
		ratio: 1.25,
		years: [1832, 1847],
		tier: 'C',
		note: 'Derived: the government took the silver peso fuerte at 10 reales of worn silver (macuquina), and the peso was 8 reales. From 1834 the US dollar was legal tender as a peso fuerte.',
		cite: wiki(
			'Currency of Venezuela',
			'ordered customs houses and finance offices to receive and pay out the silver peso fuerte as equivalent to 10 reales of silver macuquina'
		)
	},
	{
		id: 'X-VEP',
		to: 'USD',
		ratio: 1.34375,
		years: [1848, 1861],
		tier: 'B',
		note: 'The law of 1848: the US dollar at 1.34⅜ pesos. The US consul in Maracaibo gave the same rate, with bills on the United States between 1.31 and 1.37.',
		cite: commercialRelations1856(
			2,
			390,
			'By a law of May 30, 1848, the dollar of the United States is made equal to $1 34⅜ Venezuelan currency.'
		)
	},
	{
		id: 'X-VEP',
		to: 'GBP',
		ratio: 6.5,
		years: [1862, 1871],
		tier: 'B',
		note: 'The law of 1848: the sovereign at 6.50 pesos. The US consul at La Guaira quoted 6.60 for 90-day bills on London in 1867, and still put the peso at 74.42 cents in silver.',
		cite: commercialRelations1856(3, 441, 'English sovereign, at $6 50')
	},
	...PERU_SOLES,
	...COLOMBIA_PARAGUAY,
	// R-136: Uruguay's gold peso of the law of 1862, 4.70 to the pound sterling.
	{
		id: 'X-UYN',
		to: 'GBP',
		ratio: 4.7,
		years: [1862, 1870],
		tier: 'C',
		note: 'The gold peso of the monetary law of 1862, 4.70 to the pound sterling (derived from Díaz’s 10 million pesos, £2,127,660). Bank notes were declared inconvertible four times between 1865 and 1868, the last for twenty months.',
		cite: read(
			'Díaz, G. (2018). The Uruguayan monetary and banking system, 1857–1913. Universidad de la República, p. 5',
			'https://www.cienciassociales.edu.uy/wp-content/uploads/2019/09/Uruguayan-monetary-and-banking-system-G.-D%C3%ADaz-2.pdf',
			'almost 10 million pesos (2,127,660 pounds)'
		)
	},
	{
		id: 'X-UYN',
		to: 'GBP',
		ratio: 4.7,
		years: [1875, 1875],
		tier: 'C',
		note: 'The gold peso, 4.70 to the pound sterling (derived). Convertibility was suspended in March 1875, but the main banks and merchants agreed to refuse the inconvertible notes and deal only in gold.',
		cite: read(
			'Díaz, G. (2018). The Uruguayan monetary and banking system, 1857–1913. Universidad de la República, p. 5',
			'https://www.cienciassociales.edu.uy/wp-content/uploads/2019/09/Uruguayan-monetary-and-banking-system-G.-D%C3%ADaz-2.pdf',
			'almost 10 million pesos (2,127,660 pounds)'
		)
	},
	{
		id: 'X-UYN',
		to: 'GBP',
		ratio: 4.7,
		years: [1876, 1885],
		tier: 'B',
		note: 'The gold peso, 4.70 to the pound sterling (derived): from 1876 Uruguay kept to the gold standard.',
		cite: read(
			'Díaz, G. (2018). The Uruguayan monetary and banking system, 1857–1913. Universidad de la República, p. 5',
			'https://www.cienciassociales.edu.uy/wp-content/uploads/2019/09/Uruguayan-monetary-and-banking-system-G.-D%C3%ADaz-2.pdf',
			'almost 10 million pesos (2,127,660 pounds)'
		)
	},
	// R-136: Nicaragua's córdoba under exchange control, 1930–45: the official rates.
	{
		id: 'X-NIR',
		to: 'USD',
		ratio: 1,
		years: [1930, 1932],
		tier: 'B',
		note: 'At par with the dollar, as the law of 1912 made it. Exchange control began on 13 November 1931, but the customs still rated the dollar at C$1.00 throughout 1932.',
		cite: doc('nic-aduanas-1932', 'Estados Unidos Dollar C$ 1.00')
	},
	{
		id: 'X-NIR',
		to: 'USD',
		ratio: 1,
		years: [1933, 1935],
		tier: 'D',
		note: 'Taken as still at par: the decree of October 1936 fixed an official rate of 110%, and the rates the exchange commission set for export drafts from November 1934 were not found.',
		cite: doc('nic-decreto-15-1936', 'a tipo oficial de cambio del 110% de córdoba a dólar')
	},
	{
		id: 'X-NIR',
		to: 'USD',
		ratio: (9.5 * 1 + 2.5 * 1.1) / 12,
		years: [1936, 1936],
		tier: 'C',
		note: 'Par until the decree of 15 October 1936, then an official rate of 110% (1.10 córdobas to the dollar): the year’s mean (derived).',
		cite: doc('nic-decreto-15-1936', 'a tipo oficial de cambio del 110% de córdoba a dólar')
	},
	{
		id: 'X-NIR',
		to: 'USD',
		ratio: (2.5 * 1.1 + 9.5 * 2) / 12,
		years: [1937, 1937],
		tier: 'C',
		note: '1.10 córdobas to the dollar until 16 March 1937, then 198% buying and 200% selling at the Banco Nacional: the year’s mean at the selling rate (derived). The rate was declared free for most dealings in December.',
		cite: doc(
			'nic-cambio-1937',
			'Se fija el 200% como tipo de cambio de Córdoba a Dólar para las ventas'
		)
	},
	{
		id: 'X-NIR',
		to: 'USD',
		ratio: Math.sqrt(2 * 5),
		years: [1938, 1938],
		tier: 'D',
		note: 'Between 2 córdobas to the dollar, before the rate was declared free in December 1937, and the official 5 of December 1938: the geometric mean (derived). No rate for the year itself was found.',
		cite: book('lon-money-banking-1945', 75, 'Cordoba 20.00 20.00')
	},
	{
		id: 'X-NIR',
		to: 'USD',
		ratio: 5,
		years: [1939, 1944],
		tier: 'B',
		note: 'The official rate, 20 US cents a córdoba each December from 1938 to 1944 (League of Nations, Money and Banking, Table IX); the law of 1940 valued the córdoba at 0.17773 g of gold, 5 to the dollar.',
		cite: book('lon-money-banking-1945', 75, 'Cordoba 20.00 20.00')
	},
	{
		id: 'X-NIR',
		to: 'USD',
		ratio: 5,
		years: [1945, 1945],
		tier: 'B',
		note: 'From March 1945 the banks bought dollars at 500 córdobas for 100 and sold them at 503.75.',
		cite: doc('nic-divisas-1945', 'Compra - C$ 500.00 X US$ 100.00')
	},
	// R-136: Saint Pierre and Miquelon's franc, and British Honduras's Jamaica currency.
	{
		id: 'X-PMF',
		to: 'X-FRR',
		ratio: 1,
		years: [1890, 1945],
		tier: 'B',
		note: 'The French franc, with local notes in francs; Canadian dollars circulated at 5.4 francs.',
		cite: wiki(
			'Saint Pierre and Miquelon franc',
			'The exchange rate of 5.4 francs = 1 dollar was used on the island'
		)
	},
	{
		id: 'X-PMF',
		to: 'XAF',
		ratio: 1,
		years: [1946, 1972],
		tier: 'B',
		note: 'A franc tied to the CFA franc, as in Réunion, which spared it some of the French franc’s devaluations. The islands’ notes were French Equatorial Africa’s, overprinted.',
		cite: doc(
			'liganda-pm',
			'was attached to the African currency area, creating the Saint-Pierre and Miquelon CFA Franc'
		)
	},
	{
		id: 'X-BZC',
		to: 'GBP',
		ratio: (6 + 8 / 12) / (4 + 4 / 12),
		years: [1784, 1824],
		tier: 'C',
		note: 'Jamaica currency, in which the Spanish dollar was 6s 8d, against the dollar’s 4s 4d in sterling, the rating the order of 1825 used: £1 10s 9d currency to the pound sterling (derived).',
		cite: book('chalmers-1893', 140, 'the basis of')
	},
	{
		id: 'X-BZC',
		to: 'GBP',
		ratio: 5 / 3,
		years: [1825, 1854],
		tier: 'B',
		note: 'From 1825 the colony, like Jamaica, rated the British shilling at a quarter-dollar, 1s 8d currency: £1 13s 4d currency to the pound sterling.',
		cite: book('chalmers-1893', 141, 'British Honduras copied Jamaica in this proceeding.')
	},
	...INDEX_UNIT_PEGS,
	...UVC_PEGS,
	// R-136: the URV, at par with the dollar.
	{
		id: 'X-BRU',
		to: 'USD',
		ratio: 1,
		years: [1994, 1994],
		tier: 'B',
		note: 'The URV was set each day at par with the dollar’s rate in cruzeiros reais, from 1 March to 30 June 1994.',
		cite: wiki(
			'Unidade real de valor',
			'had a fixed parity of 1-to-1 to the daily U.S. dollar exchange rate'
		)
	},
	// R-136: British Honduras's dollar, from Chalmers (1893).
	{
		id: 'X-BZH',
		to: 'GBP',
		ratio: 5,
		years: [1855, 1875],
		tier: 'B',
		note: 'The act of 1855 kept accounts in dollars at 4 shillings sterling, the doubloon’s sixteenth, as the colony had reckoned since 1825.',
		cite: book('chalmers-1893', 142, [
			'shall be computed at the rate of',
			'of sterling money of Great Britain for each dollar'
		])
	},
	{
		id: 'X-BZH',
		to: 'X-GTP',
		ratio: 1,
		years: [1876, 1878],
		tier: 'C',
		note: 'Gold had left the colony, and its dollars were silver, mostly Guatemalan and Peruvian, worth 3s 4d at most. Taken as the Guatemalan dollar.',
		cite: book('chalmers-1893', 144, 'the Guatemalan dollar sank to be worth scarcely')
	},
	{
		id: 'X-BZH',
		to: 'MXP',
		ratio: 1,
		years: [1879, 1884],
		tier: 'C',
		note: 'The merchants’ agreement of 1879 took the Mexican dollar as 100 cents, and the Guatemalan and Chilean dollars and the Peruvian sol at 87½.',
		cite: book('chalmers-1893', 144, 'whilst the Mexican dollar should be taken as 100 cents')
	},
	{
		id: 'X-BZH',
		to: 'PES',
		ratio: 1,
		years: [1885, 1886],
		tier: 'C',
		note: 'From May 1885 the merchants took the Peruvian, Chilean and Honduran dollars at 100 cents, and the Mexican at 106¼.',
		cite: book('chalmers-1893', 144, 'would receive and pay the Peruvian and Chilian and')
	},
	{
		id: 'X-BZH',
		to: 'X-GTP',
		ratio: 1,
		years: [1887, 1893],
		tier: 'B',
		note: 'The Royal Proclamation of 15 September 1887 made the Guatemalan dollar the standard, with the Chilean dollar and the Peruvian sol equal to it.',
		cite: book('chalmers-1893', 145, 'the Guatemalan dollar was made the standard of value')
	},
	// R-136: the islands' dollar of account, 4s 2d sterling.
	{
		id: 'X-XWA',
		to: 'GBP',
		ratio: 4.8,
		years: [1838, 1951],
		tier: 'B',
		note: 'The dollar of account, 4s 2d sterling: the rating of the order in council of 1838, which merchants kept after sterling became the legal money. Trinidad’s private accounts were kept only in dollars.',
		cite: book('chalmers-1893', 59, 'the dollar of account being 4s. 2d. sterling')
	},
	// R-136: colonial units at par with the money of their mother country.
	{
		id: 'X-BMP',
		to: 'GBP',
		ratio: 1,
		years: [1842, 1969],
		tier: 'B',
		note: 'Equal to sterling, which circulated beside it.',
		cite: wiki('Bermudian pound', 'It was equivalent to sterling, alongside which it circulated')
	},
	{
		id: 'X-CWG',
		to: 'NLG',
		ratio: 1,
		years: [1827, 1940],
		tier: 'B',
		note: 'The Dutch guilder itself, with notes for Curaçao from 1892 and coins from 1900, until the German occupation of the Netherlands broke the link.',
		cite: wiki(
			'Netherlands Antillean guilder',
			'the first banknotes and coins, denominated in the Dutch currency, introduced in 1892 and 1900'
		)
	},
	{
		id: 'X-BCD',
		to: 'CAD',
		ratio: 1,
		years: [1865, 1871],
		tier: 'B',
		note: 'Equal to the Canadian dollar, whose coins circulated.',
		cite: wiki(
			'British Columbia dollar',
			'was equivalent to the Canadian dollar, which replaced it'
		)
	},
	{
		id: 'X-PGP',
		to: 'X-AUP',
		ratio: 1,
		years: [1915, 1965],
		tier: 'B',
		note: 'Equal to the Australian pound, whose notes circulated; New Guinea had its own coins in 1929–45.',
		cite: wiki('New Guinean pound', 'was equal to the Australian pound')
	},
	{
		id: 'X-SBP',
		to: 'GBP',
		ratio: 1,
		years: [1899, 1929],
		tier: 'B',
		note: 'Sterling coin, with local notes from 1916 and Australian money from 1920, while the Australian pound equalled sterling.',
		cite: wiki(
			'Solomon Islands pound',
			'Initially, sterling coin circulated, supplemented by local banknotes from 1916.'
		)
	},
	{
		id: 'X-SBP',
		to: 'X-AUP',
		ratio: 1,
		years: [1930, 1934],
		tier: 'C',
		note: 'When the Australian pound left sterling, the islands were unsure for some years which of the two their pound was. The Australian one is assumed, as the outcome was.',
		cite: wiki('Solomon Islands pound', 'This uncertainty prevailed into the mid-1930s')
	},
	{
		id: 'X-SBP',
		to: 'X-AUP',
		ratio: 1,
		years: [1935, 1965],
		tier: 'B',
		note: 'The Australian pound, by the King’s regulations.',
		cite: wiki(
			'Solomon Islands pound',
			'As such, the British Solomon Islands Protectorate followed the course of Australia.'
		)
	},
	// R-136: Peru's inca, a gold unit on paper.
	{
		id: 'X-PEI',
		to: 'GBP',
		ratio: 5,
		years: [1880, 1880],
		tier: 'C',
		note: 'The decree of March 1880: 48 pence, five to the pound. The notes came out in November. On 28 December the government changed paper soles for them at 15.40, which at 12.5 paper soles to the silver one is still about 48 pence (derived).',
		cite: armas2001(75, 'de 48 peniques dividido en cinco pesetas')
	},
	{
		id: 'X-PEI',
		to: 'X-PEB',
		ratio: 0.1,
		years: [1881, 1882],
		tier: 'C',
		note: 'The government of García Calderón changed the incas into paper soles, ten to the inca, and stamped them “emisión fiscal”.',
		cite: dargent2021(
			171,
			'se dispuso que los Incas fueran convertidos en soles a razón de 10 soles por Inca'
		)
	},
	// R-136: Peru's gold pound, beside the sol.
	{
		id: 'X-PEL',
		to: 'GBP',
		ratio: 1,
		years: [1898, 1900],
		tier: 'C',
		note: 'The libra was struck to the standard of the British sovereign.',
		cite: wiki('Peruvian libra', 'The gold pound was equal to the British sovereign.')
	},
	{
		id: 'X-PEL',
		to: 'PES',
		ratio: 0.1,
		years: [1901, 1930],
		tier: 'B',
		note: 'Ten soles to the libra, by the gold standard of 1901.',
		cite: wiki(
			'Peruvian libra',
			'In 1901, Peru adopted a gold standard based on the pound worth 10 soles.'
		)
	},
	// R-129: New South Wales currency, the local pound beside sterling. Premiums per cent, so 1 + the premium:
	// the Sydney Hospital contractors' quarters (Butlin, p. 100), then Sydney's rates on London (pp. 179–180).
	...(
		[
			[1811, 1.2, 'two quarters: 20 and 20'],
			[1812, 1.3375, 'the quarters: 20, 25, 40 and 50'],
			[1813, 1.4375, 'the quarters: 50, 50, 50 and 25'],
			[1814, 1.25, 'all four quarters: 25'],
			[1815, 1.4375, 'the quarters: 25, 50, 50 and 50']
		] as const
	).map(([year, ratio, quarters]): Peg => ({
		id: 'X-AUC',
		to: 'GBP',
		ratio,
		years: [year, year],
		tier: 'C',
		note: `Our mean of the premium per cent on sterling paid by the contractors of Sydney Hospital, ${quarters}. Other bargains differed.`,
		cite: butlin1953(100, [
			'These rates, it must be repeated, are not the rate of exchange but the average rates at which the contractors made their payments.',
			`${year} ${year === 1811 ? '30 September' : '1st Quarter'}`
		])
	})),
	{
		id: 'X-AUC',
		to: 'GBP',
		ratio: 1.25,
		years: [1809, 1809],
		tier: 'D',
		note: 'Rough: one Sydney shopkeeper took a fifth off prices for those who paid in sterling, so 1.25 of currency to the pound sterling.',
		cite: butlin1953(
			72,
			'In 1809 a shopkeeper gave 4s. in the pound discount to those who would pay “sterling”'
		)
	},
	{
		id: 'X-AUC',
		to: 'GBP',
		ratio: 1.25,
		years: [1823, 1823],
		tier: 'D',
		note: 'Rough: the premium on bills on London in one month, May, 25 per cent. It began in 1822 at 5 or less.',
		cite: book('chalmers-1893', 247, [
			'the merchant was compelled to offer a high premium for these bills',
			'at 25 per cent.'
		])
	},
	{
		id: 'X-AUC',
		to: 'GBP',
		ratio: 1 + (15.75 + 14.375 + 15) / 300,
		years: [1824, 1824],
		tier: 'C',
		note: 'Our mean of three premiums on London quoted in Sydney: 15¾ per cent in July, 14⅜ in October and 15 in November.',
		cite: butlin1953('179–180', ['Premiums on sterling, Sydney on London were', '1824 July'])
	},
	{
		id: 'X-AUC',
		to: 'GBP',
		ratio: 1 + (14 + 13 + 2 / 3 + 13 + 1 / 3 + 14.75 + 17 + 1 / 3) / 500,
		years: [1825, 1825],
		tier: 'C',
		note: 'Our mean of five premiums on London quoted in Sydney, from 13⅓ to 17⅓ per cent.',
		cite: butlin1953('179–180', ['Premiums on sterling, Sydney on London were', '1825 March'])
	},
	{
		id: 'X-AUC',
		to: 'GBP',
		ratio: 60 / 52,
		years: [1826, 1828],
		tier: 'B',
		note: 'Derived from a fixed rate. The Spanish dollar was five shillings of currency, and the government took it at 4s 4d sterling: 1.154 to the pound sterling.',
		cite: butlin1953(
			179,
			'At 4s. 4d. sterling per dollar the local valuation of 5s. “currency” represented a premium of 15.38 per cent.'
		)
	},
	// R-024 (2026-12-16, the user's choice): Mauritius's colonial dollar at two rupees, as Chalmers says it was
	// reckoned, not the legal 4 shillings of 1826, which he says did not hold. Before 1835 by the Mughal
	// rupee's silver (ancient.ts, MAURITIUS).
	{
		id: 'X-MUD',
		to: 'INR',
		ratio: 0.5,
		years: [1835, 1876],
		tier: 'C',
		note: 'Derived from a fixed rate. The colonial dollar of account was still reckoned at two rupees, worth about 3s 8d, though the law rated it at 4 shillings; in about 1852–1866 British coin drove the rupee from the island. In 1877 the rupee replaced the dollar at two to one.',
		cite: book('chalmers-1893', 366, [
			'the Colonial dollar of account was still regarded as consisting of two rupees',
			'worth about 3 s, 8d. sterling'
		])
	},
	// R-024 (2026-12-16): the livre of Saint-Domingue against the franc; before 1796 against the livre tournois's
	// silver (ancient.ts, SAINT_DOMINGUE).
	{
		id: 'X-HTL',
		to: 'X-FRR',
		ratio: 1.5 * (81 / 80),
		years: [1796, 1813],
		tier: 'D',
		note: 'Derived from a fixed rate. The par of 150 to 100 livres tournois carried on to the gourde of 1813, with the franc at 81/80 livre: no rate is known for these years.',
		cite: read(
			'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 282',
			'https://archive.org/details/moneyexchangeine0000mccu',
			'From 1727 till 1775, and well beyond that year, the par of exchange for the French colonies (other than Canada) was 150 livres colonial currency per 100 livres tournois.'
		)
	},
	// R-024 (2026-12-16): the Romanian leu between its law of 1867 and its yearly rates (1882).
	{
		id: 'X-ROE',
		to: 'X-FRR',
		ratio: 1,
		years: [1867, 1881],
		tier: 'C',
		note: 'Derived from a fixed rate. The law of 22 April 1867 made the leu the franc’s equal in silver and gold, and French 20-franc pieces passed at par for 20 lei. Romania’s own coin was scarce (the first lei were struck in 1870), and before 1878 Russian silver roubles, rated high, drove native coin out, so the par is the legal value, not a market rate.',
		cite: wiki('Romanian leu', [
			'On 22 April 1867, a bimetallic currency was adopted, with the leu equal to 5 grams of 83.5% silver or 0.29032 grams of gold.',
			'French 20-franc pieces (equal at par to 20 lei)',
			'Before 1878 the silver Russian ruble was valued so highly as to drive the native coins out of circulation.'
		])
	},
	{
		id: 'X-GYB',
		to: 'GBP',
		ratio: 4.8,
		years: [1839, 1951],
		tier: 'B',
		note: 'Derived from a fixed rate. The dollar was four shillings and twopence: 4.80 to the pound.',
		cite: wiki(
			'Guyanese dollar',
			'at a standard conversion rate of one dollar for every four shillings and twopence'
		)
	},
	{
		id: 'X-VID',
		to: 'USD',
		ratio: 1.0363,
		years: [1904, 1934],
		tier: 'B',
		note: 'Derived from a fixed rate. From 1904 the daler was 5 francs, the franc equal to the French franc; it was exchanged at 1.0363 daler to the US dollar.',
		cite: wiki('Danish West Indian daler', [
			'The franc was equal to the French franc',
			'with 1 dollar = 1.0363 daler'
		])
	},
	{
		id: 'X-HIP',
		to: 'USD',
		ratio: 1,
		years: [1847, 1898],
		tier: 'B',
		note: 'Derived from a fixed rate. The Hawaiian dollar was equal to the US dollar.',
		cite: wiki('Hawaiian dollar', 'It was equal to the United States dollar')
	},
	{
		id: 'X-TZR',
		to: 'INR',
		ratio: 1,
		years: [1890, 1903],
		tier: 'B',
		note: 'Derived from a fixed rate. The rupie was equal to the Indian rupee until 1904.',
		cite: wiki(
			'German East African rupie',
			'The Rupie was initially equivalent to the Indian rupee.'
		)
	},
	{
		id: 'X-TZR',
		to: 'X-DEG',
		ratio: 0.75,
		years: [1904, 1914],
		tier: 'B',
		note: 'Derived from a fixed rate. From 1904, 15 rupien were 20 marks: 0.75 rupie to the mark.',
		cite: wiki(
			'German East African rupie',
			'At the same time, a fixed exchange rate of 15 Rupien = 20 German Mark was established.'
		)
	},
	{
		id: 'X-SKD',
		to: 'X-SSD',
		ratio: 1,
		years: [1898, 1938],
		tier: 'B',
		note: 'Derived from a fixed rate. The Sarawak dollar was at par with the Straits dollar.',
		cite: wiki(
			'Sarawak dollar',
			'The dollar remained at par with the Straits dollar and its successor the Malayan dollar'
		)
	},
	{
		id: 'X-SKD',
		to: 'X-MYD',
		ratio: 1,
		years: [1939, 1952],
		tier: 'B',
		note: 'Derived from a fixed rate. The Sarawak dollar was at par with the Malayan dollar.',
		cite: wiki(
			'Sarawak dollar',
			'The dollar remained at par with the Straits dollar and its successor the Malayan dollar'
		)
	},
	{
		id: 'X-ERT',
		to: 'ITL',
		ratio: 0.2,
		years: [1890, 1921],
		tier: 'B',
		note: 'Derived from a fixed rate. The tallero was worth five lire.',
		cite: wiki('Eritrean tallero', 'It was worth five lire')
	},
	{
		id: 'X-SOR',
		to: 'INR',
		ratio: 1,
		years: [1909, 1925],
		tier: 'B',
		note: 'Derived from a fixed rate. The rupia was equal to the Indian rupee.',
		cite: wiki(
			'Italian Somaliland rupia',
			'The rupia replaced several currencies, including the Maria Theresa thaler and the Indian rupee, to which it was equal.'
		)
	},
	{
		id: 'X-SOM',
		to: 'X-EAS',
		ratio: 1,
		years: [1950, 1962],
		tier: 'B',
		note: 'Derived from a fixed rate. The somalo was equal to the East African shilling.',
		cite: wiki(
			'Somali somalo',
			'The somalo replaced the East African shilling at par and remained equal to it.'
		)
	},
	{
		id: 'X-VEV',
		to: 'X-FRR',
		ratio: 0.2,
		years: [1872, 1879],
		tier: 'C',
		note: 'Derived. The venezolano was five bolívares (the law of 1879), and the bolívar 4.5 g of fine silver, the franc of the Latin Monetary Union: 0.2 venezolano to the franc.',
		cite: wiki('Venezuelan venezolano', 'with the bolívar at 5 bolívares = 1 venezolano')
	},
	{
		id: 'X-OMS',
		to: 'GBP',
		ratio: 1,
		years: [1970, 1972],
		tier: 'B',
		note: 'Derived from a fixed rate. The Saidi rial was equal to the pound sterling.',
		cite: wiki('Omani rial', 'It was equal to the British pound sterling')
	},
	{
		id: 'X-LTA',
		to: 'X-DEP',
		ratio: 1,
		years: [1919, 1921],
		tier: 'B',
		note: 'Derived from a fixed rate. The auksinas was the German ostmark, at par with the papiermark.',
		cite: wiki('Lithuanian auksinas', 'The exchange rate was set 1:1 with German Papiermark')
	},
	{
		id: 'X-LTA',
		to: 'X-DEP',
		ratio: 1,
		years: [1922, 1922],
		tier: 'D',
		note: `Derived from a fixed rate. The auksinas was the German ostmark, at par with the papiermark. ${MARK_COLLAPSE}`,
		cite: wiki('Lithuanian auksinas', 'The exchange rate was set 1:1 with German Papiermark')
	},
	{
		id: 'X-TNR',
		to: 'X-FRR',
		ratio: 1 / 0.6,
		years: [1887, 1890],
		tier: 'B',
		note: 'Derived from a fixed rate. From 1887 the 25-rial gold coin was worth 15 French francs: one rial was 60 centimes, the rate at which the franc replaced it in 1891.',
		cite: wiki('Tunisian rial', [
			'In 1887, the gold content of the 25 rial coin was slightly reduced to make it equivalent to 15 French francs.',
			'(more conveniently expressed as 1 rial = 60 centimes)'
		])
	},
	{
		// From 1892 it fell with the Spanish peseta, then on its own: sources/gap-years-r014.ts.
		id: 'X-MAR',
		to: 'X-FRR',
		ratio: 1 / 5,
		years: [1882, 1891],
		tier: 'C',
		note: 'Its nominal rate. Before the First World War the Moroccan rial was reckoned at 5 French francs, and Spanish silver, which passed beside it at the same value, was still near par in 1891. The article gives no start; the years are the rial’s first.',
		cite: wiki(
			'Moroccan franc',
			'Before the first World War, the Moroccan rial was worth 5 French francs.'
		)
	},
	{
		id: 'X-EAF',
		to: 'GBP',
		ratio: 10,
		years: [1920, 1920],
		tier: 'B',
		note: 'Derived from a fixed rate. One florin was two shillings sterling.',
		cite: wiki('East African florin', 'The florin was equivalent to 2 shillings sterling.')
	},
	// R-095: not 1942–1944, when the Japanese rupee circulated.
	{
		id: 'X-MMR',
		to: 'INR',
		ratio: 1,
		years: [1852, 1941],
		tier: 'B',
		note: 'Derived from a fixed rate. Burma used the Indian rupee from 1852, and its own notes and coins at par with it from 1937 (from 1948 independently); the Japanese rupee of 1942–1945 is not this currency.',
		cite: wiki('Burmese rupee', [
			'When Burma was conquered by the British, the Indian rupee replaced the kyat at par.',
			'It was equal in value to the Indian rupee.'
		])
	},
	{
		id: 'X-MMR',
		to: 'INR',
		ratio: 1,
		years: [1945, 1951],
		tier: 'B',
		note: 'Derived from a fixed rate. Burma used the Indian rupee from 1852, and its own notes and coins at par with it from 1937 (from 1948 independently); the Japanese rupee of 1942–1945 is not this currency.',
		cite: wiki('Burmese rupee', [
			'When Burma was conquered by the British, the Indian rupee replaced the kyat at par.',
			'It was equal in value to the Indian rupee.'
		])
	},
	{
		id: 'X-ECP',
		to: 'X-FRR',
		ratio: 1 / 5,
		years: [1856, 1883],
		tier: 'C',
		note: 'Derived from a fixed rate. One peso was five French francs.',
		cite: wiki(
			'Ecuadorian peso',
			'In 1856, the currency was pegged to the French franc, with 1 peso = 5 francs.'
		)
	},
	{
		id: 'PES',
		to: 'X-FRR',
		ratio: 1 / 5,
		years: [1863, 1874],
		tier: 'C',
		note: 'Derived from a fixed rate. One sol was five French francs.',
		cite: wiki(
			'Peruvian sol (1863–1985)',
			'The sol was initially pegged to the French franc at a rate of 1 sol = 5 francs'
		)
	},
	{
		id: 'PES',
		to: 'GBP',
		ratio: 10,
		years: [1901, 1914],
		tier: 'B',
		note: 'Derived from a fixed rate. Ten soles were a pound sterling.',
		cite: wiki(
			'Peruvian sol (1863–1985)',
			'The peg to the franc was replaced in 1901 by a link to sterling at a rate of 10 soles = 1 pound'
		)
	},
	{
		id: 'ECS',
		to: 'GBP',
		ratio: 10,
		years: [1899, 1913],
		tier: 'B',
		note: 'Derived from a fixed rate. One sucre was two shillings sterling.',
		cite: wiki('Ecuadorian sucre', 'equivalent to 2 shillings sterling')
	},
	{
		id: 'COP',
		to: 'GBP',
		ratio: 5,
		years: [1907, 1914],
		tier: 'C',
		note: 'Derived from a fixed rate. Five pesos were a pound sterling.',
		cite: wiki('Colombian peso', '5 pesos = 1 pound')
	},
	{
		id: 'VEB',
		to: 'X-FRR',
		ratio: 1,
		years: [1887, 1914],
		tier: 'C',
		note: 'Derived from a fixed rate. One gold bolívar was one gold franc.',
		cite: wiki('Venezuelan bolívar', 'following the principles of the Latin Monetary Union')
	},
	{
		id: 'X-TWY',
		to: 'JPY',
		ratio: 1,
		years: [1895, 1945],
		note: 'Derived from a fixed rate. One Taiwanese yen was one Japanese yen.',
		cite: wiki('Taiwanese yen', 'It was on a par with and circulated alongside the Japanese yen.')
	},
	{
		id: 'X-KRY',
		to: 'JPY',
		ratio: 1,
		years: [1910, 1944],
		note: 'Derived from a fixed rate. One Korean yen was one Japanese yen.',
		cite: wiki('Korean yen', 'It was pegged to the Japanese yen at par')
	},
	{
		id: 'X-ICP',
		to: 'X-FRR',
		ratio: 1 / 10,
		years: [1931, 1940],
		note: 'Derived from a fixed rate. One piastre was 10 French francs.',
		cite: wiki(
			'French Indochinese piastre',
			'the piastre was pegged to the franc at a rate of 1 piastre = 10 francs'
		)
	},
	{
		id: 'X-ICP',
		to: 'X-FRR',
		ratio: 1 / 17,
		years: [1946, 1952],
		tier: 'C',
		note: 'Derived from a fixed rate. One piastre was officially 17 French francs. In Indochina it was worth about 10.',
		cite: wiki(
			'French Indochinese piastre',
			'This increased rate created huge financial opportunity by exchanging piastres into francs since the real value of piastres remained around 10 francs in Indochina'
		)
	},
	{
		id: 'X-TNF',
		to: 'X-FRR',
		ratio: 1,
		years: [1891, 1957],
		note: 'Derived from a fixed rate. One Tunisian franc was one French franc.',
		cite: wiki('Tunisian franc', 'was equivalent to the French franc')
	},
	{
		id: 'X-LSP',
		to: 'X-FRR',
		ratio: 1 / 20,
		years: [1920, 1940],
		note: 'Derived from a fixed rate. One pound was 20 French francs.',
		cite: wiki(
			'Syrian pound',
			'The pound (or livre in French) was introduced in 1919 and was set at a value of 20 francs.'
		)
	},
	{
		id: 'X-LSP',
		to: 'GBP',
		ratio: 8.83125,
		years: [1941, 1945],
		note: 'Derived from a fixed rate. The pound was fixed at 8.83125 to the pound sterling.',
		cite: wiki(
			'Syrian pound',
			'the peg to the French franc was replaced by a peg to sterling of LS 8.83125 = £1'
		)
	},
	{
		id: 'X-LSP',
		// To the dollar, at the franc's official 119.107: the franc's black market (R-174) isn't this pound's.
		to: 'USD',
		ratio: 119.107 / 54.35,
		years: [1946, 1947],
		tier: 'C',
		note: 'Derived from fixed rates. One pound was 54.35 French francs, and the dollar 119.107 francs officially. The pound had a free market of its own, where a dollar cost more.',
		cite: wiki(
			'Syrian pound',
			'the pound was pegged once again to the franc at a rate of LS 1 = 54.35 F'
		)
	},
	{
		id: 'X-LUR',
		to: 'BEF',
		ratio: 1,
		years: [1854, 1927],
		note: 'Derived from a fixed rate. One Luxembourg franc was one Belgian franc.',
		cite: wiki(
			'Luxembourg franc',
			'In 1854, Luxembourg began issuing its own franc, at par with the Belgian franc (BF/FB).'
		)
	},
	{
		// R-038: the unit of account. A copper coin of 1 mon was 10 of these (multiples.ts).
		id: 'X-JPC',
		to: 'JPY',
		ratio: 10_000,
		years: [1871, 1891],
		tier: 'C',
		note: 'Derived from a fixed rate: 10,000 mon to the ryō by the order of 1869, and one ryō to the yen in 1871. This is the mon as a unit of account. Coins passed for other amounts: a copper coin of 1 mon was reckoned at 10 mon, and one of 100 mon at 80.',
		cite: book('fujimoto-2022', 72, [
			'従来価位とは、1869年、1 両を10貫文とする公定相場',
			'新貨条例は1 両を1 円としたから、1 円＝鉄銭10貫文となり',
			'旧称では1 枚80文'
		])
	},
	{
		// 1942 only, as for Burma's and Java's occupation notes: the par is given for the changeover
		// (the peg to the yen ran to 1945), and nothing found says what the notes bought later.
		id: 'X-XOP',
		to: 'X-AUP',
		ratio: 1,
		years: [1942, 1942],
		tier: 'C',
		note: 'At par with the Australian pound: the rate set by the Japanese occupation authorities when they put their notes in its place, not a market rate. Exchange into yen was restricted in practice. No source found says what the notes were worth in trade, then or later in the occupation.',
		cite: doc('schuler-australia-2005', [
			'Oceanic shillings were substituted for Australian pounds at 20 Oceanic shillings = 20 Australian shillings',
			'Convertibility into Japanese yen was in practice restricted.'
		])
	},
	{
		id: 'X-MYD',
		to: 'GBP',
		ratio: 60 / 7,
		years: [1939, 1941],
		note: 'Derived from a fixed rate. The dollar was fixed at two shillings and four pence sterling.',
		cite: wiki(
			'Malayan dollar',
			'with 1 dollar = two shillings four pence sterling (60 dollars = 7 pounds)'
		)
	},
	{
		id: 'X-GUR',
		to: 'GBP',
		ratio: 40 / 3,
		years: [1959, 1965],
		note: 'Derived from a fixed rate. The rupee was fixed at 13⅓ to the pound sterling.',
		cite: wiki('Gulf rupee', 'The Indian rupee was pegged to the British pound')
	},
	{
		// R-113 (2026-12-24): the sultan's announcement of 19 June 1966, and the exchange of May 1970.
		id: 'X-GUR',
		to: 'GBP',
		ratio: 40 / 3,
		years: [1966, 1970],
		tier: 'B',
		note: 'Derived from a fixed rate: 13⅓ rupees to the pound, as before 1966. From June 1966 this holds in Oman only, where the sultan kept the rupee at its old rate; India had devalued it with its own. Kuwait had left it in 1961 and Bahrain in 1965, and Qatar and the Trucial States left it in 1966.',
		cite: doc('schuler-asia-2005', [
			'fixed; 13-1/3 (Omani) Indian-issued Gulf rupees',
			'Gulf rupees still in Oman were exchanged at 13-1/3 Gulf rupees = 1 rial Saidi.'
		])
	},
	{
		id: 'X-AOG',
		to: 'PTE',
		ratio: 1,
		years: [1928, 1958],
		note: 'Derived from a fixed rate. One angolar was one Portuguese escudo.',
		cite: wiki('Angolan escudo', 'The angolar was pegged at parity with the Portuguese escudo')
	},
	{
		id: 'X-AOM',
		to: 'X-PTR',
		ratio: 1,
		years: [1801, 1910],
		note: 'Derived from a fixed rate. One Angolan real was one Portuguese real.',
		cite: wiki('Angolan real', 'It was equal to the Portuguese real.')
	},
	{
		// After Portugal's escudo of 1911 (1,000 réis), until Angola's own in 1914 (derived).
		id: 'X-AOM',
		to: 'PTE',
		ratio: 1000,
		years: [1911, 1914],
		tier: 'C',
		note: 'Derived: one Angolan real was one Portuguese real, and Portugal’s escudo of 1911 was 1,000 réis.',
		cite: wiki('Angolan real', 'It was equal to the Portuguese real.')
	},
	{
		id: 'X-CVR',
		to: 'X-PTR',
		ratio: 1,
		years: [1801, 1910],
		note: 'Derived from a fixed rate. One Cape Verdean real was one Portuguese real.',
		cite: wiki('Cape Verdean real', 'It was equal to the Portuguese real.')
	},
	{
		id: 'X-CVR',
		to: 'PTE',
		ratio: 1000,
		years: [1911, 1914],
		tier: 'C',
		note: 'Derived: one Cape Verdean real was one Portuguese real, and Portugal’s escudo of 1911 was 1,000 réis.',
		cite: wiki('Cape Verdean real', 'It was equal to the Portuguese real.')
	},
	{
		id: 'X-GWR',
		to: 'X-PTR',
		ratio: 1,
		years: [1801, 1910],
		note: 'Derived from a fixed rate. One Guinean real was one Portuguese real.',
		cite: wiki('Portuguese Guinean real', 'It was equal to the Portuguese real.')
	},
	{
		id: 'X-GWR',
		to: 'PTE',
		ratio: 1000,
		years: [1911, 1914],
		tier: 'C',
		note: 'Derived: one Guinean real was one Portuguese real, and Portugal’s escudo of 1911 was 1,000 réis.',
		cite: wiki('Portuguese Guinean real', 'It was equal to the Portuguese real.')
	},
	// R-104: Guadeloupe's franc, by the premium its bank asked for francs payable in Paris at 90 days.
	{
		id: 'X-GPF',
		to: 'X-FRR',
		ratio: 1,
		years: [1826, 1852],
		tier: 'C',
		note: 'Taken at par. The royal ordinance of 30 August 1826 made the French franc the island’s unit of account. Before the colonial banks, French coin cost up to 3% more in the Antilles.',
		cite: doc('liganda-gp', 'French Franc (1795) at 1 : 1')
	},
	...GUADELOUPE_PREMIUM.map(({ years, percent, tier, how, cite }) => ({
		id: 'X-GPF',
		to: 'X-FRR',
		ratio: 1 + percent / 100,
		years,
		tier,
		note: `${how} A French franc cost ${(1 + percent / 100).toFixed(3)} Guadeloupe francs (derived). French money on the spot cost a little more: 4 points when the premium was 30%.`,
		cite
	})),
	// Martinique's, only where a source dates the premium on bills of exchange.
	...(
		[
			[
				1826,
				1852,
				0,
				'Before the island’s bank opened in 1853, bills on France were often at par and often below; French coin cost 2–3% more. The law’s rating of the gold doubloon, 86.40 francs, was about 5% above its worth in France.',
				book('basiege-1860', 3, [
					'qui se plaçaient auparavant, celles-ci de 2 à 3 pour 100 de',
					'celles-là souvent au pair, souvent aussi à escompte'
				])
			],
			[
				1853,
				1853,
				2,
				'Bills on France and French coin stood at a premium of 2%.',
				book('basiege-1860', 11, [
					'Les lettres de change et le numéraire français étaient cotés',
					'2 0/0'
				])
			],
			[
				1855,
				1855,
				7,
				'Bills on France and French coin stood at a premium of 7% in April 1855, after 5–6% a little before; one date, not the year’s average.',
				book('basiege-1860', 5, "s'était accrue et avait atteint le taux de 7 p. 100")
			],
			[
				1856,
				1856,
				7,
				'French coin stood at a premium of 7% at the beginning of 1856; one date, not the year’s average.',
				book('basiege-1860', 5, [
					"cote l'argent français à 7 p. 100",
					"Ceci se passait au commencement de l'année 1856."
				])
			],
			[
				1857,
				1857,
				11.75,
				'No dated rate found: the middle of 7% at the beginning of 1856 and 16.5% at the height of the crisis of 1858 (derived). Basiège has the premium rising through every step between.',
				book('basiege-1860', 11, 'que la prime passât par les chiffres')
			],
			[
				1858,
				1858,
				16.5,
				'In the crisis of 1857–58 the exchange on Paris rose to 15 and 18%; the middle, its height rather than an average.',
				DENIZET_1860
			],
			[
				1859,
				1859,
				15,
				'Bills on France and French coin stood at a premium of 15%. Another writer had the notes down by more than 16% in September 1858.',
				book('basiege-1860', 11, 'La prime était montée à 15 0/0.')
			],
			[1860, 1860, 2, 'The exchange on Paris was back at 2% in 1860.', DENIZET_1860],
			[
				1861,
				1861,
				1,
				'By 30 June 1861 the bank had drawn more than 6 million francs on the Comptoir d’escompte at a premium of less than 1%; 1 is the ceiling.',
				DENIZET_1861
			],
			[
				1862,
				1881,
				1,
				'The premium on the bank’s bills on Paris is given as not above 1% for the years to 1882–83; 1 is the ceiling, not an average.',
				book('denizet-1899', 173, 'la prime ne dépassant pas 1 %')
			],
			[
				1882,
				1882,
				1,
				'The premium on the bank’s bills on Paris was not above 1% in 1882–83.',
				book('denizet-1899', 173, 'la prime ne dépassant pas 1 %')
			]
		] as const
	).map(([from, to, percent, how, cite]) => ({
		id: 'X-MQF',
		to: 'X-FRR',
		ratio: 1 + percent / 100,
		years: [from, to] as [number, number],
		tier: ([1857, 1858, 1862].includes(from) ? 'D' : 'C') as Tier,
		note: `${how}${percent ? ` A French franc cost ${(1 + percent / 100).toFixed(4).replace(/0+$/, '')} Martinique francs (derived).` : ' Taken at par.'}`,
		cite
	})),
	// All three to 1937, from the colonial banks' yearly reports.
	...(
		[
			['X-GPF', 'Guadeloupe', GUADELOUPE, 1905],
			['X-MQF', 'Martinique', MARTINIQUE, 1883],
			['X-REF', 'Réunion', REUNION, 1880]
		] as const
	).flatMap(([id, island, steps, first]) =>
		yearlyPremiums(steps, first, 1937).map(({ year, percent, tier, cite }) => ({
			id,
			to: 'X-FRR',
			ratio: 1 + percent / 100,
			years: [year, year] as [number, number],
			tier,
			note: `The premium the bank of ${island} charged for francs in Paris, ${islandBasis(id, year)}, averaged over ${year} by the days each rate held: ${percent.toFixed(2)}%.${ISLAND_TIER[tier] ?? ''} A French franc cost ${(1 + percent / 100).toFixed(4)} ${island} francs (derived).`,
			cite
		}))
	),
	...yearlyPremiums(MARTINIQUE_ORDERS, 1938, 1943).map(({ year, percent, tier, cite }) => ({
		id: 'X-MQF',
		to: 'X-FRR',
		ratio: 1 + percent / 100,
		years: [year, year] as [number, number],
		tier,
		note: `The exchange charged in Martinique on money orders to France, set by the governor, averaged over ${year} by days: ${percent.toFixed(2)}%. The bank’s own rate isn’t known for these years; the charge changed on the same days as the bank’s in 1936 and 1937. A French franc cost ${(1 + percent / 100).toFixed(4)} Martinique francs (derived).`,
		cite
	})),
	// Réunion's, the same way to 1945; then the CFA franc's rates, which its own franc kept to the end of 1974.
	...REUNION_PREMIUM.map(({ years, percent, tier, how, cite }) => ({
		id: 'X-REF',
		to: 'X-FRR',
		ratio: 1 + percent / 100,
		years,
		tier,
		note: `${how}${percent ? ` A French franc cost ${(1 + percent / 100).toFixed(4).replace(/0+$/, '')} Réunion francs (derived).` : ''}`,
		cite
	})),
	{
		id: 'X-REF',
		to: 'X-FRR',
		ratio: 1 / 1.7,
		years: [1946, 1948],
		tier: 'B',
		note: 'Derived from a fixed rate. Réunion’s franc followed the CFA franc, worth 1.70 French francs from 26 December 1945 to October 1948.',
		cite: doc('liganda-re', 'Fixed French Franc (1795) at 1.7 : 1')
	},
	{
		id: 'X-REF',
		to: 'X-FRR',
		ratio: 1 / 2,
		years: [1949, 1959],
		tier: 'B',
		note: 'Derived from a fixed rate. Réunion’s franc, like the CFA franc, was worth 2 French francs from October 1948 to the end of 1959.',
		cite: doc('liganda-re', 'Fixed French Franc (1795) at 2 : 1')
	},
	{
		id: 'X-REF',
		to: 'FRF',
		ratio: 50,
		years: [1960, 1974],
		tier: 'B',
		note: 'Derived from a fixed rate: 50 Réunion francs to the new French franc.',
		cite: doc('liganda-re', 'Fixed French Franc (1958) at 1 : 50')
	},
	{
		id: 'X-PTI',
		to: 'X-PTR',
		ratio: 1.25,
		years: [1794, 1910],
		tier: 'C',
		note: 'Derived: the islands’ silver was struck 20% lighter from 1794, so that a coin of 240 réis on the mainland passed for 300 in the Azores: 1.25 island réis to the real. The premium is an average.',
		cite: doc('acoriano-oriental-2023', [
			'Os primeiros registos datam de 1750, mas com mais vigor a partir 1794.',
			'uma moeda de prata girava por 240 reis, aqui, a mesma moeda, girava por 300.'
		])
	},
	{
		id: 'X-PTI',
		to: 'PTE',
		ratio: 1250,
		years: [1911, 1931],
		tier: 'C',
		note: 'Derived: 1.25 island réis to the Portuguese real, and Portugal’s escudo of 1911 was 1,000 réis. The premium is an average.',
		cite: doc(
			'ptwiki-moeda-insulana',
			'Nos Açores circulou até 1931, com um ágio médio (desconto) de 25% em relação à moeda portuguesa.'
		)
	},
	{
		id: 'X-MZR',
		to: 'X-PTR',
		ratio: 1,
		years: [1801, 1910],
		tier: 'C',
		note: 'Derived from a fixed rate. One Mozambican real was one Portuguese real (an unsourced article).',
		cite: doc('enwiki-mz-real', 'It was equivalent to and circulated alongside the Portuguese real')
	},
	{
		id: 'X-MZR',
		to: 'PTE',
		ratio: 1000,
		years: [1911, 1914],
		tier: 'C',
		note: 'Derived: one Mozambican real was one Portuguese real, and Portugal’s escudo of 1911 was 1,000 réis.',
		cite: doc('enwiki-mz-real', 'It was equivalent to and circulated alongside the Portuguese real')
	},
	{
		id: 'X-STR',
		to: 'X-PTR',
		ratio: 1,
		years: [1801, 1910],
		note: 'Derived from a fixed rate. One São Tomé real was one Portuguese real.',
		cite: doc('enwiki-st-real', 'It was equivalent to the Portuguese real')
	},
	{
		id: 'X-STR',
		to: 'PTE',
		ratio: 1000,
		years: [1911, 1914],
		tier: 'C',
		note: 'Derived: one São Tomé real was one Portuguese real, and Portugal’s escudo of 1911 was 1,000 réis.',
		cite: doc('enwiki-st-real', 'It was equivalent to the Portuguese real')
	},
	{
		id: 'X-AOP',
		to: 'PTE',
		ratio: 1,
		years: [1914, 1928],
		note: 'Derived from a fixed rate. One Angolan escudo was one Portuguese escudo.',
		cite: wiki('Angolan escudo', 'was equivalent to the Portuguese escudo')
	},
	{
		id: 'X-STE',
		to: 'PTE',
		ratio: 1,
		years: [1914, 1976],
		note: 'Derived from a fixed rate. One São Tomé escudo was one Portuguese escudo.',
		cite: wiki('São Tomé and Príncipe escudo', 'It was equivalent to the Portuguese escudo')
	},
	{
		id: 'X-INP',
		to: 'INR',
		ratio: 1,
		years: [1835, 1958],
		note: 'Derived from a fixed rate. One rupia was one Indian rupee.',
		cite: wiki('Portuguese Indian rupia', 'The rupia was equal in value to the Indian rupee.')
	},
	{
		id: 'X-INE',
		to: 'PTE',
		ratio: 1,
		years: [1959, 1961],
		note: 'Derived from a fixed rate. One Portuguese Indian escudo was one Portuguese escudo.',
		cite: wiki('Portuguese Indian escudo', 'was equal in value to the Portuguese escudo')
	},
	{
		id: 'X-AOE',
		to: 'PTE',
		ratio: 1,
		years: [1958, 1976],
		note: 'Derived from a fixed rate. One Angolan escudo was one Portuguese escudo.',
		cite: wiki('Angolan escudo', 'was equivalent to the Portuguese escudo')
	},
	{
		id: 'MZE',
		to: 'PTE',
		ratio: 1,
		years: [1914, 1976],
		note: 'Derived from a fixed rate. One Mozambican escudo was one Portuguese escudo.',
		cite: wiki('Mozambican escudo', 'It was equal in value to the Portuguese escudo until 1977.')
	},
	{
		id: 'X-FJP',
		to: 'GBP',
		ratio: 1,
		years: [1873, 1929],
		note: 'Derived from a fixed rate. One Fijian pound was one pound sterling.',
		cite: wiki(
			'Fijian pound',
			'From its earliest days as a British colony, sterling coinage circulated in Fiji'
		)
	},
	{
		id: 'X-FJP',
		to: 'GBP',
		ratio: 1.11,
		years: [1934, 1966],
		note: 'Derived from a fixed rate. £111 Fijian to £100 sterling, fixed in 1933 and kept for 34 years.',
		cite: knapman1987('116, 119', [
			'a sterling exchange system with a fixed rate of £F111:£stg100',
			'the exchange rate so legitimated in fact would last for thirty-four years'
		])
	},
	{
		id: 'X-FJP',
		to: 'X-AUP',
		ratio: 1,
		years: [1930, 1930],
		tier: 'C',
		note: 'The banks in Fiji let its pound fall with the Australian pound all through 1930. Taken as equal to it.',
		cite: knapman1987(109, 'The Fiji pound depreciated with the Australian pound throughout 1930')
	},
	{
		id: 'X-FJP',
		to: 'GBP',
		ratio: 1.11,
		years: [1931, 1932],
		tier: 'B',
		note: 'The banks’ rate, £111 Fijian to £100 sterling. It settled there after 29 January 1931; it had been £125 for two weeks before.',
		cite: knapman1987(103, 'For two years, the Fiji exchange rate stayed at £F111:£stg100.')
	},
	{
		id: 'X-FJP',
		to: 'GBP',
		ratio: (298 * 1.11 + 67 * 1.25) / 365,
		years: [1933, 1933],
		tier: 'C',
		note: 'Our mean by days, 1.136: £125 Fijian to £100 sterling from 20 January to 27 March, and £111 for the rest of the year.',
		cite: knapman1987('103, 114, 116', [
			'on 20 January a new rate on London of £F125:£stg100 was announced',
			'From March 1933, £F111 again exchanged for £stg100.',
			'On 28 March'
		])
	},
	{
		id: 'X-TON',
		to: 'GBP',
		ratio: 1.25,
		years: [1937, 1966],
		note: 'Derived from a fixed rate. 1.25 Tongan pounds to the pound sterling: one was 16 shillings.',
		cite: read(
			'National Reserve Bank of Tonga, History of the Tongan paʻanga: 1936',
			'https://www.reservebank.to/index.php/banknotes/history-of-the-tongan-paanga',
			[
				'Tongan pound was devalued to 1.25 Tonga pounds = 1 pound sterling.',
				'Tongan pound equal to the Australian pound'
			]
		)
	},
	{
		id: 'X-WSP',
		to: 'X-GBP-NZ',
		ratio: 1,
		years: [1914, 1932],
		note: 'Derived from a fixed rate. The same pound as New Zealand’s.',
		cite: wiki(
			'Western Samoan pound',
			'In 1914, following the New Zealand occupation of German Samoa, the pound sterling replaced the German mark as the currency of the territory.'
		)
	},
	{
		id: 'X-WSP',
		to: 'X-NZP',
		ratio: 1,
		years: [1933, 1966],
		note: 'Derived from a fixed rate. One Western Samoan pound was one New Zealand pound.',
		cite: wiki(
			'Western Samoan pound',
			'the Samoan unit followed the same course as the New Zealand pound'
		)
	},
	{
		id: 'X-NHF',
		to: 'GBP',
		ratio: 176.625,
		years: [1941, 1943],
		tier: 'C',
		note: 'The Free French franc, held at 176.625 to the pound in New Caledonia and the other French possessions of the South Seas. The New Hebrides used New Caledonia’s notes.',
		cite: bisReport('Fourteenth', 1944, 32, [
			'New Caledonia and other South Sea possessions',
			'the rate of Fr.fcs 176.625 = £1 (and a dollar rate of Fr.fcs 43.80 = $1) was maintained even after February 1943'
		])
	},
	{
		id: 'X-NHF',
		to: 'GBP',
		ratio: 200,
		years: [1944, 1945],
		tier: 'C',
		note: 'The Free French franc, 200 to the pound from February 1944; January was still at 176.625. The CFP franc kept this value in December 1945.',
		cite: bisReport(
			'Fourteenth',
			1944,
			270,
			'By the new Franco-British agreement of February 1944 this rate was changed to 200 francs to the £'
		)
	},
	{
		id: 'X-NHF',
		to: 'XPF',
		ratio: 1,
		years: [1946, 1968],
		note: 'Derived from a fixed rate. The franc was part of the CFP franc.',
		cite: wiki('New Hebrides franc', 'Between 1945 and 1969, it was part of the CFP franc.')
	},
	{
		id: 'X-NHF',
		to: 'AUD',
		ratio: 100,
		years: [1969, 1972],
		note: 'Derived from a fixed rate. The franc was held at 100 to the Australian dollar.',
		cite: wiki(
			'New Hebrides franc',
			'maintained the relationship with the Australian dollar of 100 francs = 1 dollar until 1973'
		)
	},
	{
		id: 'X-NFD',
		to: 'GBP',
		ratio: 4.8,
		years: [1865, 1894],
		note: 'Derived from a fixed rate. The dollar was fixed at 4s 2d sterling (4.80 to the pound).',
		cite: wiki(
			'Newfoundland dollar',
			'the dollar replaced the pound at a rate of 1 dollar = 4 shillings 2 pence sterling or 1 pound = $4.80'
		)
	},
	{
		id: 'X-NFD',
		to: 'CAD',
		ratio: 1,
		years: [1895, 1948],
		note: 'Derived from a fixed rate. One Newfoundland dollar was one Canadian dollar.',
		cite: wiki(
			'Newfoundland dollar',
			'the value of the Newfoundland dollar was adjusted to set it equal to the Canadian dollar'
		)
	},
	{
		id: 'PHP',
		to: 'USD',
		ratio: 2,
		years: [1903, 1941],
		note: 'Derived from a fixed rate. The peso was fixed at two to the US dollar.',
		cite: wiki(
			'Philippine peso',
			'Its peg of ₱2 to the U.S. dollar was maintained until independence in 1946.'
		)
	},
	{
		id: 'DJF',
		to: 'X-FRR',
		ratio: 1,
		years: [1909, 1945],
		tier: 'C',
		note: 'At par with the French franc. The Bank of Indochina’s Djibouti notes could be changed into French money only within limits.',
		cite: doc('liganda-dj', 'The Djiboutian Franc was on par with the French Franc')
	},
	{
		// The IMF's schedule of 30 June 1947 (p. 74) has it among the CFA francs, at 1.70 French francs, and so
		// has the BIS (1950). Liganda says Somaliland “did not take over the CFA Franc”.
		id: 'DJF',
		to: 'X-FRR',
		ratio: 1 / 1.7,
		years: [1946, 1947],
		note: 'Derived from a fixed rate. One franc was 1.70 French francs, as for the CFA franc. The par value agreed with the IMF was 70 to the US dollar.',
		cite: book('imf-ar-1949', 58, 'was 70 Djibouti francs per U. S. dollar')
	},
	{
		id: 'DJF',
		to: 'USD',
		ratio: 126,
		years: [1948, 1948],
		note: 'Fixed at 126 to the US dollar from 25 January 1948, when France changed its exchange system.',
		cite: book(
			'imf-ar-1949',
			58,
			'the exchange rate of the Djibouti franc was fixed at 126 to the U. S. dollar'
		)
	},
	{
		// West Germany's yearbook of 1967 (p. 385) has the same parity, from 22 March 1949.
		id: 'DJF',
		to: 'USD',
		ratio: 214.392,
		years: [1949, 1969],
		note: 'Derived from a fixed rate. The franc was fixed at 214.392 to the US dollar in March 1949.',
		cite: wiki(
			'Djiboutian franc',
			'In 1949, an independent Djiboutian franc came into being when the local currency was pegged to the US dollar at a rate of 214.392 francs = 1 dollar.'
		)
	},
	{
		id: 'BZD',
		to: 'USD',
		ratio: 1,
		years: [1894, 1949],
		note: 'Derived from a fixed rate. One British Honduras dollar was one US dollar, until the devaluation of 31 December 1949.',
		cite: wiki(
			'Belize dollar',
			'The current rate with the US dollar reflects the devaluation of 50% in relation to the original parity with the US dollar in 1885, which last applied in 1949.'
		)
	},
	{
		id: 'BZD',
		to: 'GBP',
		ratio: 4,
		years: [1950, 1977],
		note: 'Derived from a fixed rate. The dollar was fixed at four to the pound sterling.',
		cite: wiki('Belize dollar', 'In 1978, the link to the British pound of BZ$4 = £1 was abandoned')
	},
	{
		id: 'LKR',
		to: 'INR',
		ratio: 1,
		years: [1885, 1947],
		tier: 'C',
		note: 'Derived from a fixed rate. Ceylon’s notes and Indian rupees were exchanged one for one. The source doesn’t say until when.',
		cite: wiki(
			'Sri Lankan rupee',
			'being mutually convertible at the office of the Currency Commissioners at a nominal par without any commission of one Ceylon rupee note to one Indian rupee coin'
		)
	},
	{
		id: 'X-SUL',
		to: 'USD',
		ratio: 4,
		years: [1950, 1960],
		tier: 'D',
		note: 'Derived from a fixed rate. The official rate, 4 roubles to the dollar. The rouble couldn’t be freely exchanged, so it says little about what money was worth.',
		cite: wiki('Soviet ruble', 'from US$1 = 4 old rubles (0.4 new ruble)')
	},
	{
		id: 'X-LYP',
		to: 'GBP',
		ratio: 1,
		years: [1951, 1966],
		note: 'Derived from a fixed rate. One Libyan pound was one pound sterling.',
		cite: wiki('Libyan pound', 'was equal in value to one pound sterling')
	},
	{
		id: 'NOK',
		to: 'SEK',
		ratio: 1,
		years: [1875, 1913],
		note: 'Derived from a fixed rate. The krone was worth the same as Sweden’s krona until 1914.',
		cite: wiki(
			'Norwegian krone',
			'The Scandinavian currencies were mutually exchangeable at par until 1914'
		)
	},
	{
		id: 'BGO',
		to: 'X-DER',
		ratio: 32.75,
		years: [1942, 1944],
		tier: 'D',
		note: 'Derived from a fixed rate. The lev was 32.75 to the Reichsmark until September 1944. Nobody could change it to dollars at that.',
		cite: wiki(
			'Bulgarian lev',
			'in 1940, the lev was pegged to the German Reichsmark at a rate of 32.75 leva = 1 Reichsmark.'
		)
	},
	{
		// R-014: the BIS's dated official rates, not Wikipedia's list of pegs, which has 143.25 from
		// March 1947 where the BIS has 286.50 at the end of that month.
		id: 'BGO',
		to: 'USD',
		ratio: 286.5,
		years: [1946, 1947],
		tier: 'C',
		note: 'The official rate, 286.50 leva to the dollar at the end of December 1945 and of March 1947 (the Bank for International Settlements’ table of official rates): the central bank’s own rate with the premium of 250% it paid on top. The currency couldn’t be freely exchanged, so it says little about what money was worth.',
		cite: book('frb-1947-10', 1238, ['OFFICIAL ALTERATIONS IN EXCHANGE RATES', 'Leva', '286.50'])
	},
	// R-024: the basic official rates of South Vietnam and royal Laos. Other rates applied to many
	// transactions and both had free or black markets well above them, so C. Years with several
	// rates in force (South Vietnam 1962–66, 1970–75; Laos 1958, 1972–76) are left out.
	// R-080: the Indochinese piastre's last two years, from the UN's table, and the kip's and South
	// Vietnam's piastre's first years at par with it (Bundesbank), before the rates above begin.
	{
		id: 'X-ICP',
		to: 'USD',
		ratio: (130 * (100 / 4.857) + 235 * 35) / 365,
		years: [1953, 1953],
		tier: 'C',
		note: 'From 11 May 1953 (the table’s note 37, p. 464), 35 piastres to the dollar (2.857 US cents); before it 20.59 (4.857 cents). The year’s average weighted by days (derived): 29.87.',
		cite: book('un-syb-1955', 462, ['Cambodia, Laos and', 'Vietnam (Piastre)', '2.857'])
	},
	{
		id: 'X-ICP',
		to: 'USD',
		ratio: 35,
		years: [1954, 1954],
		tier: 'A',
		note: 'The official rate, 35 piastres to the dollar (2.857 US cents), for Cambodia, Laos and Vietnam alike.',
		cite: book('un-syb-1955', 462, ['Cambodia, Laos and', 'Vietnam (Piastre)', '2.857'])
	},
	{
		id: 'X-LRK',
		to: 'USD',
		ratio: 35,
		years: [1955, 1956],
		tier: 'C',
		note: 'At par with the Indochinese piastre, 35 to the dollar since May 1953 (derived), until the first rate given for the kip itself (1957).',
		cite: book('bundesbank-metadata', 140, '1 Indochinese piastre = 1 kip')
	},
	{
		id: 'X-SVP',
		to: 'USD',
		ratio: 35,
		years: [1955, 1955],
		tier: 'C',
		note: 'At par with the Indochinese piastre, 35 to the dollar since May 1953 (derived), before the official rate of 1956.',
		cite: book('bundesbank-metadata', 264, '1 Indochinese piastre = 1 Vietnamese piastre')
	},
	{
		id: 'X-SVP',
		to: 'USD',
		ratio: 35,
		years: [1956, 1961],
		tier: 'C',
		note: 'The basic official rate, 35 piastres to the dollar. Other rates applied to many transactions, and from July 1956 a limited free market sold dollars at about 71–76. By 1961 exporters got about 48, with a premium of 13.48.',
		cite: book(
			'imf-ar-1957',
			137,
			'In Viet-Nam, the official exchange rate is 35 piastres per U.S. dollar'
		),
		also: [PIASTRE_1961]
	},
	{
		id: 'X-SVP',
		to: 'USD',
		ratio: 118,
		years: [1967, 1970],
		tier: 'C',
		note: 'The official rate of 80 plus a surtax of 38 piastres on all financial and commercial transactions, from June 1966 to October 1970. Dollars cost far more on the black market (171 in October 1966).',
		cite: book('frb-ifdp-9', 5, [
			'thus establishing an actual exchange rate of VN$118 per U.S.$1',
			'This rate remained unchanged until October 1970'
		])
	},
	{
		id: 'X-LRK',
		to: 'USD',
		ratio: 35,
		years: [1957, 1957],
		tier: 'C',
		note: 'The official rate, 35 kip to the dollar, until October 1958.',
		cite: book(
			'escap-bulletin-1960-2',
			15,
			'In October 1958, the official exchange rate was changed from 35 to 80 kips to the United States dollar.'
		)
	},
	{
		id: 'X-LRK',
		to: 'USD',
		ratio: (282 * 35 + 83 * 80) / 365,
		years: [1958, 1958],
		tier: 'C',
		note: 'The official rate, 35 kip to the dollar until 9 October and 80 from 10 October 1958: 45.2, weighted by days (derived).',
		cite: wiki(
			'Lao kip',
			"On 10 October 1958, the kip's peg switched to the US dollar, and was officially devalued from ₭35 to ₭80 per US dollar"
		)
	},
	{
		id: 'X-LRK',
		to: 'USD',
		ratio: 80,
		years: [1959, 1963],
		tier: 'C',
		note: 'The official rate, 80 kip to the dollar from October 1958; the World Bank gives 80 to 1963.',
		cite: book(
			'escap-bulletin-1960-2',
			15,
			'In October 1958, the official exchange rate was changed from 35 to 80 kips to the United States dollar.'
		)
	},
	{
		id: 'X-LRK',
		to: 'USD',
		ratio: 240,
		years: [1964, 1971],
		tier: 'C',
		note: 'The basic official rate, 240 kip to the dollar (the World Bank gives it from 1964). Imports not paid for with aid, and other private dealings, went through a free market at about 500–507.',
		cite: book('area-handbook-laos-1972', 220, [
			'at the basic official rate of K240 to US$1',
			'for other free market transactions the rate has been about K507 per US$1 since 1967'
		])
	},
	{
		id: 'X-LRK',
		to: 'USD',
		ratio: (100 * 240 + 266 * 605) / 366,
		years: [1972, 1972],
		tier: 'C',
		note: 'The US Treasury’s rate, 240 kip to the dollar until 9 April 1972 and 600 to 605 after: 505.3, weighted by days at 605, its figure for each later quarter (derived).',
		cite: read(
			'US Treasury, Treasury Reporting Rates of Exchange, 1972',
			'https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-91e6e57bad31be7e3c7dc30093171245/pdf/GOVPUB-T63_100-91e6e57bad31be7e3c7dc30093171245.pdf',
			'Effective April 10, 1972 the rate of exchange for Laotian kip was changed to 600 kip to $1.00'
		)
	},
	{
		id: 'X-LRK',
		to: 'USD',
		ratio: 605,
		years: [1973, 1973],
		tier: 'C',
		note: 'The US Treasury’s rate, 605 kip to the dollar at the end of every quarter of 1973.',
		cite: read(
			'US Treasury, Treasury Reporting Rates of Exchange, 1973',
			'https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-6a1d113a62e53bce43d1560360bf437f/pdf/GOVPUB-T63_100-6a1d113a62e53bce43d1560360bf437f.pdf',
			'Laos - Laotian kip 605.0'
		)
	},
	{
		id: 'X-LRK',
		to: 'USD',
		ratio: 605,
		years: [1974, 1974],
		tier: 'C',
		note: 'The US Treasury’s rate, 605 kip to the dollar at the end of March, June and December 1974. The figure for September can’t be read in the scan.',
		cite: read(
			'US Treasury, Treasury Reporting Rates of Exchange, 1974',
			'https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-953ef7e79a66697c1c6e99309a5d200c/pdf/GOVPUB-T63_100-953ef7e79a66697c1c6e99309a5d200c.pdf',
			'Laos - Laotian kip 605.0'
		)
	},
	{
		id: 'X-LRK',
		to: 'USD',
		ratio: (89 * 600 + 276 * 750) / 365,
		years: [1975, 1975],
		tier: 'C',
		note: 'The official rate, 600 kip to the dollar until 30 March 1975 and 750 from 31 March: 713.4, weighted by days (derived). There were two rates from then on, and the other was higher: the US Treasury reckoned 1,200 a year later.',
		cite: book('imf-ar-1975', 69, 'kip 750.00')
	},
	{
		id: 'X-LRK',
		to: 'USD',
		ratio: 1200,
		years: [1976, 1976],
		tier: 'C',
		note: 'The US Treasury’s rate, 1,200 kip to the dollar at the end of March and of June 1976. It covers only the first half of the year: the liberation kip replaced the royal one in June.',
		cite: read(
			'US Treasury, Treasury Reporting Rates of Exchange, 1976',
			'https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-309333a95082aed28833c4e3f3f8c5b3/pdf/GOVPUB-T63_100-309333a95082aed28833c4e3f3f8c5b3.pdf',
			'Laos - Laotian kip 1200.'
		)
	},

	{
		// R-020: the last two months of the year. The rate is the one of 1946, below.
		id: 'X-CSR',
		to: 'USD',
		ratio: 50,
		years: [1945, 1945],
		tier: 'C',
		note: 'For November and December only: the currency was restored on 1 November 1945, at the official rate fixed on 21 October, 50 korunas to the dollar. It couldn’t be freely exchanged, so the rate says little about what money was worth.',
		cite: read(
			'Bank for International Settlements, 16th Annual Report, 1946, p. 38 (official rates for the US dollar)',
			'https://www.bis.org/publications/annual-report-1946.pdf#page=36',
			['Czechoslovakia', 'Rate fixed on 21st October 1945.']
		)
	},
	{
		// R-020: the parity of November 1945 (Federal Reserve, Review of Foreign Developments 37, June
		// 1946, p. 6, which also has 125 on the black market in April 1946); from 1947 the yearbooks'.
		id: 'X-CSR',
		to: 'USD',
		ratio: 50,
		years: [1946, 1946],
		tier: 'C',
		note: 'The official rate, 50 korunas to the dollar, set when the currency was restored in November 1945. On the black market in April 1946 a dollar cost about 125 (Federal Reserve, Review of Foreign Developments, June 1946, p. 6). The currency couldn’t be freely exchanged, so it says little about what money was worth.',
		cite: doc('psp-1946-11-22', [
			'zároveň s obnovením československé měny byla stanovena',
			'nová parita československé koruny, a to 1 americký dolar = 50 Kčs'
		])
	},
	{
		// R-062: the mean of the twelve monthly auction rates, January 25.26 to December 169.73. The same
		// report's currency equivalents (front matter) give the official rate as 0.5819 and the auction average as 59.0.
		id: 'SUR',
		to: 'USD',
		ratio: 59.0125,
		years: [1991, 1991],
		tier: 'D',
		note: 'The average of the monthly rates at the State Bank’s currency auctions and the Moscow interbank exchange, where a dollar cost 25 rubles in January and 170 in December. The same report gives the official rate as 0.58 rubles to the dollar. This shows what a ruble could buy in dollars on the only open market, not at any one date in the year.',
		cite: book(
			'wb-p-5834-ru',
			72,
			'When there is more than one auction in a month, the exchange rate shown is an unweighted arithmetic average of rates during that month.'
		)
	},
	{
		// R-062: the krone coins came before the krone accounts of 1875 (the X-DKR → DKK link).
		id: 'DKK',
		to: 'X-DKR',
		ratio: 2,
		years: [1873, 1874],
		tier: 'C',
		note: 'Derived from the rigsdaler’s rate: the krone replaced it at two kroner to the rigsdaler.',
		cite: wiki('Danish krone', 'It replaced the rigsdaler at a rate of 2 kroner = 1 rigsdaler')
	},
	{
		// R-014: fixed on 11 July 1947 (BIS); the lek of 1947 is the new unit of that reform.
		id: 'ALK',
		to: 'USD',
		ratio: 50,
		years: [1947, 1948],
		tier: 'C',
		note: 'The official rate, 50 lekë to the dollar, fixed in the reform of July 1947. The currency couldn’t be freely exchanged, so it says little about what money was worth.',
		cite: book(
			'bank-of-albania-history',
			88,
			'Kursi i këmbimit të valutave të huaja në lekë u caktua për 1 dollar amerikan 50 lekë'
		)
	},
	{
		id: 'ETB',
		to: 'USD',
		ratio: 2.48447,
		years: [1945, 1947],
		note: 'Derived from a fixed rate. The birr was 2.48447 to the US dollar.',
		cite: wiki('Ethiopian birr', [
			'The birr was reintroduced on 23 July 1945',
			'It was pegged to the U.S. dollar at a central rate of 1 birr = US$0.4025, or 2.48447 birr = US$1.'
		])
	},
	{
		// 263 days at 49.60 to the dollar, then 102 at 5.50 French francs, of which a dollar was about 350.
		id: 'XPF',
		to: 'USD',
		ratio: (263 * 49.6 + (102 * 350) / 5.5) / 365,
		years: [1949, 1949],
		tier: 'C',
		note: 'Derived from fixed rates. The CFP franc was 49.60 to the dollar until 20 September 1949, then 5.50 French francs (about 64 to the dollar): weighted by days.',
		cite: wiki('CFP franc', [
			'26 December 1945 to 20 September 1949 – Fixed exchange with the US dollar at US$1 = F.CFP 49.60.',
			'21 September 1949 to 31 December 1959 – Fixed exchange rate with the old French franc at F.CFP 1 = FF 5.50'
		])
	},
	{
		id: 'ANG',
		to: 'USD',
		ratio: 1.88585,
		years: [1971, 1971],
		tier: 'C',
		note: 'Derived from a fixed rate. The guilder went from 1.88585 to 1.79 to the US dollar during this year. The source doesn’t say when: this is the rate before.',
		cite: wiki('Netherlands Antillean guilder', [
			'dollar of 1.88585 guilders = 1 dollar established.',
			'The peg was adjusted to 1.79 guilders = 1 dollar in 1971.'
		])
	},
	{
		id: 'YDD',
		to: 'GBP',
		ratio: 1,
		years: [1967, 1969],
		tier: 'C',
		note: 'Derived from a fixed rate. One dinar was one pound sterling in 1965, and still was in 1970.',
		cite: wiki('Yemeni dinar', 'thus setting the dinar initially equal to one pound sterling')
	},
	{
		id: 'ADP',
		to: 'ESP',
		ratio: 1,
		years: [1936, 1998],
		note: 'Derived from a fixed rate. One Andorran peseta was one Spanish peseta.',
		cite: wiki('Spanish peseta', 'was pegged at 1:1 to the Spanish peseta.')
	},
	// R-107: the market's rate, not the official one, as the user chose (2026-12-17).
	{
		id: 'MOP',
		to: 'HKD',
		ratio: 1,
		years: [1936, 1941],
		tier: 'C',
		note: 'The open-market rate, par with the Hong Kong dollar. The official rate against the Portuguese escudo was used for few transactions. The UN’s trade values imply nearly the same: 3.27 patacas to the dollar in 1937, 3.34 in 1938 and 3.96 in 1948.',
		cite: read(
			'Chan, S. S. (2000). The Macau Economy. University of Macau Press, ch. 4',
			'https://www.macaudata.mo/macaubook/book219/html/03301.htm',
			'the exchange rate stability between the pataca and the Hong Kong dollar in the open market remained intact'
		)
	},
	{
		id: 'MOP',
		to: 'HKD',
		ratio: 1,
		years: [1946, 1949],
		tier: 'C',
		note: 'The open-market rate, par with the Hong Kong dollar. The official rate against the Portuguese escudo was used for few transactions. The UN’s trade values imply nearly the same: 3.27 patacas to the dollar in 1937, 3.34 in 1938 and 3.96 in 1948.',
		cite: read(
			'Chan, S. S. (2000). The Macau Economy. University of Macau Press, ch. 4',
			'https://www.macaudata.mo/macaubook/book219/html/03301.htm',
			'in practice maintained a stable exchange rate relationship with the Hong Kong dollar'
		)
	},
	{
		id: 'MOP',
		to: 'PTE',
		ratio: 1 / 5.5,
		years: [1942, 1945],
		tier: 'D',
		note: 'The official rate, 5.50 Portuguese escudos. Macau’s monetary authority has 5 until 1946. The market’s link with the Hong Kong dollar was broken while Japan held Hong Kong, so the rate in use isn’t known.',
		cite: wiki(
			'Macanese pataca',
			'the Macau pataca was pegged to the Portuguese escudo at a rate of MOP 1 = Esc 5$50'
		)
	},
	{
		id: 'X-AUP',
		to: 'GBP',
		ratio: 1,
		years: [1922, 1927],
		note: 'Derived from a fixed rate. One Australian pound was one pound sterling.',
		cite: wiki('Australian pound', 'The Australian currency was fixed in value to sterling.')
	},
	{
		id: 'KRO',
		to: 'USD',
		ratio: 15,
		years: [1945, 1945],
		tier: 'C',
		note: 'Derived from the official rates listed in the article: 15 won to the dollar.',
		cite: wiki(
			'South Korean won',
			'The South Korean won initially had a fixed exchange rate to the U.S. dollar at a rate of 15 won to 1 dollar.'
		)
	},
	{
		id: 'EGP',
		to: 'GBP',
		ratio: 0.975,
		years: [1915, 1947],
		note: 'Derived from a fixed rate. The Egyptian pound was fixed at 97.5 piastres to the pound sterling.',
		cite: wiki(
			'Egyptian pound',
			'This exchange value of 97.5 piastres to the pound sterling continued until the early 1960s'
		)
	},
	{
		id: 'TRL',
		to: 'USD',
		ratio: 2.8,
		years: [1947, 1947],
		note: 'Derived from a fixed rate. The lira was fixed at 2.80 to the US dollar.',
		cite: wiki(
			'Turkish lira',
			'a peg of TL 2.8 = US$1 was adopted in 1946 and maintained until 1960'
		)
	},
	{
		id: 'SRG',
		to: 'USD',
		ratio: 1.88585,
		years: [1941, 1947],
		note: 'Derived from a fixed rate. The guilder was fixed at 1.88585 to the US dollar.',
		cite: wiki('Surinamese guilder', 'dollar at a rate of 1.88585 guilders = 1 dollar.')
	},
	{
		id: 'ANG',
		to: 'USD',
		ratio: 1.88585,
		years: [1941, 1970],
		note: 'Derived from a fixed rate. The guilder was fixed at 1.88585 to the US dollar.',
		cite: wiki(
			'Netherlands Antillean guilder',
			'dollar of 1.88585 guilders = 1 dollar established.'
		)
	},
	{
		id: 'ANG',
		to: 'USD',
		ratio: 1.79,
		years: [1972, 2010],
		note: 'Derived from a fixed rate. The guilder was fixed at 1.79 to the US dollar.',
		cite: wiki(
			'Netherlands Antillean guilder',
			'The peg was adjusted to 1.79 guilders = 1 dollar in 1971.'
		)
	},
	{
		id: 'XOF',
		to: 'X-FRR',
		ratio: 1 / 1.7,
		years: [1946, 1948],
		note: 'Derived from a fixed rate. One CFA franc was 1.70 French francs (2 from 17 October 1948).',
		cite: wiki('CFA franc', '26 December 1945 to 16 October 1948 – F.CFA 1 = 1.70 French franc.')
	},
	{
		id: 'XOF',
		to: 'X-FRR',
		ratio: 1 / 2,
		years: [1949, 1949],
		note: 'Derived from a fixed rate. One CFA franc was 2 French francs.',
		cite: wiki('CFA franc', '17 October 1948 to 31 December 1959 – F.CFA 1 = 2 French francs')
	},
	{
		id: 'XAF',
		to: 'X-FRR',
		ratio: 1 / 1.7,
		years: [1946, 1948],
		note: 'Derived from a fixed rate. One CFA franc was 1.70 French francs (2 from 17 October 1948).',
		cite: wiki('CFA franc', '26 December 1945 to 16 October 1948 – F.CFA 1 = 1.70 French franc.')
	},
	{
		id: 'XAF',
		to: 'X-FRR',
		ratio: 1 / 2,
		years: [1949, 1949],
		note: 'Derived from a fixed rate. One CFA franc was 2 French francs.',
		cite: wiki('CFA franc', '17 October 1948 to 31 December 1959 – F.CFA 1 = 2 French francs')
	},
	{
		id: 'XPF',
		to: 'USD',
		ratio: 49.6,
		years: [1946, 1948],
		note: 'Derived from a fixed rate. The CFP franc was fixed at 49.60 to the US dollar.',
		cite: wiki(
			'CFP franc',
			'26 December 1945 to 20 September 1949 – Fixed exchange with the US dollar at US$1 = F.CFP 49.60.'
		)
	},
	{
		id: 'XPF',
		to: 'X-FRR',
		ratio: 1 / 5.5,
		years: [1950, 1959],
		note: 'Derived from a fixed rate. One CFP franc was 5.50 French francs.',
		cite: wiki(
			'CFP franc',
			'21 September 1949 to 31 December 1959 – Fixed exchange rate with the old French franc at F.CFP 1 = FF 5.50'
		)
	},
	{
		id: 'PAB',
		to: 'USD',
		ratio: 1,
		years: [1903, 1939],
		note: 'Derived from a fixed rate. One balboa was one US dollar.',
		cite: wiki(
			'Panamanian balboa',
			'The balboa has been tied to the United States dollar (which is also legal tender in Panama) at an exchange rate of 1:1 since its introduction'
		)
	},
	{
		id: 'CUP',
		to: 'USD',
		ratio: 1,
		years: [1915, 1959],
		note: 'Derived from a fixed rate. One peso was officially one US dollar.',
		cite: wiki('Cuban peso', [
			'It began circulating in 1915 at parity with the U.S.',
			'the Cuban peso was pegged to the Soviet ruble at the same exchange rate as with the US dollar'
		])
	},
	{
		id: 'CUC',
		to: 'USD',
		ratio: 1,
		years: [1994, 2004],
		tier: 'C',
		note: 'Derived from a fixed rate. One convertible peso was officially one US dollar. It couldn’t be exchanged outside Cuba.',
		cite: wiki(
			'Cuban convertible peso',
			'The convertible peso was officially pegged at US$1.00 from 1994 to 2005, at US$1.08 from April 2005 to March 2011, and again at US$1.00 since 2011.'
		)
	},
	{
		id: 'CUC',
		to: 'USD',
		ratio: 1 / 1.08,
		years: [2005, 2010],
		tier: 'C',
		note: 'Derived from a fixed rate. One convertible peso was officially US$1.08 (from April 2005). It couldn’t be exchanged outside Cuba.',
		cite: wiki(
			'Cuban convertible peso',
			'The convertible peso was officially pegged at US$1.00 from 1994 to 2005, at US$1.08 from April 2005 to March 2011, and again at US$1.00 since 2011.'
		)
	},
	{
		id: 'CUC',
		to: 'USD',
		ratio: 1,
		years: [2011, 2021],
		tier: 'C',
		note: 'Derived from a fixed rate. One convertible peso was officially one US dollar (US$1.08 until March 2011). It couldn’t be exchanged outside Cuba.',
		cite: wiki(
			'Cuban convertible peso',
			'The convertible peso was officially pegged at US$1.00 from 1994 to 2005, at US$1.08 from April 2005 to March 2011, and again at US$1.00 since 2011.'
		)
	},
	{
		id: 'HTG',
		to: 'USD',
		ratio: 5,
		years: [1919, 1949],
		note: 'Derived from a fixed rate. The bank and Haiti agreed on 12 April 1919 to exchange gourdes at five to the US dollar. Wikipedia dates this rate to 1912, but Haiti’s money law of 1913 used four and a half.',
		cite: FIVE_GOURDES
	},
	{
		id: 'GTQ',
		to: 'USD',
		ratio: 1,
		years: [1925, 1947],
		note: 'Derived from a fixed rate. One quetzal was one US dollar.',
		cite: wiki(
			'Guatemalan quetzal',
			'Until 1987, the quetzal was pegged to and domestically equal to the United States dollar.'
		)
	},
	{
		id: 'HNL',
		to: 'USD',
		ratio: 2,
		years: [1931, 1947],
		note: 'Derived from a fixed rate. The official rate was two lempiras to the US dollar.',
		cite: wiki(
			'Honduran lempira',
			'Until the March 1990 devaluation, the official exchange rate was two lempiras to the United States dollar'
		)
	},
	{
		id: 'LRD',
		to: 'USD',
		ratio: 1,
		years: [1943, 1974],
		note: 'Derived from a fixed rate. One Liberian dollar was one US dollar.',
		cite: wiki('Liberian dollar', 'It was initially pegged to the US dollar at par.')
	},
	{
		id: 'SUR',
		to: 'USD',
		ratio: 0.9,
		years: [1961, 1969],
		tier: 'C',
		note: 'Derived from a fixed rate. The official rate, 0.90 roubles to the dollar. The rouble couldn’t be freely exchanged, so it says little about what money was worth.',
		cite: wiki('Soviet ruble', 'to US$1 = 0.9 new ruble (or 90 kopecks)')
	},
	{
		id: 'DDM',
		to: 'DEM',
		ratio: 1,
		years: [1948, 1989],
		tier: 'D',
		note: 'Derived from a fixed rate. East Germany’s official value, one Deutsche Mark. The mark couldn’t be freely exchanged: in West Berlin a Deutsche Mark cost 4 to 5 of them until the mid-1980s, and 6 to 10 later.',
		cite: wiki('East German mark', [
			'valued its currency at parity (1:1)',
			'the unofficial rate in West Berlin generally fluctuated around 4 to 5 East German marks per Deutsche Mark, before weakening to between 6:1 and 10:1 in the late 1980s'
		])
	},
	{
		id: 'FKP',
		to: 'GBP',
		ratio: 1,
		years: [1901, 2025],
		note: 'Derived from a fixed rate. One Falkland Islands pound is one pound sterling.',
		cite: wiki(
			'Falkland Islands pound',
			'The Falkland Islands pound has always been pegged to sterling (GBP) at par, meaning they exchange at an equal rate.'
		)
	},
	{
		id: 'SHP',
		to: 'GBP',
		ratio: 1,
		years: [1917, 2025],
		note: 'Derived from a fixed rate. One Saint Helena pound is one pound sterling.',
		cite: wiki('Saint Helena pound', [
			'The notes were denominated in pounds and shillings, and valued at par with sterling.',
			'It is fixed at parity with sterling'
		])
	},
	{
		id: 'GIP',
		to: 'GBP',
		ratio: 1,
		years: [1927, 1959],
		note: 'Derived from a fixed rate. One Gibraltar pound is one pound sterling.',
		cite: wiki('Gibraltar pound', 'pound sterling at par value.')
	},
	{
		id: 'IEP',
		to: 'GBP',
		ratio: 1,
		years: [1922, 1947],
		note: 'Derived from a fixed rate. One Irish pound was one pound sterling.',
		cite: wiki(
			'Irish pound',
			'having the effect of making the new currency pegged at 1:1 with sterling de facto rather than de jure.'
		)
	},
	{
		id: 'CYP',
		to: 'GBP',
		ratio: 1,
		years: [1879, 1947],
		note: 'Derived from a fixed rate. One Cypriot pound was one pound sterling.',
		cite: wiki('Cypriot pound', [
			'The Cypriot pound was introduced in 1879 and was equal in value to one pound sterling.',
			'It remained at that value until 1972'
		])
	},
	{
		id: 'MTP',
		to: 'GBP',
		ratio: 1,
		years: [1914, 1968],
		note: 'Derived from a fixed rate. One Maltese pound was one pound sterling.',
		cite: wiki(
			'Maltese lira',
			'the two currencies maintained an exact 1:1 equivalence with each other.'
		)
	},
	{
		id: 'IQD',
		to: 'GBP',
		ratio: 1,
		years: [1932, 1947],
		note: 'Derived from a fixed rate. One Iraqi dinar was one pound sterling.',
		cite: wiki('Iraqi dinar', 'The dinar was pegged at par with sterling until 1959')
	},
	{
		id: 'HKD',
		to: 'GBP',
		ratio: 16,
		years: [1939, 1941],
		note: 'Derived from a fixed rate. The Hong Kong dollar was fixed at 16 to the pound sterling.',
		cite: wiki('Hong Kong dollar', [
			'In 1939, the Hong Kong dollar was put on a fixed peg of HK$16 = £1 ($1 = 1s 3d).',
			'with the pre-war rate of HK$16 = £1 being restored.'
		])
	},
	{
		id: 'HKD',
		to: 'GBP',
		ratio: 16,
		years: [1946, 1947],
		note: 'Derived from a fixed rate. The Hong Kong dollar was fixed at 16 to the pound sterling.',
		cite: wiki('Hong Kong dollar', [
			'In 1939, the Hong Kong dollar was put on a fixed peg of HK$16 = £1 ($1 = 1s 3d).',
			'with the pre-war rate of HK$16 = £1 being restored.'
		])
	},
	{
		id: 'HKD',
		to: 'GBP',
		ratio: 16,
		years: [1936, 1938],
		tier: 'C',
		note: 'Derived from a fixed rate. The Hong Kong dollar was kept at about 16 to the pound sterling (15.36 to 16.45).',
		cite: wiki(
			'Hong Kong dollar',
			'introduced a crawling peg to sterling of £1 = HK$15.36 to HK$16.45.'
		)
	},
	{
		id: 'INR',
		to: 'GBP',
		ratio: 15,
		years: [1900, 1915],
		note: 'Derived from a fixed rate. The official rate was 15 rupees to the pound sterling.',
		cite: wiki(
			'Indian rupee',
			'the official conversion rate was set at £1 to 1s to 4d (or £1:₹15).'
		)
	},
	{
		id: 'X-BCF',
		to: 'BEF',
		ratio: 1,
		years: [1919, 1939],
		note: 'Derived from a fixed rate. One Belgian Congo franc was one Belgian franc.',
		cite: wiki('Congolese franc', 'The francs were equal in value to the Belgian franc.')
	},
	{
		id: 'X-BCF',
		to: 'BEF',
		ratio: 1,
		years: [1957, 1959],
		note: 'Derived from a fixed rate. One Belgian Congo franc was one Belgian franc.',
		cite: wiki('Congolese franc', 'The francs were equal in value to the Belgian franc.')
	},
	{
		id: 'LUF',
		to: 'BEF',
		ratio: 1,
		years: [1944, 1947],
		note: 'Derived from a fixed rate. One Luxembourg franc was one Belgian franc.',
		cite: wiki(
			'Luxembourg franc',
			'Between 1944 and 2002, 1 Luxembourg franc was equal to 1 Belgian franc.'
		)
	},
	{
		id: 'MCF',
		to: 'FRF',
		ratio: 1,
		years: [1960, 1998],
		note: 'Derived from a fixed rate. One Monégasque franc was one French franc.',
		cite: wiki(
			'Monégasque franc',
			'The Monégasque franc circulated alongside the French franc with the same value.'
		)
	},
	{
		id: 'MAF',
		to: 'X-FRR',
		ratio: 1,
		years: [1921, 1949],
		note: 'Derived from a fixed rate. One Moroccan franc was one French franc.',
		cite: wiki('Moroccan franc', 'The Moroccan franc was equal in value to the French franc.')
	},
	{
		id: 'X-DZR',
		to: 'X-FRR',
		ratio: 1,
		years: [1900, 1949],
		note: 'Derived from a fixed rate. One Algerian franc was one French franc.',
		cite: wiki('Algerian franc', 'It was equivalent to the French franc')
	},
	{
		id: 'CVE',
		to: 'PTE',
		ratio: 1,
		years: [1914, 1949],
		note: 'Derived from a fixed rate. One Cape Verdean escudo was one Portuguese escudo.',
		cite: wiki(
			'Cape Verdean escudo',
			'Until independence in 1975, the Cape Verde escudo was equal to the Portuguese escudo.'
		)
	},
	{
		id: 'TPE',
		to: 'PTE',
		ratio: 1,
		years: [1960, 1975],
		note: 'Derived from a fixed rate. One Timorese escudo was one Portuguese escudo.',
		cite: book(
			'pt-dg-277-1957',
			1278,
			'A unidade monetária da província de Timor é o escudo, trocável ao par pelo escudo da metrópole'
		)
	},
	{
		id: 'SCR',
		to: 'GBP',
		ratio: 40 / 3,
		years: [1936, 1947],
		note: 'Derived from a fixed rate. The Seychellois rupee was fixed at one shilling and sixpence, 13⅓ to the pound sterling.',
		cite: wiki(
			'Seychellois rupee',
			'In 1936, the Seychellois rupee was fixed at a rate of one shilling and six pence in sterling, or £1 = 13+1⁄3 rupees.'
		)
	},
	{
		id: 'SCR',
		to: 'INR',
		ratio: 1,
		years: [1914, 1935],
		tier: 'C',
		note: 'Derived from a fixed rate. The Seychelles’ notes were equal to Indian rupees.',
		cite: wiki(
			'Seychellois rupee',
			'banknotes from 1914 were equal to their face value in Indian rupees'
		)
	},
	{
		id: 'MVP',
		to: 'INR',
		ratio: 1,
		years: [1947, 1949],
		tier: 'C',
		note: 'Derived from a fixed rate. The Maldives’ notes were equal to the Indian rupee.',
		cite: wiki(
			'Maldivian rufiyaa',
			'issues of banknotes denominated in rufiyaa, equal in value to the rupee.'
		)
	},
	{
		id: 'YDD',
		to: 'GBP',
		ratio: 1,
		years: [1965, 1966],
		note: 'Derived from a fixed rate. One dinar was one pound sterling.',
		cite: wiki('Yemeni dinar', 'thus setting the dinar initially equal to one pound sterling')
	},
	{
		id: 'X-BSP',
		to: 'GBP',
		ratio: 1,
		years: [1900, 1949],
		note: 'Derived from a fixed rate. One Bahamian pound was one pound sterling.',
		cite: wiki('Bahamian pound', 'It was equivalent to the pound sterling')
	},
	{
		id: 'X-JMP',
		to: 'GBP',
		ratio: 1,
		years: [1900, 1947],
		note: 'Derived from a fixed rate. One Jamaican pound was one pound sterling.',
		cite: wiki('Jamaican pound', 'always equal to the pound sterling.')
	},
	{
		id: 'X-XWP',
		to: 'GBP',
		ratio: 1,
		years: [1912, 1947],
		note: 'Derived from a fixed rate. One British West African pound was one pound sterling.',
		cite: wiki('British West African pound', 'It was equal to one pound sterling')
	},
	{
		id: 'X-EAS',
		to: 'GBP',
		ratio: 20,
		years: [1921, 1947],
		note: 'Derived from a fixed rate. One East African shilling was one shilling sterling, 20 to the pound.',
		cite: wiki('East African shilling', 'The currency remained pegged to one shilling sterling')
	},
	{
		id: 'X-SRP',
		to: 'GBP',
		ratio: 1,
		years: [1940, 1947],
		note: 'Derived from a fixed rate. One Southern Rhodesian pound was one pound sterling.',
		cite: wiki(
			'Southern Rhodesian pound',
			'From 1896, private banks issued notes denominated in £sd equal to sterling.'
		)
	},
	{
		id: 'X-USD-ZW',
		to: 'USD',
		ratio: 1,
		years: [2009, 2015],
		tier: 'A',
		note: 'US dollars, used in Zimbabwe in place of its own.',
		cite: wiki(
			'Zimbabwean dollar (1980–2009)',
			'reducing its value steadily to zero in order to complete a switch to the US dollar by the end of September 2015'
		)
	},
	{
		id: 'X-USD-ZW',
		to: 'USD',
		ratio: 1,
		years: [2016, 2018],
		tier: 'C',
		note: 'The official rate. Bond notes and bank balances, which were meant to equal US dollars, came to be worth less than dollars in cash.',
		cite: wiki(
			'Zimbabwean dollar (2019–2024)',
			'Although bond money was officially interchangeable at par with the US dollar, the general public quickly resisted them'
		)
	},
	...(
		[
			['X-ZWF', 250, 'Z$250 to $1 USD for 2009-issued notes'],
			['ZWR', 250e12, 'Z$250 trillion to $1 USD for 2008-issued notes']
		] as const
	).map(([id, ratio, quote]) => ({
		id,
		to: 'USD',
		ratio,
		years: [2009, 2009] as [number, number],
		tier: 'C' as const,
		note: 'What banks paid for old notes in 2015. The parallel market’s last rates, in early February 2009, were about the same.',
		cite: {
			citation: 'Political Geography Now (2015), “The death of the Zimbabwe dollar”',
			url: 'https://polgeonow.com/2015/11/death-of-zimbabwe-dollar-currency-demonetized.html',
			quote
		}
	})),
	{
		// The World Bank's figures are in ariary throughout, and go to it.
		id: 'MGF',
		to: 'MGA',
		ratio: 5,
		years: [1983, 2004],
		note: 'Derived from the ariary’s rate: one ariary was five francs.',
		cite: wiki('Malagasy ariary', 'It was equal to 5 Malagasy francs.')
	},
	{
		// The IMF par schedules don't list Israel (a member from 1954), so no source gives a rate.
		id: 'ILP',
		to: 'GBP',
		ratio: 1,
		years: [1948, 1949],
		note: 'Derived from the pound sterling’s rate: the Israeli pound kept the Palestine pound’s peg of one pound sterling (to 1954).',
		cite: wiki('Israeli pound', [
			'The Israeli pound replaced the Palestine pound and was initially pegged at par to £1 sterling.',
			"The Israeli pound retained the Palestine pound's sterling peg."
		])
	},
	{
		// The BIS has the escudo from 1957, at the same rate.
		id: 'GWE',
		to: 'PTE',
		ratio: 1,
		years: [1914, 1956],
		note: 'Derived from the Portuguese escudo’s rate: the two were equal.',
		cite: wiki('Portuguese Guinean escudo', 'It was equal to the Portuguese escudo')
	},
	// Bosnia's first dinar on the market, 1992–93 (R-028; the user's decision of 2026-12-25). Means by day,
	// log-linear between dated rates to the mark. 1992: 500 on 17 August (Tuzla's price of the first weeks), 917 on 4 September (between 700 and
	// 1,200) and 5,692 at the end: 2,360. 1993: 5,692, then 30,000 on 7 May and 290,447 at the end: 79,894.
	// The year ends are the Sarajevo coupons' face value over their value in marks. The line has about
	// 206,000 on 29 November, when four regions' rates (65,000 to 450,000) had a geometric mean of 190,000.
	{
		id: 'BAD',
		to: 'DEM',
		ratio: 2_400,
		years: [1992, 1992],
		tier: 'D',
		note: 'A rough estimate of the market rate from 17 August, when the notes came out, to December (derived): from 500 dinars to the Deutsche Mark in Tuzla, through 700 to 1,200 in early September, to about 5,700 in Sarajevo at the end of the year. The official rate went from 350 to 750. The dinar circulated only in government-held areas.',
		cite: book('sulejmanagic-2004', 66, [
			'„sarajevskih“ bonova u iznosu od 6.261.540.000,00 BH dinara',
			'sa kraja 1992. imao protuvrijednosti od 1.100.000,00 DM'
		]),
		also: [
			doc('infobiro-front-slobode-1992', 'stotinu maraka plaćalo 50.000 bosanskih dinara'),
			doc(
				'icty-prlic-2008-06-26',
				'which has reached the value of 700 to 1.200 BHD for one German mark'
			)
		]
	},
	{
		id: 'BAD',
		to: 'DEM',
		ratio: 80_000,
		years: [1993, 1993],
		tier: 'D',
		note: 'A rough estimate of the market rate (derived): from about 5,700 dinars to the Deutsche Mark in Sarajevo at the start of the year, through 30,000 in Tuzla in May, to about 290,000 in Sarajevo at the end. Regions differed widely: 65,000 to 450,000 in autumn. The official rate went from 750 to 35,000 by the end of August. The dinar circulated only in government-held areas.',
		cite: book('sulejmanagic-2004', 66, [
			'krajem 1993. godine 203.312.900.000,00',
			'sa kraja 1993. nešto preko 700.000,00 DM'
		]),
		also: [
			doc('infobiro-front-slobode-1993', 'košta 0,20 DM ili prema sadašnjem kursu 6.000 dinara'),
			doc(
				'infobiro-oslobodjenje-1993',
				'kurs marke u tuzlanskoj regiji bio 65 hiljada za marku, u zeničkoj je bio 450 hiljada'
			)
		]
	},
	{
		// January to mid-July 1994, an estimate between the newspapers' rates of March and July. The official
		// rate, 120,000 in January, was 650,000 from 1 June (R-125: table 5.4, after Kreso 1997).
		id: 'BAD',
		to: 'DEM',
		ratio: 650_000,
		years: [1994, 1994],
		tier: 'D',
		note: 'Derived from the Deutsche Mark’s rate, an estimate for January to mid-July: 650,000 dinars to the mark, the official rate from June. In January it was 120,000. Newspapers had the mark at 500,000 dinars in Sarajevo in March and at 2 million in July. It circulated only in government-held areas.',
		cite: book('schrotenboer-2014', 92, '1-6-1994 650,000 1,068,275.00')
	},
	{
		// The same peg as the next entry, when the parallel market was far from it.
		id: 'BAN',
		to: 'DEM',
		ratio: 100,
		years: [1994, 1995],
		tier: 'C',
		note: 'Derived from the Deutsche Mark’s rate: the dinar was fixed at 100 to the mark from 15 July 1994, but was worth less on the parallel market. It circulated only in government-held areas; others used Yugoslav dinars, Croatian kuna or Deutsche Marks.',
		cite: {
			citation:
				'International Monetary Fund, Bosnia and Herzegovina: Recent economic developments (Staff Country Report 96/104, 1996), p. 33',
			url: 'https://www.elibrary.imf.org/view/journals/002/1996/104/article-A001-en.xml',
			quote:
				'There is an illegal but tolerated parallel market, in which the discount has been large at times but currently about 5-10 percent.'
		}
	},
	{
		// 1997 comes from the World Bank, in convertible marks.
		id: 'BAN',
		to: 'DEM',
		ratio: 100,
		years: [1996, 1996],
		note: 'Derived from the Deutsche Mark’s rate: the dinar was fixed at 100 to the mark from 15 July 1994. It circulated only in government-held areas; others used Yugoslav dinars, Croatian kuna or Deutsche Marks.',
		cite: {
			citation: 'Liganda, “Monetary History: Bosnia-Herzegovina”',
			url: 'https://liganda.ch/ligmohi/BA_ccyunit.html',
			quote: '15.07.1994 Fixed German Mark at 1 : 100'
		}
	},
	{
		// R-062: its first months, after the Gulf rupee's peg above.
		id: 'BHD',
		to: 'X-GUR',
		ratio: 1 / 10,
		years: [1965, 1965],
		note: 'Derived from a fixed rate. The dinar replaced the Gulf rupee at 10 rupees to the dinar on 16 October 1965; the rate is the rupee’s, a tenth of it.',
		cite: book(
			'bundesbank-metadata',
			21,
			'Conversion rate 10 Gulf rupees = 1 Bahraini dinar; with effect from 16 October 1965'
		)
	},
	// Years no source covers, one or a few at a time (R-014).
	{
		id: 'CAD',
		to: 'USD',
		ratio: 1,
		years: [1900, 1908],
		tier: 'B',
		note: 'Both dollars were fixed in gold at the same value. The rate kept within 0.1% of par, the cost of moving gold between New York and Montréal, but for rare weeks.',
		cite: book(
			'boc-dollar-1854-1914',
			36,
			'This exchange rate held until the outbreak of World War I'
		)
	},
	{
		id: 'BOL',
		to: 'GBP',
		ratio: 12,
		years: [1905, 1907],
		tier: 'C',
		note: 'By the law of 30 November 1904 a banknote was worth a twelfth of the pound sterling. No market rate for these years was found.',
		cite: book('bcb-historia-monetaria-t2', 58, 'la doceava parte de la moneda inglesa')
	},
	{
		id: 'BOL',
		to: 'GBP',
		ratio: 12.5,
		years: [1908, 1908],
		tier: 'C',
		note: 'The rate fixed that year, 12.50 to the pound sterling. It wasn’t always kept: the pound reached 13.52 during the year.',
		cite: book(
			'bcb-historia-monetaria-t2',
			81,
			'En 1908 había sido fijado en 12.50 bolivianos por libra esterlina'
		)
	},
	{
		id: 'BEF',
		to: 'X-DEP',
		ratio: 1.25,
		years: [1915, 1918],
		tier: 'D',
		note: 'The rate the German occupiers forced: 1 mark was legal tender for 1.25 francs, taken to the dollar at the mark’s rate in Berlin. New York quoted no rate for Belgium. After the Armistice Belgium itself bought the marks at 1.25 (vol. II).',
		cite: book('lon-memorandum-1926', 18, 'forced legal tender at the rate of')
	},
	{
		// 1917 has the unforced rate in France: sources/gap-years-r014.ts.
		id: 'X-ROE',
		to: 'X-DEP',
		ratio: 1.4285,
		years: [1918, 1918],
		tier: 'D',
		note: 'The rate the German occupiers forced in Bucharest: 1.4285 lei to the mark, taken to the dollar at the mark’s rate in Berlin. Nominal, as little was traded. The source gives no day, only that it came a year after an earlier rate of 1.33, so the year is inferred. It didn’t hold in unoccupied Moldavia.',
		cite: read(
			'Bălan, I. (2020). The Advantages of a Private and Independent Central Bank. Piața Financiară, 24 April 2020, after C. Băicoianu (1919)',
			'https://www.piatafinanciara.ro/?p=23216',
			[
				'from 1.25 lei/mark (also set by the occupiers) to 1.33 lei/mark',
				'One year later, the official devaluation was pushed to 1.4285 lei/mark'
			]
		)
	},
	{
		id: 'X-MAR',
		to: 'X-FRR',
		ratio: 1 / 5,
		years: [1918, 1919],
		tier: 'D',
		note: 'The official rate, five French francs to the rial (a peseta to the franc), fixed on 8 October 1917 and given up in October 1919, when silver had risen; for 1919 it covers January to October. The source says that the “dollar” was made equal to the franc, but it was the peseta hassani, a fifth of the rial (Sidbon Beyda, 1921, p. 58). Taken to the dollar at the franc’s rate.',
		cite: read(
			'The Statesman’s Year-Book 1922, Morocco, p. 1115',
			'https://archive.org/details/in.ernet.dli.2015.110060',
			[
				'On October 8, 1917, the Moorish dollar was officially fixed as equal to the franc',
				'in October, 1919, the Hassani was set free'
			]
		)
	},
	{
		id: 'X-ALF',
		to: 'USD',
		ratio: 31.1034768 / 20.67183 / 0.2903226,
		years: [1926, 1926],
		tier: 'C',
		note: 'By gold, as in the years after it: a franc was 0.2903226 g, and an ounce 20.67 dollars (derived). No quotation was found for 1926, its first year.',
		cite: book('lon-memorandum-1926', 7, 'The unit adopted for public accounts is the gold franc')
	},
	{
		id: 'X-BCF',
		to: 'USD',
		ratio: (5 * 29.55 + 7 * 43.77) / 12,
		years: [1940, 1940],
		tier: 'C',
		note: 'The Belgian franc’s rate, 29.55 to the dollar, for five months, and 176.6 francs to the pound (43.77 to the dollar) from June, after the occupation of Belgium: the year’s mean (derived).',
		cite: book('lon-yearbook-1942-44', 201, '176.6')
	},
	{
		id: 'XAF',
		to: 'USD',
		ratio: 119.107 / 1.7,
		years: [1945, 1945],
		tier: 'C',
		note: 'Derived from fixed rates. The franc was created on 26 December 1945 at 1.70 French francs, the day the French franc went to 119.107 to the dollar, so this covers the year’s last six days.',
		cite: wiki('CFA franc', '26 December 1945 to 16 October 1948 – F.CFA 1 = 1.70 French franc.')
	},
	{
		id: 'XOF',
		to: 'USD',
		ratio: 119.107 / 1.7,
		years: [1945, 1945],
		tier: 'C',
		note: 'Derived from fixed rates. The franc was created on 26 December 1945 at 1.70 French francs, the day the French franc went to 119.107 to the dollar, so this covers the year’s last six days.',
		cite: wiki('CFA franc', '26 December 1945 to 16 October 1948 – F.CFA 1 = 1.70 French franc.')
	},
	{
		id: 'X-MGC',
		to: 'USD',
		ratio: 119.107 / 1.7,
		years: [1945, 1945],
		tier: 'C',
		note: 'Derived from fixed rates. The franc was created on 26 December 1945 at 1.70 French francs, the day the French franc went to 119.107 to the dollar, so this covers the year’s last six days.',
		cite: wiki('CFA franc', '26 December 1945 to 16 October 1948 – F.CFA 1 = 1.70 French franc.')
	},
	{
		id: 'XPF',
		to: 'USD',
		ratio: 49.6,
		years: [1945, 1945],
		tier: 'C',
		note: 'Derived from a fixed rate. The franc was created on 26 December 1945, at 49.60 to the US dollar, so this covers the year’s last six days.',
		cite: wiki(
			'CFP franc',
			'26 December 1945 to 20 September 1949 – Fixed exchange with the US dollar at US$1 = F.CFP 49.60.'
		)
	},
	{
		id: 'ANG',
		to: 'USD',
		ratio: 1.88585,
		years: [1940, 1940],
		tier: 'B',
		note: 'The guilder was held at 7.60 to the pound sterling from 10 May 1940, and at 1.88585 to the US dollar. Before that it was worth a Dutch guilder, about the same (1.88).',
		cite: book('lon-yearbook-1941-42', 183, '7.60')
	},
	{
		id: 'SRG',
		to: 'USD',
		ratio: 1.88585,
		years: [1940, 1940],
		tier: 'B',
		note: 'The guilder was held at 7.60 to the pound sterling from 10 May 1940, and at 1.88585 to the US dollar. Before that it was worth a Dutch guilder, about the same (1.88).',
		cite: book('lon-yearbook-1941-42', 183, '7.60')
	},
	{
		id: 'X-GTP',
		to: 'USD',
		ratio: 60,
		years: [1925, 1925],
		tier: 'B',
		note: 'The decree of 26 November 1924 fixed the paper peso at 60 to the quetzal, which was one US dollar: about what it was already worth.',
		cite: book(
			'lon-memorandum-1926',
			246,
			'The value of the paper pesos was fixed at 60 to 1 quetzal'
		)
	},
	{
		id: 'X-ROU',
		to: 'USD',
		ratio: 151.5,
		years: [1947, 1947],
		tier: 'C',
		note: 'The official rate, 151.50, as printed for September 1949 and March 1950, taken back to 15 August 1947, when this leu began. The currency couldn’t be freely exchanged, so it says little about what money was worth.',
		cite: book('bis-ar-1950', 154, 'The new leu was introduced on 15th August 1947')
	},
	{
		id: 'X-HUK',
		to: 'USD',
		ratio: 12500 * 5.7208,
		years: [1926, 1926],
		tier: 'C',
		note: 'Derived: the pengő’s average rate in 1927, 5.72 to the dollar, at 12,500 korona to the pengő. The korona had held steady since 1924 (71,429 in 1925).',
		cite: doc('hu-1925-xxxv', '12,500 koronát egy pengőnek kell számítani')
	}
];

const MALI = [
	'1 July 1962 to 4 May 1967: Peg with the French franc (1 MLF = 0.02 FRF = 1 XOF).',
	'5 May 1967 to 31 May 1984: Devalued by 50% (1 MLF = 0.01 FRF = 0.50 XOF)'
];

/**
 * Whole-area unit conventions found by comparing the sources (World Bank, BIS and IMF, which all
 * derive from IMF IFS) with known pegs: their figures for these years are in another unit, and
 * multiplying by `scale` gives units of `unit`. A scale given as a year and value is the factor
 * that makes the source's figure for that year equal the cited peg.
 */
export const UNIT_RESTATEMENTS: {
	area: string;
	years: [number, number];
	unit: CurrencyId;
	scale: number | { year: number; value: number };
	note: string;
	cite: Citation;
}[] = [
	{
		// Constant 1,902.3 for 1974–81 and 2,002.4 for 1983–92: the pegs of US$3.3862 and
		// US$3.2169 (5% lower) per dinar, both times the same factor (about 6,441).
		area: 'IQ',
		years: [1972, 2002],
		unit: 'IQD',
		scale: { year: 1985, value: 0.3109 },
		note: 'The World Bank, BIS and IMF give Iraq’s rates from 1971 to 2002 in a later unit, about 6,441 times the dinar of the time (the official 0.3109 dinars per dollar appears as 2,002.4): divided back to dinars.',
		cite: factbook(1990, 'Iraq', 'Iraqi dinars (ID) per US$1--0.3109 (fixed rate since 1982)')
	},
	{
		area: 'LR',
		years: [1975, 1994],
		unit: 'LRD',
		scale: { year: 1985, value: 1 },
		// R-016: why 46.44 isn't documented; the parity of 1.00 is.
		note: 'The World Bank, BIS and IMF give Liberia’s rates from 1974 to 1994 as a constant 46.44 per dollar where the official parity was 1.00; why isn’t documented. Divided back to the parity.',
		cite: factbook(1990, 'Liberia', 'Liberian dollars (L$) per US$1--1.00 (fixed rate since 1940)')
	},
	// R-106: the IMF's own dataset (the World Bank's and BIS's source) has the afghani's official rate times
	// 0.859828 to November 1974 and 0.776214 from December: divided by it, every step from 1955 to March 1994
	// comes to two decimals, and the fixed rates are those the IMF printed (16.80, 20, 45, 50.60).
	// The factors look like a splice: 0.859828 is 43/50.01 and 0.776214 the mean of that and 34.63/50, where 50.01
	// is 1994's average, 50 its last rate, 34.63 the dataset's January 1995 and 43 the new afghani's rate in 2002.
	{
		area: 'AF',
		years: [1955, 1973],
		unit: 'AFA',
		scale: { year: 1961, value: 20 },
		note: 'The World Bank, BIS and IMF give Afghanistan’s official rate in these years 14% too low (17.20 to the dollar where the IMF printed 20 at the time). It appears to have been rescaled to join a later series. Divided back to the printed rate.',
		cite: book('imf-ar-1961', 162, 'Afghanistan afghani 20.0000')
	},
	{
		area: 'AF',
		years: [1974, 1974],
		unit: 'AFA',
		scale: { year: 1974, value: 45 },
		note: 'The World Bank, BIS and IMF give Afghanistan’s official rate 14% too low to November 1974 and 22% too low from December. It appears to have been rescaled to join a later series: both are the parity of 45 to the dollar.',
		cite: book('imf-ar-1972', 61, 'afghani 45.0000')
	},
	{
		area: 'AF',
		years: [1975, 1994],
		unit: 'AFA',
		scale: { year: 1985, value: 50.6 },
		note: 'The World Bank, BIS and IMF give Afghanistan’s official rate in these years 22% too low (39.28 to the dollar where the IMF printed 50.00 buying and 51.20 selling at the time). It appears to have been rescaled to join a later series. Divided back to the middle of the printed rates.',
		cite: book('imf-areaer-1986', 77, [
			'On December 31, 1985, the official exchange rate was Af 50.0 = US$1',
			'Af 51.2 = US$1 selling'
		])
	},
	{
		// The World Bank series runs on smoothly across 2002 (47.5 in 2001, 47.26 in 2002), so it looks like
		// new afghanis. The figures aren't used (FX_EXCLUDE); this keeps them out of the new afghani's history.
		area: 'AF',
		years: [1995, 2001],
		unit: 'AFA',
		scale: 1,
		note: 'The World Bank, BIS and IMF give 36.57 per dollar for 1995 and about 47.5 for 1996–2001, which is neither the official rate nor the market’s in old afghanis. Not used: see FX_EXCLUDE.',
		cite: wiki('Afghan afghani', [
			'an official exchange rate which was fixed by the major banks in the country, and a free market exchange rate',
			'36,000 in January 2002.'
		])
	},
	{
		// The central bank (sources/bcb-fx.ts), the BIS, Reinhart and Rogoff and the Factbook agree; the
		// IMF's series (and the World Bank's and the UN's, taken from it) is 1.19 times too high until May
		// 1994: it converts at about 2,311 cruzeiros reais to the real instead of 2,750. The yearly rates
		// come from the central bank; this keeps the IMF's months and any fallback in scale.
		area: 'BR',
		years: [1960, 1993],
		unit: 'BRN',
		scale: { year: 1989, value: 2.83392 },
		note: 'The World Bank’s rates for Brazil from 1960 to 1993 are all 19% too high: 3.37 for 1989, where the average was 2.83. Divided back.',
		cite: factbook(1990, 'Brazil', 'novos cruzados (NCr$) per US$1--2.83392 (1989)')
	},
	{
		area: 'ML',
		years: [1962, 1966],
		unit: 'MLF',
		scale: 1,
		note: 'The World Bank gives CFA francs, and until May 1967 a Malian franc was worth one, not half of one.',
		cite: wiki('Malian franc', MALI)
	},
	{
		area: 'ML',
		years: [1967, 1967],
		unit: 'MLF',
		// 124 days at par, then 241 at two to one.
		scale: (124 + 2 * 241) / 365,
		note: 'The World Bank gives CFA francs: converted at par until 4 May 1967 and at two to one after, weighted by days.',
		cite: wiki('Malian franc', MALI)
	},
	{
		area: 'LA',
		years: [1979, 1979],
		unit: 'LAK',
		scale: 0.01,
		note: 'The 1979 average (367.5 per dollar) is in the liberation kip, which the new kip replaced at 100 to 1 in December 1979: divided by 100.',
		cite: wiki(
			'Lao kip',
			'On 16 December 1979, the former Pathet Lao "liberation kip" was replaced by the new Lao kip at a rate of 100 to 1.'
		)
	}
];

/**
 * Official rates under exchange controls: multiple rates, or a currency that couldn't be freely
 * bought, while a market rate diverged. The data holds the official rate, which may not reflect
 * what money was worth, so these years are rated C (Uncertain) with the source in the note. Each
 * period is the one its quote supports; periods without a supporting quote were left out (see
 * docs/research/data-backlog.md for a systematic source).
 */
/**
 * Rates whose basis needs saying, rated at worst `tier`: market rates the sources don't describe,
 * which `EXCHANGE_CONTROLS` (for official rates) doesn't fit.
 */
export const FX_BASIS: {
	id: CurrencyId;
	years: [number, number];
	tier: Tier;
	note: string;
	cite: Citation;
}[] = [
	{
		id: 'GWP',
		years: [1993, 1993],
		tier: 'B',
		note: 'The official rate again, after the parallel market’s for 1976–92. In the first five months of 1993 a dollar cost only 5.1% more on that market.',
		cite: read(
			'Costa, F., Moreira, A., & Proença, C. S. (2002). A metodologia do estudo da pobreza através da evolução dos níveis de vida, Bissau 1986/1991. CEsA, Documento de Trabalho 64, table IV, p. 12',
			'https://cesa.rc.iseg.ulisboa.pt/RePEc/cav/cavwpp/wp64.pdf',
			['1993 * 5,1', '* Cinco meses']
		)
	},
	{
		id: 'ATS',
		years: [1949, 1949],
		tier: 'C',
		note: 'Close to the official rate of 10. Until the devaluation of November, trade ran at about 13 schillings to the dollar for imports and 18 for exports, so treat it as a rough guide.',
		cite: book(
			'bis-ar-1950',
			157,
			'at rates of Sch. 13 to the dollar for imports and Sch. 18 for exports'
		)
	},
	{
		// R-016: the World Bank's figures in the civil war; dated quotes in 1996 run 52 to 80.
		id: 'LRD',
		years: [1995, 1996],
		tier: 'C',
		note: 'The World Bank’s figure, a market rate in a year of civil war; which banknotes and which market it comes from isn’t documented, so treat it as a rough guide.',
		cite: factbook(
			1999,
			'Liberia',
			'market exchange rate: Liberian dollars (L$) per US$1--40 (December 1998), 50 (October 1995), 7 (January 1992)'
		)
	},
	{
		id: 'LRD',
		years: [1997, 1997],
		tier: 'B',
		note: 'The Liberty dollar’s market rate: about 60 to the dollar in the first half of the year, 42 from August, 51 on average.',
		cite: book('imf-cr-00-50', 18, 'for the year as a whole the rate averaged L$51')
	}
];

/** Taiwan's multiple exchange rates, 1951–58 (R-011). */
export const TAIWAN_MULTIPLE_RATES = book('wb-fe-11', 16, [
	'By the fall of 1950 the export rate was',
	'In 1951 a multiple exchange rate system was introduced',
	'remained in effect until 1958'
]);

export const EXCHANGE_CONTROLS: { ids: CurrencyId[]; from: number; to: number; cite: Citation }[] =
	[
		{
			ids: ['AFA'],
			from: 1935,
			to: 1979,
			cite: wiki(
				'Afghan afghani',
				'However, for some periods, a dual exchange rate regime existed in Afghanistan: an official exchange rate which was fixed by the major banks in the country, and a free market exchange rate'
			)
		},
		{
			// R-011: the IMF's figures are Taiwan's import rates. 1949, 1950, 1953 and 1957–60 are in
			// sources/midcentury-fx.ts, with notes of their own.
			ids: ['TWD'],
			from: 1950,
			to: 1956,
			cite: TAIWAN_MULTIPLE_RATES
		},
		{
			ids: ['ARS'],
			from: 2012,
			to: 2015,
			cite: wiki('Argentine peso', [
				'At the end of 2011, exchange control measures were implemented',
				'the appearance of multiple exchange rates and a parallel market',
				'In December 2015, US dollar exchange restrictions were removed'
			])
		},
		{
			ids: ['ARS'],
			from: 2022,
			to: 2023,
			cite: wiki(
				'Argentine peso',
				'was quoted at 131.22 pesos at the official rate and 298 pesos, 2.27 times higher (+127%), in unregulated markets.'
			)
		},
		// R-193: countries Reinhart and Rogoff's workbook doesn't cover, rated as its premiums over 10% are.
		{
			ids: ['MZM'],
			from: 1986,
			to: 1989,
			cite: book('wb-moz-cem-1990', 19, [
				'the official rate being around 2.5% of the parallel market rate',
				'had reduced the official rate to about 50% of the parallel rate'
			])
		},
		{
			// The parallel rate over the official one by fiscal year: 2.40 in 1981/82, 3.80 in 1985/86, 1.21 to 1.66 to
			// 1989/90, and 1.03 to 1.42 by month in 1991 (table 9.1, p. 143 of the PDF, read on the page image).
			ids: ['SLL'],
			from: 1982,
			to: 1991,
			cite: book('wb-sle-1993', 143, ['42.17', '1.51'])
		},
		{
			// Table 6, p. 109: the parallel dollar cost on average 16% more in 1990, 11% in 1991 and 16% in 1992.
			ids: ['KHR'],
			from: 1990,
			to: 1992,
			cite: book('wb-khm-1999', 109, 'Consumer Price Index and Exchange Rates')
		},
		{
			ids: ['VND'],
			from: 1986,
			to: 1988,
			cite: book('wb-vnm-1990', 30, 'terribly overvalued exchange rate against the dollar')
		},
		// R-004 (2026-12-09). The official annual averages (WDI PA.NUS.FCRF) are unchanged and agree
		// with WDI's November 2026 release to the shipped precision; only their rating falls, A → C.
		// Nigeria: multiple windows and restricted FX access from 2015 until the unification of
		// 14 June 2023. The 2023 average is mostly before it (NAFEX N465, parallel N763 in May).
		{
			ids: ['NGN'],
			from: 2016,
			to: 2017,
			cite: book(
				'imf-cr-17-80',
				7,
				'the parallel-interbank exchange rate premium has averaged about 50 percent'
			)
		},
		{
			ids: ['NGN'],
			from: 2018,
			to: 2019,
			cite: book('imf-cr-19-92', 18, [
				'the presence of FX restrictions and the multiplicity of exchange rates at which transactions occur',
				'Removing these restrictions would help eliminate the parallel market premium'
			])
		},
		{
			ids: ['NGN'],
			from: 2020,
			to: 2020,
			cite: book(
				'imf-cr-21-33',
				8,
				'purchases in the parallel market, where premiums relative to the official exchange rate have ranged between 13-31 percent since April'
			)
		},
		{
			ids: ['NGN'],
			from: 2021,
			to: 2021,
			cite: book(
				'imf-cr-22-33',
				7,
				'The premiums in the parallel market and the Bureau de Change (BDCs) exchange rates have stayed elevated and widened further'
			)
		},
		{
			ids: ['NGN'],
			from: 2022,
			to: 2022,
			cite: book(
				'imf-cr-23-93',
				9,
				'Long-standing administrative FX restrictions, including for imports of necessities, the system of multiple exchange rate windows at the CBN, and limited flexibility in the I&E rate continue.'
			)
		},
		{
			ids: ['NGN'],
			from: 2023,
			to: 2023,
			cite: {
				citation: `${BOOKS['wb-nigeria-2023-06'].citation}, p. xii`,
				url: BOOKS['wb-nigeria-2023-06'].url,
				quote:
					'the Nigerian Autonomous FX Rate Fixing (NAFEX) rate stood at N465 per US dollar in May 2023, while the parallel market rate was N763 per US dollar',
				book: 'wb-nigeria-2023-06',
				page: 13
			}
		},
		// Argentina: controls from 1 September 2019, tightened in 2020–21. 2019 stays A: eight of its
		// twelve months were a free float, and no premium for the year is documented.
		{
			ids: ['ARS'],
			from: 2020,
			to: 2021,
			cite: book(
				'imf-cr-22-92',
				69,
				'the crisis led to the reestablishment of capital controls in August 2019 and their strengthening during 2020-21'
			)
		},
		// Burundi 2015–25, Burma 2022–25, Libya 2014–21, South Sudan 2013–21, Ethiopia 2017–25 and
		// Turkmenistan 2017–25 have market rates
		// (sources/market-years.ts). South Sudan 2022–23, with the premium below 5% on average (IMF CR 24/160,
		// p. 8), stay A. Ethiopia: the monthly premium in IMF CR 25/189's figure 1 averages 12 to 13% in 2015 and
		// 2016. 2008–10 are left for a dated comparison (R-004).
		{
			ids: ['ETB'],
			from: 2016,
			to: 2016,
			cite: book('imf-cr-25-189', 4, [
				'the parallel market premium increased steadily from early 2013 to mid-2022',
				'This widening coincided with acute FX shortages and FX controls.'
			])
		},
		{
			// R-004: the IMF's chart of the two rates (Figure 2, panel B, 1998–2017) shows the black
			// market's well above the official in 1998–2002 and from 2009; in 2003–08 the two nearly meet.
			ids: ['UZS'],
			from: 1998,
			to: 2002,
			cite: book(
				'imf-cr-18-117',
				5,
				'FX at the official exchange rate was allocated to preferred customers and activities, while the remainder of FX demand had to be covered in the black market, where the spread sometimes rose to over 100 percent'
			)
		},
		{
			ids: ['UZS'],
			from: 2009,
			to: 2016,
			cite: book(
				'imf-cr-18-117',
				5,
				'FX at the official exchange rate was allocated to preferred customers and activities, while the remainder of FX demand had to be covered in the black market, where the spread sometimes rose to over 100 percent'
			)
		},
		{
			ids: ['UZS'],
			from: 2017,
			to: 2017,
			cite: wiki(
				'Uzbekistani sum',
				"The new rate was even weaker than the sum's black-market convertibility of about 7,700 to the dollar."
			)
		},
		{
			ids: ['AFA'],
			from: 1980,
			to: 2001,
			cite: wiki(
				'Afghan afghani',
				'the gap between the official and free-market exchange rates widened in the 1980s and during the civil war thereafter'
			)
		},
		{
			ids: ['VEB'],
			from: 2003,
			to: 2007,
			cite: wiki('Venezuelan bolívar', [
				'Exchange controls were imposed on February 5, 2003, to limit capital flight.'
			])
		},
		{
			ids: ['VEF'],
			from: 2008,
			to: 2011,
			cite: wiki(
				'Venezuelan bolívar',
				'The central bank stuck to the pegged subsidised exchange rate until January 2018, which was overpriced so people began using parallel exchange rates despite a ban on publishing them.'
			)
		},
		{
			ids: ['ZWD'],
			from: 1999,
			to: 2000,
			cite: wiki(
				'Zimbabwean dollar (1980–2009)',
				"The currency's official and parallel rates continued to plummet in the context in falling incomes from exports, the chaotic redistribution of land to inexperienced farmers, and Zimbabwe's involvement in the Second Congo War."
			)
		},
		{
			ids: ['ZWL'],
			from: 2019,
			to: 2023,
			cite: wiki(
				'Zimbabwean dollar (2019–2024)',
				'while the parallel rate fluctuated between Z$7.00 and Z$13.00 by 3 July'
			)
		},
		{
			ids: ['IQD'],
			from: 1989,
			to: 1990,
			cite: wiki(
				'Iraqi dinar',
				'in late 1989 the black market rate was reported at five to six times higher than the official rate'
			)
		},
		{
			// R-016: the parallel market from 1985 (IMF Box 7); market rates from 1986 (FX_PEGS).
			ids: ['LRD'],
			from: 1985,
			to: 1985,
			cite: book(
				'imf-cr-00-52',
				20,
				'Beginning in 1985, a parallel market thrived in Liberia, with the Liberian dollar trading at a substantial discount against the U.S. dollar.'
			)
		},
		{
			ids: ['CNY'],
			from: 1980,
			to: 1993,
			cite: wiki(
				'Foreign exchange certificate',
				'This type of FECs was in use in Germany in 1931–1948 and China in 1980–1994.'
			)
		},
		{
			ids: ['MMK'],
			from: 2001,
			to: 2012,
			cite: wiki('Myanmar kyat', [
				'From 2001 to 2012, the official exchange rate varied between Ks. 5/75 and Ks. 6/70 per US dollar',
				'However, the street rate (black market rate), which more accurately took into account the standing of the national economy, has varied from Ks. 750/- to Ks. 1,335/- per USD'
			])
		},
		{
			ids: ['LBP'],
			from: 2020,
			to: 2022,
			cite: wiki('Lebanese pound', [
				'from December 1997 until February 2023, the official rate was fixed at LL 1,507.50 = USD1.00.',
				'In August 2019, due to the increasing supply of Lebanese pounds in the economy, pressure on the fixed exchange rate with the US dollar started, creating a parallel market rate.'
			])
		},
		{
			ids: ['X-SYL'],
			from: 1961,
			to: 1989,
			cite: wiki('Syrian pound', [
				'From 1961, a series of official exchange rates were in operation, alongside a parallel, black market rate',
				'The black market rate diverged dramatically from the official rate in the 1980s.'
			])
		},
		{
			ids: ['CUP'],
			from: 1994,
			to: 2020,
			cite: wiki('Cuban peso', [
				'From 1994 to 2020 the Cuban peso co-circulated with the Cuban convertible peso',
				'From 1 January 2021, Cuba implemented the so-called "Day Zero" of monetary unification, which abolished the Cuban convertible peso as well as the 1 CUP/USD rate for state enterprises.'
			])
		},
		{
			ids: ['X-KPL'],
			from: 1978,
			to: 2000,
			cite: wiki(
				'North Korean won',
				"From 1978 onwards, the North Korean government maintained a rate of ₩2.16 to each US dollar, which may have been based upon Kim Jong Il's birthday, February 16. Over the decades, however, rampant inflation eroded the currency's value, and from 2001 the government abandoned the rate in favor of those closer to the black market's."
			)
		},
		{
			ids: ['DDM'],
			from: 1948,
			to: 1990,
			cite: wiki('East German mark', [
				'valued its currency at parity (1:1)',
				'the unofficial rate in West Berlin generally fluctuated around 4 to 5 East German marks per Deutsche Mark, before weakening to between 6:1 and 10:1 in the late 1980s'
			])
		},
		{
			ids: ['BGL'],
			from: 1962,
			to: 1989,
			cite: wiki('Bulgarian lev', [
				"However, like other Communist countries' currencies, it was not freely convertible for Western funds.",
				'Consequently, black market rates were five to ten times higher than the official rate.'
			])
		},
		{
			// R-111: the BIS's 2.19 is about the basic rate's average (0.84 to May, then 2.97).
			ids: ['BGL'],
			from: 1990,
			to: 1990,
			cite: book('imf-areaer-1991', 69, [
				'a basic rate pegged to a basket of currencies that would apply to official transfers and imports of essential products',
				'The basic rate and the cash rate were initially set at leva 2.97 per US$1 and leva 7.17 (middle rate) per US$1, respectively.',
				'the average exchange rate was leva 10.03 per US$1'
			])
		},
		{
			// The IMF's 6.095 for 1952–53 is this peg (1.28 × 4.762 rupees to the dollar); 1954's 7.095 is
			// already nearer the market's 1.60 × 4.762 = 7.62.
			ids: ['NPR'],
			from: 1952,
			to: 1953,
			cite: wiki(
				'Nepalese rupee',
				'In 1952, the government of Nepal officially pegged the Nepalese rupee at रु1.28 = ₹1, although the market rate remained at रु1.60 = ₹1.'
			)
		},
		{
			// The World Bank's 4.00, 3.68 and 3.32 are this gold parity at $35, $38 and $42.22 an ounce:
			// a unit of account for foreign trade, priced in zlotys at many times it (33.20 from 1979).
			ids: ['PLZ'],
			from: 1970,
			to: 1978,
			cite: wiki(
				'Polish złoty',
				'Initially, by law with effect from 1950, 1 złoty was worth 0.222168 grams of pure gold.'
			)
		},
		{
			// R-003: the World Bank's 33.20 to 113.24, the official rate, against a black market at about
			// three times it to 1981 and four times from 1982 (1982 is already D, a hyperinflation year).
			ids: ['PLZ'],
			from: 1979,
			to: 1981,
			cite: book(
				'wb-poland-1987',
				143,
				'Until 1981 the black market rate of hard currency was about three times the official rate'
			)
		},
		{
			ids: ['PLZ'],
			from: 1982,
			to: 1984,
			cite: book(
				'wb-poland-1987',
				143,
				'it settled to about four times the official rate and has retained this relative level'
			)
		},
		{
			// R-003: from 1968 the World Bank's rate is the commercial one (the foreign-trade multiplier),
			// with a tourist rate at half it until the two were unified in October 1981.
			ids: ['HUF'],
			from: 1968,
			to: 1981,
			cite: book('marer-1985', 55, [
				'so that the 100 percent difference between them was maintained',
				'By October 1, 1981, however, the commercial and tourist rates were unified'
			])
		},
		{
			ids: ['HUF'],
			from: 1982,
			to: 1984,
			cite: book(
				'asea-dueker-1995',
				3,
				'restrictions on international trade transactions and currency convertibility in Hungary have lead to over-valuation of the official exchange rate and an active Black market for U.S. dollars'
			)
		},
		{
			// The Factbook lists 1985–89.
			ids: ['PLZ'],
			from: 1985,
			to: 1989,
			cite: factbook(
				1990,
				'Poland',
				'conversion of the military budget into US dollars using the official administratively set exchange rate would produce misleading results'
			)
		},
		{
			ids: ['HUF'],
			from: 1985,
			to: 1989,
			cite: factbook(
				1990,
				'Hungary',
				'conversion of the military budget into US dollars using the official administratively set exchange rate would produce misleading results'
			)
		},
		{
			// R-003: their black-market series runs to December 1990.
			ids: ['HUF'],
			from: 1990,
			to: 1990,
			cite: book(
				'asea-dueker-1995',
				3,
				'restrictions on international trade transactions and currency convertibility in Hungary have lead to over-valuation of the official exchange rate and an active Black market for U.S. dollars'
			)
		},
		{
			ids: ['ROL'],
			from: 1970,
			to: 1989,
			cite: wiki('Romanian leu', [
				'Between 1970 and 1989, the official exchange rate was fixed by the government through law.',
				'This exchange rate was used by the government to calculate the value of foreign trade, but foreign currency was not available to be bought and sold by private individuals.'
			])
		}
	];

/**
 * Annual averages of Reinhart and Rogoff's monthly parallel-market premium over the official rate
 * (percent) and the official rate itself, 1946–1998, by country (ISO 3166 alpha-2). Derived once
 * from their workbook by scripts/data/derive/parallel-premia.py into sources/parallel-premia.json.
 */
const PARALLEL: {
	rows: Record<string, Record<string, [premium: number, official: number]>>;
	dual: Record<string, number[]>;
	dualCovered: Record<string, [number, number]>;
} = JSON.parse(
	readFileSync(
		resolve(dirname(fileURLToPath(import.meta.url)), 'sources/parallel-premia.json'),
		'utf8'
	)
);
const PREMIA = PARALLEL.rows;

/** A parallel premium above this marks the official rate as uncertain (C). */
export const PREMIUM_THRESHOLD = 10;

/** Above this it does so by itself, whether or not the second study flags a parallel market, and for quotations as well as official rates. */
export const PREMIUM_ALONE = 50;

/**
 * The note for a rate people couldn't freely buy dollars at (rated C), else undefined: the parallel
 * market's was over the threshold above it that year. Either `value` is the official rate (within
 * 10% of Reinhart and Rogoff's), or it lies between the official and the parallel one, as where
 * exporters, importers and travellers each had their own; a market rate is left alone. `area` is the
 * issuing country (ISO 3166 alpha-2); `value` is local units per US dollar, and `units` what one is
 * worth in the country's other currencies, as their table is mostly in a later one.
 */
export function parallelPremium(
	area: string,
	year: number,
	value: number,
	units: readonly number[] = [1],
	threshold = PREMIUM_THRESHOLD
): string | undefined {
	const row = PREMIA[area]?.[String(year)];
	if (!row) return undefined;
	const [p, official] = row;
	const off = (f: number) => Math.abs(Math.log((value * f) / official));
	const ratio = (value * units.reduce((a, b) => (off(b) < off(a) ? b : a), 1)) / official;
	const isOfficial = Math.abs(Math.log(ratio)) <= Math.log(1.1);
	// What the parallel market asked over the rate shown.
	const gap = isOfficial ? p : ((1 + p / 100) / ratio - 1) * 100;
	if (gap <= threshold || ratio < 1 / 1.1) return undefined;
	// Where Ilzetzki, Reinhart and Rogoff cover the year, they must also flag a dual or parallel
	// market (Reinhart and Rogoff's premium for Argentina's 1992–93 convertibility peso isn't
	// backed by one), unless the dollar cost over half as much again: then an official rate can't be
	// taken as what the money was worth, though the two studies differ (Guinea 1971, Iraq 1986–88).
	const covered = PARALLEL.dualCovered[area];
	if (
		gap <= PREMIUM_ALONE &&
		covered &&
		year >= covered[0] &&
		year <= covered[1] &&
		!PARALLEL.dual[area]?.includes(year)
	)
		return undefined;
	const band =
		gap > 100
			? 'more than double'
			: gap > 50
				? '50–100% more'
				: gap > 25
					? '25–50% more'
					: '10–25% more';
	return `${isOfficial ? 'Official rate' : 'One of several rates in use'}; on the parallel market a dollar cost ${band} on average that year (Reinhart and Rogoff, official and parallel exchange rates), so it may not reflect what the currency was worth. Treat as a rough guide.`;
}

export function exchangeControl(id: CurrencyId, year: number): string | undefined {
	const e = EXCHANGE_CONTROLS.find((x) => x.ids.includes(id) && year >= x.from && year <= x.to);
	return (
		e &&
		`Official rate under exchange controls, which may not reflect what the currency was worth; treat as a rough guide. ${citeText(e.cite)}.`
	);
}

/**
 * Clio Infra leaves 0% years blank (checked against BIS data when the pipeline was written), so
 * short blanks are filled with 0% and rated C. But a blank next to inflation (or deflation)
 * beyond this many percent a year, in Clio's own neighbouring values, is left as a gap: there it
 * means "unrecorded", not 0% (Hungary 1946, Zimbabwe 2008, Thailand 1942–43, all of which the
 * data audit found filled as 0%). Early series routinely swing ±25% with harvests, so the bar
 * is higher than that.
 */
export const CALM_INFLATION = 50;

/**
 * Index values inconsistent with their neighbours in every source we have, replaced by
 * log-linear interpolation and rated D (Rough).
 */
export const CPI_REPAIRS: { economy: EconomyId; year: number; why: string }[] = [];

export function repairCpi(e: EconomyId, points: Points): void {
	for (const r of CPI_REPAIRS) {
		if (r.economy !== e) continue;
		const a = points.get(r.year - 1);
		const b = points.get(r.year + 1);
		if (!a || !b) continue;
		points.set(r.year, {
			value: Math.sqrt(a.value * b.value),
			source: points.get(r.year)?.source ?? a.source,
			tier: 'D',
			note: `${r.why} Interpolated between ${r.year - 1} and ${r.year + 1}.`
		});
	}
}

/**
 * Changes of base inside a source, hidden by our own chaining across them: the years bridging
 * the change are dropped and the year declared a break, so no price ratio spans it.
 */
export const CPI_SPLITS: { economy: EconomyId; year: number; why: string }[] = [];

/** Apply CPI_SPLITS to `points`; returns the break years to declare. */
export function splitCpi(e: EconomyId, points: Points): number[] {
	const out: number[] = [];
	for (const s of CPI_SPLITS) {
		if (s.economy !== e || !points.has(s.year)) continue;
		const native = points.get(s.year)!.source;
		for (let y = s.year - 1; points.has(y) && points.get(y)!.source !== native; y--)
			points.delete(y);
		out.push(s.year);
	}
	return out;
}

/**
 * Older runs of Clio Infra's inflation rates that nothing joins to the later index: an index of
 * their own, with a break after it. Good for comparing years inside the run, not for reaching
 * today's prices. `joined` runs are chained to the first later year instead.
 */
export const CLIO_PRICE_RUNS: {
	economy: EconomyId;
	years: [number, number];
	joined?: true;
	why?: string;
	/**
	 * A year whose Clio rate spans a change of base in the source index: the rate is multiplied
	 * by `factor` (the old base in units of the new), so the run measures prices, not the rebasing.
	 */
	/** Its citations: one per source, where the base and the factor are in different books. */
	rebase?: { year: number; factor: number; why: string; cites: Citation[] };
}[] = [
	// R-078: Clio's 1938–41 gives way to the national retail index, which four other series support.
	{ economy: 'CN', years: [1857, 1936], joined: true },
	{ economy: 'DZ', years: [1939, 1961] },
	// R-020: joined to Istat's index for 1895–1901 (sources/istat.ts), which bridges Clio's gap.
	{ economy: 'IT', years: [1861, 1894], joined: true },
	// R-174: joined at 1936 to Kim and Park's index for Seoul, which reaches the later ones.
	{ economy: 'KR', years: [1910, 1935], joined: true },
	// Warsaw's cost of living (the League's table) runs 169, 184, 189 in March–September 1926, then
	// 115 in December, footnoted "since end of 1926, basic prices in new zlotys": the 1914 base was
	// re-expressed at the new parity of 1.719 zlotys of 1927 to one of 1924. 115 × 1.719 = 198
	// continues the old run. Clio Infra's 1927 rate (−35.8%) is that step (July to July, 178 →
	// 115, is −35.4%); its later years match the League's (1928: +7.5% against +7.0%).
	{
		economy: 'PL',
		years: [1924, 1938],
		rebase: {
			year: 1927,
			factor: 1.719,
			why: 'For 1927 Clio Infra’s rate crosses a change of base in the Warsaw index (from the end of 1926, the 1914 prices restated in new zlotys, 1.719 to the old); it is corrected by that factor.',
			cites: [
				// Table 109, p. 243, footnotes p. 246.
				book(
					'lon-yearbook-1929',
					246,
					'Poland : since 1922, zloty prices. Since end of 1926, basic prices in new zlotys.'
				),
				// Table 133, p. 310, note 11 (and table 135, p. 318).
				book('lon-yearbook-1931-32', 310, 'Poland, 13. X. 1927 (1 zloty of 1924 = 1.719 new zloty)')
			]
		}
	},
	// R-099: joined to Gregory's index from 1885 (sources/soviet.ts).
	{ economy: 'RU', years: [1853, 1884], joined: true },
	// R-017: joined to the Bangkok index from 1938.
	{
		economy: 'TH',
		years: [1902, 1937],
		joined: true,
		why: 'These years follow the prices of rice and cloth only.'
	}
];

/**
 * Years whose level rests on a source rate that disagrees with the neighbouring index, without
 * a way to tell which is right, or whose source averages part of a year: lowered to `tier`, with a note.
 */
export const CPI_DOUBTS: {
	economy: EconomyId;
	years: [number, number];
	tier: 'C' | 'D';
	why: string;
	cite: Citation;
}[] = [
	// R-007: ours, from rice and cloth, is 3.55 times 1915 in 1919 and 1.33 times in 1920; the yearbook's
	// foods, weighted, are 2.35 and 1.28 times. So 1919's level is in doubt, and 1920's agrees.
	{
		economy: 'TH',
		years: [1919, 1919],
		tier: 'D',
		why: 'The level for 1919 is probably too high. Here prices are 3.6 times those of 1915; an official index of foods bought in Bangkok has 2.4 times, for April 1919 to March 1920. The two agree again in 1920.',
		cite: SIAM_FOOD
	},
	// R-115, the user's decision of 2026-12-18.
	{
		economy: 'HT',
		years: [1993, 1997],
		tier: 'C',
		why: 'The sources disagree on Haiti’s prices in 1993–97. For 1997 they have rises of 12 to 23%.',
		cite: book(
			'cepal-1997-98',
			240,
			'El alza promedio del nivel de precios al consumidor se redujo de 20.6% en 1996 a 16.2% en 1997'
		)
	},
	{
		economy: 'LY',
		years: [1966, 1969],
		tier: 'C',
		why: 'The UN’s index for Tripoli rises 34% over 1965–69, this one by more; which is better is not known.',
		// The row reads 100, 106, 114, 118, 124, 134 for 1964–69; the text layer runs down the columns.
		cite: book('un-syb-22', 568, ['Libya', '(Tripoli)', '118', '124', '134'])
	},
	{
		economy: 'SD',
		years: [1986, 1989],
		tier: 'C',
		why: 'The sources disagree on Sudan’s prices in 1986–89. For 1988 they have rises of 48 to 65%.',
		cite: book('un-syb-37', 354, '398 516 650 965')
	},
	{
		// R-025. The national office's own months give the app's figure (Hanke and Kwok, table 1).
		economy: 'ZW',
		years: [2007, 2007],
		tier: 'C',
		why: 'Other published averages for 2007 are lower: the IMF has a rise of 10,453%.',
		cite: {
			citation: 'IMF, Zimbabwe, Country Report No. 09/139 (2009), table 1, p. 19',
			url: 'https://www.imf.org/external/pubs/ft/scr/2009/cr09139.pdf',
			quote: '10,453'
		}
	},
	{
		economy: 'KW',
		years: [1990, 1991],
		tier: 'C',
		why: 'During the war of 1990–91 the index covered only some months of each year.',
		cite: book('un-syb-1997', 338, 'Average of less than twelve months.')
	},
	// R-151: Pamuk's table 1.1 has 2.50, 7.50 and 18.00 times 1914 (5536.57 ÷ 307.59 for 1918), against 2.13, 6.39
	// and 15.31 here: it differs only in the rise of 1916. The figures here agree with the years after 1918.
	{
		economy: 'TR',
		years: [1916, 1918],
		tier: 'C',
		why: 'Another table by Pamuk has prices in Istanbul 17% higher in 1916–18: 18.0 times those of 1914 in 1918, against 15.3 here. It stops there, and doesn’t join to later years.',
		cite: read(
			'Pamuk, Ş. İstanbul tüketici fiyatları endeksi, 1469-1918 (consumer price index for Istanbul), table 1.1, p. 7, on the author’s page at Boğaziçi University, archived by the Internet Archive',
			'https://web.archive.org/web/20261003210758/https://ata.bogazici.edu.tr/sites/ata.boun.edu.tr/files/faculty/sevket.pamuk/database/1.1._tablo_istanbulda_tuketici_fiyatlari.pdf',
			['1914 307,59', '1916 768,97', '1917 2306,90', '1918 5536,57']
		)
	}
];

export function doubtCpi(e: EconomyId, points: Points): void {
	for (const d of CPI_DOUBTS) {
		if (d.economy !== e) continue;
		for (let y = d.years[0]; y <= d.years[1]; y++) {
			const p = points.get(y);
			if (p) downgrade(p, d.tier, d.why);
		}
	}
}

/**
 * Single months that are wrong in the sources (BIS and IMF carry the same figures), found by
 * comparing each month with its neighbours. A wrong month also skews its year's average, so the
 * yearly rate is corrected by the same proportion.
 */
export const FX_MONTH_FIXES: {
	area: string;
	/** "1993-01" to "1993-04", inclusive. */
	months: [from: string, to: string];
	/** Multiply by this; absent: leave the month out. */
	factor?: number;
	/** Shown with the yearly rate it corrects. */
	why: string;
}[] = [
	{
		area: 'MK',
		months: ['1993-01', '1993-04'],
		factor: 0.01,
		why: 'The source averages January to April 1993 in the old denar (1,240 to 1,291 per dollar) with later months in the new one, worth 100 of them (24 per dollar in June): its 453 for the year is corrected to 23.8.'
	},
	{
		area: 'MK',
		months: ['1993-05', '1993-05'],
		why: 'May 1993, the month of the changeover, averages the two units and is left out.'
	},
	{
		area: 'AO',
		months: ['1994-03', '1994-03'],
		factor: 0.1,
		why: 'The source’s figure for March 1994 has a misplaced decimal point: it is ten times too high between February’s and April’s. The year’s average is corrected for it.'
	},
	{
		area: 'TJ',
		months: ['2000-05', '2000-05'],
		why: 'The source’s figure for May 2000 (4.658 somoni) can’t be right between April’s 1.631 and June’s 1.700; probably 1.658 was meant. The year’s average is corrected by leaving it out.'
	},
	{
		area: 'GB',
		months: ['1857-10', '1857-10'],
		why: 'The source’s figure for October 1857 (0.112 pounds) is about half its neighbours’ (0.205 and 0.206). The year’s average is corrected by leaving it out.'
	}
];

/**
 * Single months of a price index that can't be right: prices half as high as the month before
 * and the month after. Left out.
 */
export const CPI_MONTH_FIXES: Record<string, string[]> = {
	CD: ['1979-08', '2001-02'],
	GN: ['2007-01']
};

/** Inflation above this (100% a year) makes an annual average a poor guide (docs/spec.md §6.4). */
export const HIGH_INFLATION = 2;

/** Years in which prices more than doubled, from an index. */
export function highInflationYears(points: Points): Set<number> {
	const out = new Set<number>();
	for (const [y, p] of points) {
		const prev = points.get(y - 1);
		if (prev && p.value / prev.value > HIGH_INFLATION) out.add(y);
	}
	return out;
}

export const HIGH_INFLATION_NOTE =
	'Prices more than doubled this year, so an annual average is a poor guide to any particular date. Treat as order-of-magnitude only.';

/** Lower a point's tier to at least `tier` and add a note (once). */
export function downgrade(p: Point, tier: Tier, note: string): void {
	p.tier = worstTier([p.tier, tier]);
	if (!p.note?.includes(note)) p.note = p.note ? `${p.note} ${note}` : note;
}

// ── Extreme one-year moves ──────────────────────────────────────────────────────

/** A one-year exchange-rate move beyond this factor is suspect (often a unit mix-up). */
export const MAX_FX_MOVE = 10;
/** A one-year price-index fall below this factor is suspect. */
export const MIN_CPI_RATIO = 0.8;
/**
 * Price-index falls are only checked from here: earlier series swing 20–50% a year with
 * harvests, so a fall says nothing about data quality there.
 */
export const CPI_CHECK_FROM = 1900;

/**
 * Extreme moves explained by a cited event (a reform, devaluation or float), keyed
 * "fx.<currency>:<year>" or "cpi.<economy>:<year>". Moves not listed are rated D.
 */
export const EXPLAINED_MOVES: Record<string, Citation> = {
	// R-174: the gold yuan, from 18.5 to the dollar late in 1948 to millions by May 1949.
	'fx.X-CNG:1949': GOLD_YUAN_FALL,
	// R-174: the Republic's rupiah gave way to the new one in March 1950, at 175 to the guilder.
	'fx.X-IDP:1950': ORI_END,
	// R-174: 1944 rests on official prices; 1945 on what China's government gave for the notes after the war.
	'fx.X-CNM:1945': MANCHURIA_1945,
	'fx.X-CNF:1945': PEIPING_1945,
	'fx.X-CNJ:1945': CHINA_1945,
	// R-160: the peso of the notes gave way to the gold peso, at the decree's 249 for 100.
	'cpi.CU:1893': book('roldan-2004', 146, 'es decir, 100 pesos oro por cada 249 pesos en bi'),
	// R-096: the paper rouble's black-market price in gold, 105 then 523 for a gold rouble in 1919
	// against 7.8 and 20.2 in 1918 (Arnold, Table 14).
	'fx.X-RUE:1919': book(
		'arnold-1937',
		86,
		'in Moscow the price of the gold ruble in terms of paper money was as shown in Table 14'
	),
	// R-096: 1924 is the Soviet rouble of March 1924 through the reform's ratios; the paper rouble
	// fell from 6,600 million to the dollar on 1 January to 69,930 million on 1 March (Arnold, Table 26).
	'fx.X-RUE:1924': wiki(
		'Soviet ruble',
		'climbing to 50 billion paper rubles per gold ruble in March 1924'
	),
	'fx.X-SUA:1924': wiki(
		'Soviet ruble',
		'climbing to 50 billion paper rubles per gold ruble in March 1924'
	),
	'fx.X-SUC:1924': wiki(
		'Soviet ruble',
		'climbing to 50 billion paper rubles per gold ruble in March 1924'
	),
	'fx.MMK:2012': wiki(
		'Myanmar kyat',
		'On 2 April 2012, the Central Bank of Myanmar announced that the value of the kyat against the US dollar would float, setting an initial rate of Ks.818/- per US dollar.'
	),
	// The 2001 figure is the official rate (3,000); 2002's comes from the new afghani at 1,000 old,
	// i.e. the market rate the official one had left behind.
	'fx.AFA:2002': wiki('Afghan afghani', [
		'the gap between the official and free-market exchange rates widened in the 1980s and during the civil war thereafter',
		'36,000 in January 2002.'
	]),
	// 1990 is the official 0.31; from 1991 the market rate (Penn World Table), which the
	// official rate no longer tracked.
	'fx.IQD:1991': factbook(
		1995,
		'Iraq',
		'black-market rate (March 1995) US$1 = 1200 Iraqi dinars; semi-official rate US$1 = 650 Iraqi dinars'
	),
	// The syli's last rate is the SDR peg (24.3 to the dollar in 1985); 1986 is the new franc at par,
	// devalued in January to 300, then floated from 340 (Liganda, "Monetary History: Guinea").
	'fx.GNS:1986': read(
		'Liganda, “Monetary History: Guinea”',
		'https://liganda.ch/ligmohi/GN_monhist.html',
		'In early January 1986, the Syli was abolished, and the 2nd Guinean Franc was introduced at par. The new currency was devalued by more than 90%'
	),
	// 1914–16 are rates for the paper money of the Revolution (FX_COLLAPSES); 1917 is the metallic
	// peso again, at about the 2.00 to the dollar it held from 1905 to 1929.
	'fx.MXP:1917': wiki('Bank of Mexico', [
		'the population began to lose faith in paper money',
		'That same year Carranza issued his own "unforgeable" notes in May though these lost all value by July of the same year.'
	]),
	// Not an event, but a second series: Albania's official wholesale index (1927 = 100) runs 90, 74
	// and 57 in 1931–33, falls of 18% and 23%, where SEEMHN's retail prices fall 21% and 32%.
	...Object.fromEntries(
		['cpi.AL:1932', 'cpi.AL:1933'].map((k) => [
			k,
			// Table 118 (Albania, official, 1927 = 100).
			book('lon-yearbook-1933-34', 247, [
				'Table 118. INDEX NUMBERS OF WHOLESALE PRICES.',
				'Indices based on a period other than 1913 (or 1914) are shown in italics (China: 1926 ; Albania: 1927 ; Mexico: 1929).'
			])
		])
	),
	// Manila's official index: 691.5, 521.7 and 387.2 in 1945–47 (1941 = 100).
	'cpi.PH:1946': MANILA_1954,
	'cpi.PH:1947': MANILA_1954,
	// R-007, second pass. Ours fall 24%, 62%, 30% and 22%.
	'cpi.TH:1913': SIAM_RICE_EXPORTS,
	'cpi.TH:1920': SIAM_FOOD,
	// R-007, third pass. Ours fall 42%, 25% and 21%.
	'cpi.TH:1931': SIAM_RICE_1931,
	'cpi.VE:1921': VENEZUELA_1921,
	'cpi.DD:1951': EAST_GERMANY_1951,
	// Ours falls 22.5%; dried cod, by Cuba's customs figures, 31% (sources/second-pass-prices.ts).
	'cpi.CU:1932': CUBA_COD_1932,
	'cpi.CO:1921': COLOMBIA_1921,
	'cpi.CO:1930': COLOMBIA_1930,
	// Dominican paper: 7 to the silver peso in October 1867, 400 in May 1868, when nobody took it.
	'fx.X-DOT:1868': garciaModerna(
		169,
		'por la voluntad de los tenedores había desaparecido de la circulación'
	),
	'fx.VNN:1985': wiki(
		'Vietnamese đồng',
		'On 14 September 1985, the dong was revalued again, with one new dong worth 10 old dong.'
	)
};

export const UNEXPLAINED_NOTE =
	'An unusually large one-year move (more than 10× for an exchange rate, or prices falling more than 20%) that no cited event explains, so it is not independently confirmed.';

/** Years in `points` whose move from the year before is extreme, unexplained and not D already. */
export function unexplainedMoves(
	kind: 'fx' | 'cpi',
	key: string,
	points: Points,
	breaks: readonly number[] = []
): number[] {
	const out: number[] = [];
	for (const [y, p] of points) {
		const prev = points.get(y - 1);
		if (!prev || breaks.includes(y) || EXPLAINED_MOVES[`${kind}.${key}:${y}`]) continue;
		if (p.tier === 'D' || prev.tier === 'D') continue;
		const r = p.value / prev.value;
		const extreme =
			kind === 'fx'
				? r > MAX_FX_MOVE || r < 1 / MAX_FX_MOVE
				: y >= CPI_CHECK_FROM && r < MIN_CPI_RATIO;
		if (extreme) out.push(y);
	}
	return out.sort((a, b) => a - b);
}
