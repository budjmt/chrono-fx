/**
 * Plain-language explanations for conversions that can't be computed (F6, F7).
 */
import { formatPeriod, formatYear, formatYears, parsePeriod } from '#lib/domain/period.js';
import type { ConversionFailure, CurrencyId, EconomyId, Year } from '#lib/domain/types.js';

/** In household.ts, which loads once that comparison is chosen. */
export type HouseholdFailure = Extract<ConversionFailure, { reason: 'no-household' }>;

export interface FailureContext {
	household?: (f: HouseholdFailure, ctx: FailureContext) => string;
	currencyName: (id: CurrencyId) => string;
	economyName: (id: EconomyId) => string;
}

function years(list: Year[]): string {
	if (!list.length) return '';
	const sorted = [...list].sort((a, b) => a - b);
	const first = sorted[0]!;
	const last = sorted.at(-1)!;
	return formatYears(first, last);
}

export function describeFailure(f: ConversionFailure, ctx: FailureContext): string {
	switch (f.reason) {
		case 'invalid-amount':
			return 'Enter a valid amount.';
		case 'unknown-currency':
			return `Unknown currency ${f.currency}.`;
		case 'no-rate':
			return `No current rate is available for ${ctx.currencyName(f.currency)}.`;
		case 'no-value':
			return `${ctx.currencyName(f.currency)} was money, but what it was worth in any other isn’t known, so it can’t be converted.`;
		case 'history-loading':
		case 'historical-unavailable':
			return 'Loading historical data…';
		case 'not-in-use':
			return `${ctx.currencyName(f.currency)} wasn’t in use in ${formatPeriod(f)}, and no predecessor or successor in its lineage was either. Try a ${f.day ? 'day' : f.month ? 'month' : 'year'} when it was in use.`;
		case 'no-history-rate':
			return `No ${formatPeriod(f)} exchange rate is available for ${ctx.currencyName(f.currency)} yet.`;
		case 'no-price-index':
			return `No consumer price data for ${ctx.economyName(f.economy)} covers ${f.missing.length ? years(f.missing) : formatYears(f.from, f.to)}.`;
		case 'no-asset-price': {
			const name = ctx.currencyName(f.currency);
			const last = parsePeriod(f.last)!;
			const span = `${formatPeriod(parsePeriod(f.first)!)} to ${formatPeriod(last)}`;
			return f.day
				? `No closing price of ${name} is available for ${formatPeriod(f)}. Its prices run from ${span}.`
				: `${name} has no price for every day of ${formatPeriod(f)}, so there is no average. Its prices run from ${span}: try a ${f.month ? 'day' : 'month or a day'}, or another year.`;
		}
		case 'asset-method':
			return `This method says nothing of ${ctx.currencyName(f.currency)}, a digital asset. Choose another.`;
		case 'no-quantity-price':
			return f.year === undefined
				? `Prices of ${f.measure} compare one currency with itself${f.measure === 'rice' ? ': US dollars, or Japan’s silver monme' : ', US dollars'}.`
				: `There isn’t a full year’s price of ${f.measure} for ${formatYear(f.year)}.`;
		case 'no-household':
			return ctx.household?.(f, ctx) ?? 'Loading…';
	}
}
