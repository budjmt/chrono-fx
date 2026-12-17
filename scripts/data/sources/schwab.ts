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
 * war years. 1865, three months only, goes to the greenback month by month instead, through
 * Mitchell's monthly price of gold in greenbacks (1908, p. 6): the year's price of gold, pulled down
 * by the months after the war, would make it about a quarter too high. Transcription and
 * arithmetic: docs/research/investigations/R-092-confederate-dollar/.
 */
import { monthNumber } from '../../../src/lib/domain/period.js';
import type { Currency, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, doc, read } from '../cite.js';
import type { MonthlyPrices, Months } from '../monthly.js';
import type { CuratedRates } from './hyperinflations.js';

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

/**
 * Mitchell (1908), Table 2, p. 6: the average price of 100 gold dollars in greenbacks in January,
 * February and March 1865 (E. B. Elliott's averages of the New York Gold Exchange's quotations).
 */
const GREENBACK_GOLD_1865 = [216.2, 205.5, 173.8];

const MITCHELL = doc('mitchell-1908', [
	'Lowest, average, and highest price of gold in greenbacks, and of greenbacks',
	'in gold, by months, quarters, and years'
]);

/**
 * Mitchell (1908), Table 2, pp. 5–6: the average price of 100 gold dollars in greenbacks, January 1862 to
 * March 1865, read from the page images (p. 5 from archive.org `goldpriceswages0000unse`, which the
 * other scan lacks). Before 1862 the greenback didn't exist and the dollar was gold.
 */
const GREENBACK_GOLD: Record<number, number[]> = {
	1862: [102.5, 103.5, 101.8, 101.5, 103.3, 106.5, 115.5, 114.5, 118.5, 128.5, 131.1, 132.3],
	1863: [145.1, 160.5, 154.5, 151.5, 148.9, 144.5, 130.6, 125.8, 134.2, 147.7, 148.0, 151.1],
	1864: [155.5, 158.6, 162.9, 172.7, 176.3, 210.7, 258.1, 254.1, 222.5, 207.2, 233.5, 227.5],
	1865: [216.2, 205.5, 173.8]
};

/**
 * Lerner's index of commodity prices in the eastern Confederacy, January–March 1861 = 100, monthly
 * from January 1861 to January 1865, as Burdekin and Weidenmier (2002) print it in their data
 * appendix ("Confederate Price Indices"), from Lerner (1955). Read from the page image. February to
 * April 1865 from Historical Statistics of the United States (series Eh128), read by hand; its 49
 * months to January 1865 are the same as Burdekin and Weidenmier's.
 */
const LERNER: Record<number, number[]> = {
	1861: [101, 99, 101, 101, 109, 109, 111, 120, 128, 136, 161, 172],
	1862: [193, 211, 236, 281, 278, 331, 380, 419, 493, 526, 624, 686],
	1863: [762, 900, 1051, 1178, 1279, 1308, 1326, 1428, 1617, 1879, 2236, 2464],
	1864: [2801, 2947, 4128, 4470, 4575, 4198, 4094, 4097, 4279, 4001, 4029, 4285],
	1865: [5824, 6427, 8336, 9211]
};
const LERNER_TABLE = book('burdekin-weidenmier-2002', 35, [
	'Confederate Price Indices',
	'Lerner Price Index'
]);
const LERNER_BASE = book(
	'burdekin-weidenmier-2002',
	29,
	'Price Indices (January - March 1861 = 100)'
);
const LERNER_SOURCE = book(
	'burdekin-weidenmier-2002',
	5,
	'available monthly data on commodity prices in Richmond (Berry, 1985) and the eastern Confederacy (Lerner, 1955)'
);

/** Historical Statistics of the United States, Table Eh128–130: Lerner's index to April 1865. */
const HSUS = read(
	'Ransom, R. L., “Prices and wage indexes for the eastern Confederacy: 1861–1865”, Table Eh128–130 in Historical Statistics of the United States, Millennial Edition (Cambridge University Press, 2006), series Eh128',
	'https://hsus.cambridge.org/HSUSWeb/toc/treeTablePathIdEh128-130.html',
	['General index of prices', 'Jan-Apr 1861 = 100']
);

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
		tier: 'C',
		note: `January to March only: in April the currency collapsed, “${END.quote as string}” (Schwab, p. 167).`
	}
};

/** Confederate dollars per greenback in 1865's three months, each month's gold crossed (derived). */
const perGreenback1865 = MONTHS[1865]!.map((m, i) => m! / (GREENBACK_GOLD_1865[i]! / 100));

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** Confederate dollars per troy ounce of gold, for build-history.ts to cross through `XAU`. */
export const CONFEDERATE_FX = Object.entries(MONTHS).map(([y, months]) => {
	const year = Number(y);
	const quoted = months.filter((m): m is number => m !== null);
	const perGold = mean(quoted);
	const { tier, note } = YEAR_NOTES[year]!;
	if (year === 1865)
		return {
			id: 'X-XCD',
			to: 'USD',
			year,
			ratio: mean(perGreenback1865),
			source: 'schwab-1901' as const,
			tier,
			note: `The market’s price of gold in Confederate notes, month by month (53, 58 and 61 dollars for a gold dollar; Schwab, p. 167), over the price of gold in greenbacks in New York the same months (216.2, 205.5 and 173.8 for 100; Mitchell 1908, p. 6): ${perGreenback1865.map((v) => v.toFixed(1)).join(', ')} Confederate dollars to the greenback, averaged. ${note} ${citeText(TABLE)} ${citeText(MITCHELL)}`
		};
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

const months = (table: Record<number, (number | null)[]>): Months =>
	new Map(
		Object.entries(table).flatMap(([y, ms]) =>
			ms.flatMap((v, i): [number, number][] =>
				v === null ? [] : [[monthNumber(Number(y), i + 1), v]]
			)
		)
	);

const LERNER_NOTE = `Lerner’s index of commodity prices in Richmond, Fayetteville, Augusta and Wilmington (January–March 1861 = 100), from Burdekin and Weidenmier’s data appendix to January 1865, and from Historical Statistics of the United States for February to April 1865 (which gives the base as January–April 1861; its months to January 1865 are the same). Wholesale prices, not a cost of living; west of the Mississippi prices differed. ${citeText(LERNER_SOURCE)} ${citeText(LERNER_BASE)}`;

/** The Confederacy's prices by year, the mean of Lerner's months, 1861–1865 (derived). */
export const CSA_PRICES: {
	year: Year;
	value: number;
	source: 'burdekin-weidenmier-2002' | 'hsus-2006';
	tier: Tier;
	note: string;
}[] = [
	...[1861, 1862, 1863, 1864].map((year) => ({
		year,
		value: mean(LERNER[year]!),
		source: 'burdekin-weidenmier-2002' as const,
		tier: 'B' as Tier,
		note: `${LERNER_NOTE} The year’s figure is the mean of its twelve months. ${citeText(LERNER_TABLE)}`
	})),
	{
		year: 1865,
		value: mean(LERNER[1865]!),
		source: 'hsus-2006',
		tier: 'C',
		note: `${LERNER_NOTE} The mean of January to April only, the Confederacy’s last months: the index ends in April 1865, when the currency collapsed. ${citeText(HSUS)}`
	}
];

export const CSA_MONTHLY_PRICES: MonthlyPrices = {
	source: 'burdekin-weidenmier-2002',
	values: months(LERNER),
	tier: () => 'B',
	note: () => LERNER_NOTE
};

/**
 * Confederate dollars per US dollar by month: Schwab's price of gold in Confederate notes, over
 * Mitchell's price of gold in greenbacks from 1862 (derived); in 1861 the dollar was gold.
 */
export const CSA_MONTHLY_RATES: CuratedRates[] = [
	{
		currency: 'X-XCD',
		source: 'schwab-1901',
		values: new Map(
			[...months(MONTHS)].map(([m, perGold]) => {
				const year = Math.floor(m / 12);
				const gold = year < 1862 ? 100 : GREENBACK_GOLD[year]![m % 12]!;
				return [m, perGold / (gold / 100)];
			})
		),
		tier: 'B',
		note: `The market’s price of gold in Confederate notes that month (Schwab, p. 167), over the price of gold in greenbacks in New York (Mitchell 1908, Table 2; E. B. Elliott’s averages of the Gold Exchange’s quotations); in 1861, before the greenback, the dollar was gold. ${citeText(TABLE)} ${citeText(MITCHELL)}`
	}
];

export const CONFEDERATE_CITES = [
	TABLE,
	SCHWAB_START,
	END,
	REFORM,
	MITCHELL,
	LERNER_TABLE,
	LERNER_BASE,
	LERNER_SOURCE,
	HSUS
];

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
		economy: 'US-CSA',
		wiki: 'Confederate States dollar'
	}
];
