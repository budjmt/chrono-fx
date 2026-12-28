/**
 * Prices of digital assets (R-148, docs/spec.md §4.2): one day's closing price in US dollars, or the
 * average of a whole month's or year's. They come from a pack of their own, outside the exchange
 * rates, price indices and lineage. Nothing is carried forward or estimated: a day without a price
 * has none, nor has a month or year that lacks one of its days.
 */
import { dayNumber, daysIn, formatPeriod, type When } from './period.js';
import type { AssetQuote, CurrencyId, Period, Source, Tier } from './types.js';

/**
 * Daily closing prices of digital assets, loaded only when one is chosen. A file of its own, as its
 * licence (non-commercial) differs from the other data's.
 */
export interface AssetPack {
	version: string;
	generatedAt: string;
	sources: Source[];
	licence: { name: string; url: string; terms: string };
	/** The last day asked for: a close is final once its UTC day has ended. */
	through: string;
	/** When the prices were read (YYYY-MM-DD). */
	retrieved: string;
	assets: Record<CurrencyId, AssetSeries>;
}

/** One asset's closes, a value a day from `start`, as published; `null`: no price that day. */
export interface AssetSeries {
	/** The price source's own key. */
	key: string;
	start: string;
	/** US dollars for one. */
	values: (number | null)[];
}

/** The app's codes for the assets. `XBT` isn't one: X-XBT is the Byzantine stavraton. */
export const ASSET_IDS = ['BTC', 'ETH', 'DOGE', 'LTC', 'XRP', 'SOL', 'USDC', 'USDT'] as const;

const IDS: ReadonlySet<CurrencyId> = new Set(ASSET_IDS);
export const isAsset = (id: CurrencyId): boolean => IDS.has(id);

/** The last close stands for "today"; older than this many days, it is rated D and says so. */
export const STALE_CLOSE_AFTER = 7;

export const numberOf = (iso: string): number => {
	const [y, m, d] = iso.split('-').map(Number) as [number, number, number];
	return dayNumber(y, m, d);
};

/** Whole days from one ISO date to another. */
export const daysApart = (from: string, to: string): number => numberOf(to) - numberOf(from);

/** The days a series' prices run between. */
export const pricedDays = (s: AssetSeries): { first: string; last: string } => ({
	first: s.start,
	last: new Date((numberOf(s.start) + s.values.length - 1) * 86_400_000).toISOString().slice(0, 10)
});

/** A period's first and last day, as day numbers. */
function daysOf({ year, month, day }: Period): [from: number, to: number] {
	if (!month) return [dayNumber(year, 1, 1), dayNumber(year, 12, 31)];
	return [dayNumber(year, month, day ?? 1), dayNumber(year, month, day ?? daysIn(year, month))];
}

/** Whether any of a period falls within the days a series has prices for. */
export function isPriced(s: AssetSeries, when: When): boolean {
	if (when === 'now') return true;
	const [a, b] = daysOf(when);
	const first = numberOf(s.start);
	return b >= first && a < first + s.values.length;
}

export interface AssetPrice {
	/** US dollars for one. */
	usd: number;
	quote: AssetQuote;
	/** The day of the last close, where it stands for now. */
	date?: string;
	tier: Tier;
	note?: string;
}

/** The mean of the days from `a` to `b`; undefined where one has no price. */
export function mean(s: AssetSeries, a: number, b: number): number | undefined {
	const first = numberOf(s.start);
	if (a < first || b >= first + s.values.length) return undefined;
	let sum = 0;
	for (let i = a - first; i <= b - first; i++) {
		const v = s.values[i];
		if (v == null) return undefined;
		sum += v;
	}
	return sum / (b - a + 1);
}

/**
 * An asset's price for a day (its close, B), a month or a year (the average of every day's close,
 * C), or now: the last close, dated. `today` is the day of the other rates, for that close's age.
 */
export function assetPrice(
	s: AssetSeries | undefined,
	when: When,
	today: string
): AssetPrice | undefined {
	if (!s) return undefined;
	if (when === 'now') {
		const usd = s.values.at(-1);
		if (usd == null) return undefined;
		const date = pricedDays(s).last;
		const age = daysApart(date, today);
		if (age <= STALE_CLOSE_AFTER) return { usd, quote: { kind: 'last-close' }, date, tier: 'B' };
		return {
			usd,
			quote: { kind: 'last-close', stale: age },
			date,
			tier: 'D',
			note: `The last close here is ${age} days older than the other rates, and the price may have moved far since.`
		};
	}
	const [a, b] = daysOf(when);
	const usd = mean(s, a, b);
	if (usd === undefined) return undefined;
	if (when.day) return { usd, quote: { kind: 'close' }, tier: 'B' };
	const days = b - a + 1;
	return {
		usd,
		quote: { kind: 'average', days },
		tier: 'C',
		note: `The average of the ${days} daily closes of ${formatPeriod(when)}, worked out by ChronoFX. The price on any one day could be far from it.`
	};
}
