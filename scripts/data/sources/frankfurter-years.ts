/**
 * The average rate of a year that no database has yet (R-183): the mean of twelve monthly averages of
 * central banks' daily rates, from Frankfurter (derive/frankfurter-years.py, run on 2027-01-01 for 2026).
 *
 * The same sum for 2025 is within 0.5% of the World Bank's average for 118 currencies by the blend of all
 * banks. Where it wasn't, the currency's own bank is used (`BANKS`): within 0.4% for all but those below.
 * The World Bank's figures, and the BIS's, take their place as they come out (build-history.ts, `priority`).
 */
import { readFileSync } from 'node:fs';
import type { CurrencyId, Tier, Year } from '../../../src/lib/domain/types.js';

const table = JSON.parse(
	readFileSync(new URL('./frankfurter-years.json', import.meta.url), 'utf8')
) as Record<string, Record<CurrencyId, number>>;

const BANKS: Record<CurrencyId, string> = {
	AFN: 'Afghanistan’s central bank',
	AOA: 'Angola’s central bank',
	BWP: 'the Bank of Botswana',
	BYN: 'the National Bank of Belarus',
	CDF: 'the Central Bank of the Congo',
	FJD: 'the Reserve Bank of Fiji',
	GMD: 'the Central Bank of The Gambia',
	IQD: 'the Central Bank of Iraq',
	IRR: 'the Central Bank of Iran',
	LAK: 'the Bank of the Lao PDR',
	LBP: 'the Banque du Liban',
	LRD: 'the Central Bank of Liberia',
	MZN: 'the Bank of Mozambique',
	TOP: 'the National Reserve Bank of Tonga',
	TZS: 'the Bank of Tanzania',
	VUV: 'the Reserve Bank of Vanuatu',
	WST: 'the Central Bank of Samoa'
};

/** Not rated A, and why. */
const WEAKER: Record<CurrencyId, [tier: Tier, why: string]> = {
	AFN: ['B', 'For 2025 the same sum is 3% above the World Bank’s estimate.'],
	GYD: ['B', 'For 2025 the same sum is 1% above the official average.'],
	// The yearly 24,935 of 2025 is the State Bank's central rate; banks may trade up to 5% from it.
	VND: [
		'B',
		'It is nearer what banks charge than the State Bank’s central rate, which earlier years have: for 2025 it is 4% above it.'
	],
	PGK: ['B', 'For 2025 the same sum is 0.6% above the official average.'],
	XCG: ['B', 'The official rate is fixed at 1.79, 0.6% lower.'],
	SYP: ['B', 'In the new pound of 2026, a hundred old ones.'],
	IRR: [
		'C',
		'The official rate went from about 42,000 to over a million in December 2025. For 2025 the same sum is 18% below the World Bank’s own estimate, which earlier years have.'
	]
};

export const FRANKFURTER_YEARS: {
	id: CurrencyId;
	year: Year;
	value: number;
	tier: Tier;
	note: string;
}[] = Object.entries(table).flatMap(([year, rates]) =>
	Object.entries(rates).map(([id, value]) => {
		const [tier, why] = WEAKER[id] ?? ['A', ''];
		const bank = BANKS[id] ? `the daily rates of ${BANKS[id]}` : 'central banks’ daily rates';
		return {
			id,
			year: Number(year),
			value,
			tier,
			note: `Worked out from ${bank}, as no database has the year’s average yet: the mean of its twelve months.${why && ` ${why}`}`
		};
	})
);
