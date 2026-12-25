/**
 * Series found and cited but kept out of conversions, shown in a currency's details with the reason
 * (Details.unused). Values as published.
 */
import type { UnusedSeries } from '../../../src/lib/domain/types.js';
import { doc, type Citation } from '../cite.js';

interface Unused extends Omit<UnusedSeries, 'source' | 'points'> {
	id: string;
	license: string;
	cite: Citation;
	/** Values by date (DD/MM/YYYY, as the source gives them). */
	values: Record<string, number>;
}

/**
 * The National Bank of Yugoslavia's official middle rates for the Deutsche Mark, as republished by
 * Kursna Lista (the Deutsche Mark series embedded in its historical page, read 2026-12-10; the
 * page's query-string views are disallowed to robots and weren't used). R-027: the user chose to
 * show them here rather than in conversions (2026-12-10).
 */
const KURSNA = doc('kursna-yu', [
	'Official rate lists of the National Bank of Yugoslavia · middle rate per 1 unit of foreign currency',
	'You may use the data freely with attribution (Kursna Lista, kursna-lista.com), under the CC BY 4.0 license.'
]);
const KURSNA_LICENSE = 'CC BY 4.0 (Kursna Lista, kursna-lista.com)';

export const UNUSED: Unused[] = [
	{
		id: 'X-YUO',
		title: 'Official rate of the National Bank of Yugoslavia, by day, December 1993',
		why: 'This converter uses the black market’s rate for 1991–94, the rate people could get. The official one was set far below it: on monthly averages a mark cost about 2.9 times as much on the black market in December 1993. The days offered for conversions are the black market’s too, and mixing in official ones would mix two different rates.',
		unit: 'dinars (of October 1993) per Deutsche Mark',
		license: KURSNA_LICENSE,
		cite: KURSNA,
		values: {
			'02/12/1993': 46292724,
			'03/12/1993': 51436360,
			'04/12/1993': 56579996,
			'05/12/1993': 61723632,
			'06/12/1993': 102872721,
			'07/12/1993': 102872721,
			'08/12/1993': 123447265,
			'09/12/1993': 164596353,
			'10/12/1993': 257181802,
			'11/12/1993': 360054523,
			'12/12/1993': 565799964,
			'13/12/1993': 925854487,
			'14/12/1993': 1028727207,
			'15/12/1993': 1028727207,
			'16/12/1993': 2057454415,
			'17/12/1993': 5143636036,
			'18/12/1993': 8744181262,
			'19/12/1993': 10287272073,
			'20/12/1993': 15430908109,
			'21/12/1993': 18002726127,
			'22/12/1993': 21603271353,
			'23/12/1993': 30861816218,
			'24/12/1993': 61723632436,
			'25/12/1993': 123447264872,
			'26/12/1993': 257181801816,
			'27/12/1993': 462927243268,
			'28/12/1993': 514363603631,
			'29/12/1993': 565799963995,
			'30/12/1993': 617236324358,
			'31/12/1993': 1028727207263
		}
	},
	{
		id: 'X-YUG',
		title: 'Official rate of the National Bank of Yugoslavia, by day, 1–22 January 1994',
		why: 'This converter uses the black market’s rate for 1991–94, the rate people could get. In January 1994 the two monthly averages were close, but the official rate lagged by days at a time while prices rose several times a week, and mixing official days with black-market ones would mix two different rates.',
		unit: 'dinars (of 1994) per Deutsche Mark',
		license: KURSNA_LICENSE,
		cite: KURSNA,
		values: {
			'01/01/1994': 4115,
			'05/01/1994': 7201,
			'06/01/1994': 8744,
			'07/01/1994': 10287,
			'08/01/1994': 31250,
			'11/01/1994': 92585,
			'12/01/1994': 102873,
			'13/01/1994': 205745,
			'14/01/1994': 360055,
			'15/01/1994': 617236,
			'18/01/1994': 3086182,
			'19/01/1994': 4114909,
			'20/01/1994': 7201090,
			'21/01/1994': 10287272,
			'22/01/1994': 13373454
		}
	}
];

export const UNUSED_CITES = UNUSED.map((u) => ({ label: `UNUSED.${u.id}`, cite: u.cite }));

/** For the details file. */
export function unusedByCurrency(): Record<string, UnusedSeries[]> {
	const out: Record<string, UnusedSeries[]> = {};
	for (const u of UNUSED)
		(out[u.id] ??= []).push({
			title: u.title,
			why: u.why,
			unit: u.unit,
			source: { citation: u.cite.citation, url: u.cite.url, license: u.license },
			points: Object.entries(u.values).map(([d, v]) => {
				const [dd, mm, yyyy] = d.split('/');
				return [`${yyyy}-${mm}-${dd}`, v];
			})
		});
	return out;
}
