import type { Tier } from './types.js';

export const TIERS: readonly Tier[] = ['A', 'B', 'C', 'D'];

/**
 * What each tier means, and where it is applied (README §6.3). The labels describe the
 * evidence behind a value, so they fit data series, currency changes and adjustments alike.
 */
export const TIER_INFO: Record<Tier, { label: string; description: string; usedFor: string[] }> = {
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
			'Changeover ratios checked against encyclopedia articles.',
			'Official figures with a caveat, e.g. a year with missing quotations (Mexico 1948).'
		]
	},
	C: {
		label: 'Uncertain',
		description: 'Estimated, assumed, proxied or ambiguous. Treat with caution.',
		usedFor: [
			'Data before 1900 from Clio Infra.',
			'The synthetic euro-area price index before 1990.',
			'Currency unions priced with one member’s price index (e.g. the CFA franc with Côte d’Ivoire’s).',
			'Price indices extended across years Clio Infra leaves blank, taken as 0% inflation.',
			'A narrower or neighbouring price index standing in for the national one (Aruba 1983, from Curaçao and Bonaire’s; Djibouti 1989–1999, an expatriate index).',
			'Changeovers where several ratios applied at once (e.g. 1948 and 1990 Germany).'
		]
	},
	D: {
		label: 'Rough',
		description:
			'Interpolated, unverified, or an annual average during hyperinflation. An order of magnitude only.',
		usedFor: [
			'Years in which prices more than doubled: an annual average is a poor guide to any date within the year.',
			'Price-index values interpolated across a gap of up to five years (none at present).',
			'Any changeover ratio not found in any source checked (none at present).'
		]
	}
};

/** The worst (least reliable) of the given tiers. Defaults to 'A' for an empty list. */
export function worstTier(tiers: Iterable<Tier>): Tier {
	let worst = 0;
	for (const t of tiers) worst = Math.max(worst, TIERS.indexOf(t));
	return TIERS[worst] ?? 'A';
}

export function isAtLeast(tier: Tier, minimum: Tier): boolean {
	return TIERS.indexOf(tier) <= TIERS.indexOf(minimum);
}
