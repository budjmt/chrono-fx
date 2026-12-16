/**
 * The Confederate States dollar, 1861–1865 (R-092): its value in gold from J. C. Schwab, _The
 * Confederate States of America, 1861–1865: A Financial and Industrial History of the South during
 * the Civil War_ (Scribner, 1901), p. 167, "Average Monthly Value in Currency of One Gold Dollar",
 * read from the page image (archive.org `confederatestate00schw`, PDF page 183). Schwab compiled it
 * "especially on the market reports in the Richmond, Charleston, and New Orleans papers".
 *
 * The year's figure is the mean of the months printed (derived), in Confederate dollars per gold
 * dollar; times the mint's $20.671834 an ounce, per troy ounce of gold. build-history.ts turns that
 * into dollars through gold's own rate, so the result is in greenbacks, the paper US dollar of the
 * war years. Transcription and arithmetic: docs/research/investigations/R-092-confederate-dollar/.
 */
import type { Currency, Tier } from '../../../src/lib/domain/types.js';
import { citeText, doc } from '../cite.js';

/** Dollars per troy ounce of gold at the US mint's price, 1834–1933. */
const MINT_PRICE = 20.671834;

/** Schwab's months, January to December; January 1861 is blank in the table. */
const MONTHS: Record<number, (number | null)[]> = {
	1861: [null, 1, 1, 1, 1, 1, 1.1, 1.1, 1.1, 1.1, 1.2, 1.2],
	1862: [1.2, 1.2, 1.3, 1.5, 1.5, 1.5, 1.5, 1.5, 2, 2, 2.9, 2.9],
	1863: [3, 3.3, 4.1, 4.5, 5.2, 7, 9, 12, 12, 13, 15, 20],
	1864: [21, 23, 22, 21, 19, 17, 20, 22, 23, 26, 30, 38],
	1865: [53, 58, 61]
};

const TABLE = doc('schwab-1901', [
	'Average Monthly Value in Currency of One Gold Dollar',
	'quoting the equivalent of one gold dollar in'
]);
export const SCHWAB_START = doc(
	'schwab-1901',
	'The issue of Confederate treasury notes began with that authorized on March 9, 1861.'
);
const END = doc(
	'schwab-1901',
	'the figures reaching 61 : 1 in March, 1865, and 1000 : 1 at the end of the following month'
);
const REFORM = doc(
	'schwab-1901',
	'or were offered for new notes at the rate of $3 in old for $2 in new notes'
);

const YEAR_NOTES: Record<number, { tier: Tier; note: string }> = {
	1861: {
		tier: 'C',
		note: 'February to December; the premium on gold first appeared in April and May and was quoted regularly from July (Schwab, p. 166).'
	},
	1862: { tier: 'B', note: '' },
	1863: { tier: 'B', note: '' },
	1864: {
		tier: 'B',
		note: `The act of 17 February 1864 taxed old notes not funded by 1 April (1 July west of the Mississippi) by a third, and exchanged them three for two of the new issue; Schwab’s quotations run through it without a break, and the app keeps one currency. ${citeText(REFORM)}`
	},
	1865: {
		tier: 'D',
		note: `January to March only: in April the currency collapsed, “${END.quote as string}” (Schwab, p. 167). Crossed into greenbacks at the whole year’s price of gold, which the months after the war pull down, so the result in dollars is about a third too high.`
	}
};

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** Confederate dollars per troy ounce of gold, for build-history.ts to cross through `XAU`. */
export const CONFEDERATE_FX = Object.entries(MONTHS).map(([y, months]) => {
	const year = Number(y);
	const quoted = months.filter((m): m is number => m !== null);
	const perGold = mean(quoted);
	const { tier, note } = YEAR_NOTES[year]!;
	return {
		id: 'X-XCD',
		to: 'XAU',
		year,
		ratio: perGold * MINT_PRICE,
		source: 'schwab-1901' as const,
		tier,
		note: `The market’s price of gold in Confederate notes: ${perGold.toFixed(2)} dollars for a gold dollar, the mean of ${quoted.length} monthly averages in Schwab’s table (p. 167), compiled from the Richmond, Charleston and New Orleans papers; through gold, in greenbacks. ${note ? `${note} ` : ''}${citeText(TABLE)}`
	};
});

export const CONFEDERATE_CITES = [TABLE, SCHWAB_START, END, REFORM];

export const CONFEDERATE: Currency[] = [
	{
		id: 'X-XCD',
		name: 'Confederate States dollar',
		aliases: [
			'Confederate dollar',
			'grayback',
			'greyback',
			'Confederate notes',
			'Confederate currency',
			'Confederate States of America',
			'Confederacy',
			'CSA'
		],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// From the first treasury notes, authorized on 9 March 1861 (Schwab, p. 9), to the collapse
		// of April 1865.
		validFrom: 1861,
		validTo: 1865,
		kind: 'national',
		wiki: 'Confederate States dollar'
	}
];
