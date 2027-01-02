/**
 * The shilling used in Somaliland since 1994, and prices there (R-165, 2026-12-25).
 *
 * - Money: introduced on 18 October 1994 (Wikipedia) or put into circulation that November (Symes), at 50 to the dollar and 1 to 100 Somali shillings, which
 *   stopped being legal tender there after 31 January 1995.
 * - Rates: the yearly figures of Somaliland's planning ministry for 2007–15, and its statistics for 2021–25
 *   as a research centre in Hargeisa quotes them. For 2016–20 the World Food Programme's survey ("Somalia -
 *   Food Prices" on the Humanitarian Data Exchange, commodity "Exchange rate", read 2026-12-25): many of its
 *   rows for these markets say SOS, but are Somaliland's shilling by their size. In 2012–15 it is within
 *   3.2% of the ministry's.
 *   For 1996–2006, the monthly survey by FSNAU and FEWS NET ("SLS (Somaliland Shilling) per USD", public,
 *   with credit; a file the user downloaded on 2026-12-25). Its yearly averages are within 2.5% of the
 *   ministry's in 2007–15 and of the World Food Programme's in 2016–20, and its Junes of 1998 and 1999
 *   (3,850 and 3,528) match FAO and WFP's 3,875 and 3,525. For 1995
 *   only the official rate is known: 50, then 80 from August (Symes).
 *   In January 1996 the market gave 400–450 to the dollar and the bank about 80; in December 1996
 *   the market gave 4,500 to 5,600. So 1996 and 1997 have their months too, and
 *   1996's average is D.
 * - The ministry prints a buying and a selling rate, and its yearbook of 2015 has the two headings the other
 *   way round from that of 2010, so the middle of the two is used. They are 1–5% apart.
 * - Prices: the headline inflation of the same statistics, 2021–25, as an economy of its own ('SO-SL', the
 *   app's own code), never joined to Somalia's. The ministry's index of 2012–16 (2012 = 100: 107.70 in
 *   2013, 112.37 in 2014) can't be joined to it, as nothing readable covers 2016–19 in full, and is left out.
 */
import { book, citeText, read, wiki, type Citation } from '../cite.js';
import { run, type CuratedRates } from './older-inflations.js';
import type { Currency, Tier, Year } from '../../../src/lib/domain/types.js';

export const SO_SL = 'SO-SL';

export const SOMALILAND_CURRENCY: Currency = {
	id: 'X-SOH',
	name: 'Somaliland shilling',
	// No `wiki`: the article's first lines, which the app would show, are about the area's status.
	aliases: [
		'Somaliland',
		'Shillin Somaliland',
		'شلن صوماليلاندي',
		'SLSH',
		'SLS',
		'Hargeisa',
		'Hargeysa',
		'Somalia'
	],
	minorUnits: 0,
	issuers: ['X-SLD'],
	region: 'africa',
	validFrom: 1994,
	kind: 'national',
	economy: SO_SL
};

const SYMES = 'Symes, P. “The Bank Notes of Somalia, Part 4”';
/** The copy read; the site itself has no secure address. */
const SYMES_URL =
	'https://web.archive.org/web/2024/http://www.pjsymes.com.au/articles/somalia(part4).htm';
export const SOMALILAND_INTRODUCED = wiki('Somaliland shilling', [
	'The Somaliland shilling was introduced on 18 October 1994',
	'ceased to be accepted as legal tender in Somaliland on 31 January 1995'
]);
const SOMALILAND_1994 = read(
	SYMES,
	SYMES_URL,
	'ultimately placed into circulation in November 1994 at an exchange rate of 50 Somaliland shillings to the US Dollar and one Somaliland shilling to 100 Somali shillings'
);
const SOMALILAND_1995 = read(
	SYMES,
	SYMES_URL,
	'In August 1995 Somaliland authorities were forced to adjust the exchange rate to one US dollar to 80 Somaliland shillings'
);
const JUNES = read(
	'FAO and WFP, Special Report on Somalia, 3 September 1999',
	'https://www.fao.org/4/x2948e/x2948e00.htm',
	'has been relatively stable over the past 12 months and slightly strengthened against the US dollar'
);
const YEARS_2010 = book('sl-figures-2010', 86, [
	'Exchange Rate of $1 into Somaliland Shillings',
	'2007 6286 6151 2008 6168 6094 2009 6749 6692 2010 6422 6356'
]);
const YEARS_2015 = book('sl-figures-2015', 86, [
	'Exchange Rate of $1 into Somaliland Shillings',
	'2011 5,628 5,738 2012 6,354 6,464 2013 6,383 6,711 2014 6,841 7,129 2015 7,357 7,546'
]);
const YEARS_2025 = book('door-living-costs-2026', 5, [
	'8,567 8,576 8,767 9,440 10,364 11,000',
	'Somaliland in Figures 2026, Table 58 (2021 to 2025 annual selling averages)'
]);
const INFLATION = book(
	'door-living-costs-2026',
	5,
	'Headline inflation (annual avg, %) 3.8 8.3 9.2 9.4 8.6'
);
const OFFICIAL_2026 = read(
	'Radio Ergo, “Somaliland closes black markets with outcry from informal local money changers”, 25 August 2026',
	'https://radioergo.org/en/2026/08/somaliland-closes-black-markets-with-outcry-from-informal-local-money-changers/',
	'the new official exchange rate of 11,000 (buying) to 11,100 (selling) Somaliland shillings per US dollar'
);

type FxSource = 'sl-early-fx' | 'sl-fews-fx' | 'sl-wfp-fx' | 'sl-figures-fx' | 'sl-door-fx';
interface Rate {
	id: 'X-SOH';
	year: Year;
	value: number;
	source: FxSource;
	tier: Tier;
	note: string;
}
const MINISTRY =
	'From the yearbook of Somaliland’s planning ministry: the middle of its buying and selling rates for the year (derived).';
const STATISTICS =
	'The year’s average selling rate in Somaliland’s own statistics, as a research centre in Hargeisa quotes them.';
const SURVEY =
	'What a dollar cost on the markets of Hargeisa, Burao and Borama: the average of the monthly figures of the World Food Programme’s survey, taking the median of the markets each month (derived).';
const FEWS =
	'What a dollar cost on the market in Somaliland, from the monthly survey by FSNAU and FEWS NET: the average of the year’s monthly figures (derived).';
/** Monthly figures of that survey; none for February 1997, nor for November and December 1996. */
const FEWS_1996 = [501, 577, 809, 1121, 1681, 1621, 2125, 2235, 2223, 4000];
const FEWS_1997 = [2100, 2350, 2500, 2830, 3000, 2993, 3470, 4048, 3555, 3567];
const fewsMonths = (year: Year, month: number, values: number[]): CuratedRates => ({
	currency: 'X-SOH',
	source: 'sl-fews-fx',
	values: run(year, month, values),
	tier: 'C',
	note: 'What a dollar cost on the market in Somaliland, from the monthly survey by FSNAU and FEWS NET.'
});
export const SOMALILAND_MONTHS: CuratedRates[] = [
	fewsMonths(1996, 1, FEWS_1996),
	fewsMonths(1997, 1, [3200]),
	fewsMonths(1997, 3, FEWS_1997)
];
const of = (source: FxSource, tier: Tier, note: string, rows: [Year, number][]): Rate[] =>
	rows.map(([year, value]) => ({ id: 'X-SOH', year, value, source, tier, note }));
const mid = (year: Year, a: number, b: number): [Year, number] => [year, (a + b) / 2];

export const SOMALILAND_FX: Rate[] = [
	...of(
		'sl-early-fx',
		'D',
		'The rate at which the notes were put into circulation in November 1994. By January 1996 the market gave 400 to 450 for a dollar.',
		[[1994, 50]]
	),
	...of(
		'sl-early-fx',
		'D',
		`The official rate: 50 to the dollar, and 80 from August, weighted by months (derived). The market’s was probably weaker: it gave 400 to 450 by January 1996. ${citeText(SOMALILAND_1995)}`,
		[[1995, (7 * 50 + 5 * 80) / 12]]
	),
	...of(
		'sl-fews-fx',
		'D',
		`${FEWS} It rose from 501 in January to 4,000 in October, with no figures after, so the average says little: choose a month.`,
		[[1996, 1689.3]]
	),
	...of('sl-fews-fx', 'C', FEWS, [
		[1998, 3774.9],
		[2004, 6779.2],
		[2005, 6265.2]
	]),
	...of('sl-fews-fx', 'C', `${FEWS} One or two months have no figure.`, [
		[1997, 3055.7],
		[1999, 3318.1],
		[2003, 7513.4],
		[2006, 6412.8]
	]),
	...of('sl-fews-fx', 'D', `${FEWS} Only five months have figures.`, [[2000, 3239.6]]),
	...of(
		'sl-fews-fx',
		'D',
		'What a dollar cost on the market in Somaliland in December alone, from the monthly survey by FSNAU and FEWS NET; the rest of the year has no figures.',
		[[2001, 6150]]
	),
	...of('sl-fews-fx', 'C', `${FEWS} Only seven months have figures, from May on.`, [
		[2002, 6241.1]
	]),
	...of('sl-figures-fx', 'B', MINISTRY, [
		mid(2007, 6286, 6151),
		mid(2008, 6168, 6094),
		mid(2009, 6749, 6692),
		mid(2010, 6422, 6356),
		mid(2011, 5628, 5738),
		mid(2012, 6354, 6464),
		mid(2013, 6383, 6711),
		mid(2014, 6841, 7129),
		mid(2015, 7357, 7546)
	]),
	...of('sl-wfp-fx', 'C', SURVEY, [
		[2016, 7524.4],
		[2017, 9045],
		[2020, 8487.2]
	]),
	...of('sl-wfp-fx', 'C', `${SURVEY} Eleven months have figures.`, [
		[2018, 9972.7],
		[2019, 8813.2]
	]),
	...of('sl-door-fx', 'B', STATISTICS, [
		[2021, 8567],
		[2022, 8576],
		[2023, 8767],
		[2024, 9440],
		[2025, 10_364]
	]),
	...of(
		'sl-fews-fx',
		'C',
		'What a dollar cost on the market in Somaliland, from the monthly survey by FSNAU and FEWS NET: the average of January to October (derived). The official rate from August was 11,050.',
		[[2026, 10_808.9]]
	)
];

/** 2020 = 100. */
export const SOMALILAND_PRICES = [3.8, 8.3, 9.2, 9.4, 8.6]
	.reduce<number[]>((out, r) => [...out, out.at(-1)! * (1 + r / 100)], [100])
	.map((value, i) => ({
		year: 2020 + i,
		value,
		tier: 'B' as Tier,
		note: 'Chained from the yearly inflation in Somaliland’s own statistics (derived), as a research centre in Hargeisa quotes them.'
	}));

export const SOMALILAND_CITES: { label: string; cite: Citation }[] = [
	{ label: 'X-SOH 1994', cite: SOMALILAND_1994 },
	{ label: 'X-SOH 1995', cite: SOMALILAND_1995 },
	{ label: 'X-SOH 1998–99, a check', cite: JUNES },
	{ label: 'X-SOH 2007–10', cite: YEARS_2010 },
	{ label: 'X-SOH 2011–15', cite: YEARS_2015 },
	{ label: 'X-SOH 2021–25', cite: YEARS_2025 },
	{ label: 'X-SOH, the official rate of August 2026', cite: OFFICIAL_2026 },
	{ label: 'SO-SL prices 2020–25', cite: INFLATION }
];
