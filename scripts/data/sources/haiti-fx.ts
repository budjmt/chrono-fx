/**
 * Haiti's paper gourde, 1890–1918, from the premium on American gold. Until 2026-12-25 the app had the
 * legal par of 5 francs for these years.
 *
 * The US Mint asked every country for the year's "premium on gold". Its answers mean what they say: a
 * dollar cost 1 + premium/100 gourdes, not premium/100. The report of 1906 puts 1,312,344 gourdes burned
 * in 1905 at "about $223,000", 5.9 to the dollar, where the premium is 522½%; 1,904,480 burned by August
 * 1906 at $342,800, 5.6 to the dollar, more than that year's highest figure (522) would be as a price; and
 * the gourde that August at "about 19 cents", 5.3 to the dollar, where the year's average premium is 433%.
 * The Statesman's Year-Book of 1913 differs: "at present about 1s. 4d.", 3 to the dollar.
 *
 * Before 1904 the premiums are the US consuls', read on the page images. The report from Port-au-Prince has a
 * table for 1890–96; the consul at Cape Haitien has 17, 13, 18, 22 and 39% for 1892–96. Nothing usable was
 * found for 1884–89, 1902, 1903 ("from 150 to 600 per cent"), 1914 or 1915.
 */
import { citeText, doc, read, type Citation } from '../cite.js';
import type { Tier } from '../../../src/lib/domain/types.js';
import type { GapYearRate } from './gap-years-fx.js';

export const FIVE_GOURDES: Citation = doc(
	'frus-1919-v2-314',
	'at the rate of five gourdes for one dollar, or, if he so desires, to accept in exchange at par the new bank notes'
);

const BURNED = doc('mint-haiti-1905', '1,312,344 gourdes, about $223,000 American gold');

const MINT: [year: number, premium: number, quote: string][] = [
	[1904, 400, 'Highest, 610; lowest, 135; average, 400 per cent'],
	[1905, 522.5, 'Highest premium was 595 per cent ; lowest, 450 per cent; average, 522'],
	[1906, 433, 'with an average premium of 433 per cent'],
	[1907, 407, 'with an average premium of 407 per cent'],
	[1908, 642, 'with an average premium of 642 per cent'],
	[1909, 525, 'Premium on gold during 1909: Highest, 610; lowest, 375'],
	[1910, 429, 'Average 429'],
	[1911, 345.29, 'Average 345.29'],
	[1913, 325, 'average premium, 325 per cent']
];

const rate = (premium: number) => 1 + premium / 100;
const row = (
	year: number,
	value: number,
	source: string,
	tier: Tier,
	note: string
): GapYearRate => ({
	id: 'HTG',
	year,
	value,
	source,
	tier,
	note
});

const consuls = (year: string, id: string, page: number, leaf: number, quote: string): Citation =>
	read(
		`US Department of State, Commercial Relations of the United States with Foreign Countries, ${year}, vol. I, p. ${page}`,
		`https://archive.org/details/${id}/page/n${leaf}`,
		quote
	);
const inquiry = (page: number, leaf: number, quote: string): Citation =>
	read(
		`US Senate, Inquiry into Occupation and Administration of Haiti and Santo Domingo (1922), p. ${page}`,
		`https://archive.org/details/inquiryintooccu00conggoog/page/n${leaf}`,
		quote
	);
const TABLE_1896 = consuls(
	'1896 and 1897',
	'commercialrelat15unkngoog',
	749,
	757,
	'The average rate of exchange on Europe and the United States is as follows (in favor of gold)'
);
const HALF_1897 = consuls(
	'1896 and 1897',
	'commercialrelat15unkngoog',
	750,
	758,
	'For the first six months of 1897, the average has been 60 per cent.'
);
const YEAR_1898 = consuls(
	'1898',
	'commercialrelat06unkngoog',
	750,
	760,
	'reaching the high-water mark of 205 per cent at the end of April'
);
const YEAR_1899 = consuls(
	'1899',
	'commercialrelat05unkngoog',
	540,
	546,
	'the premium on gold varying from day to day anywhere within the limits of 125 and 200 per cent'
);
const YEAR_1900 = consuls(
	'1901',
	'commercialrelat02unkngoog',
	580,
	587,
	'went up, and keeps at 150 per cent, more or less'
);
const YEAR_1901 = consuls(
	'1901',
	'commercialrelat02unkngoog',
	574,
	581,
	'This year, the average rate of premium has been 125 per cent'
);
const FIVE_1916 = inquiry(
	414,
	422,
	'Exchange between gourdes and gold now 5 to 1, and effort will be made to hold it there.'
);
const FIVE_SINCE = inquiry(
	655,
	663,
	'that was settled by Admiral Caperton down there, at 5 gourdes for a dollar, and it has practically been that ever since, although the exchange has varied a little'
);
/** The table's premiums, per cent; its fractions are small, but legible when enlarged. */
const PORT_AU_PRINCE: [year: number, premium: number, printed: string][] = [
	[1890, 18.75, '18¾'],
	[1891, 17.75, '17¾'],
	[1892, 15.5, '15½'],
	[1893, 12.75, '12¾'],
	[1894, 16, '16'],
	[1895, 20, '20'],
	[1896, 39, '39']
];
const LAW_1913 = doc(
	'mint-haiti-1912',
	'at the rate of four and a half gourdes for one dollar gold'
);

export const HAITI_FX: GapYearRate[] = [
	...PORT_AU_PRINCE.map(([year, premium, printed]) =>
		row(
			year,
			rate(premium),
			'us-consuls-haiti',
			'C',
			`${rate(premium).toFixed(2)} paper gourdes to the dollar (derived): gold was at an average premium of ${printed}% in the year. The legal par, 5 francs, was about 1.04 to the dollar. ${citeText(TABLE_1896)}`
		)
	),
	row(
		1897,
		1.7,
		'us-consuls-haiti',
		'D',
		`About 1.7 paper gourdes to the dollar (derived): gold was at a premium of 60% on average to June, then 75% at the start of October and 92% at the end of December. ${citeText(HALF_1897)}`
	),
	row(
		1898,
		2.4,
		'us-consuls-haiti',
		'D',
		`About 2.4 paper gourdes to the dollar (derived), a rough average: the premium on gold was 95% at the end of January, 205% at the end of April, 145% at the end of June and about 100% in November. ${citeText(YEAR_1898)}`
	),
	row(
		1899,
		2.6,
		'us-consuls-haiti',
		'D',
		`About 2.6 paper gourdes to the dollar (derived), the middle of the year’s range. ${citeText(YEAR_1899)}`
	),
	row(
		1900,
		2.5,
		'us-consuls-haiti',
		'D',
		`About 2.5 paper gourdes to the dollar (derived). The report, of August 1901, covers the time since December 1899. ${citeText(YEAR_1900)}`
	),
	row(
		1901,
		rate(125),
		'us-consuls-haiti',
		'D',
		`2.25 paper gourdes to the dollar (derived), at Gonaïves. A report from another port that August has a premium of about 150%. ${citeText(YEAR_1901)}`
	),
	...MINT.map(([year, premium, quote]) =>
		row(
			year,
			rate(premium),
			'us-mint-haiti',
			'C',
			`${rate(premium).toFixed(2)} paper gourdes to the dollar (derived): American gold was at an average premium of ${premium}% in the year. The legal par, 5 francs, was about 1.04 to the dollar. ${citeText(doc(`mint-haiti-${year}` as Parameters<typeof doc>[0], quote))}`
		)
	),
	row(
		1912,
		4.5,
		'us-mint-haiti',
		'D',
		`4.5 paper gourdes to the dollar, the rate at which Haiti’s money law of 1913 withdrew them. No average for 1912 was found; those of 1911 and 1913 are 4.45 and 4.25. ${citeText(LAW_1913)}`
	),
	...[1916, 1917, 1918].map((year) =>
		row(
			year,
			5,
			'us-senate-haiti-1922',
			'C',
			`Five gourdes to the dollar, the rate American officers set after the United States occupied Haiti in 1915. ${
				year === 1916
					? citeText(FIVE_1916)
					: `The evidence is the occupiers’ own: a Marine general told the Senate that it had held since, with little change. ${citeText(FIVE_SINCE)}`
			}`
		)
	)
];

export const HAITI_CITES: { label: string; cite: Citation }[] = [
	{ label: 'HTG 1890–96', cite: TABLE_1896 },
	{ label: 'HTG 1897', cite: HALF_1897 },
	{ label: 'HTG 1898', cite: YEAR_1898 },
	{ label: 'HTG 1899', cite: YEAR_1899 },
	{ label: 'HTG 1900', cite: YEAR_1900 },
	{ label: 'HTG 1901', cite: YEAR_1901 },
	{ label: 'HTG 1916', cite: FIVE_1916 },
	{ label: 'HTG 1917–18', cite: FIVE_SINCE },
	{ label: 'HTG 1905, the gourdes burned', cite: BURNED },
	{ label: 'HTG 1912', cite: LAW_1913 },
	{ label: 'HTG 1919', cite: FIVE_GOURDES },
	...MINT.map(([year, , quote]) => ({
		label: `HTG ${year}`,
		cite: doc(`mint-haiti-${year}` as Parameters<typeof doc>[0], quote)
	}))
];
