/**
 * The Japanese military yen in occupied Hong Kong, 1942–1945 (R-095): its value in Hong Kong dollars
 * under the Debtor and Creditor (Occupation Period) Ordinance (No. 24 of 1948), as printed in the
 * Schedule, paragraph 3, of its 1950 revised edition (Laws of Hong Kong, Cap. 250, pp. 50–51), from
 * the University of Hong Kong's Historical Laws of Hong Kong Online. Read from the scan for the user
 * through their browser on 2026-12-17 (the site doesn't answer scripts), then checked figure by
 * figure against the page image in a copy the user saved; every figure legible.
 *
 * It values debts, not trade: through 1942 it takes 1,000 yen as HK$800, where the occupation's
 * official rate was HK$2, then HK$4, to the yen. No price index for Hong Kong in the war has been
 * found, so the yen converts in its own years only, through the Hong Kong dollar's par of 16 to the
 * pound and sterling's $4.03.
 */
import type { Tier } from '../../../src/lib/domain/types.js';
import { citeText, read, wiki } from '../cite.js';

/** Hong Kong dollars to be taken as equal to 1,000 military yen, January to December. */
const SCHEDULE: Record<number, number[]> = {
	1942: [800, 800, 800, 800, 800, 800, 800, 800, 800, 800, 800, 800],
	1943: [600, 600, 600, 600, 560, 520, 480, 390, 320, 280, 280, 280],
	1944: [260, 200, 160, 120, 120, 90, 80, 60, 48, 40, 32, 24],
	// August: 1–15 only; "Nil" from the 16th.
	1945: [20, 16, 16, 16, 12, 8, 4, 4]
};

/** Hong Kong dollars to the pound. */
const HK_PAR = 16;

const CAP_250 = read(
	'Debtor and Creditor (Occupation Period) Ordinance (No. 24 of 1948), Laws of Hong Kong, 1950 revised edition, Cap. 250, Schedule, paragraph 3, pp. 50–51',
	'https://oelawhk.lib.hku.hk/archive/files/fafffb61d2c4d541d16a0d336ea0fd76.pdf',
	[
		'AMOUNT IN HONG KONG DOLLARS TO BE TAKEN AS EQUIVALENT TO 1,000 MILITARY YEN.',
		'such payment shall be revalued by taking the number of dollars in Hong Kong currency set out opposite such month or period in the second column of paragraph 3 of this Schedule as equivalent to one thousand military yen.'
	]
);
const OFFICIAL_RATE = wiki('Japanese military currency (1937–1945)', [
	'When the military yen was first introduced on 26 December 1941, the exchange rate between the Hong Kong dollar and the military yen was 2 to 1.',
	'However, by October 1942, the rate was changed to 4 to 1.'
]);
const HK_PEG = wiki(
	'Hong Kong dollar',
	'In 1939, the Hong Kong dollar was put on a fixed peg of HK$16 = £1 ($1 = 1s 3d).'
);

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

const NOTE = `The value of military yen in Hong Kong dollars by Hong Kong’s Debtor and Creditor (Occupation Period) Ordinance of 1948, for settling payments made in the occupation: the yen per pound is 1,000 ÷ the Schedule’s Hong Kong dollars × 16, the Hong Kong dollar’s par (derived). It values debts, not trade: the occupation’s official rate was HK$2 to the yen from 26 December 1941 and HK$4 from 1942. ${citeText(CAP_250)} ${citeText(HK_PEG)} ${citeText(OFFICIAL_RATE)}`;

/** Military yen per pound by year, the mean of the Schedule's months (derived). */
export const HK_OCC_FX = Object.entries(SCHEDULE).map(([y, months]) => {
	const year = Number(y);
	return {
		id: 'X-HKJ',
		to: 'GBP',
		year,
		ratio: mean(months.map((hk) => (1000 / hk) * HK_PAR)),
		source: 'hk-cap250-1950' as const,
		// The yen fell tenfold within 1944, and again in 1945: a year's mean says little.
		tier: (year <= 1943 ? 'C' : 'D') as Tier,
		note: `${NOTE} ${
			year === 1942
				? 'One figure for all of 1942.'
				: year === 1945
					? 'January to 15 August; “Nil” from the 16th.'
					: 'The mean of its twelve months.'
		}`
	};
});

export const HK_OCC_CITES = [CAP_250, OFFICIAL_RATE, HK_PEG].map((cite, i) => ({
	label: `Hong Kong occupation ${i}`,
	cite
}));
