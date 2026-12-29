/**
 * Years that had no rate, 1903–51 (R-174, 2026-12-28; docs/research/m0-data-sources.md): Siam's tical
 * 1903–07, the Saudi riyal 1929–51, Persia's kran 1913–20, the Ottoman paper lira 1915–20, the Belgian
 * Congo's franc 1915–18 and the tögrög in 1929. Read on the page images unless a note says otherwise.
 */
import { citeText, read, type Citation } from '../cite.js';
import type { CurrencyId, Tier } from '../../../src/lib/domain/types.js';

interface CrossRate {
	id: CurrencyId;
	to: CurrencyId;
	year: number;
	/** Units per unit of `to`. */
	ratio: number;
	source: string;
	tier: Tier;
	note: string;
}

const ia = (id: string) => `https://archive.org/details/${id}`;
const mean = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const cited = (...cites: Citation[]) => cites.map((c) => citeText(c)).join(' ');

// ── Siam: ticals to the pound ─────────────────────────────────────────────────
// Siam's years ran from April to March: 122 is 1903–04. A calendar year is a quarter of one and three of the next.
const SIAM_MINT = read(
	'“The Siamese Coinage”, Hong Kong Telegraph, 23 March 1906, p. 5',
	ia('NPTG19060323'),
	'the market rate of exchange averaged 19.84 in the year 121, 18.28 in 122, and 17.94 last year (123)'
);
const SIAM_1906 = read(
	'The Board of Trade Journal, 26 December 1907, p. 627',
	ia('sim_great-britain-board-of-trade-board-of-trade-journal_1907-12-26_59_578'),
	[
		'with an average for the year of about 1s. 3·9d., or just over 15 ticals to the pound',
		'to 1s. 3d., or 16 ticals to the pound, in November, 1905, the latter rate becoming actually effective in the following January'
	]
);
const SIAM_1908 = read(
	'The Japan Times, 11 December 1909, p. 5',
	ia('japan-times-1909-12-11'),
	'with an average for the year of 1s. 6 1/16d. This is some 5/16 higher than the corresponding figure of the year 126 (1907-08)'
);
const Y121 = 19.84;
const Y122 = 18.28;
const Y123 = 17.94;
/** “16.07 at present” to the sovereign, March 1906: the end of the year 124, for which no average was found. */
const MARCH_1906 = 16.07;
const Y125 = 240 / 15.9;
const Y126 = 240 / (18 + 1 / 16 - 5 / 16);
const SIAM: CrossRate[] = (
	[
		[
			1903,
			Y121 / 4 + (Y122 * 3) / 4,
			'C',
			'a quarter of the average for April 1902 to March 1903, 19.84, and three of the next year’s, 18.28',
			[SIAM_MINT]
		],
		[
			1904,
			Y122 / 4 + (Y123 * 3) / 4,
			'C',
			'a quarter of the average for April 1903 to March 1904, 18.28, and three of the next year’s, 17.94',
			[SIAM_MINT]
		],
		[
			1905,
			Y123 / 4 + (((Y123 + MARCH_1906) / 2) * 3) / 4,
			'D',
			'no average was found for April 1905 to March 1906, so it is taken halfway between the year before, 17.94, and the rate in March 1906, 16.07. The government’s 16 took effect in January 1906',
			[SIAM_MINT, SIAM_1906]
		],
		[
			1906,
			MARCH_1906 / 4 + (Y125 * 3) / 4,
			'C',
			'a quarter at the rate of March 1906, 16.07, and three at the average for April 1906 to March 1907, 15.9 pence a tical or 15.09',
			[SIAM_MINT, SIAM_1906]
		],
		[
			1907,
			Y125 / 4 + (Y126 * 3) / 4,
			'C',
			'a quarter of the average for April 1906 to March 1907, 15.9 pence a tical, and three of the next year’s, 17¾ pence',
			[SIAM_1906, SIAM_1908]
		]
	] satisfies [number, number, Tier, string, Citation[]][]
).map(([year, ratio, tier, how, cites]) => ({
	id: 'THB',
	to: 'GBP',
	year,
	ratio,
	tier,
	source: 'siam-press-rates',
	note: `${ratio.toFixed(2)} ticals to the pound (derived), and the pound’s rate to the dollar: ${how}. ${cited(...cites)}`
}));

// ── Saudi Arabia ──────────────────────────────────────────────────────────────
/** Fine gold in a sovereign, troy ounces: riyals to the gold pound over this are riyals to the ounce. */
const SOVEREIGN_OZT = 0.23542;
/** Gold francs of 65.5 mg, nine tenths fine, to the sovereign: France kept to gold through 1933. */
const SOVEREIGN_FRANCS = 7.32238 / (0.0655 * 0.9);
const FO = (volume: number, page: string, what: string, quote: string | string[]) =>
	read(
		`${what}, Foreign Office confidential print, Eastern Affairs (FO 406/${volume}), p. ${page}`,
		ia('eastern-affairs'),
		quote
	);
const SA_ECONOMY = FO(74, '13', 'Report on the economy of Saudi Arabia (1936)', [
	'legal parity of 220 Saudi piastres equal to 10 Saudi riyals equal to £1 gold',
	'Success did not continue.',
	'The riyal depreciated in March of that year to below 13 to the pound.'
]);
const SA_1931_JUL = FO(
	68,
	'71',
	'Sir A. Ryan, Jedda, 1 July 1931',
	'The riyal stands now at about 14½ to the pound'
);
const SA_1931_SEP = FO(
	68,
	'196',
	'Jedda report for September and October 1931',
	'The silver riyal fell two more points in mid-September to 17 to the gold pound.'
);
const SA_1932_Q1 = FO(
	69,
	'79',
	'Jedda report for January to March 1932',
	'The market value of the Saudi riyal fluctuated during the quarter between 17 and 15 to the gold sovereign'
);
const SA_1932_NOV = FO(
	70,
	'162',
	'C. G. Hope Gill, Jedda, 30 November 1932',
	'from 17½ to the gold pound to nearly 20 to the gold pound'
);
const SA_1933 = FO(
	71,
	'77',
	'Report on the pilgrimage of 1933',
	'The exchange value of the riyal again deteriorated to about 21 riyals to the gold pound.'
);
const SA_1934 = FO(
	72,
	'56',
	'Report on the pilgrimage of 1934',
	'about 25 riyals to the gold pound, though a temporary improvement to 23 riyals'
);
const SA_1934_DEC = FO(
	72,
	'159',
	'A. S. Calvert, Jedda, 11 December 1934',
	'the current rate for rials had fluctuated between 24 and 22 rials to the gold pound'
);
const SA_1936 = FO(74, '49', 'Report on the pilgrimage of 1936', [
	'at 17 riyals to the gold pound',
	'a new riyal, whose value has been fixed by the Government at 20 to the gold pound'
]);
const SA_1937 = FO(
	75,
	'21',
	'Report on the pilgrimage of 1937',
	'The English gold pound remained the ultimate criterion, and represented 20 riyals, more or less.'
);
const SA_1939 = FO(77, '90', 'Report on the pilgrimage of 1939', [
	'supposed to be pegged to gold at the rate of 20 Saudi riyals to 1 pound gold, varied a good deal',
	'in the slack times it sank to about 24 to the gold pound'
]);
const SA_1940 = FO(
	78,
	'134',
	'Telegram from Jedda, 14 October 1940',
	'local rate for rupees is now about thirty-six to the sovereign, while world rate is about twenty-nine'
);
const MEJ_1947 = 'sim_middle-east-journal_1947-04_1_2';
const SA_SOVEREIGN = read(
	'“Monetary Problems of Saudi Arabia”, Middle East Journal 1(2), April 1947, p. 173, note 3',
	ia(MEJ_1947),
	['25.90', '27.09', '34.09', '40.95']
);
const SA_OFFICIAL = read(
	'“Monetary Problems of Saudi Arabia”, Middle East Journal 1(2), April 1947, pp. 171–172, note 2',
	ia(MEJ_1947),
	[
		'The official rates for the Saudi riyal in terms of the dollar and sterling are $.30 and 1s. 6d. respectively',
		'during 1945 it ranged from $.42 to $.23'
	]
);
const SA_1942 = read(
	'American Legation, Jidda, telegram no. 55, 22 June 1943 (paraphrase), State Department file 890F.515/15',
	ia('saudi-arabia-records'),
	'One year ago its value was 26.93 cents.'
);
const SA_YOUNG = read(
	'Young, A. N. (1953). “Saudi Arabian Currency and Finance”, Middle East Journal 7(3), table III, p. 368',
	ia('sim_middle-east-journal_summer-1953_7_3'),
	'Exchange value of the riyal at Jidda'
);
/** Riyals to the sovereign, by the Netherlands Trading Society: Januaries of 1939–41. */
const JAN_1939 = 25.9;
const JAN_1940 = 27.09;
const JAN_1941 = 34.09;
const GOLD_POUND = SOVEREIGN_OZT * 35;
/** The sovereign in Jidda, October 1940: 36 rupees, at 30.2 US cents. */
const SOVEREIGN_1940 = 36 * 0.302;
const USD_JAN_1940 = JAN_1940 / GOLD_POUND;
const USD_JAN_1941 = JAN_1941 / SOVEREIGN_1940;
const USD_JUN_1942 = 1 / 0.2693;
/** The riyal's mid-month value at Jidda, US dollars (Young's table III). */
const RIYAL_USD: Record<number, number[]> = {
	1946: [0.25, 0.232, 0.241, 0.255, 0.268, 0.27, 0.271, 0.276, 0.29, 0.29, 0.276, 0.265],
	1947: [0.265, 0.256, 0.262, 0.265, 0.291, 0.245, 0.238, 0.243, 0.229, 0.241, 0.236, 0.235],
	1948: [0.227, 0.234, 0.236, 0.226, 0.216, 0.22, 0.228, 0.236, 0.244, 0.255, 0.24, 0.249],
	1949: [0.248, 0.252, 0.252, 0.255, 0.228, 0.222, 0.203, 0.208, 0.221, 0.217, 0.216, 0.206],
	1950: [0.203, 0.196, 0.204, 0.205, 0.203, 0.218, 0.227, 0.236, 0.252, 0.243, 0.247, 0.259],
	1951: [0.273, 0.263, 0.266, 0.26, 0.249, 0.276, 0.276, 0.278, 0.277, 0.275, 0.274, 0.273]
};
const goldPound = (
	year: number,
	riyals: number,
	tier: Tier,
	how: string,
	...cites: Citation[]
): CrossRate => ({
	id: 'SAR',
	to: 'XAU',
	year,
	ratio: riyals / SOVEREIGN_OZT,
	tier,
	source: 'fo406-jedda',
	note: `${riyals.toFixed(1)} riyals to the gold pound (derived), at gold’s price in dollars: ${how} ${cited(...cites)}`
});
const PAR =
	'the legal par. The coin was already losing ground to gold, but no market rate was found before March 1931.';
const SAUDI: CrossRate[] = [
	goldPound(1929, 10, 'D', PAR, SA_ECONOMY),
	goldPound(1930, 10, 'D', PAR, SA_ECONOMY),
	goldPound(
		1931,
		(2 * 10 + 4 * 13 + 2.5 * 15 + 3.5 * 17) / 12,
		'D',
		'about 10 in January and February, 13 from March, 15 from July and 17 from mid-September, weighted by months.',
		SA_ECONOMY,
		SA_1931_JUL,
		SA_1931_SEP
	),
	goldPound(
		1932,
		18,
		'C',
		'halfway between 16, the middle of the first quarter’s range, and nearly 20 at the end of November.',
		SA_1932_Q1,
		SA_1932_NOV
	),
	{
		id: 'SAR',
		to: 'X-FRR',
		year: 1933,
		ratio: 22 / SOVEREIGN_FRANCS,
		tier: 'C',
		source: 'fo406-jedda',
		note: `22 riyals to the gold pound (derived), halfway between 21 at the pilgrimage and 23 in December. The gold pound is taken at 124.21 French francs, which kept their gold value, and the franc’s rate to the dollar. The Statesman’s Year-Book of 1934 calls December’s 23 a rate for the pound sterling; the Legation’s reports before and after show it was the gold pound’s. ${cited(SA_1933, SA_1934_DEC)}`
	},
	goldPound(
		1934,
		mean([25, 23, 24, 22]),
		'C',
		'the average of the four figures reported, 25 and 23 in the spring, 24 and 22 by December.',
		SA_1934,
		SA_1934_DEC
	),
	goldPound(
		1935,
		(22 + 17) / 2,
		'D',
		'halfway between 22 in December 1934 and 17 in the spring of 1936.',
		SA_1934_DEC,
		SA_1936
	),
	goldPound(
		1936,
		(3 * 17 + 9 * 20) / 12,
		'C',
		'17 to March, when a new riyal of half the silver was fixed at 20.',
		SA_1936
	),
	goldPound(1937, 20, 'C', 'the rate set in 1936, which held “more or less”.', SA_1937),
	goldPound(
		1938,
		22,
		'D',
		'halfway between the fixed 20 and the 24 it sank to in slack times.',
		SA_1939
	),
	{
		...goldPound(
			1939,
			(JAN_1939 + JAN_1940) / 2,
			'C',
			'halfway between the Netherlands Trading Society’s 25.90 in January 1939 and 27.09 in January 1940.',
			SA_SOVEREIGN
		),
		source: 'mej-1947-riyal'
	},
	{
		id: 'SAR',
		to: 'USD',
		year: 1940,
		ratio: (USD_JAN_1940 + USD_JAN_1941) / 2,
		tier: 'D',
		source: 'mej-1947-riyal',
		note: `Halfway between January 1940, 27.09 riyals to the sovereign at its gold value, and January 1941, 34.09 (derived). By then a sovereign cost a quarter more in Jidda than its gold: 36 rupees, about $10.87 at 30.2 cents the rupee. ${cited(SA_SOVEREIGN, SA_1940)}`
	},
	{
		id: 'SAR',
		to: 'USD',
		year: 1941,
		ratio: USD_JAN_1941 + ((USD_JUN_1942 - USD_JAN_1941) * 6) / 17.5,
		tier: 'D',
		source: 'mej-1947-riyal',
		note: `An estimate for the middle of the year on a straight line from January 1941, 3.14 to the dollar, to June 1942, 3.71 (derived). ${cited(SA_SOVEREIGN, SA_1942)}`
	},
	{
		id: 'SAR',
		to: 'USD',
		year: 1942,
		ratio: USD_JUN_1942,
		tier: 'C',
		source: 'us-legation-jidda',
		note: `26.93 US cents to the riyal in June 1942, the one rate found for the year. ${cited(SA_1942)}`
	},
	{
		id: 'SAR',
		to: 'USD',
		year: 1944,
		ratio: 1 / 0.3,
		tier: 'C',
		source: 'mej-1947-riyal',
		note: `The official rate, 30 US cents, at which the oil company and the legations bought riyals. Coins were scarce, and in the market a riyal was worth much more, about 50 cents in December 1943. ${cited(SA_OFFICIAL)}`
	},
	{
		id: 'SAR',
		to: 'USD',
		year: 1945,
		ratio: 2 / (0.42 + 0.23),
		tier: 'D',
		source: 'mej-1947-riyal',
		note: `The middle of the market’s range in the year, 42 to 23 US cents (derived). The official rate was 30. ${cited(SA_OFFICIAL)}`
	},
	...Object.entries(RIYAL_USD).map(([y, months]): CrossRate => ({
		id: 'SAR',
		to: 'USD',
		year: Number(y),
		ratio: 1 / mean(months),
		tier: 'B',
		source: 'young-1953-riyal',
		note: `The market at Jidda: ${(mean(months) * 100).toFixed(1)} US cents, the average of twelve mid-month figures (derived). ${citeText(SA_YOUNG)}`
	}))
];

// ── Persia: krans to the pound ────────────────────────────────────────────────
const SPALDING = (page: string, quote: string | string[]) =>
	read(
		`Spalding, W. F. (1924). Eastern Exchange, Currency and Finance, p. ${page}`,
		ia('dli.ernet.1012'),
		quote
	);
const PERSIA_1913 = SPALDING('149', 'The average rate for the year was 54·375 krans to the £1.');
const PERSIA_1915 = SPALDING('149', [
	'January, 1915, 67',
	'In June, 1915, 59 krans would purchase £1 payable in London, but by August the rate reached 69 krans to £1'
]);
const PERSIA_LEGATION = read(
	'“Persia”, The Near East, 29 August 1919, p. 234, after a dispatch of the British Legation in Tehran',
	ia('neareast1919julytodec'),
	'During the year to March 20, 1919, the average rate of exchange was krans 27 per £ sterling, and since the beginning of the present financial year it has been krans 26 per £'
);
const PERSIA_1920 = read(
	'“Foreign Exchanges”, The Near East, 17 June 1920, p. 883, and weekly to December',
	ia('neareast1920jantojunev17'),
	['Teheran', 'Krans to £', '26']
);
/** January, February, March, June, August and November 1915. */
const PERSIA_1915_QUOTES = [67, 54.5, 62, 59, 69, 57];
/** June to December 1920, each month's average of the weekly tables (R-174-missing-rates/data). */
const PERSIA_1920_MONTHS = [26.25, 28.125, 31.5, 29.375, 29.875, 30, 34.25];
const PERSIAN_YEARS: Record<number, number> = { 1915: 54, 1916: 40, 1917: 30, 1918: 27 };
const PERSIA: CrossRate[] = (
	[
		[
			1913,
			54.375,
			'the average for March 1913 to March 1914, in a year that ran from 53½ to 55½.',
			'spalding-1924',
			PERSIA_1913
		],
		[
			1915,
			mean(PERSIA_1915_QUOTES),
			'the average of six months’ quotations, from 54½ in February to 69 in August. The British Legation’s own reckoning kept to 54.',
			'spalding-1924',
			PERSIA_1915
		],
		...[1916, 1917, 1918].map(
			(y) =>
				[
					y,
					PERSIAN_YEARS[y - 1]! / 4 + (PERSIAN_YEARS[y]! * 3) / 4,
					`a quarter of the Legation’s average for the year to March ${y}, ${PERSIAN_YEARS[y - 1]}, and three of the next year’s, ${PERSIAN_YEARS[y]}.`,
					'near-east-weekly',
					PERSIA_LEGATION
				] as [number, number, string, string, Citation]
		),
		[
			1919,
			27 / 4 + (26 * 3) / 4,
			'a quarter of the Legation’s average for the year to March 1919, 27, and three at its rate since, 26. By the end of October a bank reckoned 30.',
			'near-east-weekly',
			PERSIA_LEGATION
		],
		[
			1920,
			mean(PERSIA_1920_MONTHS),
			'the average of June to December in London’s weekly tables, from 26 up to 35. The months before were not found.',
			'near-east-weekly',
			PERSIA_1920
		]
	] as [number, number, string, string, Citation][]
).map(([year, ratio, how, source, cite]) => ({
	id: 'X-IRQ',
	to: 'GBP',
	year,
	ratio,
	tier: 'C',
	source,
	note: `${ratio.toFixed(1)} krans to the pound, and the pound’s rate to the dollar: ${how} ${citeText(cite)}`
}));

// ── The Ottoman paper lira ────────────────────────────────────────────────────
/** The gold lira: 6.61519 g fine, in troy ounces, at $20.67 the ounce. */
const GOLD_LIRA_USD = (6.61519 / 31.1034768) * (1 / 0.048375);
const GIRAUD = (quote: string | string[]) =>
	read(
		'C. J. Giraud & Co., Smyrna, in The Near East, 11 July 1919, p. 51',
		ia('neareast1919julytodec'),
		quote
	);
const OTTOMAN_1915 = GIRAUD('In 1915 there was no premium on gold.');
const OTTOMAN_1919 = GIRAUD(
	'since the beginning of the year, exchange for sterling cheques has fluctuated between 360 piastres and 400 piastres per £ sterling'
);
const OTTOMAN_NOV_1919 = read(
	'“Opium Market”, The Near East, 12 December 1919, p. 680',
	ia('neareast1919julytodec'),
	[
		'Cheque Ps.345 on London',
		'The exchange has advanced to 350 piastres per pound sterling for cheque'
	]
);
const OTTOMAN_1920 = read(
	'“Smyrna Opium Report”, The Near East, 23 September 1920, p. 455, and weekly through the year',
	ia('neareast1920julytodecv18'),
	'The exchange to-day is 430 piastres per pound sterling for cheque, and 0.84 dollars per one Turkish pound.'
);
const PAMUK_2005 = read(
	'Pamuk, Ş. (2005). “The Ottoman economy in World War I”, in Broadberry and Harrison (eds), The Economics of World War I, table 4.4, p. 129',
	'https://web.archive.org/web/2024/https://ata.bogazici.edu.tr/sites/ata.boun.edu.tr/files/faculty/sevket.pamuk/pamuk_sevket_the_ottoman_economy_in_world_war_i.pdf',
	'The exchange rates of the kaime in Istanbul rose from 120 piasters per gold lira early in 1916 to 400 in mid-1917 and 500 at the end of the war.'
);
/** Piastres to the pound, each month of 1920: Smyrna to May, London’s table from June (R-174-missing-rates/data). */
const OTTOMAN_1920_MONTHS = [
	397.7, 409, 410.7, 468.3, 443.5, 423.75, 415.8, 415.25, 422.2, 425.75, 458.3, 509.2
];
const PAPER: [year: number, perGoldLira: number, how: string][] = [
	[1916, (1.2 + 1.88) / 2, 'halfway between 120 piastres early in the year and 188 at its end.'],
	[
		1917,
		((1.88 + 4) / 2 + (4 + 4.7) / 2) / 2,
		'by straight lines from 188 piastres at the end of 1916 to 400 in the middle of 1917 and 470 at its end.'
	],
	[
		1918,
		(4.7 + 4.38) / 2,
		'halfway between 470 piastres at the end of 1917 and 438 at the end of 1918. It was 500 at the armistice.'
	]
];
const OTTOMAN: CrossRate[] = [
	{
		id: 'X-OTL',
		to: 'USD',
		year: 1915,
		ratio: 1 / GOLD_LIRA_USD,
		tier: 'C',
		source: 'near-east-weekly',
		note: `The gold lira’s value, $4.40 (derived): paper came in this year and still passed at par, falling 5% behind gold by December. ${citeText(OTTOMAN_1915)}`
	},
	...PAPER.map(([year, perGoldLira, how]): CrossRate => ({
		id: 'X-OTL',
		to: 'USD',
		year,
		ratio: perGoldLira / GOLD_LIRA_USD,
		tier: 'D',
		source: 'pamuk-2005',
		note: `Paper money: ${perGoldLira.toFixed(2)} paper lira to the gold one, worth $4.40 (derived), ${how} The rate is Istanbul’s; paper was worth less in the provinces. ${citeText(PAMUK_2005)}`
	})),
	{
		id: 'X-OTL',
		to: 'GBP',
		year: 1919,
		ratio: 3.65,
		tier: 'C',
		source: 'near-east-weekly',
		note: `365 piastres to the pound at Smyrna (derived), and the pound’s rate to the dollar: halfway between 380, the middle of the range to July, and 350 in November. ${cited(OTTOMAN_1919, OTTOMAN_NOV_1919)}`
	},
	{
		id: 'X-OTL',
		to: 'GBP',
		year: 1920,
		ratio: mean(OTTOMAN_1920_MONTHS) / 100,
		tier: 'C',
		source: 'near-east-weekly',
		note: `433 piastres to the pound (derived), and the pound’s rate to the dollar: the average of twelve months, from Smyrna to May and from London’s weekly tables after, which run from 398 to 509. ${citeText(OTTOMAN_1920)}`
	}
];

// ── The Belgian Congo and Mongolia ────────────────────────────────────────────
const CONGO = read(
	'Banque Nationale de Belgique, Bulletin d’Information et de Documentation, June 1952, p. 317',
	'https://www.nbb.be/doc/ts/publications/economicreview/1952/1952.06.01-bull.pdf',
	'Le cours de change établi par rapport à la livre fut fixé à fr. 25,50; il put être maintenu uniformément à ce taux'
);
const TOGROG = read(
	'Монголбанк (2019). Мөнгө, санхүү, баялаг, no. 12, p. 10',
	'https://www.mongolbank.mn/file/files/documents/MB_sanhuu12.pdf',
	'1928 оны 8 дугаар сарын 1-ний өдөр гэхэд төгрөг нь албан ёсны алтан баталгаанд орж, 51.8 америк центтэй тэнцэх болжээ'
);

export const R174_CROSS: CrossRate[] = [
	...SIAM,
	...SAUDI,
	...PERSIA,
	...OTTOMAN,
	...[1915, 1916, 1917, 1918].map((year): CrossRate => ({
		id: 'X-BCF',
		to: 'GBP',
		year,
		ratio: 25.5,
		tier: 'B',
		source: 'bnb-1952',
		note: `Fixed in the war at 25.50 to the pound, apart from the franc of occupied Belgium, and the pound’s rate to the dollar. ${citeText(CONGO)}`
	})),
	{
		id: 'MNT',
		to: 'USD',
		year: 1929,
		ratio: 1 / 0.518,
		tier: 'D',
		source: 'mongolbank-2019',
		note: `The official gold value of August 1928, 51.8 US cents, carried to 1929 (derived). The same history has the tögrög falling from 1930. ${citeText(TOGROG)}`
	}
];

export const R174_CITES: { label: string; cite: Citation }[] = [
	...[SIAM_MINT, SIAM_1906, SIAM_1908].map((cite) => ({ label: 'THB 1903–07', cite })),
	...[
		SA_ECONOMY,
		SA_1931_JUL,
		SA_1931_SEP,
		SA_1932_Q1,
		SA_1932_NOV,
		SA_1933,
		SA_1934,
		SA_1934_DEC,
		SA_1936,
		SA_1937,
		SA_1939,
		SA_1940,
		SA_SOVEREIGN,
		SA_OFFICIAL,
		SA_1942,
		SA_YOUNG
	].map((cite) => ({ label: 'SAR 1929–51', cite })),
	...[PERSIA_1913, PERSIA_1915, PERSIA_LEGATION, PERSIA_1920].map((cite) => ({
		label: 'X-IRQ 1913–20',
		cite
	})),
	...[OTTOMAN_1915, OTTOMAN_1919, OTTOMAN_NOV_1919, OTTOMAN_1920, PAMUK_2005].map((cite) => ({
		label: 'X-OTL 1915–20',
		cite
	})),
	{ label: 'X-BCF 1915–18', cite: CONGO },
	{ label: 'MNT 1929', cite: TOGROG }
];
