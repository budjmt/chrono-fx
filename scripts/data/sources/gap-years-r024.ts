/**
 * Years without a rate in currencies the app has, from printed tables and studies (R-024, 2026-12-24;
 * docs/research/BACKLOG.md): Sweden 1789–1803, 1811 and 1825; Denmark 1808–18 and the years Clio Infra
 * leaves out to 1847; the krone and dinar of Yugoslavia in the second half of 1919; and North Korea's
 * won in 1947–49 and 1954–57.
 */
import { book, citeText, read, type Citation } from '../cite.js';
import type { CurrencyId, Tier } from '../../../src/lib/domain/types.js';
import type { AncientAnchor } from './ancient.js';
import { fromRanges, HALF_1919, type GapYearRate, type Range } from './gap-years-fx.js';

interface CrossRate {
	id: CurrencyId;
	to: 'GBP';
	year: number;
	/** Units per pound sterling. */
	ratio: number;
	source: string;
	tier: Tier;
	note: string;
}

// ── Sweden: riksdaler riksgälds to the pound ──────────────────────────────────
const EDVINSSON_BANCO = book(
	'edvinsson-2010-ch5',
	245,
	'the foreign exchange rates were most likely expressed in banco notes, although there are some uncertainties about this'
);
const EDVINSSON_LONDON = book(
	'edvinsson-2010-ch5',
	288,
	'exchange rate on London and Paris 1777–1804'
);
/**
 * Riksdaler banco to the pound (table A5.24, p. 288), with Hamburg's reichstaler banco in skilling
 * riksgälds and in skilling banco (table A5.23, p. 287). All “spot rate” columns.
 */
const BANCO: [year: number, banco: number, hamburgRiksgalds: number, hamburgBanco: number][] = [
	[1789, 4.6909, 55.711, 52.014],
	[1790, 5.1748, 55.785, 55.283],
	[1791, 4.8585, 54.507, 51.983],
	[1792, 4.5465, 53.411, 51.63],
	[1793, 5.147, 57.485, 54.486],
	[1794, 4.7213, 55.913, 51.499],
	[1795, 4.0263, 53.274, 47.746],
	[1796, 4.115, 52.99, 47.766]
];
/** Riksdaler riksgälds to the pound (table A5.24). */
const RIKSGALDS: [year: number, value: number][] = [
	[1797, 4.8834],
	[1798, 5.3253],
	[1799, 6.6383],
	[1800, 5.7667],
	[1801, 6.1291],
	[1802, 6.4131]
];
export const SWEDISH_RIKSGALDS: AncientAnchor[] = [
	...BANCO.map(([year, banco, riksgalds, hamburg]): AncientAnchor => ({
		year,
		span: 0,
		value: (banco * riksgalds) / hamburg,
		tier: 'C',
		source: 'edvinsson-2010-ch5',
		note: `${((banco * riksgalds) / hamburg).toFixed(3)} riksdaler riksgälds, the notes prices were in, to the pound sterling (derived): Edvinsson’s ${banco} riksdaler banco, turned into riksgälds by his two rates for Hamburg’s reichstaler (${riksgalds} and ${hamburg} skilling, table A5.23, p. 287). That the quotations of 1789–96 were in banco is itself his inference. ${citeText(EDVINSSON_BANCO)} ${citeText(EDVINSSON_LONDON)}`
	})),
	...RIKSGALDS.map(([year, value]): AncientAnchor => ({
		year,
		span: 0,
		value,
		tier: 'B',
		source: 'edvinsson-2010-ch5',
		note: `${value} riksdaler riksgälds, the notes prices were in, to the pound sterling: Edvinsson’s yearly average from the quotations in Stockholm. ${citeText(EDVINSSON_LONDON)}`
	}))
];

const LOBELL = book(
	'lobell-2010-ch6',
	322,
	'Table A6.2. Monthly exchange rates on London. SEK per £1 1804–1914.'
);
const mean = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const LONDON_1811 = [9.58, 9.59, 9.6, 9.62, 9.63, 9.64, 9.65, 9.66, 9.68, 9.69, 9.7, 9.71];
const LONDON_1825 = [
	18.55, 18.55, 18.1, 17.49, 17.32, 17.37, 17.13, 17.24, 17.11, 17.34, 17.1, 17.24
];
const SWEDEN: CrossRate[] = [
	{
		// In place of Clio Infra's 8.52, which no other table has (CLIO_POUND starts in 1804).
		id: 'X-SER',
		to: 'GBP',
		year: 1803,
		ratio: 6.7727,
		source: 'edvinsson-2010-ch5',
		tier: 'B',
		note: `6.7727 riksdaler riksgälds to the pound sterling, and the pound’s rate to the dollar: Edvinsson’s yearly average from the quotations in Stockholm. Clio Infra’s 5.68 riksdaler banco for this year, a third above his 4.27, is left out. ${citeText(EDVINSSON_LONDON)}`
	},
	{
		id: 'X-SER',
		to: 'GBP',
		year: 1811,
		ratio: mean(LONDON_1811),
		source: 'lobell-2010-ch6',
		tier: 'C',
		note: `9.65 to the pound sterling, the average of Lobell’s twelve months, and the pound’s rate to the dollar. The months rise by even steps, so they look filled in between 1810 and 1812 rather than quoted. ${citeText(LOBELL)}`
	},
	{
		id: 'X-SER',
		to: 'GBP',
		year: 1825,
		ratio: mean(LONDON_1825),
		source: 'lobell-2010-ch6',
		tier: 'B',
		note: `17.54 to the pound sterling, the average of Lobell’s twelve months, and the pound’s rate to the dollar. ${citeText(LOBELL)}`
	}
];

// ── Denmark: notes to the pound ───────────────────────────────────────────────
const ABILDGREN = read(
	'Abildgren, K. (2017). A Chart & Data Book on the Monetary and Financial History of Denmark, Time Series Database, series S033A, “Bilateral exchange rate vis-á-vis United Kingdom”',
	'https://sites.google.com/view/kim-abildgren/historical-statistics',
	'DKK per 100 GBP'
);
/** Kroner of 1875 to 100 pounds: 2 to the rigsbankdaler, and a third of one to the rigsdaler courant. */
const KRONER: Record<number, number> = {
	1808: 219.72,
	1809: 318.684,
	1810: 548.309,
	1811: 747.113,
	1812: 1249.124,
	1813: 5315.625,
	1814: 4011.526,
	1815: 4902.507,
	1816: 6025.33,
	1817: 4332.009,
	1818: 2443.276,
	1821: 2401.661,
	1824: 2204.098,
	1825: 1911.339,
	1826: 2091.093,
	1827: 2039.415,
	1828: 1954.253,
	1829: 1893.73,
	1830: 1910.161,
	1831: 1891.696,
	1832: 1930.708,
	1833: 1911.797,
	1834: 1866.534,
	1835: 1862.015,
	1837: 1819.154,
	1838: 1779.309,
	1839: 1737.276,
	1840: 1719.591,
	1841: 1740.855,
	1842: 1787.822,
	1843: 1820.904,
	1844: 1778.999,
	1845: 1784.409,
	1846: 1768.797,
	1847: 1768.682
};
export const DANISH_COURANT_NOTES: AncientAnchor[] = Object.entries(KRONER)
	.filter(([y]) => Number(y) <= 1812)
	.map(([y, kroner]) => {
		const value = (kroner * 3) / 100;
		return {
			year: Number(y),
			span: 0,
			value,
			tier: 'C',
			source: 'abildgren-2017',
			note: `${value.toFixed(2)} rigsdaler courant to the pound sterling (derived): Abildgren’s ${kroner} kroner to £100, at 2 kroner to the rigsbankdaler and 6 courant to that. The notes were losing their value in the war; the silver coin kept its own. ${citeText(ABILDGREN)}`
		};
	});
const DENMARK: CrossRate[] = Object.entries(KRONER)
	.filter(([y]) => Number(y) >= 1813)
	.map(([y, kroner]) => {
		const year = Number(y);
		const ratio = kroner / 200;
		return {
			id: 'X-DKR',
			to: 'GBP',
			year,
			ratio,
			source: 'abildgren-2017',
			tier: year === 1813 ? 'D' : 'C',
			note: `${ratio.toFixed(2)} rigsbankdaler to the pound sterling (derived), and the pound’s rate to the dollar: Abildgren’s ${kroner} kroner to £100, at 2 kroner to the rigsbankdaler.${year === 1813 ? ' The notes fell from 11 to the pound in the first quarter to 41 in the third, so the average is rough.' : ''}${year <= 1818 ? ' It is the price of notes, which had lost most of their value, not of silver.' : ''} ${citeText(ABILDGREN)}`
		};
	});

export const R024_CROSS: CrossRate[] = [...SWEDEN, ...DENMARK];

// ── Yugoslavia, July to December 1919 ─────────────────────────────────────────
/** US cents a krone: “Jugo-Slavia”, Federal Reserve Bulletin, as Prague and Vienna in gap-years-fx.ts. */
const JUGOSLAVIA_1919: Range[] = [
	[3.5, 3.875],
	[2.5, 3.75],
	[1.75, 2.35],
	[1.45, 2.15],
	[1, 1.5],
	[0.79, 1]
];
/** US cents a dinar: “Belgrade” in the same tables. */
const BELGRADE_1919: Range[] = [
	[12, 12.5],
	[8, 13],
	[7, 8.5],
	[5, 7.5],
	[4.85, 5.44],
	[4.2, 4.8]
];

// ── The first North Korean won ────────────────────────────────────────────────
const CIA_TRADE = (page: string, quote: string | string[]) =>
	read(
		`Central Intelligence Agency (1957). The Foreign Trade of North Korea 1946–56, CIA/RR 108, ${page}`,
		'https://archive.org/details/cia-readingroom-document-cia-rdp79r01141a000900100002-8',
		quote
	);
const NO_RATE = CIA_TRADE(
	'p. 32',
	'North Korea has not announced an official exchange rate for the won.'
);
const IMPLICIT = CIA_TRADE('p. 33', [
	'1947, 82 won to US $1',
	'1948, 140 won to US $1',
	'1949, 100 won to US $1'
]);
const NOMINAL = read(
	'Central Intelligence Agency (1959). A Preliminary Estimate of the Gross National Product of North Korea, 1949 and 1954–56, CIA/RR 59-3, first note',
	'https://archive.org/details/cia-readingroom-document-cia-rdp79r01141a001300060002-8',
	[
		'a nominal exchange rate of 120 won to US $1',
		'30 won equal 1 ruble; 4 rubles equal US $1',
		'all dollar equivalents contained herein should be regarded only as rough approximations'
	]
);
const KOREA: GapYearRate[] = [
	...(
		[
			[1947, 82],
			[1948, 140],
			[1949, 100]
		] as const
	).map(([year, value]): GapYearRate => ({
		id: 'X-KPA',
		year,
		value,
		source: 'cia-north-korea-1957',
		tier: 'D',
		note: `The CIA’s estimate, ${value} won to the dollar, from trade recorded in both currencies. No official rate was announced; in 1949 those in use ran from 21 to 500. ${citeText(NO_RATE)} ${citeText(IMPLICIT)}`
	})),
	...[1954, 1955, 1956, 1957].map((year): GapYearRate => ({
		id: 'X-KPA',
		year,
		value: 120,
		source: 'cia-north-korea-1957',
		tier: 'D',
		note: `The CIA’s nominal rate: 30 won to the rouble, as train fares and freight were charged in 1954 and 1955, and 4 roubles to the dollar. It was one of several rates, and the same as the official one from December 1957. ${citeText(NOMINAL)}`
	}))
];

export const R024_FX: GapYearRate[] = [
	{
		id: 'X-YUK',
		year: 1919,
		value: fromRanges(JUGOSLAVIA_1919),
		source: 'frb-1919-21',
		tier: 'D',
		note: `${HALF_1919} The krone fell to a quarter of its value in those months. New York’s own rates for 1920 average about 116 to the dollar; the app’s 1920 is higher, some 135, as it takes the official four krone to the dinar.`
	},
	{
		id: 'X-RSN',
		year: 1919,
		value: fromRanges(BELGRADE_1919),
		source: 'frb-1919-21',
		tier: 'D',
		note: `${HALF_1919} The dinar lost nearly two thirds of its value in those months.`
	},
	...KOREA
];

export const R024_CITES: { label: string; cite: Citation }[] = [
	{ label: 'X-SER 1789–96, banco', cite: EDVINSSON_BANCO },
	{ label: 'X-SER 1789–1803', cite: EDVINSSON_LONDON },
	{ label: 'X-SER 1811 and 1825', cite: LOBELL },
	{ label: 'X-DKC and X-DKR 1808–47', cite: ABILDGREN },
	{ label: 'X-KPA, no official rate', cite: NO_RATE },
	{ label: 'X-KPA 1947–49', cite: IMPLICIT },
	{ label: 'X-KPA 1954–57', cite: NOMINAL }
];
