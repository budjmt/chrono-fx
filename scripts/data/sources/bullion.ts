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
 * - Silver at its average price in gold dollars, 1837–1912 (US Mint; us-mint.ts), through the pound.
 * - Both from 1960: the World Bank's monthly prices (the "Pink Sheet", CC BY 4.0), averaged by year.
 *   Silver before 1962 is the unrefined grade.
 *
 * Silver from 1913 to 1959 and before 1837, and gold in 1797–1820, have no source yet.
 */
import type { Currency, Tier } from '../../../src/lib/domain/types.js';
import { citeText, wiki } from '../cite.js';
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
	return [...(await wbBullion()), ...STATUTORY];
}
