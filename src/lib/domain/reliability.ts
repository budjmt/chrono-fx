import type { ConversionResult, Tier } from './types.js';

export const TIERS: readonly Tier[] = ['A', 'B', 'C', 'D', 'E'];

/** The lowest tier: a minimum of this lets everything through ("show all"). */
export const LOWEST_TIER: Tier = 'E';

/**
 * What each tier means, and where it is applied (docs/spec.md §6.3). The labels describe the
 * evidence behind a value, so they fit data series, currency changes and adjustments alike.
 */
export const TIER_INFO: Record<
	Tier,
	{
		label: string;
		description: string;
		/** A one-line warning shown beside results at this level. */
		caution?: string;
		usedFor: string[];
	}
> = {
	A: {
		label: 'Official',
		description: 'From an official body or a legal instrument.',
		usedFor: [
			'Current rates from Frankfurter (a blend of central-bank reference rates).',
			'Exchange rates and price indices from the World Bank, the IMF, the Federal Reserve, Eurostat and the BIS (from 1960).',
			'Fixed ratios set by law or official notice: the euro conversion rates (ECB), EU regulations, ISO 4217 amendments and currency agreements.'
		]
	},
	B: {
		label: 'Secondary',
		description:
			'From a reputable compilation or reference work, checked against other data where possible.',
		usedFor: [
			'Current rates from the fawazahmed0 fallback.',
			'Exchange rates and inflation from Clio Infra (1900 on), and BIS price data before 1960.',
			'Daily closing prices of digital assets (Coin Metrics).',
			'Changeover ratios checked against encyclopedia articles.',
			'Official figures with a caveat, e.g. a year with missing quotations (Mexico 1948).'
		]
	},
	C: {
		label: 'Uncertain',
		description: 'Estimated, assumed, proxied or ambiguous. Treat with caution.',
		caution: 'Estimated: treat with caution',
		usedFor: [
			'Data before 1900 from Clio Infra.',
			'The Sudanese pound’s current rate, an indicative parallel-market quote (Rate Sudan).',
			'Current rates of the Malawian kwacha, the Yemeni rial, the South Sudanese pound and the Libyan dinar, monthly market surveys (World Food Programme, CC BY 3.0 IGO).',
			'Average prices of digital assets over a month or a year.',
			'Current rates of the Somali shilling and the Somaliland shilling, a monthly market survey (FSNAU/FEWS NET).',
			'The Cuban peso’s current rate, the central bank’s floating one (Banco Central de Cuba).',
			'The Venezuelan bolívar’s current rate, from the parallel market’s daily prices (xjp.cl, CC BY 4.0).',
			'The synthetic euro-area price index before 1990.',
			'Currency unions priced with one member’s price index (e.g. the CFA franc with Côte d’Ivoire’s).',
			'Price indices extended across years Clio Infra leaves blank, taken as 0% inflation.',
			'A narrower or neighbouring price index standing in for the national one (Aruba 1983, from Curaçao and Bonaire’s; Djibouti 1989–1999, an expatriate index).',
			'Changeovers where several ratios applied at once (e.g. 1948 and 1990 Germany).',
			'Exchange rates between older coins worked out from their weights of silver or gold (B when converting by weight of metal).'
		]
	},
	D: {
		label: 'Rough',
		description:
			'Interpolated, unverified, or an annual average during hyperinflation. A figure, but it may be far off.',
		caution: 'Rough: may be far off',
		usedFor: [
			'The Somali shilling’s current rate when its survey can’t be read, the World Bank’s estimate from surveys and a model (CC BY 4.0).',
			'Years in which prices more than doubled: an annual average is a poor guide to any date within the year.',
			'Price-index values interpolated across a gap of up to five years (none at present).',
			'Any changeover ratio not found in any source checked (none at present).'
		]
	},
	/*
	 * Not one more step down from D: D is a figure that may be wrong, E is no figure at all, only
	 * its size. So it is drawn apart (its own hue, pattern and dashed badge), and its results are
	 * rounded and said with "about", never shown to the cent.
	 */
	E: {
		label: 'Order of magnitude',
		description:
			'Not a figure, only its size: right to within a few times either way. From a weight of metal or a handful of prices, centuries or millennia ago, with no price series to follow.',
		caution: 'Order of magnitude only: within a few times either way',
		usedFor: [
			'Ancient and early medieval money, converted through its weight in silver or gold, or through grain and wages (none at present).'
		]
	}
};

/**
 * A result as precise as its tier allows: an order of magnitude (E) to two significant figures,
 * so it is never read as exact (£37, not £36.82; 41,000, not 40,862.17). Others unchanged.
 */
export function roundForTier(value: number, tier: Tier): number {
	return tier === 'E' && Number.isFinite(value) && value !== 0
		? Number(value.toPrecision(2))
		: value;
}

/**
 * The decimals to show a result with: for E, those its two significant figures use (37, 3.7,
 * 0.37), so "about £37" doesn't end in ".00"; otherwise the currency's minor units.
 */
export function decimalsForTier(value: number, tier: Tier, minorUnits: number): number {
	if (tier !== 'E' || !Number.isFinite(value) || value === 0) return minorUnits;
	return Math.max(0, 1 - Math.floor(Math.log10(Math.abs(value))));
}

/** The worst (least reliable) of the given tiers. Defaults to 'A' for an empty list. */
export function worstTier(tiers: Iterable<Tier>): Tier {
	let worst = 0;
	for (const t of tiers) worst = Math.max(worst, TIERS.indexOf(t));
	return TIERS[worst] ?? 'A';
}

export function isAtLeast(tier: Tier, minimum: Tier): boolean {
	return TIERS.indexOf(tier) <= TIERS.indexOf(minimum);
}

/**
 * Which of two results is more reliable (negative: `a`; positive: `b`; 0: equally), for the
 * "most supported" method (F9). A result beats a failure; then the better worst tier wins; then,
 * below tier A, fewer steps at that worst tier. Results resting only on official (A) data are
 * equally reliable.
 */
export function compareReliability(a: ConversionResult, b: ConversionResult): number {
	if (!a.ok || !b.ok) return (a.ok ? 0 : 1) - (b.ok ? 0 : 1);
	const byTier = TIERS.indexOf(a.tier) - TIERS.indexOf(b.tier);
	if (byTier || a.tier === 'A') return byTier;
	return stepsAt(a, a.tier) - stepsAt(b, b.tier);
}

/**
 * Whether "most accurate" (F9) can keep to the payer's own prices: `itc` has a result, and one
 * better than rough (C or better), unless the other method does no better.
 */
export function keepsPayersPrices(itc: ConversionResult, cti?: ConversionResult): boolean {
	if (!itc.ok) return false;
	const ctiBetter = !!cti?.ok && TIERS.indexOf(cti.tier) < TIERS.indexOf(itc.tier);
	return isAtLeast(itc.tier, 'C') || !ctiBetter;
}

/**
 * Whether only `a` uses the month chosen: `b` has to take its whole year, for want of monthly prices
 * (Estonia in 1919: rates by the month, no prices).
 */
export const keepsMonth = (a: ConversionResult, b: ConversionResult): boolean =>
	a.ok && b.ok && !a.monthLost && !!b.monthLost;

/** How many of a result's steps are rated `tier`. */
export function stepsAt(r: ConversionResult, tier: Tier): number {
	return r.ok ? r.steps.filter((s) => s.tier === tier).length : 0;
}
