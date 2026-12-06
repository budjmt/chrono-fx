/**
 * Gold and silver as currencies (XAU, XAG; docs/research/deep-history-backlog.md §5.1): troy
 * ounces per US dollar, year by year, as ratios to the pound or the dollar that build-history.ts
 * applies like any other fixed rate.
 *
 * - Gold while sterling was convertible (1717–1796, 1821–1878): the pound's gold, from the guinea
 *   of 1717. Through the pound, not the dollar, because US dollars were paper from 1862 to 1878.
 * - Gold at the dollar's statutory price, $20.67 an ounce (1879–1932) and $35 (1934–1959). The
 *   market kept close to the mint price while money was convertible, so B, not A. 1933, the year
 *   the dollar left gold and the price was moved, is left out: no single price stood for it.
 * - Silver at its average price in gold dollars, 1837–1911 (US Mint; us-mint.ts), through the pound.
 * - Both from 1960: the World Bank's monthly prices (the "Pink Sheet", CC BY 4.0), averaged by year.
 *   Silver before 1962 is the unrefined grade.
 *
 * - Silver in New York, 1912–1959 (the Mint's later reports), and 1789–1796 and 1821–1836 from
 *   the pound's gold at the year's gold:silver ratio (Soetbeer; C, worked out).
 *
 * Silver before 1789 and in 1797–1820, and gold in 1797–1820, have no source yet.
 */
import type { Currency, Tier } from '../../../src/lib/domain/types.js';
import { book, citeText, wiki } from '../cite.js';
import { cached } from './fetch.js';
import { DOLLAR, DOLLAR_GRAMS, FROM, GOLD_DOLLARS_PER_POUND } from './us-mint.js';
import { readSheets } from './xlsx.js';

/**
 * The metals as catalog entries: a troy ounce each, issued by no one. No price index of their
 * own, so an ounce moves through time only as money: sold for a currency in its year, which then
 * follows that currency's prices; or bought with one in its year (convert.ts picks the method that
 * works). Four decimals, as an amount of money is often hundredths of an ounce.
 */
export const METALS: Currency[] = [
	{
		id: 'XAU',
		iso: 'XAU',
		isoNumeric: '959',
		name: 'Gold (troy ounce)',
		aliases: ['gold', 'troy ounce', 'ounce of gold', 'bullion', 'precious metal'],
		minorUnits: 4,
		issuers: [],
		region: 'international',
		kind: 'other',
		wiki: 'Gold as an investment'
	},
	{
		id: 'XAG',
		iso: 'XAG',
		isoNumeric: '961',
		name: 'Silver (troy ounce)',
		aliases: ['silver', 'troy ounce', 'ounce of silver', 'bullion', 'precious metal'],
		minorUnits: 4,
		issuers: [],
		region: 'international',
		kind: 'other',
		wiki: 'Silver as an investment'
	}
];

/** Grams in a troy ounce (exact by definition). */
export const TROY_OUNCE = 31.1034768;

/** A year's rate of the metal, as ounces per unit of `to`. */
export interface BullionRatio {
	id: string;
	to: 'GBP' | 'USD';
	year: number;
	ratio: number;
	source: string;
	tier: Tier;
	note: string;
}

export const GUINEA = wiki(
	'Gold standard',
	'In 1717 the value of the gold guinea (of 7.6885 g fine gold) was fixed at 21 shillings'
);
export const DOLLAR_1834 = wiki(
	'Coinage Act of 1834',
	'This fixed the official basis of the dollar as $20.67 per troy ounce.'
);
export const DOLLAR_1900 = wiki(
	'Gold Standard Act',
	'The Act fixed the value of one dollar at 25.8 grains of 90% pure gold, equivalent to about $20.67 per troy ounce'
);
export const DOLLAR_1934 = wiki(
	'Gold Reserve Act',
	'changed the statutory price of gold from $20.67 per troy ounce to $35.'
);

/** For `pnpm data:citations`. */
export const BULLION_CITES = [
	{ label: 'bullion guinea 1717', cite: GUINEA },
	{ label: 'bullion dollar 1834', cite: DOLLAR_1834 },
	{ label: 'bullion dollar 1900', cite: DOLLAR_1900 },
	{ label: 'bullion dollar 1934', cite: DOLLAR_1934 }
];

/** The pound's gold: the guinea's 7.6885 g for 21 shillings. */
const GOLD_OZ_PER_POUND = 7.6885 / 1.05 / TROY_OUNCE;
/** 25.8 grains, nine-tenths fine; 480 grains to the troy ounce. */
const DOLLARS_PER_GOLD_OZ = 480 / (25.8 * 0.9);

const span = (from: number, to: number) =>
	Array.from({ length: to - from + 1 }, (_, i) => from + i);

const STATUTORY: BullionRatio[] = [
	...[...span(1717, 1796), ...span(1821, 1878)].map((year) => ({
		id: 'XAU' as const,
		to: 'GBP' as const,
		year,
		ratio: GOLD_OZ_PER_POUND,
		source: 'uk-guinea-1717',
		tier: 'B' as Tier,
		note: `The pound’s gold, 7.32 g, from the guinea of 1717 (21 shillings), at the year’s rate of the pound to the dollar: sterling could be changed for gold at that price. ${citeText(GUINEA)}`
	})),
	...span(1879, 1932).map((year) => ({
		id: 'XAU' as const,
		to: 'USD' as const,
		year,
		ratio: 1 / DOLLARS_PER_GOLD_OZ,
		source: 'us-gold-dollar',
		tier: 'B' as Tier,
		note: `The dollar’s statutory price of gold, $20.67 an ounce; dollars could be changed for gold at that price. ${citeText(DOLLAR_1900)}`
	})),
	...span(1934, 1959).map((year) => ({
		id: 'XAU' as const,
		to: 'USD' as const,
		year,
		ratio: 1 / 35,
		source: 'us-gold-reserve-1934',
		tier: 'B' as Tier,
		note: `The dollar’s statutory price of gold, $35 an ounce, which central banks kept the market near. ${citeText(DOLLAR_1934)}`
	})),
	...span(FROM, FROM + DOLLAR.length - 1).map((year) => ({
		id: 'XAG' as const,
		to: 'GBP' as const,
		year,
		// The silver dollar's 24.0566 g were worth DOLLAR gold dollars, of which 4.8665 were a pound.
		ratio: GOLD_DOLLARS_PER_POUND / ((DOLLAR[year - FROM]! * TROY_OUNCE) / DOLLAR_GRAMS),
		source: 'us-mint-1912',
		tier: 'B' as Tier,
		note: 'The year’s average price of silver in gold dollars (US Mint), at the pound’s rate to the dollar: US dollars were paper from 1862 to 1878, the pound was gold throughout.'
	}))
];

/**
 * Silver in New York, 1912–1959: the year's average in dollars a fine ounce, from the Mint's
 * annual reports (public domain), checked against the page images: the 1950 report for 1912–1949
 * ("official" prices from 1945, which it prefers to the 1947 report's mean of bid and asked), the
 * 1961 report's "equivalent of average per fine ounce" for 1950–1959.
 */
const SILVER_NY: Record<number, number> = {
	1912: 0.62006,
	1913: 0.61241,
	1914: 0.56331,
	1915: 0.51062,
	1916: 0.67151,
	1917: 0.84,
	1918: 0.98445,
	1919: 1.12087,
	1920: 1.0194,
	1921: 0.63096,
	1922: 0.67934,
	1923: 0.65239,
	1924: 0.67111,
	1925: 0.69406,
	1926: 0.62428,
	1927: 0.5668,
	1928: 0.58488,
	1929: 0.53306,
	1930: 0.38466,
	1931: 0.29013,
	1932: 0.28204,
	1933: 0.34997,
	1934: 0.48283,
	1935: 0.64582,
	1936: 0.45399,
	1937: 0.45195,
	1938: 0.43537,
	1939: 0.39395,
	1940: 0.35085,
	1941: 0.35095,
	1942: 0.38645,
	1943: 0.45062,
	1944: 0.45062,
	1945: 0.51928,
	1946: 0.80151,
	1947: 0.7182,
	1948: 0.74361,
	1949: 0.7193,
	1950: 0.74243,
	1951: 0.89457,
	1952: 0.85026,
	1953: 0.85273,
	1954: 0.85335,
	1955: 0.89188,
	1956: 0.90917,
	1957: 0.90911,
	1958: 0.89133,
	1959: 0.91293
};
export const SILVER_NY_CITES = {
	'1912–1949': book('us-mint-ar-1950', 72, [
		'average price of silver per fine ounce in New York since',
		'mean of bid and asked prices 1918-1944'
	]),
	'1950–1959': book(
		'us-mint-ar-1961',
		37,
		'Price of silver in the New York bullion market, 1950-60'
	)
};

/**
 * Silver to gold, each year 1687–1838 (Soetbeer to 1832, then Pixley and Abell), from the Mint's
 * report for 1912, checked against the page image. With the pound's gold it gives silver where
 * no price of silver is held: 1789–1796 and 1821–1836, when sterling was gold and has a rate to
 * the dollar.
 */
const SOETBEER: Record<number, number> = {
	1789: 14.75,
	1790: 15.04,
	1791: 15.05,
	1792: 15.17,
	1793: 15.0,
	1794: 15.37,
	1795: 15.55,
	1796: 15.65,
	1821: 15.95,
	1822: 15.8,
	1823: 15.84,
	1824: 15.82,
	1825: 15.7,
	1826: 15.76,
	1827: 15.74,
	1828: 15.78,
	1829: 15.78,
	1830: 15.82,
	1831: 15.72,
	1832: 15.73,
	1833: 15.93,
	1834: 15.73,
	1835: 15.8,
	1836: 15.72
};
export const SOETBEER_CITE = book('us-mint-ar-1912', 291, [
	'Commercial ratio of silver to gold each year since 1687.',
	'ratios are taken from Dr. A. Soetbeer'
]);

/** For `pnpm data:citations`. */
export const MINT_SILVER_CITES = [
	{ label: 'bullion silver NY 1912–1949', cite: SILVER_NY_CITES['1912–1949'] },
	{ label: 'bullion silver NY 1950–1959', cite: SILVER_NY_CITES['1950–1959'] },
	{ label: 'bullion gold:silver 1687–1838', cite: SOETBEER_CITE }
];

const MINT_SILVER: BullionRatio[] = [
	...Object.entries(SILVER_NY).map(([y, price]) => {
		const year = Number(y);
		const cite = SILVER_NY_CITES[year < 1950 ? '1912–1949' : '1950–1959'];
		return {
			id: 'XAG',
			to: 'USD' as const,
			year,
			ratio: 1 / price,
			source: 'us-mint-silver',
			tier: 'B' as Tier,
			note: `The year’s average price of silver in New York, $${price.toFixed(5)} a fine ounce (US Mint${year >= 1945 && year < 1950 ? '; “official” prices from 1945' : ''}). ${citeText(cite)}`
		};
	}),
	...Object.entries(SOETBEER).map(([y, ratio]) => ({
		id: 'XAG',
		to: 'GBP' as const,
		year: Number(y),
		ratio: GOLD_OZ_PER_POUND * ratio,
		source: 'us-mint-ratio',
		tier: 'C' as Tier,
		note: `The pound’s gold, 7.32 g, at ${ratio.toFixed(2)} ounces of silver to the ounce of gold, the year’s commercial ratio (${Number(y) <= 1832 ? 'Soetbeer' : 'Pixley and Abell'}, in the US Mint’s report for 1912): worked out from two figures, not a price of silver. ${citeText(SOETBEER_CITE)}`
	}))
];

export const WB_CMO_URL =
	'https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Historical-Data-Monthly.xlsx';

/** Yearly averages of the World Bank's monthly prices, whole years only. */
/**
 * A Pink Sheet column's yearly averages: the mean of each full year's twelve monthly prices
 * ("Gold", "Silver" in dollars an ounce; "Wheat, US HRW" in dollars a tonne).
 */
export async function pinkSheetYearly(name: string): Promise<Map<number, number>> {
	const rows = readSheets(await cached('wb-cmo-monthly.xlsx', WB_CMO_URL), 2)[1]!;
	const header = rows.find((r) => Object.values(r).includes('Gold'));
	if (!header) throw new Error('Pink Sheet: no Gold column');
	const c = Object.entries(header).find(([, v]) => v === name)?.[0];
	if (!c) throw new Error(`Pink Sheet: no ${name} column`);
	const byYear = new Map<number, number[]>();
	for (const r of rows) {
		const m = /^(\d{4})M(\d{2})$/.exec(r.A ?? '');
		const v = Number(r[c]);
		if (!m || !Number.isFinite(v) || v <= 0) continue;
		byYear.set(Number(m[1]), [...(byYear.get(Number(m[1])) ?? []), v]);
	}
	const out = new Map<number, number>();
	for (const [year, prices] of byYear)
		if (prices.length === 12) out.set(year, prices.reduce((a, b) => a + b, 0) / 12);
	return out;
}

export async function wbBullion(): Promise<BullionRatio[]> {
	const out: BullionRatio[] = [];
	for (const [id, name] of [
		['XAU', 'Gold'],
		['XAG', 'Silver']
	] as const) {
		for (const [year, mean] of await pinkSheetYearly(name))
			out.push({
				id,
				to: 'USD',
				year,
				ratio: 1 / mean,
				source: 'wb-cmo',
				tier: 'A',
				note:
					id === 'XAG' && year < 1962
						? 'The average of the year’s monthly prices (World Bank). Before 1962, unrefined silver.'
						: 'The average of the year’s monthly prices (World Bank).'
			});
	}
	return out;
}

/** All of it, newest sources first, so the World Bank's prices win where both have a year. */
export async function bullionRatios(): Promise<BullionRatio[]> {
	return [...(await wbBullion()), ...STATUTORY, ...MINT_SILVER];
}
