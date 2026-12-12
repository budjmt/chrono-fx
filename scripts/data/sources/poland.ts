/**
 * The old złoty's official rate to the US dollar, 1946–1950 (R-024). There was no general official
 * rate until 20 April 1946, when it was set at 100 złoty to the dollar (Federal Reserve, Review of
 * Foreign Developments no. 37, 1946, pp. 15–16). From 1 September 1947 the National Bank of Poland's
 * rate was 400 (Obserwator Finansowy, NBP, March 2022, p. 22), the rate the reform of 30 October 1950
 * turned into 4 new złoty (lineage.ts). 1947 is the year's mean of the two (derived: 8 months at 100,
 * 4 at 400). Rated C: Warsaw's open market paid 270 to 600 złoty a dollar in October 1945 – March 1946.
 */
import { book } from '../cite.js';
import type { Tier } from '../../../src/lib/domain/types.js';

export const POLAND_FX_CITES = [
	{
		label: 'POLAND official rate of 1946 (Federal Reserve, RFD 37)',
		// The typescript's OCR is poor; these fragments read cleanly. The page image reads: "The general
		// official rate was not established until April 20 of this year when … the official exchange
		// rate had been established at 100 zlotys to the dollar and 403 zlotys to the pound."
		cite: book('fed-rfd-37-1946', 16, [
			'was not established until April 20 of this',
			'100 zlotys to tho dollar and 403 zlotys'
		])
	},
	{
		label: 'POLAND rates of 1946 and 1947 (NBP, Obserwator Finansowy)',
		cite: book('nbp-of-2022-4', 22, [
			'kurs 1 dolar = 100 złotych',
			'Od 1 września 1947 r. kurs NBP wynosił już zatem 1 dolar = 400 złotych.'
		])
	}
];

const MARKET =
	'Warsaw’s open market paid far more: 270 złoty a dollar in October 1945, 600 in January 1946 and 420–470 in March (Federal Reserve, Review of Foreign Developments no. 37).';

export function polandOfficialFx(): { year: number; value: number; tier: Tier; note: string }[] {
	const at400 =
		'The National Bank of Poland’s rate from 1 September 1947, 400 złoty to the dollar (Obserwator Finansowy, NBP, March 2022), which the reform of 30 October 1950 made 4 new złoty.';
	return [
		{
			year: 1946,
			value: 100,
			tier: 'C',
			note: `The official rate set on 20 April 1946, 100 złoty to the dollar (Federal Reserve, Review of Foreign Developments no. 37). ${MARKET}`
		},
		{
			year: 1947,
			value: 200,
			tier: 'C',
			note: 'The year’s mean of the official rates: 100 złoty to the dollar to August, 400 from 1 September (derived: 8 months at 100, 4 at 400; Obserwator Finansowy, NBP, March 2022).'
		},
		{ year: 1948, value: 400, tier: 'C', note: at400 },
		{ year: 1949, value: 400, tier: 'C', note: at400 },
		{ year: 1950, value: 400, tier: 'C', note: at400 }
	];
}
