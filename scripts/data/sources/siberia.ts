/**
 * The Siberian rouble, 1919–1920 (R-096, the user's choice, 2026-12-17): the notes of Kolchak's Omsk
 * government ("сибзнаки", "сибирские"), put out from late 1918 and replaced in the Russian Far East by
 * the Primorye reform of 5 June 1920. Valued through the yen by M. I. Pogrebetsky, _Денежное
 * обращение и денежные знаки Дальнего Востока за период войны и революции (1914–1924)_ (Harbin,
 * 1924), read from the page images (archive.org `denezhnoeobraschenieidenezhnyeznakidaln24`):
 *
 * - April–December 1919: the yen's mean price by month in Vladivostok, from the State Bank's Special
 *   Credit Chancellery's records, "a little above the actual market rate in private dealings" (p. 30,
 *   note 2). Harbin's Exchange Committee gives a market series beside it; the nine months' means are
 *   58.45 and 61.40.
 * - February–June 1920: Vladivostok's means, p. 124 (June to the 25th, when the new notes were paid
 *   out).
 *
 * The year is the mean of its months (derived). The notes lost twelve times their value within 1919
 * and twenty within 1920's first half, so a year's mean says little: D. No price index, so the rouble
 * converts in its own years only. Transcription: docs/research/investigations/R-096-russia-1917-1924/.
 */
import type { Tier } from '../../../src/lib/domain/types.js';
import { citeText, doc } from '../cite.js';

export const RU_SIB = 'RU-SIB';

/** Siberian roubles for one yen in Vladivostok, by month (null: not given). */
const VLADIVOSTOK: Record<number, (number | null)[]> = {
	1919: [null, null, null, 12.58, 15.86, 16.83, 26.97, 37.19, 47.74, 72.92, 142.91, 153.11],
	1920: [null, 106.75, 159, 352.4, 727.5, 2061]
};

const TABLE_1919 = doc('pogrebetsky-1924', [
	'на сибирские денежные знаки',
	'Апрель 11.96 12.58',
	'Ноябрь 158.00 142.91'
]);
const MEANS_1920 = doc('pogrebetsky-1924', [
	'средний же курс за апрель равнялся 352,4 руб',
	'2.061 руб. за иену'
]);

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** Siberian roubles per yen by year, the mean of the months given (derived). */
export const SIBERIA_FX = Object.entries(VLADIVOSTOK).map(([y, ms]) => {
	const year = Number(y);
	const known = ms.filter((v): v is number => v !== null);
	return {
		id: 'X-RUS',
		to: 'JPY',
		year,
		ratio: mean(known),
		source: 'pogrebetsky-1924' as const,
		tier: 'D' as Tier,
		note:
			year === 1919
				? `Siberian roubles for one yen in Vladivostok, the mean of April to December 1919: 12.58 in April, 153.11 in December (Pogrebetsky, p. 30, from the State Bank's records, "a little above" the market rate; Harbin's market means run from 11.96 to 152.20). Rated D: the notes fell twelvefold within the year. ${citeText(TABLE_1919)}`
				: `Siberian roubles for one yen in Vladivostok, the mean of February to June 1920: 106.75 in February, 159 in March, 352.4 in April, 727.50 in May and 2,061 to 25 June, when the Primorye reform's new notes were paid out (Pogrebetsky, p. 124). Rated D: five months, and a twentyfold fall. ${citeText(MEANS_1920)}`
	};
});

export const SIBERIA_CITES = [TABLE_1919, MEANS_1920].map((cite, i) => ({
	label: `Siberian rouble ${i}`,
	cite
}));
