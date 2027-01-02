/**
 * Years that had no rate, 1903–51 (R-174, 2026-12-28; docs/research/m0-data-sources.md): Siam's tical
 * 1903–07, the Saudi riyal 1929–51, Persia's kran 1913–20, the Ottoman paper lira 1915–20, the Belgian
 * Congo's franc 1915–18. Read on the page images unless a note says otherwise.
 *
 * A second pass the same day: Persia's kran 1827–96, the Ottoman lira 1845–72, and, as fixed
 * ratios (R174_PEGS), Hyderabad's rupee 1868–1903, Serbia's dinar 1868–72 and Nepal's rupee.
 *
 * A third: the Afghan rupee 1899–1916, Tibet's tangka 1881–1937 and srang 1909–37 and 1947, and North
 * Vietnam's đồng 1956–57 and 1970–78.
 *
 * A fourth, after the user's rule of 2026-12-28 (a year is empty only until there are better data, or where
 * practically nobody could convert at the rate): the Soviet rouble 1930–49, China's yuan 1942–46, the
 * drachma 1942–44, the baht 1946–47, the tögrög 1929–42, and estimates between known years.
 */
import { ARMENIA_1922, CAUCASUS_1923 } from './collector-currencies.js';
import { FIUME_DECREE } from './missing-currencies.js';
import { SOVEREIGN_GOLD } from './older-inflations.js';
import {
	book,
	butlin1953,
	citeText,
	doc,
	factbook,
	mccullough1983,
	novaScotia1864,
	read,
	sapequesPress,
	wiki,
	type Citation
} from '../cite.js';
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
const PERSIA_1920_MONTHS = [26.25, 28.125, 31.5, 29.4, 29.875, 30, 34.25];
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

// ── The Belgian Congo ─────────────────────────────────────────────────────────
const CONGO = read(
	'Banque Nationale de Belgique, Bulletin d’Information et de Documentation, June 1952, p. 317',
	'https://www.nbb.be/doc/ts/publications/economicreview/1952/1952.06.01-bull.pdf',
	'Le cours de change établi par rapport à la livre fut fixé à fr. 25,50; il put être maintenu uniformément à ce taux'
);

// ── Persia before 1900 ────────────────────────────────────────────────────────
// Persia's years run from 21 March: a calendar year is a quarter of one and three of the next.
const PERSIA_TABLE = read(
	'The Statesman’s Year-Book, 1896, p. 814, “Rate of Exchange for the Year”',
	ia('statesmansyearbo1896londuoft'),
	['1886–87', '850,000', '253,730', '33½', '1893–94', '170,000', '50']
);
const KERMAN_1895 = read(
	'Report on the trade of the Kerman consular district, 1894–95, Diplomatic and Consular Reports no. 1671 (1896), p. 10',
	ia('diplomaticconsul1657grea'),
	[
		'At the beginning of 1895 the value of 1l. sterling was 48 krans',
		'during the spring 55 and even 56 krans was touched',
		'in December, 1895, the price was about 51 krans'
	]
);
const ISFAHAN_1895 = read(
	'Report on the trade of Ispahan and Yezd, 1894–95, Diplomatic and Consular Reports no. 1662 (1896), p. 3',
	ia('diplomaticconsul1657grea'),
	'in March last it reached the totally abnormal figure of 57 krans'
);
/** Krans to the pound in the year from March; 1887–88 isn't in the table, so it is taken between its neighbours. */
const KRANS: Record<number, number> = {
	1885: 33.5,
	1886: 33.5,
	1887: 33.75,
	1888: 34,
	1889: 33,
	1890: 34,
	1891: 35,
	1892: 38,
	1893: 50
};
const PERSIA_OLD: CrossRate[] = [
	...[1886, 1887, 1888, 1889, 1891, 1893].map((year): CrossRate => {
		const ratio = KRANS[year - 1]! / 4 + (KRANS[year]! * 3) / 4;
		return {
			id: 'X-IRQ',
			to: 'GBP',
			year,
			ratio,
			tier: year === 1887 ? 'D' : 'C',
			source: 'syb-1896',
			note: `${ratio.toFixed(1)} krans to the pound (derived), and the pound’s rate to the dollar: a quarter of the average for the Persian year to March ${year}, ${KRANS[year - 1]}, and three of the next year’s, ${KRANS[year]}.${year === 1887 || year === 1888 ? ' The table leaves out 1887–88, taken here as 33¾, between the 33½ before and the 34 after.' : ''} ${citeText(PERSIA_TABLE)}`
		};
	}),
	{
		id: 'X-IRQ',
		to: 'GBP',
		year: 1895,
		ratio: mean([48, 55.5, 51]),
		tier: 'C',
		source: 'fo-persia-1896',
		note: `51.5 krans to the pound (derived), and the pound’s rate to the dollar: the average of 48 in January, 55 to 56 in spring and 51 in December, at Kerman, which dealt through Yezd. Isfahan had 57 in March. ${cited(KERMAN_1895, ISFAHAN_1895)}`
	},
	{
		id: 'X-IRQ',
		to: 'GBP',
		year: 1896,
		ratio: Math.sqrt(51 * 51.2),
		tier: 'D',
		source: 'fo-persia-1896',
		note: `An estimate, 51.1 krans to the pound (derived), and the pound’s rate to the dollar: between 51 in December 1895 and 51.2 in 1897. ${citeText(KERMAN_1895)}`
	}
];

/** Years without a rate, taken at the middle (geometric mean) of the nearest rates to the pound on either side. */
const BETWEEN: [id: CurrencyId, unit: string, from: number, to: number, a: number, b: number][] = [
	['X-IRQ', 'krans', 1827, 1833, 17.2, 20],
	['X-IRQ', 'krans', 1835, 1841, 20, 20],
	['X-IRQ', 'krans', 1843, 1843, 20, 20.4],
	['X-IRQ', 'krans', 1849, 1850, 21, 22.1],
	['X-IRQ', 'krans', 1855, 1855, 22.3, 22],
	['X-IRQ', 'krans', 1865, 1865, 22.5, 23.92],
	['X-OTL', 'lira', 1845, 1848, 1.0903, 1.12],
	['X-OTL', 'lira', 1851, 1852, 1.1075, 1.175],
	['X-OTL', 'lira', 1854, 1854, 1.175, 1.155],
	// Coin. The paper kaime fell to 400 piastres to the gold lira in 1861 (Pamuk 2000, p. 211).
	['X-OTL', 'lira', 1856, 1861, 1.155, 1.249],
	['X-OTL', 'lira', 1865, 1867, 1.285, 1.0879],
	['X-OTL', 'lira', 1872, 1872, 1.0981, 1.1037]
];
const digits = (x: number) => Number(x.toPrecision(3)).toString();
const ESTIMATES: CrossRate[] = BETWEEN.flatMap(([id, unit, from, to, a, b]) =>
	Array.from({ length: to - from + 1 }, (_, i): CrossRate => ({
		id,
		to: 'GBP',
		year: from + i,
		ratio: Math.sqrt(a * b),
		tier: 'D',
		source: 'clio-gbp',
		note: `An estimate: no rate was found for ${from === to ? 'this year' : `${from}–${to}`}, so it is taken at the middle of Clio Infra’s nearest rates, ${digits(a)} ${unit} to the pound in ${from - 1} and ${digits(b)} in ${to + 1}: ${digits(Math.sqrt(a * b))} (derived), and the pound’s rate to the dollar.`
	}))
);

// ── The Soviet rouble: the State Bank's rates ─────────────────────────────────
const GOSBANK = read(
	'Bank of Russia, file of the State Bank of the USSR’s rates for foreign currencies: the US dollar (USD.xls)',
	'https://web.archive.org/web/20130203063808/http://www.cbr.ru/currency_base/OldDataFiles/USD.xls',
	['1.9434', '5.0617', '5.30']
);
const ARNOLD_ROUBLE = read(
	'Arnold, A. Z. (1937). Banks, Credit, and Money in Soviet Russia. New York: Columbia University Press, p. 447',
	'https://archive.org/details/in.ernet.dli.2015.190041',
	'at the high exchange rates fixed by the government'
);
/** Roubles to the dollar in force on the first of each month; 1936 from April, when the rouble was cut to three francs. */
const ROUBLE: Record<number, number[]> = {
	1930: [1.9434],
	1931: [1.9434],
	1932: [1.9434],
	1933: [
		1.9434, 1.9434, 1.9434, 1.9434, 1.7474, 1.6325, 1.538, 1.4505, 1.366, 1.27, 1.2906, 1.2411
	],
	1934: [
		1.2434, 1.2167, 1.1592, 1.1575, 1.1455, 1.1564, 1.1537, 1.1552, 1.1375, 1.1459, 1.1554, 1.1548
	],
	1935: [
		1.1509, 1.1611, 1.1468, 1.156, 1.1518, 1.1566, 1.147, 1.1488, 1.1527, 1.1554, 1.1552, 1.1558
	],
	1936: [5.0617, 5.06, 5.06, 5.03, 5.04, 5.06, 5.06, 5.061, 5.051],
	1937: [5.04, 5.05, 5.062, 5.119, 5.273, 5.277, 5.278, 5.3, 5.3, 5.3, 5.3, 5.3]
};
const roubleHow = (year: number) =>
	year === 1936
		? 'The mean of nine months from 1 April 1936, when the rouble was cut to a quarter. It was 1.15 to the dollar until then.'
		: year > 1937
			? 'It was 5.30 from July 1937 until March 1950.'
			: year < 1933
				? 'It was the same in every month.'
				: 'The mean of twelve months.';
const SOVIET: CrossRate[] = Array.from({ length: 20 }, (_, i) => 1930 + i).map((year) => ({
	id: year < 1947 ? 'X-SUB' : 'X-SUL',
	to: 'USD',
	year,
	ratio: ROUBLE[year] ? mean(ROUBLE[year]) : 5.3,
	tier: 'D' as const,
	source: 'gosbank-usd',
	note: `The State Bank’s official rate. ${roubleHow(year)} Foreigners in the country had to change their money at it, but on the black market a dollar bought far more roubles. ${cited(GOSBANK, ARNOLD_ROUBLE)}`
}));

// ── China's yuan on the open market in Chungking ──────────────────────────────
const CHUNGKING = read(
	'Foreign Relations of the United States, 1944, vol. VI, China, document 683, memorandum by the Secretary of the Treasury to President Roosevelt',
	'https://history.state.gov/historicaldocuments/frus1944v06/d683',
	['36 yuan for $1', '45 yuan for $1', '80 yuan for $1', '85 yuan for $1', '175 yuan for $1']
);
const CHUNGKING_1944 = read(
	'Xu Huiwei (徐惠伟), 抗战时期国民政府金融财政政策述析, p. 2 of the article',
	'https://qks.sufe.edu.cn/J/PDFFull/A160824008680.pdf',
	'在黑市其兑换率'
);
const CHUNGKING_1945 = read(
	'Foreign Relations of the United States, 1945, vol. VII, China, document 561, Chungking, 19 December 1945',
	'https://history.state.gov/historicaldocuments/frus1945v07/d561',
	[
		'finance their expenditures in China by the sale of U. S. currency on the open market without opposition from the Chinese authorities',
		'as high as CN dollars 3,000 in July and as low as 800 in September',
		'It is now around 1350 in Chungking'
	]
);
const SHANGHAI_1946 = read(
	'Foreign Relations of the United States, 1946, vol. X, China, document 686',
	'https://history.state.gov/historicaldocuments/frus1946v10/d686',
	'has been set at CN dollars 2020 to US dollar 1 since March 5'
);
const SHANGHAI_AUGUST = read(
	'Foreign Relations of the United States, 1946, vol. X, China, document 722, footnote 44',
	'https://history.state.gov/historicaldocuments/frus1946v10/d722',
	'Exchange rate was established at 3350 CN to one U. S. dollar'
);
const CHUNGKING_JULY = read(
	'Foreign Relations of the United States, 1944, vol. VI, China, document 689',
	'https://history.state.gov/historicaldocuments/frus1944v06/d689',
	'at rates from $180 to $200 Chinese currency equal to U. S. $1.00'
);
/** The year's average along straight lines between dated rates, [month from the start of the year, yuan to the dollar]. */
const along = (dated: [month: number, rate: number][]) =>
	dated
		.slice(1)
		.reduce((sum, [m, r], i) => sum + ((m - dated[i]![0]) * (r + dated[i]![1])) / 2, 0) / 12;
const YUAN_NOTE = 'The official rate was 20.';
const YUAN: CrossRate[] = [
	...(
		[
			[
				1942,
				along([
					[0, 18.8324],
					[8, 36],
					[12, 45]
				]),
				`About 32 on the open market: from 18.8, the average of 1941, to 36 in August and 45 in December (derived). ${YUAN_NOTE} ${cited(CHUNGKING)}`,
				'D'
			],
			[
				1943,
				along([
					[0, 45],
					[8, 80],
					[12, 85]
				]),
				`About 69 on the open market in Chungking: from 45 the December before to 80 in August and 85 in December (derived). ${YUAN_NOTE} ${cited(CHUNGKING)}`,
				'D'
			],
			[
				1944,
				along([
					[0, 85],
					[2, 175],
					[3, 250],
					[4, 200],
					[5, 175],
					[7, 190],
					[12, 542.2]
				]),
				`About 257 on the open market in Chungking: 175 to 250 from February to July, and 542 at the end of the year (derived). ${YUAN_NOTE} ${cited(CHUNGKING, CHUNGKING_JULY, CHUNGKING_1944)}`,
				'D'
			],
			[
				1945,
				along([
					[0, 542.2],
					[6.5, 3000],
					[8.5, 800],
					[12, 1350]
				]),
				`About 1,600 on the open market in Chungking: from 542 the December before to 3,000 in July, 800 in September and 1,350 in December (derived), so any one day may be far from it. US offices in China paid their way by selling dollars at this market’s rates. ${cited(CHUNGKING_1944, CHUNGKING_1945)}`,
				'D'
			],
			[
				1946,
				(2020 * 167 + 3350 * 135) / 302,
				`The Central Bank’s rate when the exchange market was reopened: 2,020 from 5 March and 3,350 from 19 August, weighted by days (derived). ${cited(SHANGHAI_1946, SHANGHAI_AUGUST)}`,
				'C'
			]
		] as const
	).map(([year, ratio, note, tier]) => ({
		id: 'X-CNU',
		to: 'USD',
		year,
		ratio,
		tier,
		source: 'frus-china-1944',
		note
	})),
	{
		id: 'X-CNU',
		to: 'USD',
		year: 1948,
		ratio: Math.exp(
			mean(
				[178_900, 213_250, 411_154, 661_154, 1_166_923, 2_290_000, 6_430_000, 10_700_000].map(
					Math.log
				)
			)
		),
		tier: 'E',
		source: 'shanghai-prices-1958',
		note: `The geometric mean of Shanghai’s market rates, January to August (derived): from 178,900 to 10.7 million, so it is right for no month but April or May. The gold yuan replaced this money on 19 August. The monthly rates are in 上海解放前后物价资料汇编 (1958), p. 117.`
	}
];

// ── The Nanking government's yuan (Central Reserve Bank) on Shanghai's free market ─
const FRUS = (volume: string, slug: string, document: string, place: string, quote: string[]) =>
	read(
		`Foreign Relations of the United States, ${volume}, ${document}, ${place}`,
		`https://history.state.gov/historicaldocuments/${slug}`,
		quote
	);
const CRB_1943 = FRUS(
	'1943, vol. III',
	'frus1943v03/d939',
	'document 939',
	'Bern, 15 November 1943',
	[
		'CRB for one Swiss franc during third quarter 1942, 8.5733 during fourth quarter, 8.894 first quarter 1943, and 21.73 second quarter'
	]
);
const CRB_FRANC = FRUS(
	'1944, vol. V',
	'frus1944v05/d1045',
	'document 1045',
	'Bern, 12 April 1944',
	['2,150,000 Swiss francs']
);
const CRB_1944 = FRUS('1944, vol. V', 'frus1944v05/d1042', 'document 1042', 'Bern, 30 March 1944', [
	'20,000 CRB dollars equals unofficial exchange 200 USA dollars',
	'86,600 CRB dollars equals unofficial exchange 200 USA dollars'
]);
const CRB_1945 = FRUS(
	'1945, vol. VII',
	'frus1945v07/d873',
	'document 873',
	'on Shanghai’s free market, 17 September 1945',
	['Gold per ounce 4.7 million, U. S. currency 93,000']
);
/** Swiss francs to the dollar: 2,150,000 for $500,000. */
const FRANCS = 4.3;
/** Yuan for a bar of gold of 10 taels in Shanghai (上海解放前后物价资料汇编, 1958, pp. 118–119), by month. */
const SHANGHAI_GOLD_1944 = [
	97_031, 136_586, 144_250, 140_182, 172_500, 209_666, 365_938, 540_577, 583_917, 591_188, 573_955,
	730_571
];
const SHANGHAI_GOLD_1945 = [
	873_625, 1_989_062, 3_266_600, 7_393_913, 9_626_538, 19_766_666, 61_747_916, 71_250_000,
	63_642_860
];
/** Troy ounces of fine gold in the bar: 10 market taels, 312.5 g, 0.992 fine. */
const BAR = (312.5 * 0.992) / 31.1034768;
const GOLD_BOOK = '上海解放前后物价资料汇编 (1958), pp. 118–119';
const NANKING_YUAN: CrossRate[] = (
	[
		[
			1942,
			mean([7.955, 8.5733]) * FRANCS,
			'D',
			`About 36 in Shanghai, by the Swiss franc: 7.96 yuan a franc from July to September and 8.57 from October to December, at 4.30 francs to the dollar (derived). Earlier months aren’t known. ${cited(CRB_1943, CRB_FRANC)}`
		],
		[
			1943,
			// The quarters at their middles; the ends of the year lie between them and the dates on either side.
			along([
				[0, mean([8.5733, 8.894]) * FRANCS],
				[1.5, 8.894 * FRANCS],
				[4.5, 21.73 * FRANCS],
				[7.5, 100],
				[12, 100 + (433 - 100) * (4.5 / 6)]
			]),
			'D',
			`In Shanghai: about 38 at the start of the year and 93 in spring, by the Swiss franc at 4.30 to the dollar; 100 unofficially in August, and 433 the next February. The year’s average along straight lines between them (derived). ${cited(CRB_1943, CRB_FRANC, CRB_1944)}`
		],
		[
			1944,
			(433 * mean(SHANGHAI_GOLD_1944)) / SHANGHAI_GOLD_1944[1]!,
			'D',
			`On Shanghai’s free market: 433 in February, moved to the year’s average by the price of gold there, which rose eightfold from January to December (derived). The official rate was 23.43. ${cited(CRB_1944)} Gold: ${GOLD_BOOK}.`
		],
		[
			1945,
			(mean(SHANGHAI_GOLD_1945) / BAR) * (93_000 / 4_700_000),
			'E',
			`By the average price of gold in Shanghai, January to September, with gold at the 50 dollars an ounce it fetched there on 8 September (derived). A dollar cost 93,000 yuan that day, 40,000 about 20 August and 300,000 at its peak earlier that month, so this is an order of magnitude only. ${cited(CRB_1945)} Gold: ${GOLD_BOOK}.`
		]
	] as const
).map(([year, ratio, tier, note]) => ({
	id: 'X-CNN',
	to: 'USD',
	year,
	ratio,
	tier,
	source: 'frus-china-1944',
	note
}));

// ── Germany before the currency reform: Reichsmarks on the black market ───────
// Reinhart and Rogoff's workbook, sheet "black", column GERMANY. It counts in tens of Reichsmarks: its
// "official" rate is 1.0 until the reform, where the Allies' was 10 marks. Read as marks, the figures are
// ten times too small, which is why the sources seemed to disagree tenfold (R-014). The US survey of
// Bavaria, 242 marks on 1 July 1947, and 13.99 new marks on 30 June 1948, confirms the unit.
const MARKS: Record<number, number[]> = {
	1946: [33, 32, 27.5, 29, 24.5, 21, 19, 20, 21, 20, 18.5, 17.5],
	1947: [18, 20, 22.5, 20, 19, 20, 20, 21, 20, 22, 22.5, 23.5],
	1948: [21.5, 20, 22.5, 23.5, 22.5] // to May; the Deutsche Mark came on 20 June
};
const BAVARIA = read(
	'Bignon, V. (2009). Cigarette Money and Black Market Prices around the 1948 German Miracle. EconomiX working paper 2009-02, table 1, pp. 12 and 18',
	'https://hal.science/hal-04140893/document',
	['All prices are denominated in Reichsmark in 1947 and in Deutsche Mark in 1948', '242,23']
);
const MARK_1945 = read(
	'Ziemke, E. F. (1975). The U.S. Army in the Occupation of Germany, 1944–1946. Washington: Center of Military History, p. 336',
	'https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/wwii/occ-gy/ch18.htm',
	'after the surrender, the value of the Reichsmark on the black market had dropped to 200 to the dollar'
);
const REICHSMARK: CrossRate[] = Object.entries(MARKS).map(([y, tens]) => ({
	id: 'X-DER',
	to: 'USD',
	year: Number(y),
	ratio: mean(tens) * 10,
	tier: 'D',
	source: 'reinhart-parallel',
	note: `The black market’s rate, the average of monthly figures${y === '1948' ? ', January to May' : ''}. The workbook counts in tens of Reichsmarks (derived: its official rate is 1, where the Allies’ was 10 marks, a rate for soldiers’ pay). A US survey found an average of 242 marks across 66 Bavarian districts on 1 July 1947, from 40 to 600. ${cited(BAVARIA)}`
}));

// ── Japan 1943–45: an estimate from black-market food prices ──────────────────
// The user's decision of 2026-12-28, at tier E. Table 4 of the study (1934 = 1): rice, sweet potatoes,
// potatoes, eggs and sugar. Months are counted from January 1943, each period at its middle.
const YEN_FOODS: [month: number, index: (number | null)[]][] = [
	[10.5, [13.994, 4.725, 9.341, 10.001, 32.953]],
	[13.5, [14.919, 5.743, 11.341, 16.098, 58.445]],
	[19.5, [36.915, 10.527, 25.931, 31.617, 191.348]],
	[29.5, [123.053, null, 64.292, 88.385, 744.784]], // June 1945 only; no sweet potatoes
	[32.5, [163.394, 56.871, 68.874, 96.727, 1297.489]],
	[37.5, [221.132, 136.124, 282.195, 200.682, 1221.883]]
];
/** Yen to the dollar on the black market in March 1946, the workbook's first figure; it has none for February. */
const YEN_MARCH_1946 = 160;
/** A value at `month` on the straight line of logs between the known ones. */
const logLine = (known: [number, number][], month: number) => {
	const i = Math.max(
		1,
		known.findIndex(([m]) => m >= month)
	);
	const [[a, x], [b, y]] = [known[i - 1]!, known[i]!];
	return Math.exp(Math.log(x) + ((month - a) / (b - a)) * Math.log(y / x));
};
const YEN_FOOD_LINES = [0, 1, 2, 3, 4].map((food) =>
	YEN_FOODS.flatMap(([m, v]): [number, number][] => (v[food] === null ? [] : [[m, v[food]!]]))
);
/** The five foods' prices over February 1946's, their geometric mean, times the dollar of March 1946. */
const yenAt = (month: number) =>
	YEN_MARCH_1946 *
	Math.exp(mean(YEN_FOOD_LINES.map((line) => Math.log(logLine(line, month) / line.at(-1)![1]))));
const yenYear = (first: number) =>
	mean(Array.from({ length: 12 }, (_, i) => yenAt(first + i + 0.5)));
const YEN_PRICES = read(
	'Shizume, M. (2018). Black Market Prices during World War II in Japan: An Estimate Using the Hedonic Approach. IMES Discussion Paper 2018-E-17, Bank of Japan, table 4, p. 18, and pp. 9–11',
	'https://www.imes.boj.or.jp/research/papers/english/18-E-17.pdf',
	'Rice was traded in the black market in the fourth quarter of 1943 at a price 14.0 times that in 1934'
);
const YEN_875 = read(
	'Reinhart, C. M. (2002). A Modern History of Exchange Rate Arrangements: The Country Histories, 1946–2001, p. 70',
	'https://mpra.ub.uni-muenchen.de/13191/1/MPRA_paper_13191.pdf',
	'875 to the dollar on February 1946'
);
/** Applied after the pegs, so that money tied to the yen by decree doesn't take them. */
export const R174_YEN: CrossRate[] = (
	[
		[1943, yenAt(10.5), 'It stands for the end of the year: the prices begin in October.'],
		[1944, yenYear(12), 'The average of the year’s months.'],
		[
			1945,
			yenYear(24),
			'The average of the year’s months, from about 35 yen in January to 123 in December.'
		]
	] as const
).map(([year, ratio, how]) => ({
	id: 'JPY',
	to: 'USD',
	year,
	ratio,
	tier: 'E',
	source: 'imes-2018-e-17',
	note: `An estimate from prices, not a rate anyone dealt at: practically nobody could change yen into dollars. It takes the black market’s 160 yen to the dollar in March 1946 back by the black-market prices of rice, sweet potatoes, potatoes, eggs and sugar (derived). ${how} It could be several times too low: one source has 875 yen in February 1946. ${cited(YEN_PRICES, YEN_875)}`
}));

// ── Market or trading rates in place of an official one hardly anyone could use ─
const TIME_1945 = read(
	'“France: Bonus”, Time, 3 September 1945',
	'https://content.time.com/time/magazine/article/0,9171,855227,00.html',
	'the official rate of 50 francs to the dollar, v. the black-bourse rate of 130 to 250 francs'
);
const CAFFERY_1947 = FRUS(
	'1947, vol. III',
	'frus1947v03/d461',
	'document 461',
	'Paris, 19 June 1947',
	['The franc on the black market has fallen in the past week from 225 to 268 per dollar']
);
const SOUTHARD = read(
	'Southard, F. A. (1946). Some European Currency and Exchange Experiences: 1943–1946. Essays in International Finance 7, Princeton University, p. 4',
	'https://ies.princeton.edu/pdf/E7.pdf',
	'The Rome black-market quotations in May and June, 1945'
);
const GATT_RUPIAH = read(
	'General Agreement on Tariffs and Trade, W.7/16, 11 October 1952 (Indonesia)',
	'https://www.wto.org/gatt_docs/English/SULPDF/91850240.pdf',
	'is actually the same as the former official rate of Rupiah 3.80 per US Dollar, plus the price of the then existing foreign exchange certificate'
);
const HANSARD_RUPIAH = read(
	'Hansard, HC Deb 22 February 1951, written answers, “Indonesia (Exchange Rate)”',
	'https://api.parliament.uk/historic-hansard/written-answers/1951/feb/22/indonesia-exchange-rate',
	'The effective rate of exchange with sterling is therefore about 32 rupiahs to the pound'
);
const DINAR_1947 = FRUS(
	'1947, vol. IV',
	'frus1947v04/d568',
	'document 568',
	'Belgrade, 22 July 1947, point 4',
	['Yugoslav dinars can be purchased outside of the country at a fifth the official rate']
);
const DINAR_TRADE = read(
	'Stojanović, B. (2008). Exchange Rate Regimes of the Dinar 1945–1990. Workshops: Proceedings of OeNB Workshops 13, Oesterreichische Nationalbank, p. 203, table 2, from F. Martinović (1973)',
	'https://web.archive.org/web/20251108220411/https://www.oenb.at/dam/jcr:dceeca43-b473-407e-8586-d81a3ae554cd/stojanovic_tcm16-80905.pdf',
	[
		'calculated at official exchange rate, were covered from EFTF',
		'The yearly average effective export and import rates for the period 1946–1951 are shown in table 2'
	]
);
/** Dinars per dollar that the state's trade worked out at: exports and imports, each year's average. */
const DINAR_EFFECTIVE: [year: number, exports: number, imports: number][] = [
	[1946, 299, 302],
	[1947, 320, 310],
	[1948, 318, 340],
	[1949, 328, 318],
	[1950, 354, 329],
	[1951, 354, 326]
];
const DINAR_MARKET = read(
	'Stojanović, B. (2008). Exchange Rate Regimes of the Dinar 1945–1990. Workshops: Proceedings of OeNB Workshops 13, Oesterreichische Nationalbank, p. 206',
	'https://web.archive.org/web/20251108220411/https://www.oenb.at/dam/jcr:dceeca43-b473-407e-8586-d81a3ae554cd/stojanovic_tcm16-80905.pdf',
	[
		'the average free floating rate was around 600 dinars per U.S. dollar',
		'When the free floating rate at the end of 1953 reached 2,000 dinars per U.S. dollar'
	]
);
const DINAR_COEFFICIENTS = read(
	'Stojanović, B. (2008). Exchange Rate Regimes of the Dinar 1945–1990. Workshops: Proceedings of OeNB Workshops 13, Oesterreichische Nationalbank, p. 205, table 3',
	'https://web.archive.org/web/20251108220411/https://www.oenb.at/dam/jcr:dceeca43-b473-407e-8586-d81a3ae554cd/stojanovic_tcm16-80905.pdf',
	[
		'The official rate of 300 dinars per U.S. dollar was corrected with introduced export and import coefficients',
		'Annual Average Effective Export and Import Exchange Rates 1952–1958 (in dinars per U.S. dollar)'
	]
);
const DINAR_SETTLEMENT = read(
	'Banka Slovenije, Zgodovina deviznih tečajev 1945–1998, §5',
	'https://www.bsi.si/sl/statistika/devizni-tecaji/zgodovina-deviznih-tecajev-1945-1998',
	'672'
);
// ── Three African currencies at the black market's rate ────────────────────────
// The user's decision of 2026-12-31: the official rate was closed to most people
// (docs/research/investigations/R-174-missing-rates/OFFICIAL-RATES.md). Yearly averages of the monthly figures.
const GHANA_LICENCES = book(
	'imf-areaer-1982',
	190,
	'For cases not requiring the provision of official foreign exchange, there is a special license by which specific goods could be imported in commercial quantities.'
);
const GHANA_COCOA = book(
	'kiguel-oconnell-1995',
	18,
	'the smuggling that diverted the majority of the cocoa crop to neighboring'
);
/** Monaco's prices are France's (build-history.ts). */
export const MONACO_INDICES = book(
	'imsee-mc-2026',
	250,
	'Principaux indices français utilisés en Principauté'
);
export const MONACO_GDP = book(
	'imsee-gdp-2025',
	13,
	'The price index used for these calculations is that for France published by INSEE.'
);
/** Parity of minimum wages with the French region next to Monaco, first ordered in 1945. */
export const MONACO_WAGES = book('mc-projet-loi-777', 1, [
	'L’un des points essentiels de ce dispositif légal tient au principe de la parité, entre Monaco et la région économique voisine, des montants minima des salaires, primes et indemnités de toute nature.',
	'Enoncé pour la première fois par un arrêté ministériel en date du 10 juillet 1945'
]);
export const BERMUDA_NO_INDEX = book(
	'bermuda-1959-60',
	8,
	'There had been no index of price changes since the war and post-war years'
);
const BERMUDA_INDEX = book('bm-cpi-2016', 6, [
	'The CPI was discontinued in Bermuda at the end of World War II but re-introduced in 1961.'
]);
/** The wartime index, June 1939 = 100: 158.39 in December 1945, 187.06 in 1946 and 197.1 in 1947. */
export const BERMUDA_1946 = book(
	'bermuda-1946',
	5,
	'187.06 as compared with 158.39 in December, 1945'
);
export const BERMUDA_1947 = book(
	'bermuda-1947',
	4,
	'187.06 in December, 1946, the figures being based on 100 in June, 1939.'
);
/** 1946 and 1947 are each the mean of the Decembers either side (derived). */
export const BERMUDA_WARTIME: Record<number, number> = {
	1939: 100,
	1946: (158.39 + 187.06) / 2,
	1947: (187.06 + 197.1) / 2
};
/** Importing with one's own dollars: the licence for it, 1974–80. */
const GHANA_OWN_DOLLARS = book(
	'jebuni-oduro-tutu-1994',
	11,
	'They were completely withdrawn in 1978 but re-introduced in 1980 as the Special Licence.'
);
/** Table 11, p. 89: 5.22, 7.36, 11.51 and 24.45% of official GDP in 1977–80. */
const GHANA_PARALLEL = book('may-1985', 90, 'steadily to 32.4 percent of official GDP in 1982.');
const GHANA_CHITS = book(
	'stryker-1990',
	107,
	'provided access to foreign exchange, import licenses,'
);
/** Stryker (1990), table 2-3, p. 288: the rates that would have kept pace with prices since 1958, lowest and highest. */
const CEDI_PARITY: Record<number, string> = {
	1977: '2.37 to 6.40',
	1978: '3.35 to 8.75',
	1979: '4.64 to 11.78',
	1980: '5.96 to 14.85'
};
/**
 * Table 3 there gives each year's change in the World Currency Yearbook's black-market average: 1978–84,
 * −2.71, 73.85, 7.33, 57.18, 134.92 and 24.18%. Ours agree to a tenth of a point, 1980's only once its
 * February is read as 16.67: the workbook's 6.67, between 14.29 and 16.67, has lost a digit.
 */
const GHANA_1983_CHECK = book(
	'pinto-1985',
	13,
	'The official rate for 1983 reflects export premia/import surcharges.'
);
const GHANA_1983 = book('imf-areaer-1984', 212, [
	'The second implicit rate of',
	'was applied to all other payments and receipts.'
]);
const GHANA_1983_MEAN = book('imf-areaer-1984', 15, [
	'of the implicit average exchange rate of',
	'that was in effect since April 22.'
]);
/**
 * Ghana, 1983: the black market to April, in Reinhart and Rogoff's workbook; then the legal rates, which
 * covered every payment from 21 April. October is weighed by days (9 at 24.692, 22 at 30).
 */
export const CEDI_1983 = {
	black: [85, 75, 70, 60],
	legal: [24.692, 24.692, 24.692, 24.692, 24.692, (9 * 24.692 + 22 * 30) / 31, 30, 30]
};
const GUINEA_1983 = book(
	'imf-areaer-1984',
	225,
	'Application of the official exchange rate is limited for the time being to exchange transactions effected through the official channel; all other exchange transactions are effected through a free parallel market.'
);
const GUINEA_1984 = book(
	'imf-areaer-1985',
	235,
	'all other exchange transactions are effected through a tolerated but strictly illegal parallel market.'
);
const GUINEA_1985 = book('imf-areaer-1986', 258, [
	'Only foreign exchange transactions of the public sector and the mining companies take place at the official exchange rate.',
	'The exchange rate in the second market is GS 36 per F 1'
]);
const UGANDA_1979 = book(
	'wb-uganda-1979',
	11,
	'the black market is at the same time far from being peripheral -- a large proportion of transactions clearly do take place at these rates.'
);
const UGANDA_1989 = read(
	'Morris, S. (1989). Macroeconomic Features of the Uganda Economy and Some Policy Implications, part one. Uganda, Ministry of Planning and Economic Development, Discussion Paper 1 (pages of the PDF), p. 6',
	'https://economics.mit.edu/sites/default/files/inline-files/Discussion%20Paper%201.pdf',
	[
		'Foreign exchange is rationed at the official exchange rate, and only negligible amounts are available for allocation to the private sector',
		'a large proportion of traded goods in the country are imported with foreign exchange bought at parallel market prices'
	]
);
const UGANDA_1987 = book(
	'wb-uganda-1987',
	14,
	'except for the price of petroleum products, prices of other imported goods were effectively set at the parallel market rate of exchange'
);
const BLACK_MARKET = 'The black market’s rate, the average of monthly figures.';
const AFRICA: CrossRate[] = (
	[
		...(
			[
				[1977, 9.201, '1.15'],
				[1978, 8.955, '1.15 until June, then 2.75 from late August'],
				[1979, 15.563, '2.75'],
				[1980, 16.701, '2.75'],
				[1981, 26.25, '2.75'],
				[1982, 61.667, '2.75']
			] as const
		).map(([year, rate, official]) => [
			'GHC',
			year,
			rate,
			`${year === 1979 ? 'The black market’s rate, the average of the six months known.' : BLACK_MARKET} The official one was ${official}, for licensed imports and for cocoa sold to the state. ${
				year < 1981
					? `A licence to import with one’s own dollars was ${year === 1977 ? 'restricted this year' : year === 1980 ? 'back this year' : 'withdrawn in 1978, until 1980'}.${year === 1980 ? ' February’s figure is corrected from 6.67 to 16.67, which a World Bank paper’s yearly changes bear out.' : ''} The official rate still paid for much of the recorded imports, but favour decided who got it. A rate that kept pace with prices would have been ${CEDI_PARITY[year]} (Stryker 1990, p. 288), nearer to this one. ${cited(GHANA_OWN_DOLLARS, GHANA_CHITS)}`
					: `Other goods came in without official dollars, and much of the cocoa was smuggled out. ${cited(GHANA_LICENCES, GHANA_COCOA)}`
			}`
		]),
		[
			'GHC',
			1983,
			mean([...CEDI_1983.black, ...CEDI_1983.legal]),
			`The average of the months: the black market’s rate to April, then the legal ones (derived). Until 21 April the official rate was 2.75, for licensed imports and for cocoa sold to the state. From then every legal payment went at 23.375 or 29.975, 24.692 on average, and from 10 October at 30. The black market still asked 55 to 97, and 76.58 on average over the whole year. ${cited(GHANA_1983, GHANA_1983_MEAN)}`
		],
		...(
			[
				[1981, 73.079, '20.9'],
				[1982, 98.333, '22.4'],
				[1983, 128.083, '23.1'],
				[1984, 283.417, '24.1'],
				[1985, 310.667, '24.3']
			] as const
		).map(([year, rate, official]) => [
			'GNS',
			year,
			rate,
			`${BLACK_MARKET} The official one was ${official}, for the state and the mines. ${
				year < 1983
					? `Others are known to have used the parallel market in 1983; that they already did is inferred. ${cited(GUINEA_1983)}`
					: year === 1983
						? cited(GUINEA_1983)
						: year === 1984
							? cited(GUINEA_1984)
							: `A second legal rate, from October, came to about 290 (derived, through the French franc). ${cited(GUINEA_1985)}`
			}`
		]),
		...(
			[
				[1975, 53.333, '7.42'],
				[1976, 72.583, '8.27'],
				[1977, 51.9, '8.26'],
				[1978, 78.583, '7.74'],
				[1979, 68.083, '7.48'],
				[1980, 75.667, '7.42']
			] as const
		).map(([year, rate, official]) => [
			'UGS',
			year,
			rate,
			`${BLACK_MARKET} The official one was ${official}, at which coffee, most of the exports, was paid for. ${
				year < 1979 ? 'The World Bank’s account is of 1979; that it held earlier is inferred. ' : ''
			}${cited(UGANDA_1979)}`
		]),
		// The workbook's months, in new shillings (100 old ones), joined on 15 May 1987.
		...(
			[
				[
					'UGS',
					1986,
					4583.333,
					'It rose from 1,800 in January to 10,500 in December. The official one was 1,400'
				],
				['UGS', 1987, 17479.167, 'The official one was 1,400, and 6,000 from 15 May'],
				[
					'UGX',
					1987,
					174.792,
					'It rose from 110 in January to 290 in December. The official one was 14, and 60 from 15 May'
				],
				['UGX', 1988, 470.833, 'The official one was 60, and 150 from July'],
				['UGX', 1989, 598.583, 'The official one rose from 165 to 370']
			] as const
		).map(([id, year, rate, official]) => [
			id,
			year,
			rate,
			`${BLACK_MARKET} ${official}: it paid for the government’s imports, petrol and debts, and little was left for anyone else. ${cited(UGANDA_1989, ...(year < 1988 ? [UGANDA_1987] : []))}`
		])
	] as [CurrencyId, number, number, string][]
).map(([id, year, ratio, note]) => ({
	id,
	to: 'USD',
	year,
	ratio,
	tier: 'D',
	source: 'reinhart-parallel',
	note
}));

const REPLACED: CrossRate[] = (
	[
		[
			'X-FRR',
			1945,
			mean([130, 250]),
			'D',
			'time-1945-franc',
			`The middle of the range on the Paris black market about August 1945, 130 to 250 francs (derived). The official rate was 50 until 26 December, then 119. ${cited(TIME_1945)}`
		],
		[
			'X-FRR',
			1946,
			311.667,
			'D',
			'reinhart-parallel',
			'The black market’s rate, the average of monthly figures. The official one was 119 francs to the dollar.'
		],
		[
			'X-FRR',
			1947,
			260,
			'D',
			'reinhart-parallel',
			`The black market’s rate, the average of monthly figures. The official one was 119 francs to the dollar. The US ambassador reported 225 to 268 in June. ${cited(CAFFERY_1947)}`
		],
		[
			'ITL',
			1945,
			mean([305, 267, 305, 307]),
			'D',
			'southard-1946',
			`Rome’s black market: 305, 267, 305 and 307 lire for a dollar note on four days from 28 April to 30 June, averaged (derived). Dollars with a yellow seal, the Allied forces’ own, fetched 100 to 270. The official rate was 100. ${cited(SOUTHARD)}`
		],
		[
			'X-IDP',
			1950,
			(3.8 * 61 + 11.4 * 304) / 365,
			'C',
			'gatt-w7-16',
			`What a buyer of dollars paid: 3.80 rupiah until March, then 11.40 with the exchange certificate that went with every purchase, weighted by days (derived). Exporters received about 7.60. On the black market a dollar cost about 24.50 (Reinhart and Rogoff). ${cited(GATT_RUPIAH)}`
		],
		[
			'X-IDP',
			1951,
			11.4,
			'C',
			'gatt-w7-16',
			`What a buyer of dollars paid: the official 3.80 rupiah and 7.60 for the exchange certificate that went with every purchase. Exporters received about 7.60. On the black market a dollar cost about 16 (Reinhart and Rogoff). ${cited(GATT_RUPIAH, HANSARD_RUPIAH)}`
		],
		[
			'X-IDP',
			1952,
			11.4,
			'C',
			'gatt-w7-16',
			`The official rate from 4 February, and what a buyer of dollars already paid before it, with the exchange certificate. On the black market a dollar cost about 20 (Reinhart and Rogoff). ${cited(GATT_RUPIAH)}`
		]
	] as const
).map(([id, year, ratio, tier, source, note]) => ({
	id,
	to: 'USD',
	year,
	ratio,
	tier,
	source,
	note
}));
// ── A second legal rate, used for most private dealings ───────────────────────
// Five countries (R-174, the user's request of 2026-12-31), again with the evidence in OFFICIAL-RATES.md.
const CIA_EGYPT = factbook(
	1991,
	'Egypt',
	'1991), 2.7072 (1990), 2.5171 (1989), 2.2233 (1988), 1.5183 (1987), 1.3503 (1986), 1.3010 (1985)'
);
const EGYPT_1985 = book(
	'imf-areaer-1986',
	208,
	'A premium exchange rate is used for all other transactions through the commercial banks'
);
const EGYPT_1986 = book(
	'imf-areaer-1987',
	193,
	'A bank exchange rate is used for transactions that take place through the commercial banks.'
);
const EGYPT_1988 = book(
	'imf-areaer-1989',
	144,
	'On May 11, 1987, about 40 percent of the transactions that were effected through this pool were transferred to the new bank market'
);
const EGYPT_1989 = book(
	'imf-areaer-1990',
	140,
	'the Government began a process of unifying the central bank pool rate with the commercial bank rate'
);
const AFEM = read(
	'Central Bank of Nigeria (2010). Statistical Bulletin 2009, table D.3.2, Monthly Average (AFEM/DAS) Exchange Rates of the Naira',
	'https://www.cbn.gov.ng/out/2010/publications/statisticalbulletins/2009/PartD/TableD.3.2.xls',
	'Autonomous Foreign Exchange Market (AFEM) commenced in 1995'
);
const NIGERIA_1996 = book(
	'imf-areaer-1997',
	633,
	'a market-determined exchange rate in the Autonomous Foreign Exchange Market (AFEM), at which all other transactions take place.'
);
const NIGERIA_1995 = book(
	'imf-areaer-1996',
	358,
	'it is applied to official government transactions. All other transactions take place at market-determined exchange rates'
);
const TREASURY_BASIS = book(
	'us-treasury-rates-1985',
	3,
	'This quarterly report reflects exchange rates at which the U.S. Government can acquire foreign currencies for official expenditures'
);
const GUATEMALA_1985 = book(
	'imf-areaer-1986',
	255,
	'All other transactions take place in the banking market at a fluctuating rate.'
);
const SALVADOR_1985 = book(
	'imf-areaer-1986',
	214,
	'100 percent of imports of most intermediate goods must be settled at the parallel rate.'
);
const BANGUAT = read(
	'Banco de Guatemala. Tipo de cambio, años 1980–2025, quetzales por US dólares',
	'https://banguat.gob.gt/sites/default/files/banguat/pim/pim02.htm',
	'1986 2.84728 2.87254'
);
const HAITI_1990 = book('imf-areaer-1991', 208, [
	'A different rate, established freely in a parallel market',
	'is used for all other transactions. In December 1990, the average selling rate in this market was G 7.7 per US$1.'
]);
const HAITI_1991 = book(
	'imf-areaer-1992',
	204,
	'all transactions began to be conducted at exchange rates determined by demand and supply conditions in the exchange market.'
);
const EGYPT_FOR =
	'for oil, cotton, rice, Suez Canal dues, basic food and other listed dealings of the state';
/** The Treasury's rates for January to December 1985; the September list lacks the page with October's. */
const QUETZAL_1985 = [
	...[1.57, 1.57, 1.57, 1.87, 2.67, 2.67, 2.67, 3.01, 3.32],
	...[3.32 - 0.92 / 3, 3.32 - (0.92 * 2) / 3, 2.4]
];
const LEGAL: CrossRate[] = (
	[
		...(
			[
				[1985, 1.301, '0.70', EGYPT_1985],
				[1986, 1.3503, '0.70', EGYPT_1986],
				[1987, 1.5183, '0.70', EGYPT_1988],
				[1988, 2.2233, '0.70', EGYPT_1988],
				[1989, 2.5171, '0.70, then 1.10 from 15 August', EGYPT_1989],
				[1990, 2.7072, '1.10, then 2.00 from July', EGYPT_1989]
			] as const
		).map(([year, rate, official, cite]) => [
			'EGP',
			year,
			rate,
			'C',
			'cia-factbook-1991',
			`The commercial banks’ rate, for tourists, money sent home and most private trade. The central bank’s was ${official}, ${EGYPT_FOR}. ${cited(CIA_EGYPT, cite)}`
		]),
		...(
			[
				[1995, 81.0228, NIGERIA_1995],
				[1996, 81.2528, NIGERIA_1996],
				[1997, 81.6494, NIGERIA_1996],
				[1998, 83.8072, NIGERIA_1996]
			] as const
		).map(([year, rate, cite]) => [
			'NGN',
			year,
			rate,
			'C',
			'cbn-afem',
			`The average on the Autonomous Foreign Exchange Market, where all but the government’s dealings took place. The official rate was 21.89. ${cited(AFEM, cite)}`
		]),
		[
			'GTQ',
			1985,
			mean(QUETZAL_1985),
			'D',
			'us-treasury-rates',
			`About what banks charged, from the rates US agencies paid: 1.57 quetzales in February, 3.32 in September and 2.40 in December, averaged with October and November estimated (derived). The official rate was 1, for most exports, essential imports and public debt. ${cited(TREASURY_BASIS, GUATEMALA_1985)}`
		],
		[
			'GTQ',
			1986,
			mean([2.84728, 2.87254]),
			'C',
			'banguat-tc',
			`The banking market’s rate, the middle of the year’s buying and selling averages (derived). The official rate was 1, joined in June by one of 2.50 for most trade. ${cited(BANGUAT)}`
		],
		[
			'SVC',
			1985,
			mean([4, 4.05, 4.5, 4.85]),
			'D',
			'us-treasury-rates',
			`The parallel market run by the banks, from the rates US agencies paid: 4.00 colones in March, 4.05 in June, 4.50 in July and 4.85 in December, averaged (derived). The official rate was 2.50, for goods put first. ${cited(TREASURY_BASIS, SALVADOR_1985)}`
		],
		[
			'HTG',
			1990,
			mean([7.26, 7.41, 7.54, 8.26]),
			'D',
			'us-treasury-rates',
			`The legal parallel market’s rate, from the four quarterly rates US agencies paid, 7.26 to 8.26 gourdes, averaged (derived). The official rate was 5, for state dealings, fuel and 40% of most export earnings. ${cited(HAITI_1990)}`
		],
		[
			'HTG',
			1991,
			mean([7.83, 7.79, 7.44, 8.58]),
			'D',
			'us-treasury-rates',
			`The market’s rate, from the four quarterly rates US agencies paid, 7.44 to 8.58 gourdes, averaged (derived). The official rate of 5 was given up on 16 September. ${cited(HAITI_1991)}`
		]
	] as [CurrencyId, number, number, Tier, string, string][]
).map(([id, year, ratio, tier, source, note]) => ({
	id,
	to: 'USD',
	year,
	ratio,
	tier,
	source,
	note
}));

/** These replace an official rate that another source gives; the year's note says what that was. */
// ── Bolivia 1950–56 and Korea 1946–55 (the user's request of 2026-12-31) ───────
/** Shares of imports paid at 60, 100, 130 and 190 bolivianos to the dollar. */
const BOLIVIA_IMPORTS = book('bcb-historia-monetaria-t2', 153, [
	'ASIGNACIÓN DE TIPOS DE CAMBIO DIFERENCIADOS PARA LAS IMPORTACIONES, 1950-1952'
]);
const BOLIVIA_FREE = read(
	'Martner, G. (1962). “Un análisis estructural de la inflación en Bolivia”, El Trimestre Económico 29 (116), p. 611, quoting CEPAL (1958)',
	'https://www.eltrimestreeconomico.com.mx/index.php/te/article/view/2920',
	'El mercado libre se proveía de las divisas provenientes del turismo, de las importaciones de capitales y de una parte del producto de las exportaciones, y servía para atender las necesidades de los importadores de artículos no esenciales, de viajeros'
);
/** The free market by the month: Martner (1962), table 9, p. 612, from the Banco Central de Bolivia. */
export const BOLIVIANO_MONTHS: Record<number, number[]> = {
	1953: [400, 375, 410, 520, 650, 550, 575, 625, 600, 650, 675, 950],
	1954: [1120, 1450, 1400, 1450, 1525, 1500, 1450, 1500, 1475, 1465, 1810, 1820],
	1955: [2054, 2109, 2500, 2688, 2554, 2764, 2898, 3083, 3470, 3876, 4000, 4018],
	1956: [4513, 4781, 5670, 5707, 6330, 6765, 8310, 8703, 10633, 11604, 12100, 7760]
};
const KOREA_OFFICIAL = book(
	'yoo-2008',
	7,
	'The exchange rate applied mostly to settlements of military government liabilities against the private sector and other minor transactions.'
);
const KOREA_WAR = book(
	'yoo-2008',
	8,
	'the exchange rate was kept low and devaluation was delayed as long as possible'
);
const KOREA_BIDS = doc(
	'irwin-korea-2025',
	'The bidding rate in 1954 was 460-690 won per dollar when the official rate was 180'
);
const BOLIVIA_KOREA: CrossRate[] = (
	[
		...(
			[
				[1950, [49, 51, 0, 0]],
				[1951, [58, 42, 0, 0]],
				[1952, [45, 48, 5, 2]]
			] as const
		).map(([year, [a, b, c, d]]) => [
			'BOL',
			year,
			(a * 60 + b * 100 + c * 130 + d * 190) / 100,
			'C',
			'bcb-historia-monetaria',
			`What importers paid on average: ${a}% of imports at 60 bolivianos, ${b}% at 100${c ? `, ${c}% at 130 and ${d}% at 190` : ''} (derived). On the free market a dollar cost about ${{ 1950: 131, 1951: 190, 1952: 227 }[year]}. ${cited(BOLIVIA_IMPORTS)}`
		]),
		...Object.entries(BOLIVIANO_MONTHS).map(([y, months]) => [
			'BOL',
			Number(y),
			mean(months),
			'C',
			'martner-1962',
			`The legal free market’s rate, the average of the central bank’s monthly figures (derived). The official rate was ${{ 1953: '60, then 190 from 14 May', 1954: '190', 1955: '190', 1956: '190 until December' }[Number(y)]}, for minerals sold by the state’s mines and for essential imports. ${cited(BOLIVIA_FREE)}`
		]),
		...(
			[
				[1946, 120, '15', KOREA_OFFICIAL],
				[1947, 380, '15, then 50 from July', KOREA_OFFICIAL],
				[1948, 1100, '50, then 440 to 450 from October', KOREA_OFFICIAL],
				[1949, 3250, '450, then 900 from June', KOREA_OFFICIAL],
				[1950, 5100, '900 to 2,500', KOREA_WAR],
				[1951, 7500, '2,500, then 6,000 from November', KOREA_WAR],
				[1952, 10500, '6,000', KOREA_WAR],
				[1953, 27500, '6,000, then 18,000 from December', KOREA_WAR]
			] as const
		).map(([year, rate, official, cite]) => [
			'KRO',
			year,
			rate,
			'D',
			'reinhart-parallel',
			`The black market’s rate, one figure for the whole year. The official rate was ${official}, ${year < 1950 ? 'hardly used in private trade' : 'used during the war above all to repay won lent to the UN’s forces'}. ${cited(cite)}`
		]),
		[
			'KRH',
			1953,
			275,
			'D',
			'reinhart-parallel',
			`The black market’s rate, one figure for the whole year; dollar notes fetched 264 in August and 387 in December. The official rate was 60, then 180 from December, used above all to repay won lent to the UN’s forces. ${cited(KOREA_WAR)}`
		],
		[
			'KRH',
			1954,
			mean([460, 690]),
			'D',
			'irwin-korea-2025',
			`The middle of what importers bid for dollars, 460 to 690 hwan (derived). Dollar notes fetched 387 in December 1953 and 711 a year later. The official rate was 180. ${cited(KOREA_BIDS)}`
		],
		[
			'KRH',
			1955,
			mean([780, 800, 770, 740, 725, 780, 740, 790, 770, 735, 820, 910]),
			'D',
			'reinhart-parallel',
			`The black market’s rate, the average of monthly figures; dollar notes fetched 748 to 802 from January to August (Yoo 2008, p. 9). The official rate was 180, then 500 from 15 August. ${cited(KOREA_WAR)}`
		]
	] as [CurrencyId, number, number, Tier, string, string][]
).map(([id, year, ratio, tier, source, note]) => ({
	id,
	to: 'USD',
	year,
	ratio,
	source,
	tier,
	note
}));

// ── Chile, Bolivia and Suriname: rates people paid, in place of an official one few could use ──
const CHILE_METHOD = book(
	'wagner-diaz-2008',
	38,
	'Se busca identificar lo que efectivamente pagaron los importadores'
);
const CHILE_TABLE = book('wagner-diaz-2008', 89, 'TIPO DE CAMBIO DE ESTE INFORME');
const BOLIVIA_DUAL = book(
	'imf-areaer-1983',
	108,
	'the commercial banks and exchange houses were authorized to operate in the free market'
);
const BOLIVIA_BLACK = book(
	'morales-sachs-1990',
	231,
	'who progressively turned to the black market in order to pay for their imports'
);
const SURINAME_FREE = book(
	'imf-areaer-1994',
	478,
	'a free market rate is determined in the official free market in which six commercial banks and five nonbank cambios participate (this rate is applied to all other transactions)'
);
const SURINAME_UNIFIED = book(
	'imf-areaer-1995',
	469,
	'July 11. The multiple exchange rate system was unified'
);
/** Reinhart and Rogoff’s months, pesos bolivianos to the dollar: the free or black market’s, and the official ones around them. */
export const BOLIVIA_PESO = {
	official1982: [24.52, 38.49, 43.15],
	market: [
		...[81, 99, 103, 165, 265, 273, 235, 300, 350],
		...[430, 560, 525, 600, 500, 525, 650, 800, 900, 990, 1150, 2000],
		...[2150, 2200, 3125, 4000, 4000, 4100, 9000, 11100, 16950, 17000, 21052, 24100],
		...[120e3, 150e3, 155e3, 250e3, 300e3, 540e3, 850e3, 1.5e6]
	],
	official1985: [1_044_700, 1_101_900, 1_197_400, 1_526_600]
};
const BOLIVIA_ALL = [
	...BOLIVIA_PESO.official1982,
	...BOLIVIA_PESO.market,
	...BOLIVIA_PESO.official1985
];
/** The same for Suriname, June 1993 to June 1994 on the legal free market. */
export const SURINAME_MONTHS = {
	official1993: [1.785, 1.785, 1.785, 1.785, 1.785],
	free: [50, 58, 64, 78, 80, 82, 85, 90, 92, 135, 155, 150, 145],
	unified1994: [185.6, 188.328, 189.66, 235.63, 369.476, 430]
};
const SURINAME_ALL = [
	...SURINAME_MONTHS.official1993,
	...SURINAME_MONTHS.free,
	...SURINAME_MONTHS.unified1994
];
const CHILE_BOLIVIA_SURINAME: CrossRate[] = (
	[
		...(
			[
				[1945, 37.18, '31'],
				[1946, 38.27, '31'],
				[1947, 36.55, '31'],
				[1948, 39.52, '31'],
				[1949, 40.72, '31'],
				[1950, 55.4, '31'],
				[1951, 63.11, '31'],
				[1952, 71, '31'],
				[1953, 94, '31, then 110'],
				[1954, 137, '110, then 200'],
				[1955, 246, '200, then 300'],
				[1956, 463, undefined],
				[1957, 653, undefined],
				[1958, 808, undefined],
				[1959, 1056, undefined]
			] as const
		).map(([year, rate, official]) => [
			'X-CLS',
			year,
			rate,
			'C',
			'wagner-diaz-2008',
			`What importers paid on average, each of the rates in force weighted by the imports it paid for${year >= 1952 ? ', with the taxes on buying dollars' : ''}.${official ? ` The official rate was ${official}.` : ''} ${cited(CHILE_METHOD, CHILE_TABLE)}`
		]),
		[
			'BOP',
			1982,
			mean(BOLIVIA_ALL.slice(0, 12)),
			'D',
			'reinhart-parallel',
			`The average of the months (derived): the official rate to March, then the market’s, which was legal from 22 March to 7 November. From 22 March the official rate, 44, was only for the state’s own payments. Bolivia’s planning ministry put the gap between the two far lower that year. ${cited(BOLIVIA_DUAL)}`
		],
		...(
			[
				[1983, '200, then 500 from 21 November'],
				[1984, '500 at first and about 8,800 in December']
			] as const
		).map(([year, official]) => [
			'BOP',
			year,
			mean(BOLIVIA_ALL.slice((year - 1982) * 12, (year - 1981) * 12)),
			'D',
			'reinhart-parallel',
			`The black market’s rate, the average of monthly figures. The official one was ${official}, and the central bank had few dollars to sell at it. ${cited(BOLIVIA_BLACK)}`
		]),
		[
			'BOP',
			1985,
			mean(BOLIVIA_ALL.slice(36)),
			'D',
			'reinhart-parallel',
			`The average of the months (derived): the black market’s rate to August, then the official one, which from that month’s reform followed the market. Until then the official rate was at most about 75,000. ${cited(BOLIVIA_BLACK)}`
		],
		[
			'SRG',
			1993,
			mean(SURINAME_ALL.slice(0, 12)),
			'D',
			'reinhart-parallel',
			`The average of the months (derived): the official 1.785 to May, then the legal free market’s rate, 50 in June and 85 in December. The official rate was left for the state’s debts. ${cited(SURINAME_FREE)}`
		],
		[
			'SRG',
			1994,
			mean(SURINAME_ALL.slice(12)),
			'D',
			'reinhart-parallel',
			`The average of the months (derived): the legal free market’s rate to June, then the single rate that replaced all others in July. The World Bank’s average, 222, takes the old official rate as 178.5, a hundred times too high. ${cited(SURINAME_UNIFIED)}`
		]
	] as [CurrencyId, number, number, Tier, string, string][]
).map(([id, year, ratio, tier, source, note]) => ({
	id,
	to: 'USD',
	year,
	ratio,
	source,
	tier,
	note
}));

/**
 * The IMF's Thirteenth Annual Report on Exchange Restrictions (1962), rates at the end of 1961. Read in the
 * user's borrowed copy on archive.org (2027-01-01), so its passages aren't checked again when the data is built.
 */
const IMF_1962 = (page: string, quote: string | string[]): Citation =>
	read(
		`International Monetary Fund (1962). Thirteenth Annual Report on Exchange Restrictions, ${page}`,
		'https://archive.org/details/annualreportonex0000inte',
		quote
	);
const AFGHAN_BUDGET = IMF_1962('pp. 20–22', [
	'All other imports are paid for at free rates.',
	'20.25 (Budget Rate)',
	'A few imports.'
]);
const PESO_EXPORTS = IMF_1962(
	'p. 285',
	'were to be surrendered 25 per cent at the official rate and 75 per cent at the free market rate'
);
const PESO_IMPORTS = IMF_1962(
	'p. 285',
	'had all to be made at the composite rates of P 2.50 and P 2.75 per US$1, respectively, plus the margin fee'
);
/** All of South Vietnam's trade, from 1 January 1962 (curation.ts). */
export const PIASTRE_1962 = IMF_1962('p. 363', [
	'equivalent in each case to five sevenths of the amount transferred',
	'effective rates of VN$59.40 buying, and VN$60.60 selling'
]);
/** Before that, in 1961 (curation.ts). */
export const PIASTRE_1961 = IMF_1962(
	'p. 367',
	'The previous export premium (VN$13.48 per US$1) was abolished'
);
/** Table 63, from Da Afghanistan Bank through the US Embassy in Kabul; read on the page image, which has no text. */
const KABUL_1953 = read(
	'Michel, A. A. (1959). The Kabul, Kunduz, and Helmand Valleys and the National Economy of Afghanistan. Washington: National Academy of Sciences, p. 406',
	'https://archive.org/details/DTIC_AD0225909',
	'Free Market Value of Afghani at Given Dates'
);
const KABUL_OFFICIAL = read(
	KABUL_1953.citation.replace('p. 406', 'p. 404'),
	KABUL_1953.url!,
	'the lowest and hence the most conservative of several official exchange rates'
);
const KABUL_1963 = book(
	'wb-afghanistan-1963',
	39,
	'Government imports are now made at the free market rate'
);
const KABUL_REFORM = book(
	'wb-afghanistan-1969',
	60,
	'which applied to all other transactions except those under bilateral'
);
const KABUL_1976 = book('wb-afghanistan-1976', 2, 'is used only for transactions with the IMF');
const KABUL_1959_67 = book('wb-afghanistan-1967', 111, 'Bazaar Free Market Exchange');
const KABUL_1969_70 = book('wb-afghanistan-1971', 64, '1968/69 74.3 179.3');
const KABUL_1968 = book('wb-afghanistan-1969', 85, 'Rate in the Free Market');
const KABUL_1976_77 = book('wb-afghanistan-1978', 100, 'Free Market and Related Exchange Rates');

/** Afghanis per dollar in the free market, on the dates given. */
const KABUL_DATES: [year: number, rates: number[], when: string][] = [
	[1953, [36.5, 34], '17 January and 17 October'],
	[1954, [37], '16 January'],
	[1955, [43.5], '22 November'],
	[1956, [54.5, 56, 52], '29 February, 15 August and 23 October'],
	[1957, [53, 52], '20 February and 15 October'],
	[1958, [55], '28 February']
];
/**
 * The bazaar's monthly averages from January, each month ending about the 20th. The Afghan year starts on
 * 21 March: 1959/60–1966/67 are the 1967 report's table 15, 1968's months the 1969 report's table 9, 1969 and
 * early 1970 the 1971 report's table 1.10, April 1970 to 1975 the 1976 report's table 3.3, and 1976 the middle
 * rates of the 1978 report's table 3.16. 1967 has only the averages of the two Afghan years it falls in.
 */
export const KABUL_MONTHS: Record<number, number[]> = {
	1959: [51.1, 50.6, 53.9, 46, 44.6, 43.7, 43.2, 43.1, 46.7], // from April
	1960: [49.2, 45.1, 41.9, 43.4, 43.3, 40.1, 38.6, 40, 40.1, 38.2, 38.6, 39.7],
	1961: [43.5, 41.3, 42.5, 43.1, 42.2, 42, 42.3, 42, 41.5, 41.9, 41.8, 45.1],
	1962: [46.6, 45.9, 47.2, 47.7, 51.8, 51.8, 53.6, 53.3, 53.9, 53.1, 54.1, 55.7],
	1963: [55.2, 53.1, 50.2, 50.5, 51.6, 50.6, 50.1, 50, 50, 49.6, 49.6, 50.6],
	1964: [52.2, 55.2, 55.5, 56, 57.2, 59, 61.7, 61.2, 62.2, 63.3, 66.4, 65.8],
	1965: [68.1, 70.5, 72.2, 76.2, 76, 74.1, 73.3, 74.9, 74.3, 74.2, 74.1, 73.9],
	1966: [76.1, 77.1, 79.8, 81.6, 80.9, 78.4, 77.7, 76.2, 75.3, 71.4], // to October
	1967: [...Array<number>(3).fill(76.4), ...Array<number>(9).fill(76.2)],
	1968: [...Array<number>(3).fill(76.2), 79, 79, 76.6, 74.1, 72.6, 71.9, 70, 72.4, 72.4],
	1969: [72.6, 74.7, 75.5, 74.6, 74, 72.9, 73.8, 73.7, 75.5, 77.9], // without February and March
	1970: [76.9, 78.4, 79, 80.5, 81.81, 82.07, 84.23, 83.69, 83.98, 84.75, 85.16, 85.69],
	1971: [89.66, 91.17, 90.63, 91.39, 90.89, 90.45, 90.57, 88.39, 84.87, 82.5, 81.84, 79.77],
	1972: [78.75, 80.15, 83.17, 84.61, 83.4, 83.45, 83.74, 82.29, 78.42, 78.69, 77.85, 78.44],
	1973: [78.78, 78.63, 71.64, 69.98, 67.16, 63.27, 59.16, 60.48, 58.85, 55.29, 53.86, 58.9],
	1974: [60.46, 64.08, 60.32, 59.86, 58.91, 56.52, 58.69, 55.6, 53.4, 55.69, 56.22, 56.2],
	1975: [57.69, 58.35, 55.15, 55.19, 55.55, 55.41, 55.62, 56.12, 54.88, 54.84, 54.67, 54.78],
	// February's middle is printed as 55.44, below its buying rate: taken as the mean of 55.47 and 56.01.
	1976: [54.94, 55.74, 55, 54.24, 53.16, 50.76, 47.73, 46.55, 44.42, 41.66, 46.07, 44.12]
};
const kabulTable = (year: number): Citation =>
	year < 1967
		? KABUL_1959_67
		: year < 1969
			? KABUL_1968
			: year < 1970
				? KABUL_1969_70
				: year < 1976
					? book('wb-afghanistan-1976', 39, '91.39')
					: KABUL_1976_77;
const KABUL_SCOPE = (year: number): string =>
	year < 1963
		? `The official 20 was a budget rate, used for the state’s own spending and a few imports, with others between. ${cited(year === 1962 ? KABUL_1963 : AFGHAN_BUDGET)}`
		: year < 1970
			? `From March 1963 the official 45 covered karakul, wool and cotton exports and the state’s imports, and the free rate everything else. ${cited(KABUL_REFORM)}`
			: `The official 45 was left for a few dealings of the state. ${cited(KABUL_1976)}`;
const KABUL: CrossRate[] = [
	...KABUL_DATES.map(([year, rates, when]): CrossRate => ({
		id: 'AFA',
		to: 'USD',
		year,
		ratio: mean(rates),
		tier: 'D',
		source: 'michel-1959',
		note: `The free market in Kabul, on ${when}${rates.length > 1 ? ' (the average, derived)' : ', the only date known'}. The lowest of several official rates was 16.80. ${cited(KABUL_1953, KABUL_OFFICIAL)}`
	})),
	...Object.entries(KABUL_MONTHS).map(([y, months]): CrossRate => {
		const year = Number(y);
		const how =
			year === 1959
				? 'the average from April'
				: year === 1966
					? 'the average to October'
					: year === 1967
						? 'from the averages of the two Afghan years it falls in'
						: year === 1969
							? 'the average of ten months'
							: 'the average of the months';
		return {
			id: 'AFA',
			to: 'USD',
			year,
			ratio: mean(months),
			tier: 'C',
			source: 'wb-afghanistan-bazaar',
			note: `The free market in Kabul’s bazaar, ${how} (derived). ${KABUL_SCOPE(year)} ${cited(kabulTable(year))}`
		};
	})
];
/**
 * Kabul's bazaar from 1985: year-end rates in the IMF's reports, dates in the CIA's Factbooks, and from 1996 the
 * World Food Programme's weekly collection. Private importers and travellers had to use it. Before 1985 only
 * that it was dearer than the official rate is known.
 */
const KABUL_1985 = book(
	'imf-areaer-1986',
	77,
	'imports by the private sector has to be acquired in the bazaar market'
);
const KABUL_1990 = book(
	'imf-areaer-1991',
	3,
	'applies to no more than 10 percent of convertible currency transactions'
);
const KABUL_ENDS: [year: number, rate: number, cite: Citation][] = [
	[1985, 136.88, book('imf-areaer-1986', 77, 'the bazaar rate was Af 136.88')],
	[1986, 160, book('imf-areaer-1987', 67, 'the bazaar rate was Af 160')],
	[1987, 197.63, book('imf-areaer-1988', 63, 'the money-bazaar rate was Af 197.63')],
	// From 1988 the commercial rate, near the bazaar's: the middle of buying and selling.
	[1988, 241.5, book('imf-areaer-1989', 3, 'the commercial bank rate was Af 241.00')],
	[1989, 399.5, book('imf-areaer-1990', 3, 'the commercial bank rate was Af 399.00')],
	[1990, 708, book('imf-areaer-1991', 3, 'the commercial rate was Af 707.5')],
	[1991, 1452.5, book('imf-areaer-1992', 3, 'the commercial rate was Af 1,455.00')],
	[1992, 952.5, book('imf-areaer-1993', 3, 'were Af 950.00 and Af 955.00')]
];
const KABUL_CIA_1995 = factbook(
	1995,
	'Afghanistan',
	'1,900 (January 1994), 1,019 (March 1993), 850 (1991), 700 (1989-90), 220 (1988-89)'
);
const KABUL_CIA_1999 = factbook(
	1999,
	'Afghanistan',
	'7,000 (January 1995), 1,900 (January 1994), 1,019 (March 1993)'
);
const KABUL_OFFICIAL_1994 = book(
	'imf-areaer-1995',
	3,
	'the official buying and selling exchange rates for the U.S. dollar were Af 1,000 and Af 1,025'
);
const KABUL_OFFICIAL_1996 = factbook(
	1999,
	'Afghanistan',
	'finally became fixed again at 3,000.00 per dollar on April 1996'
);
const KABUL_WFP = (page: number, quote: string): Citation => book('maletta-2002', page, quote);
/** Kabul's monthly rates: table 7. None for February or from October to December 1998. */
export const KABUL_MONTHS_90S: Record<number, number[]> = {
	1996: [
		6600, 7000, 10_000, 11_000, 12_000, 12_500, 15_600, 18_500, 17_800, 17_000, 19_800, 22_000
	],
	1997: [
		24_400, 23_200, 21_100, 22_700, 24_500, 22_100, 22_100, 22_800, 23_450, 22_900, 25_650, 26_900
	],
	1998: [30_350, 34_800, 34_000, 36_000, 40_000, 36_000, 37_000, 38_500],
	1999: [
		41_233, 45_000, 44_025, 43_675, 42_675, 43_450, 44_400, 44_500, 45_300, 47_488, 50_050, 50_675
	],
	2000: [
		53_450, 54_275, 55_075, 61_000, 60_920, 68_400, 62_562, 62_420, 61_667, 63_875, 68_300, 71_625
	],
	2001: [
		77_268, 80_151, 77_670, 77_300, 74_080, 70_575, 70_500, 72_112, 65_333, 42_500, 39_850, 28_300
	]
};
const KABUL_LATER: CrossRate[] = [
	...KABUL_ENDS.filter(([year]) => year !== 1991).map(([year, rate, cite]): CrossRate => {
		const before = KABUL_ENDS.find(([y]) => y === year - 1);
		const market =
			year < 1988
				? 'The legal free market in Kabul’s bazaar'
				: year === 1988
					? 'The free market’s rate, from the bazaar’s and the commercial banks’ near it'
					: 'The commercial rate, set near the bazaar’s';
		const when = before
			? `the average of the rates at the end of ${year - 1} and of ${year} (derived)`
			: 'at the end of the year, the only date known';
		return {
			id: 'AFA',
			to: 'USD',
			year,
			ratio: before ? mean([before[1], rate]) : rate,
			tier: 'D',
			source: 'imf-kabul-bazaar',
			note: `${market}: ${when}. The official rate was about 50.6. ${year < 1989 ? 'Private importers had to buy their dollars in the bazaar.' : 'By the end of 1990 it covered a tenth of dealings at most.'} ${cited(...(before ? [before[2]] : []), cite, year < 1989 ? KABUL_1985 : KABUL_1990)}`
		};
	}),
	{
		id: 'AFA',
		to: 'USD',
		year: 1991,
		ratio: 850,
		tier: 'D',
		source: 'cia-factbook-1995',
		note: `The free market’s rate in Kabul, without a date in the year. The government’s commercial rate was held at 734 from February and was about 1,450 at the end of the year. The official rate was about 50.6. ${cited(KABUL_CIA_1995, KABUL_ENDS[6]![2])}`
	},
	{
		id: 'AFA',
		to: 'USD',
		year: 1993,
		ratio: mean([1019, 1900]),
		tier: 'D',
		source: 'cia-factbook-1995',
		note: `The free market’s rate in Kabul: halfway between 1,019 in March 1993 and 1,900 in January 1994 (derived). The official rate was about 50.6. ${cited(KABUL_CIA_1995)}`
	},
	{
		id: 'AFA',
		to: 'USD',
		year: 1994,
		ratio: Math.sqrt(1900 * 7000),
		tier: 'D',
		source: 'cia-factbook-1995',
		note: `A rough estimate of the free market’s rate in Kabul: the geometric mean of 1,900 in January 1994 and 7,000 in January 1995 (derived). The official rate went from about 50 to 1,000 during the year. ${cited(KABUL_CIA_1999, KABUL_OFFICIAL_1994)}`
	},
	{
		id: 'AFA',
		to: 'USD',
		year: 1995,
		ratio: mean([7000, 6600]),
		tier: 'D',
		source: 'cia-factbook-1995',
		note: `The free market’s rate in Kabul: halfway between 7,000 in January 1995 and 6,600 in January 1996 (derived). The official rate was 1,000. ${cited(KABUL_CIA_1999, KABUL_WFP(24, 'Exchange rates, 1996-2002 (Afghanis to the US dollar)'), KABUL_OFFICIAL_1994)}`
	},
	...Object.entries(KABUL_MONTHS_90S).map(([y, months]): CrossRate => {
		const year = Number(y);
		return {
			id: 'AFA',
			to: 'USD',
			year,
			ratio: mean(months),
			tier: 'C',
			source: 'maletta-2002',
			note: `The money changers’ rate in Kabul, the average of ${months.length === 12 ? 'the' : 'eight'} months (derived). The official rate was ${year === 1996 ? '1,000, and 3,000 from April' : '3,000'}. ${year > 1996 ? 'In the north a separate issue of afghanis was worth about half as much. ' : ''}${cited(
				KABUL_WFP(year < 2000 ? 24 : 25, 'Exchange rates, 1996-2002 (Afghanis to the US dollar)'),
				KABUL_OFFICIAL_1996
			)}`
		};
	})
];
/** Gold in 1933: the dollar left gold in March, and the price rose from $20.67 to about $34. */
const GOLD_1933_CITE = book(
	'us-mint-ar-1935',
	21,
	'average price of gold, which was $34.95 compared with $25.56 in 1933'
);
const GOLD_1933: CrossRate = {
	id: 'XAU',
	to: 'USD',
	year: 1933,
	ratio: 1 / 25.56,
	tier: 'C',
	source: 'us-mint-gold-1933',
	note: `What American mines got for an ounce on average, $25.56, by the Bureau of Mines’ reckoning. The price was $20.67 until the dollar left gold in the spring, and then rose to about $34, so the average says little about any one day. ${cited(GOLD_1933_CITE)}`
};
/** Liberia's central bank for 2025, which the databases don't have yet. */
const LIBERIA_2025_CITE = book('cbl-ar-2025', 49, 'LRD 191.31 192.94');
const LIBERIA_2025: CrossRate = {
	id: 'LRD',
	to: 'USD',
	year: 2025,
	ratio: 192.94,
	tier: 'A',
	source: 'cbl-ar-2025',
	note: `The central bank’s average for the year. ${cited(LIBERIA_2025_CITE)}`
};
/** The peso in 1961: a quarter of an exporter's dollars at 2.00 and the rest at the free rate of 3.00. */
const PESO_1961: CrossRate = {
	id: 'PHP',
	to: 'USD',
	year: 1961,
	ratio: 0.25 * 2 + 0.75 * 3,
	tier: 'C',
	source: 'imf-restrictions-1962',
	note: `What exporters got from 2 March: a quarter at the official 2.00 and the rest at the free rate. That was 3.00, going by the mixed rates for imports, 2.50 and 2.75 (derived). Importers also paid a fee of 15%. ${cited(PESO_EXPORTS, PESO_IMPORTS)}`
};

// ── Second legal rates of 1968–78, and Guinea's black market (2027-01-01) ──────
/**
 * The IMF's reports for 1976 and 1977, read in the user's borrowed copies on archive.org (2027-01-01), so their
 * passages aren't checked again when the data is built.
 */
const IMF_1977 = (page: string, quote: string | string[]): Citation =>
	read(
		`International Monetary Fund (1977). Twenty-Eighth Annual Report on Exchange Restrictions, ${page}`,
		'https://archive.org/details/annualreportonex0000inte_s0k2',
		quote
	);
const IMF_1978 = (page: string, quote: string | string[]): Citation =>
	read(
		`International Monetary Fund (1978). Twenty-Ninth Annual Report on Exchange Restrictions, ${page}`,
		'https://archive.org/details/annualreportonex0000inte_n7e8',
		quote
	);
const EGYPT_1976_RATES = IMF_1977('pp. 164–165', [
	'Previously, these rates were LE 0.586957 and LE 0.606522, respectively, per US$1.',
	'resulting in buying and selling rates of LE 0.645653 and LE 0.665218, respectively, per US$1.',
	'resulting in buying and selling rates of LE 0.680870 and LE 0.700435, respectively, per US$1.'
]);
const EGYPT_1976_USE = IMF_1977(
	'p. 163',
	'Virtually all nongovernment payments for current invisibles due in convertible currency and not related to trade transactions must be settled in the parallel market'
);
const EGYPT_1977_RATES = IMF_1978('p. 137', [
	'A large proportion of exchange transactions take place in the parallel market or at the parallel market rates.',
	'LE 0.700 and LE 0.714, respectively, per US$1.'
]);
const EGYPT_KEPT = IMF_1978(
	'p. 140',
	'leaving about 35 per cent of such transactions at the official rate'
);
const EGYPT_SHARES = book('wb-egypt-1977', 21, 'EXCHANGE MARKET ANALYSIS');
const EGYPT_OPENED = book('wb-egypt-1977', 20, 'From September 1973');
/** Days of a year at each rate, averaged. */
const byDays = (spans: readonly (readonly [days: number, rate: number])[]) =>
	spans.reduce((a, [days, rate]) => a + days * rate, 0) / spans.reduce((a, [days]) => a + days, 0);
/** The parallel market's buying and selling rates, midway, from September 1973. */
export const EGYPT_PARALLEL = [
	(0.586957 + 0.606522) / 2,
	(0.645653 + 0.665218) / 2,
	(0.68087 + 0.700435) / 2,
	(0.7 + 0.714) / 2
] as const;
const EGYPT_YEARS: [year: number, rate: number, how: string, share: string, cites: Citation[]][] = [
	[
		1976,
		byDays([
			[49, EGYPT_PARALLEL[0]],
			[91, EGYPT_PARALLEL[1]],
			[191, EGYPT_PARALLEL[2]],
			[35, EGYPT_PARALLEL[3]]
		]),
		'its four rates of the year weighted by their days',
		'About 42% of imports of goods were paid for through this market',
		[EGYPT_1976_RATES, EGYPT_1976_USE, EGYPT_SHARES]
	],
	[
		1977,
		EGYPT_PARALLEL[3],
		'midway between buying and selling',
		'From February only cotton, rice and oil exports and basic imports kept that rate',
		[EGYPT_1977_RATES, EGYPT_KEPT]
	],
	[
		1978,
		(0.7 + 0.707) / 2,
		'midway between buying and selling',
		'Only cotton, rice and oil exports and basic imports kept that rate',
		[EGYPT_1977_RATES, EGYPT_KEPT]
	]
];
/** The World Bank's own figure; nearly all trade was still done at it in 1974–75 (the user's decision, 2027-01-01). */
const EGYPT_OFFICIAL = 0.391304;
const EGYPT_70S: CrossRate[] = [
	...([1974, 1975] as const).map((year): CrossRate => ({
		id: 'EGP',
		to: 'USD',
		year,
		ratio: EGYPT_OFFICIAL,
		tier: 'C',
		source: 'wb-fx',
		note: `The official rate, for over nine tenths of imports of goods. A legal parallel market charged about ${EGYPT_PARALLEL[0].toFixed(3)}, midway between buying and selling (derived). Tourists and people sending money home used it. It handled ${year === 1974 ? '28.5' : '45'}% of export and service earnings. ${cited(EGYPT_SHARES, EGYPT_OPENED, EGYPT_1976_RATES)}`
	})),
	...EGYPT_YEARS.map(([year, ratio, how, share, cites]): CrossRate => ({
		id: 'EGP',
		to: 'USD',
		year,
		ratio,
		tier: 'C',
		source: 'imf-restrictions-1977',
		note: `The legal parallel market’s rate, for tourists, money sent home and private payments abroad: ${how} (derived). The official rate was 0.391. ${share}. ${cited(...cites)}`
	}))
];

const CERTIFICATES = book('wb-sri-lanka-1978', 2, [
	'Rs 10.56 (65% FEEC)',
	'This rate applied to about 35% of current receipts of foreign exchange and'
]);
const CERTIFICATES_1968 = book('wb-sri-lanka-1975', 6, 'Certificate (FEEC) Rates');
const CERTIFICATES_1969 = book(
	'wb-ceylon-1970',
	31,
	'total, had been brought under the FEEC scheme.'
);
const CERTIFICATES_1976 = IMF_1977('p. 415', [
	'There is another effective rate which is maintained at a 65 per cent premium over the official rate',
	'Certificates with a face value corresponding at the official rate to the amount of foreign exchange required must be surrendered when purchasing foreign exchange for payments in respect of most imports and most invisibles.'
]);
const CERTIFICATES_END = IMF_1978('p. 378', 'The exchange rate was unified at SL Rs 16 = US$1');
const CERTIFICATE_YEARS: [
	year: number,
	rate: number,
	official: string,
	how: string,
	cites: Citation[]
][] = [
	[
		1968,
		byDays([
			[126, 5.95],
			[240, 8.57]
		]),
		'5.95',
		'They began on 6 May, at 8.57 rupees; the year is weighted by days (derived)',
		[CERTIFICATES_1968]
	],
	[
		1969,
		byDays([
			[5.5, 8.57],
			[6.5, 9.22]
		]),
		'5.95',
		'They rose from 8.57 to 9.22 in June; the year is weighted by months (derived)',
		[CERTIFICATES_1968, CERTIFICATES_1969]
	],
	[1970, 9.22, '5.95', 'They added 55%', []],
	[1971, 9.22, '5.95', 'They added 55%', []],
	[1972, 9.3, '6.00', 'They added 55%', []],
	[1973, 10.56, '6.40', 'They added 65%', []],
	[1974, 10.97, '6.65', 'They added 65%', []],
	[1975, 11.63, '7.05', 'They added 65%', []],
	[1976, 13.96, '8.46', 'They added 65%', []],
	[
		1977,
		byDays([
			[318, 13.01],
			[47, 16]
		]),
		'7.89',
		'They added 65%, until one rate of about 16 replaced both on 15 November; the year is weighted by days (derived)',
		[CERTIFICATES_END]
	]
];
const SRI_LANKA: CrossRate[] = CERTIFICATE_YEARS.map(([year, ratio, official, how, cites]) => ({
	id: 'LKR',
	to: 'USD',
	year,
	ratio,
	tier: 'C',
	source: 'wb-sri-lanka-certificates',
	note: `The rate with exchange certificates, which most imports, travel and other payments abroad needed. Tourists were paid it too, and exporters of anything but tea, rubber and coconut. ${how}. The official rate was ${official}, for those exports and for imports of food and other basics. ${cited(CERTIFICATES, CERTIFICATES_1976, ...cites)}`
}));

const JAMAICA_SPLIT = IMF_1978('p. 233', [
	'and a “special” market, where all other transactions are conducted at a depreciated rate.',
	'The depreciated rate has been set at J$1 = US$0.78125 since October 21, 1977.',
	'From May 9, 1978 the dual market system was abolished. The new unitary rate is J$1.55 per US$1.'
]);
const JAMAICA_RATES = book('wb-jamaica-1978', 2, 'all transactions except essential imports');
/** January to May 1978 at the special rate, by days; then the single rate by month. */
export const JAMAICA_1978 = [
	byDays([
		[13, 1.28],
		[18, 1.35]
	]),
	1.35,
	1.35,
	1.35,
	byDays([
		[8, 1.35],
		[23, 1.55]
	]),
	...[1.5647, 1.5874, 1.6136, 1.636, 1.6561, 1.667, 1.681]
];
const JAMAICA: CrossRate[] = (
	[
		[
			1977,
			byDays([
				[116, 1 / 1.1],
				[177, 1.25],
				[72, 1.28]
			]),
			`One rate of 0.909 held until 26 April. Then the “special” rate, 1.25 and from 21 October 1.28, applied to everything except essential imports, the government and bauxite. They kept 0.909. The year is weighted by days (derived).`
		],
		[
			1978,
			mean(JAMAICA_1978),
			`Until 8 May the “special” rate, 1.28 and from 14 January 1.35, applied to everything except essential imports, the government and bauxite. They had 0.909, then 1.05. From 9 May there was one rate, 1.55 and rising. The average of the months (derived).`
		]
	] as const
).map(([year, ratio, note]) => ({
	id: 'JMD',
	to: 'USD',
	year,
	ratio,
	tier: 'C',
	source: 'imf-restrictions-1977',
	note: `${note} ${cited(JAMAICA_SPLIT, JAMAICA_RATES)}`
}));

const GUINEA_SPLIT = book(
	'wb-guinea-1977',
	15,
	'with the Syli exchanged in the parallel market at little more'
);
const GUINEA_TRADE = book(
	'wb-guinea-1977',
	17,
	'but much trading is carried out in the parallel market, including exports and'
);
const GUINEA_1976 = IMF_1977('p. 210', [
	'Foreign trade is a state monopoly.',
	'All payments for invisibles require the authorization of the Exchange Control Office'
]);
/**
 * The World Bank put the syli of about 1976 near 200 to the dollar, three times these months' rate, so those years
 * give only the size (E).
 */
const GUINEA_70S: CrossRate[] = (
	[
		[1972, mean([38, 38, 40]), '22.7', 'E'],
		[1973, 56, '20.7', 'E'],
		[1974, 91.25, '20.6', 'E'],
		[1975, 57.083, '20.7', 'E'],
		[1976, 60.833, '21.4', 'E'],
		[1977, 60.917, '21.1', 'E'],
		[1978, 30.583, '19.7', 'D'],
		[1979, 30.583, '19.1', 'D'],
		[1980, 41.7, '19.0', 'D']
	] as [number, number, string, Tier][]
).map(([year, ratio, official, tier]) => ({
	id: 'GNS',
	to: 'USD',
	year,
	ratio,
	tier,
	source: 'reinhart-parallel',
	note: `${year === 1972 ? 'The black market’s rate, the average of October to December, the syli’s first months.' : BLACK_MARKET} The official one was ${official}, for the state, which had the monopoly of foreign trade. ${
		tier === 'E'
			? 'A World Bank report of 1977 put the black market’s nearer 200, so this gives only the size.'
			: 'Much trade went through the parallel market, by a report of 1977.'
	} ${cited(GUINEA_TRADE, GUINEA_SPLIT, GUINEA_1976)}`
}));

/** The won of 1946–49 and Chile's peso of 1945 have no database rate to replace. */
const isEarlyWon = (p: CrossRate) => p.id === 'KRO' && p.year < 1950;
const BOLIVIA_KOREA_KNOWN = BOLIVIA_KOREA.filter((p) => !isEarlyWon(p));

export const R174_REPLACE: CrossRate[] = [
	...REPLACED,
	...AFRICA,
	...LEGAL,
	...BOLIVIA_KOREA_KNOWN,
	...CHILE_BOLIVIA_SURINAME.filter((p) => p.year > 1945),
	...KABUL.filter((p) => p.year > 1954),
	...KABUL_LATER.filter((p) => p.year < 1994),
	PESO_1961,
	...EGYPT_70S,
	...SRI_LANKA,
	...JAMAICA,
	...GUINEA_70S
];

const DINAR_1946_51: CrossRate[] = DINAR_EFFECTIVE.map(([year, exports, imports]) => ({
	id: 'X-YUF',
	to: 'USD',
	year,
	ratio: mean([exports, imports]),
	tier: 'D',
	source: 'oenb-ws13-2007',
	note: `What the state’s foreign trade worked out at: ${exports} dinars for exports and ${imports} for imports, and halfway between them here (derived). A state fund made good the difference from the official 50, good by good, so nobody could simply change money at this rate. ${year === 1947 ? 'Dinars abroad sold in July 1947 at a fifth of their official price, 250 to the dollar. ' : ''}${cited(DINAR_TRADE, ...(year === 1947 ? [DINAR_1947] : []))}`
}));
/** Trade’s average rates in 1952–53, after the official 300 was multiplied good by good. */
const DINAR_1952_53: CrossRate[] = (
	[
		[
			1952,
			585,
			440,
			'On the market opened in mid-1952, where firms could sell part of the foreign money they earned, a dollar averaged about 600 dinars in October.'
		],
		[
			1953,
			650,
			501,
			'On the small market where firms could sell part of the foreign money they earned, a dollar reached 2,000 dinars at the end of the year.'
		]
	] as const
).map(([year, exports, imports, market]) => ({
	id: 'X-YUF',
	to: 'USD',
	year,
	ratio: mean([exports, imports]),
	tier: 'D',
	source: 'oenb-ws13-2007',
	note: `What foreign trade worked out at: ${exports} dinars for exports and ${imports} for imports, and halfway between them here (derived). The official rate was 300, multiplied by a figure set for each kind of good. ${market} ${cited(DINAR_COEFFICIENTS, DINAR_MARKET)}`
}));
const DINAR: CrossRate[] = (
	[
		[
			1954,
			(672 * 257 + 632 * 31) / 288,
			'C',
			'bsi-dinar-history',
			`The “settlement rate” trade was based on, 672 dinars from 19 March and 632 from 1 December, weighted by days (derived). The official 300 applied to few transactions; on the firms’ own market a dollar cost over 2,000. ${cited(DINAR_SETTLEMENT)}`
		]
	] as const
).map(([year, ratio, tier, source, note]) => ({
	id: 'X-YUF',
	to: 'USD',
	year,
	ratio,
	tier,
	source,
	note
}));

// ── Greece under occupation: drachmas to the gold sovereign in Athens ─────────
const SOVEREIGNS = read(
	'South-Eastern European monetary and economic statistics from the nineteenth century to World War II (2014), Greece, tables GR7_A and GR7_M, series GR7C, and p. 140',
	'https://bankofalbania.org/Publications/SEEMHN/SEEMHN_Data_Volume',
	['Drachma/British gold sovereign (value)', '130870', '486053.3']
);
const DRACHMA: CrossRate[] = (
	[
		[
			1941,
			9_876.1,
			'D',
			'The mean of the twelve month-ends: 1,063 drachmas, a fixed price, from January to April, then 4,930 in May and 28,650 in November. The official rate was 152.5 drachmas to the dollar, then 126.25.'
		],
		[
			1942,
			130_870,
			'D',
			'The mean of the twelve month-ends: 21,500 drachmas in January, 353,000 in October.'
		],
		[
			1943,
			486_053.3,
			'D',
			'The mean of the twelve month-ends: 144,000 drachmas in January, 1.56 million in December.'
		],
		[
			1944,
			Math.exp(
				mean(
					[
						3_112_000, 5_520_000, 14_720_000, 35_700_000, 102_964_000, 126_260_870, 364_230_769,
						2_390_846_153, 18_528_000_000, 2_583_111_000_000
					].map(Math.log)
				)
			),
			'E',
			'The geometric mean of the month-ends, January to October (derived): from 3 million drachmas to 2.6 trillion, so it is right for no month but June or July.'
		]
	] as const
).map(([year, perSovereign, tier, how]) => ({
	id: 'X-GRR',
	to: 'XAU',
	year,
	ratio: perSovereign / SOVEREIGN_GOLD,
	tier,
	source: 'seemhn',
	note: `By the price of a gold sovereign on the Athens market, at its 7.32 g of gold and the US price of gold, $35 an ounce (derived). ${how} The drachma was collapsing under the occupation. ${cited(SOVEREIGNS)}`
}));
const ATHENS_MAY_1945 = FRUS(
	'1945, vol. VIII',
	'frus1945v08/d190',
	'document 190',
	'Athens, 24 May 1945',
	['nearly 3,000 drachmas per dollar in contrast to the official rate of 150']
);
const ATHENS_JUNE_1945 = FRUS('1945, vol. VIII', 'frus1945v08/d192', 'document 192', 'note 3', [
	'500 drachmas to the dollar and 2,000 to the pound'
]);
DRACHMA.push({
	id: 'X-GRC',
	to: 'XAU',
	year: 1945,
	ratio: 25_348 / SOVEREIGN_GOLD,
	tier: 'D',
	source: 'seemhn',
	note: `By the price of a gold sovereign on the Athens market, at its 7.32 g of gold and the US price of gold, $35 an ounce (derived): 3,803 drachmas in January and 104,125 in December, 25,348 on average. The US embassy worked out nearly 3,000 drachmas to the dollar the same way in May. The official rate was 150, and 500 from 5 June. ${cited(SOVEREIGNS, ATHENS_MAY_1945, ATHENS_JUNE_1945)}`
});

// ── Thailand after the war ────────────────────────────────────────────────────
const BAHT_1947 = read(
	'Sakharet, C. (1957). Thailand’s Balance of Payments and its Effect on the External Value of her Money. University of Ottawa, thesis, p. 77',
	'https://ruor.uottawa.ca/bitstreams/c8c5e780-acb9-4a8e-8d32-a3d96d1bd1c4/download',
	[
		'dropped from 27 bahts to one dollar at the beginning of 1947 to 19 bahts at the end of the year',
		'was from 24 bahts in 1947 to 22.23 bahts in 1950'
	]
);
const BAHT_1946 = read(
	'Sakharet, C. (1957). Thailand’s Balance of Payments and its Effect on the External Value of her Money. University of Ottawa, thesis, p. 53',
	'https://ruor.uottawa.ca/bitstreams/c8c5e780-acb9-4a8e-8d32-a3d96d1bd1c4/download',
	'The black market rate in 1946 was generally about twice the official rate for sterling and about two and a half times for a dollar.'
);
const TICAL_1945 = read(
	'Tarling, N. (1987). “‘An Attempt to Fly in the Face of the Ordinary Laws of Supply and Demand’: the British and Siamese Rice 1945–7”. Journal of the Siam Society 75, p. 152',
	'https://thesiamsociety.org/wp-content/uploads/1987/03/JSS_075_0i_Tarling_AnAttemptToFlyBritishAndSiameseRice.pdf',
	'At present it was £7 or 8, with the tical at 4d.'
);
const BAHT: CrossRate[] = [
	{
		id: 'THB',
		to: 'GBP',
		year: 1945,
		ratio: 60,
		tier: 'D',
		source: 'tarling-1987',
		note: `60 to the pound (derived), and the pound’s rate to the dollar: what British officials reckoned a tical at after the war, fourpence, by a telegram of 16 January 1946. There was no official rate then. During the war the baht was fixed to Japan’s yen, which practically nobody could change into dollars. ${citeText(TICAL_1945)}`
	},
	{
		id: 'THB',
		to: 'USD',
		year: 1946,
		ratio: 9.95 * 2.5,
		tier: 'D',
		source: 'sakharet-1957',
		note: `The black market’s rate, “about two and a half times” the official 9.95, which was set in May (derived). ${citeText(BAHT_1946)}`
	},
	{
		id: 'THB',
		to: 'USD',
		year: 1947,
		ratio: 24,
		tier: 'C',
		source: 'sakharet-1957',
		note: `The open market’s average; it fell from 27 to 19 in the year. The official rate was 9.95. ${citeText(BAHT_1947)}`
	}
];

// ── Fixed ratios ──────────────────────────────────────────────────────────────
interface Peg {
	id: CurrencyId;
	to: CurrencyId;
	ratio: number;
	years: [number, number];
	tier: Tier;
	note: string;
	cite: Citation;
	also?: Citation[];
}
/** 116 rupees 14 annas 6 pies Hali sicca to 100 of the government's. */
const ASSAY = (116 + 14 / 16 + 6 / 192) / 100;
const HYDERABAD_LAW = read(
	'Law, J. (1914). Modern Hyderabad (Deccan), p. 142',
	'https://en.wikisource.org/wiki/Modern_Hyderabad_(Deccan)/Chapter_17',
	'fixed the official rate of exchange between it and the British Government rupee at Rs. 16-14-6'
);
const RESIDENT = (year: string, page: number, quote: string | string[]) =>
	read(
		`Report on the Administration of the Hyderabad Assigned Districts for ${year}, p. ${page}`,
		ia('india.history.resource.108167'),
		quote
	);
const HYDERABAD_1874 = RESIDENT('1873–74', 95, [
	'the assay rate of exchange, viz., Halli Sicca Rupees 116-14-6 per 100 Government Rupees',
	'since the above date, the market rate has always been above the assay rate'
]);
const HYDERABAD_1876 = RESIDENT(
	'1876–77',
	76,
	'at the same rate at which the season bills were sold, viz., Halli Sicca Rs. 114-12-11 per 100 Government Rs.'
);
const HYDERABAD_1877 = RESIDENT('1876–77', 84, [
	'15,00,000 @ 115-5-9 per 100',
	'below the assay rate of Hallee Sicca Rs. 116-14-6 per Government Rs. 100'
]);
const HYDERABAD_1894 = read(
	'Grundy, J. Report of the Inspection of Mines in India for the year ending the 30th June 1894, p. 61',
	ia('india.history.resource.108642'),
	['approximate normal relative values', '100 British rupees = 122 Halli Sicca rupees']
);
const HYDERABAD_1904 = read(
	'The Bombay Gazette, 21 November 1904',
	ia('india.history.resource.21018'),
	'From the normal relation of about 116 Halli Sicca rupees to 100 British rupees, the exchange has varied during the last five years between 129 and 106'
);
const FRANC_1868 = read(
	'Gnjatović, D. (2015). “Principality of Serbia on the road towards European monetary standards”, Bankarstvo 2/2015, p. 27',
	'https://www.casopisbankarstvo.rs/Portals/0/Casopis/2015/2/UBS-Bankarstvo-2-2015-Gnjatovic.pdf',
	'With fixing the value of one tax para to the value of one French centime, the parity was established between the French franc and the future national monetary unit dinar'
);
const NEPAL = book('nrb-wp-3', 12, 'Data for 1935, 1936 and 1940 were not available');
const hyderabad = (
	years: [number, number],
	ratio: number,
	tier: Tier,
	note: string,
	cite: Citation
): Peg => ({ id: 'X-INO', to: 'INR', ratio, years, tier, note, cite });

// ── The Afghan rupee: Kabuli rupees to the Indian ─────────────────────────────
const KAKAR = read(
	'Kakar, H. K. (1979). Government and Society in Afghanistan: The Reign of Amir ʿAbd al-Rahman Khan. Austin: University of Texas Press, p. 236',
	ia('governmentsociet0000kaka'),
	'1 Kabuli rupee = ½ Indian rupee (actual market rate)'
);
const GAZETTEER_AF = read(
	'Imperial Gazetteer of India, Provincial Series: Afghanistan and Nepal (1908). Calcutta: Superintendent of Government Printing, p. 41',
	ia('in.ernet.dli.2015.206984'),
	'The exchange value of the Kābuli rupee has fallen in late years from 13½ to 8 annas of Indian money'
);
const TRANS_FRONTIER = read(
	'Report on the External (Trans-Frontier) Land Trade of Sind and British Baluchistan for 1910–11, p. 31',
	ia('india.history.resource.108032'),
	'the actual exchange, however, being a Kabuli rupee=0-7-9'
);
const ANNAS_7_9 = 16 / 7.75;
const afghan = (
	years: [number, number],
	ratio: number,
	tier: Tier,
	note: string,
	cite: Citation
): Peg => ({
	id: 'X-AFR',
	to: 'INR',
	ratio,
	years,
	tier,
	note,
	cite
});
const AFGHAN: Peg[] = [
	afghan(
		[1899, 1899],
		2,
		'C',
		'The market rate, half an Indian rupee. The Amir’s own book, of 1900, has twelve pence, three quarters of one.',
		KAKAR
	),
	afghan(
		[1900, 1907],
		2,
		'D',
		'Half an Indian rupee, the rate of 1899 and of 1908. No rate was found for the years between.',
		GAZETTEER_AF
	),
	afghan([1908, 1908], 2, 'C', 'Eight annas, half an Indian rupee.', GAZETTEER_AF),
	afghan(
		[1909, 1909],
		2,
		'D',
		'Half an Indian rupee, the rate of 1908. The next one found, for 1910–11, is 3% lower.',
		GAZETTEER_AF
	),
	afghan(
		[1910, 1911],
		ANNAS_7_9,
		'C',
		'7 annas 9 pies of Indian money, the “actual exchange”: 2.06 to the Indian rupee (derived). An American engineer in Kabul in November 1911 has about 16 US cents, the same within 2%.',
		TRANS_FRONTIER
	),
	afghan(
		[1912, 1916],
		ANNAS_7_9,
		'D',
		'7 annas 9 pies of Indian money, 2.06 to the Indian rupee (derived). The yearly reports repeat the figure of 1910–11 unchanged, so it may be out of date.',
		TRANS_FRONTIER
	)
];

// ── Tibet: tangkas to the Indian rupee, and the srang of 6⅔ tangkas ───────────
const RHODES_1979 = read(
	'Rhodes, N. G. (1979). “The Development of Currency in Tibet”, in Aris, M. and Aung San Suu Kyi (eds.), Tibetan Studies in Honour of Hugh Richardson. Warminster: Aris & Phillips, p. 267',
	ia('tibetan-studies-in-honour-of-hugh-richardson'),
	[
		'at the same value which was now standardised at 3 Tangkas to the rupee',
		'gradually depreciated from 3 Tangkas to the rupee in 1904 to 3½ in 1909, to 4 in 1920, and then to 5 Tangkas to the rupee in 1923',
		'to 24 Tangkas to the rupee by 1932'
	]
);
const RHODES_TABLE = read(
	'Bertsch, W. (2009). “The use of tea bricks as currency among the Tibetans”, The Tibet Journal 34(2), pp. 35 ff., the table of sizes, weights and prices, after Rhodes (1983)',
	'https://go.gale.com/ps/i.do?id=GALE%7CA242017328',
	[
		'1 rupee = 3.5 tangkas from 1909 to 1918 and in part of 1920',
		'1 rupee = 3 tangkas in 1919',
		'1 rupee = 4.5 tangkas 1921',
		'1 rupee = 8 tangkas in 1927',
		'1 rupee = 9 tangkas in 1928 and early 1929',
		'1 rupee = 26 tangkas in 1933',
		'1 rupee = 25 tangkas in 1937'
	]
);
const between = (a: number, b: number) => Math.sqrt(a * b);
const TANGKA: [
	from: number,
	to: number,
	perRupee: number,
	tier: Tier,
	how: string,
	cite: Citation
][] = [
	[
		1881,
		1903,
		3,
		'D',
		'The government’s rate of 1881 for all its silver coins, still the rate in 1904.',
		RHODES_1979
	],
	[1904, 1905, 3, 'C', 'The rate in 1904, and in 1906.', RHODES_1979],
	[1909, 1918, 3.5, 'C', 'The rate from 1909 to 1918.', RHODES_TABLE],
	[1919, 1919, 3, 'C', 'The rate in 1919, when silver was dear.', RHODES_TABLE],
	[
		1920,
		1920,
		3.75,
		'D',
		'The middle of 3½ in part of the year and 4 in August (derived).',
		RHODES_TABLE
	],
	[1921, 1921, 4.5, 'C', 'The rate in 1921.', RHODES_TABLE],
	[
		1922,
		1922,
		between(4.5, 5),
		'D',
		'An estimate, the middle (geometric mean) of 4½ in 1921 and 5 in 1923.',
		RHODES_TABLE
	],
	[1923, 1923, 5, 'C', 'The rate in 1923.', RHODES_1979],
	[
		1924,
		1925,
		between(5, 6),
		'D',
		'An estimate, the middle (geometric mean) of 5 in 1923 and 6 early in 1926. Bell gives 3⅓ to 7 for the decade.',
		RHODES_TABLE
	],
	[
		1926,
		1926,
		6.5,
		'D',
		'The middle of 6 in part of the year and 7 from June (derived).',
		RHODES_TABLE
	],
	[1927, 1927, 8, 'C', 'The rate in 1927.', RHODES_TABLE],
	[1928, 1928, 9, 'C', 'The rate in 1928.', RHODES_TABLE],
	[1929, 1929, 9, 'D', 'The rate early in 1929. It fell soon after, to 24 by 1932.', RHODES_TABLE],
	[
		1930,
		1931,
		between(9, 24),
		'D',
		'An estimate, the middle (geometric mean) of 9 in early 1929 and 24 in 1932. The true rate may be a third more or less.',
		RHODES_1979
	],
	[1932, 1932, 24, 'C', 'The rate by 1932.', RHODES_1979],
	[1933, 1933, 26, 'C', 'The rate in 1933.', RHODES_TABLE],
	[
		1934,
		1936,
		between(26, 25),
		'D',
		'An estimate, the middle (geometric mean) of 26 in 1933 and 25 in 1937.',
		RHODES_TABLE
	],
	[1937, 1937, 25, 'C', 'The rate in 1937.', RHODES_TABLE]
];
const fig = (x: number) => Number(x.toPrecision(3)).toString();
const TIBET: Peg[] = TANGKA.flatMap(([from, to, perRupee, tier, how, cite]): Peg[] => {
	const tangka: Peg = {
		id: 'X-XTB',
		to: 'INR',
		ratio: perRupee,
		years: [from, to],
		tier,
		note: `${fig(perRupee)} tangkas to the Indian rupee. ${how}`,
		cite
	};
	if (from < 1909) return [tangka];
	return [
		tangka,
		{
			...tangka,
			id: 'X-XTS',
			ratio: perRupee / (20 / 3),
			note: `${fig(perRupee)} tangkas to the Indian rupee, and 6⅔ tangkas to the srang: ${fig(perRupee / (20 / 3))} srang (derived). ${how}`
		}
	];
});
const BERTSCH = read(
	'Bertsch, W. (1996). “A Survey of Tibetan Paper Currency (1912–1959)”, Bulletin of Tibetology, 1996, no. 3, p. 12, after Cassinelli and Ekvall (1969), p. 376',
	'https://d1i1jdw69xsqx0.cloudfront.net/digitalhimalaya/collections/journals/bot/pdf/bot_1996_03_01.pdf',
	'(in 1947) 50 Srang were worth 3.33 Mexican silver dollars in Sakya'
);
const BERTSCH_1959 = read(BERTSCH.citation, BERTSCH.url!, [
	'the value of the Rupee in paper Srang was 26.1',
	'(in 1947) 50 Srang were worth 3.33 Mexican silver dollars in Sakya'
]);
/** Fine silver in a Mexican dollar, in troy ounces. */
const MEXICAN_DOLLAR = 24.44 / 31.1034768;

// ── North Vietnam ─────────────────────────────────────────────────────────────
const DONG_1956 = wiki(
	'North Vietnamese đồng',
	'In 1956, the đồng was pegged to the Chinese renminbi yuan at a rate of 1.47 đồng = 1 yuan'
);
const DONG_1976 = read(
	'World Bank (1980). Viet Nam: A Socialist Economy in Transition, report 2503a-VN, PDF p. 44, note 1',
	'https://documents1.worldbank.org/curated/en/528371476731163921/pdf/2503-WP-A2I-request-PUBLIC-green.pdf',
	[
		'averaged D 2.79 in 1976 and D 2.54 in 1977',
		'the Dong was pegged to the SDR at a rate of D 2.66358 per SDR'
	]
);
const DONG_1978 = read(
	'World Bank (1980). Viet Nam: A Socialist Economy in Transition, report 2503a-VN, PDF p. 75',
	'https://documents1.worldbank.org/curated/en/528371476731163921/pdf/2503-WP-A2I-request-PUBLIC-green.pdf',
	'at par in the north and at an exchange rate of 0.8 Old Southern Dong to l New Dong in the south'
);
const DONG_ROUBLE = wiki('North Vietnamese đồng', '3.27 đồng = 1 rouble');
const VIETNAM: Peg[] = [
	{
		id: 'X-VNO',
		to: 'USD',
		ratio: 735 * 4,
		years: [1956, 1957],
		tier: 'D',
		note: 'The official rate: 1,470 of these đồng to the Chinese yuan (the source counts in thousands), so 735 to the Soviet rouble at 2 roubles to the yuan, and 2,940 to the dollar at the official 4 roubles (derived). An East German yearbook has the same from September 1957. Nobody could freely buy dollars at it.',
		cite: DONG_1956
	},
	{
		id: 'X-VNH',
		to: 'SUR',
		ratio: 100 / 30.6,
		years: [1970, 1975],
		tier: 'D',
		note: 'The official rate, 3.27 to the Soviet rouble, taken as unchanged since 1961, and the rouble’s own official rate to the dollar (derived). The World Bank’s average for 1976 is 12% higher than this method gives. Nobody could freely buy dollars at it.',
		cite: DONG_ROUBLE
	},
	{
		id: 'X-VNH',
		to: 'USD',
		ratio: 2.79,
		years: [1976, 1976],
		tier: 'C',
		note: 'The year’s average of the official rate.',
		cite: DONG_1976
	},
	{
		id: 'X-VNH',
		to: 'USD',
		ratio: 2.54,
		years: [1977, 1977],
		tier: 'C',
		note: 'The year’s average of the official rate.',
		cite: DONG_1976
	},
	{
		id: 'X-VNH',
		to: 'USD',
		ratio: 2.17,
		years: [1978, 1978],
		tier: 'D',
		note: 'The unified đồng’s official rate from May 1978, which replaced this one at par.',
		cite: DONG_1978
	},
	{
		id: 'X-VNL',
		to: 'USD',
		ratio: 2.17 * 0.8,
		years: [1978, 1978],
		tier: 'D',
		note: 'The unified đồng’s official 2.17 to the dollar from May 1978, at 0.8 of these to one of it: 1.74 (derived).',
		cite: DONG_1978
	}
];

/** Srang to the Indian rupee between 3.75 in 1937, 8.04 in 1947 and 26.1 in 1959: the same rate of fall each year. */
const SRANG: Peg[] = [
	...Array.from(
		{ length: 9 },
		(_, i) => [1938 + i, 3.75 * (8.04 / 3.75) ** ((i + 1) / 10)] as const
	),
	...Array.from(
		{ length: 11 },
		(_, i) => [1948 + i, 8.04 * (26.1 / 8.04) ** ((i + 1) / 12)] as const
	)
].flatMap(([year, ratio]): Peg[] => {
	const how = `An estimate: no dated rate was found, so the srang is taken to fall evenly between 3.75 to the Indian rupee in 1937, 8.04 in 1947 and 26.1 in 1959: ${fig(ratio)} (derived).`;
	const srang: Peg = {
		id: 'X-XTS',
		to: 'INR',
		ratio,
		years: [year, year],
		tier: 'D',
		note: how,
		cite: BERTSCH_1959
	};
	return year > 1941
		? [srang]
		: [
				srang,
				{
					...srang,
					id: 'X-XTB',
					ratio: (ratio * 20) / 3,
					note: `${how} At 6⅔ tangkas to the srang, ${fig((ratio * 20) / 3)} tangkas.`
				}
			];
});
const LIGANDA_MN = doc('liganda-mn', 'Soviet Ruble (1924) at 1 : 1');
const TOA_1945 = [
	read(
		'Toa Kenkyusho (1945). Mongolian People’s Republic, in Japanese; summary by the CIA (1950), CIA-RDP80-00809A000600330462-2',
		'https://archive.org/details/cia-readingroom-document-cia-rdp80-00809a000600330462-2',
		['one tugrik equaling 96 kopeks', 'At present, 1943, one tugrik equals one ruble and 31 kopek']
	)
];
const FOURTH: Peg[] = [
	{
		id: 'MNT',
		to: 'X-SUB',
		ratio: 1,
		years: [1929, 1929],
		tier: 'D',
		note: 'Fixed at par with the Soviet rouble, at its official rate. The tögrög’s own gold value, 51.8 US cents in August 1928, gives the same within 1%, and a CIA paper’s 0.96 rouble 4% less.',
		cite: LIGANDA_MN
	},
	{
		id: 'MNT',
		to: 'X-SUB',
		ratio: 1,
		years: [1930, 1933],
		tier: 'E',
		note: 'Fixed at par with the Soviet rouble by one list, at the rouble’s official rate. The Bank of Mongolia’s history says the tögrög lost value in 1930–33, without a figure, and from 1943 the CIA has 1.31 roubles to one.',
		cite: LIGANDA_MN
	},
	{
		id: 'MNT',
		to: 'X-SUB',
		ratio: 1,
		years: [1934, 1942],
		tier: 'D',
		note: 'Fixed at par with the Soviet rouble by one list, at the rouble’s official rate. A Japanese study of 1945 has official rates on either side: 0.96 rouble after 1928 and 1.31 in 1943. When it changed isn’t recorded.',
		cite: LIGANDA_MN,
		also: TOA_1945
	},

	{
		id: 'X-INO',
		to: 'INR',
		ratio: ASSAY,
		years: [1854, 1867],
		tier: 'D',
		note: 'No rate was found before 1868. The official one of that year, by assay, 116 rupees 14 annas 6 pies of Hyderabad for 100 Indian, is carried back, as both were silver coins.',
		cite: HYDERABAD_LAW
	},
	{
		id: 'X-VNO',
		to: 'USD',
		ratio: Math.sqrt(30 * 35 * 2940),
		years: [1955, 1955],
		tier: 'D',
		note: 'An estimate, the middle (geometric mean) of about 1,050 in 1954, by the piastre, and the 2,940 that followed from the rate agreed with China on 25 November 1955.',
		cite: DONG_1956
	},
	{
		id: 'X-VNL',
		to: 'USD',
		ratio: 1.51,
		years: [1975, 1975],
		tier: 'D',
		note: 'The official rate from 22 September 1975, the day this đồng came in.',
		cite: doc('liganda-south-vietnam', 'US Dollar at 1 : 1.51')
	},
	{
		id: 'X-VNL',
		to: 'USD',
		ratio: 2.131 / 1.16752237,
		years: [1977, 1977],
		tier: 'D',
		note: 'The official rate, 2.131 to the IMF’s special drawing right, at the year’s 1.168 dollars to it (derived). By the North’s đồng, 2.54 to the dollar and 0.8 of these to one, it would be 2.03.',
		cite: doc('liganda-south-vietnam', 'SDR at 1 : 2.131')
	},
	{
		id: 'X-CNM',
		to: 'JPY',
		ratio: 1,
		years: [1935, 1935],
		tier: 'D',
		note: 'At par with the Japanese yen from September 1935. For the months before, off silver since October 1934, no rate was found.',
		cite: book('lon-yearbook-1941-42', 186, 'Manchuria yuan = Yen 1')
	},
	{
		id: 'X-CNJ',
		to: 'JPY',
		ratio: 1,
		years: [1937, 1937],
		tier: 'D',
		note: 'First issued in December 1937. The par with the Japanese yen, fixed in October 1938, is carried back to it.',
		cite: book('lon-yearbook-1942-44', 202, 'Meng Chiang Yuan')
	},
	{
		id: 'X-ICP',
		to: 'X-FRR',
		ratio: 0.1,
		years: [1941, 1941],
		tier: 'D',
		note: 'At the peg of 10 French francs, the franc being at Vichy’s official rate. From the Japanese occupation it was reckoned in yen, which had no rate to the dollar.',
		cite: wiki('French Indochinese piastre', [
			'when the piastre was pegged to the franc at a rate of 1 piastre = 10 francs',
			"in December 1945, to avoid the French franc's devaluation, the peg was changed to 1 piastre = 17 francs"
		])
	},
	{
		id: 'X-ICP',
		to: 'X-FRR',
		ratio: 0.1,
		years: [1945, 1945],
		tier: 'D',
		note: 'At the peg of 10 French francs, restored after the war and raised to 17 in the last days of December. Before the autumn the colony was cut off.',
		cite: wiki('French Indochinese piastre', [
			'when the piastre was pegged to the franc at a rate of 1 piastre = 10 francs',
			"in December 1945, to avoid the French franc's devaluation, the peg was changed to 1 piastre = 17 francs"
		])
	},
	{
		id: 'HKD',
		to: 'GBP',
		ratio: 16,
		years: [1945, 1945],
		tier: 'C',
		note: 'The fixed rate of 16 to the pound sterling, restored with British rule in September 1945. Until then the Japanese army’s yen was the everyday money.',
		cite: wiki('Hong Kong dollar', 'with the pre-war rate of HK$16 = £1 being restored.')
	},
	{
		id: 'PHP',
		to: 'USD',
		ratio: 2,
		years: [1945, 1945],
		tier: 'C',
		note: 'The fixed rate of two to the US dollar, in force before the occupation and until independence in 1946. The Japanese occupation’s pesos were a separate money.',
		cite: wiki('Philippine peso', 'to the U.S. dollar was maintained until independence in 1946.')
	}
];

// ── The lands Japan ruled or held in 1942–44 ──────────────────────────────────
// The user's decision of 2027-01-01: show what this money was worth, labelled as an estimate.
const BIS_1943 = (quote: string | string[]) =>
	read(
		'Bank for International Settlements, 13th Annual Report, 1943, p. 49',
		'https://www.bis.org/publications/annual-report-1943.pdf',
		quote
	);
const BIS_1945_RESTORED = read(
	'Bank for International Settlements, 15th Annual Report, 1945, p. 95',
	'https://www.bis.org/publications/annual-report-1945.pdf',
	'In Hong Kong the pre-war dollar currency was restored and in Burma the pre-war rupee, in the Philippines the peso and in the Dutch East Indies the guilder'
);
const BIS_1945_MALAYA = read(
	'Bank for International Settlements, 15th Annual Report, 1945, p. 26',
	'https://www.bis.org/publications/annual-report-1945.pdf',
	'The dollar of the Straits Settlements has been issued again, transfers taking place at the pre-war parity'
);
const HKD_WITHDRAWN = BIS_1943([
	'was originally fixed at Hong Kong $2 = Military Yen 1, but was soon altered to Hong Kong $4 = Military Yen 1',
	'all holders of Hong Kong dollars were told to exchange them for military yen before 31st May 1943',
	'from 1st June the Hong Kong dollar ceased to be legal tender'
]);
const BAHT_GOLD = BIS_1943([
	'was defined in February 1942 as equal to 0.32639 grammes of fine gold',
	'already in April 1942 the link with gold was broken and the baht was given the same value as the Japanese yen'
]);
const PIASTRE_YEN = BIS_1943(
	'the relationship of the piastre to the yen was slightly altered from Yen 98.12½ to Yen 97.60 = Piastres 100'
);
const TAIPEI_RICE = read(
	'Wu, T.-M. (2019). 戰爭, 管制, 與經濟獨立. National Taiwan University, p. 1',
	'https://homepage.ntu.edu.tw/~ntut019/ltes/War-Controls-Taiwan.pdf',
	'1944年底的黑市米價每升為5.0圓'
);
const GUILDER_1945 = read(
	'Bank for International Settlements, 15th Annual Report, 1945, p. 95',
	'https://www.bis.org/publications/annual-report-1945.pdf',
	'was fixed in the Anglo-Dutch monetary agreement (of September 1945) at the old'
);
const OLD_MONEY = (what: string) =>
	`An estimate, not a rate anyone could use: the pre-war rate, carried through the Japanese occupation. Practically nobody could change this money into dollars. ${what}`;
const OLD: Peg[] = (
	[
		['PHP', 'USD', 2, 'It came back in 1945.', BIS_1945_RESTORED, undefined],
		[
			'HKD',
			'GBP',
			16,
			'The Japanese occupation authorities set it at two, then four, to one military yen, and ordered holders to exchange it by the end of May 1943, after which it was no longer legal tender. It came back in 1945.',
			HKD_WITHDRAWN,
			[BIS_1945_RESTORED]
		],
		['X-MYD', 'GBP', 60 / 7, 'It came back at this rate in 1945.', BIS_1945_MALAYA, undefined],
		['X-MMR', 'INR', 1, 'It came back in 1945.', BIS_1945_RESTORED, undefined],
		[
			'X-NIG',
			'GBP',
			7.6,
			'Britain and the Netherlands agreed to keep this rate in September 1945.',
			GUILDER_1945,
			undefined
		]
	] as const
).map(([id, to, ratio, what, cite, also]) => ({
	id,
	to,
	ratio,
	years: [1942, 1944],
	tier: 'D',
	note: OLD_MONEY(what),
	cite,
	...(also ? { also: [...also] } : {})
}));

/** Yen to the dollar in 1941, the last rate (Clio Infra, as JPY's). */
const YEN_1941 = 4.26621;
const NOT_DEALT_AT = 'Practically nobody could change it into dollars.';
/** The baht of February 1942 in gold, at 35 dollars an ounce. */
const BAHT_1942 = 31.1034768 / 35 / 0.32639;
const YEN_ZONE_1942: CrossRate[] = [
	{
		id: 'JPY',
		to: 'USD',
		year: 1942,
		ratio: YEN_1941,
		tier: 'D',
		source: 'clio-fx',
		note: `The last rate, 1941’s, carried one year as an estimate. ${NOT_DEALT_AT} Money that Japan kept equal to the yen takes it too.`
	},
	{
		id: 'THB',
		to: 'USD',
		year: 1942,
		ratio: (3 * BAHT_1942 + 9 * YEN_1941) / 12,
		tier: 'D',
		source: 'bis-ar-1943',
		note: `An estimate, averaged over the year (derived): three months at the baht’s gold value, 2.72 to the dollar, and nine at one yen, with the yen at its last dollar rate. ${NOT_DEALT_AT} ${cited(BAHT_GOLD)}`
	},
	{
		id: 'X-ICP',
		to: 'USD',
		year: 1942,
		ratio: YEN_1941 / 0.98125,
		tier: 'D',
		source: 'bis-ar-1943',
		note: `An estimate: 98.125 yen to 100 piastres, with the yen at its last dollar rate (derived). ${NOT_DEALT_AT} ${cited(PIASTRE_YEN)}`
	}
];
/** Korea's and Taiwan's yen, equal to Japan's and changed for it at par: the yen's own estimates. */
const COLONIAL_YEN: CrossRate[] = (['X-KRY', 'X-TWY'] as const).flatMap((id) =>
	R174_YEN.filter((p) => p.year <= 1945).map((p) => ({
		...p,
		id,
		note:
			p.year === 1945
				? `The yen’s own estimate for the whole year, though Japan’s rule here, which kept this money equal to the yen, ended in 1945. It comes from black-market food prices in Japan, and could be several times out. ${NOT_DEALT_AT}`
				: `The yen’s own estimate, as Japan kept this money equal to it. ${NOT_DEALT_AT} The yen’s comes from black-market food prices in Japan, and could be several times out. Official prices here rose far less, but Japan’s wartime controls held them down.${id === 'X-TWY' ? ` At the end of 1944 rice cost 5 yen a shō (about 1.8 litres) on Taipei’s black market, 12 times its official price (derived). ${cited(TAIPEI_RICE)}` : ''}`
	}))
);
/**
 * 1943–44 by prices: the rate of a base year, times how far local prices had risen since against American
 * ones. Worked out in build-history.ts, from the app's own indices. E: where a market rate of 1945 is
 * known it comes within a third, but Shanghai's for 1944 would be 3.5 times too low.
 */
export const R174_FROM_PRICES: {
	id: CurrencyId;
	economy: string;
	base: number;
	source: string;
	note: string;
	/** 1943 and 1944 unless given. */
	years?: number[];
}[] = [
	...(
		[
			['THB', 'TH', 1941, 'ibrd-thailand-1950', 'Bangkok’s', ''],
			['X-ICP', 'VN', 1941, 'un-syb-1948', 'Saigon’s', ''],
			[
				'X-CNM',
				'CN-MC',
				1941,
				'boj-1947',
				'Changchun’s (then Hsinking)',
				' They are official prices, held down by controls, so the yuan was probably worth less.'
			],
			[
				'X-CNF',
				'CN-NC',
				1941,
				'boj-1947',
				'Beijing’s',
				' They are official prices, so the yuan was probably worth less.'
			]
		] as const
	).map(([id, economy, base, source, whose, also]) => ({
		id,
		economy,
		base,
		source,
		note: `An estimate from prices, not a rate anyone dealt at: 1941’s rate, moved by how much more ${whose} prices had risen since than American ones (derived).${also} It could be several times out.`
	})),
	...(
		[
			[
				'X-MMJ',
				'MM-OCC',
				'Rangoon’s',
				' 1945 is the average to August, when these prices were 15 times March’s. Allied forces entered Rangoon in May, and the notes were given no value after the war.'
			],
			[
				'X-IDJ',
				'ID-OCC',
				'Jakarta’s (Batavia until December 1942)',
				' Near the end of the war three or four of these notes bought one old guilder, which would make it about 7 to the dollar.'
			]
		] as const
	).map(([id, economy, whose, also]) => ({
		id,
		economy,
		base: 1942,
		...(id === 'X-MMJ' ? { years: [1943, 1944, 1945] } : {}),
		source: 'boj-1947',
		note: `An estimate from prices, not a rate anyone dealt at: 1942’s rate, when Japan’s authorities kept the notes at par with the old money, moved by how much more ${whose} prices had risen since than American ones (derived).${also} It could be several times out.`
	}))
];
/** Money worth a fixed amount of one of those, whose own years are filled after it. */
export const R174_TIED_TO_PRICES: {
	id: CurrencyId;
	to: CurrencyId;
	ratio: number;
	years: number[];
	source: string;
	note: string;
}[] = [
	{
		id: 'X-CNJ',
		to: 'X-CNF',
		ratio: 1,
		years: [1943, 1944],
		source: 'boj-1947',
		note: `An estimate: one yuan of occupied Beijing, as Japan kept both officially at one yen. No prices were found for Inner Mongolia. Beijing’s rate is itself estimated from official prices, so this money was probably worth less. It could be several times out. ${cited(
			book('lon-yearbook-1942-44', 202, ['Peking yuan = Yen 1', 'Meng Chiang Yuan'])
		)}`
	},
	{
		id: 'X-VNQ',
		to: 'X-ICP',
		ratio: (350 * 6) / 600,
		years: [1943, 1944],
		source: 'un-syb-1948',
		note: `An estimate: 350 brass coins, of 6 zinc cash each, to the piastre, what it fell to in Annam when war broke out in September 1939, carried on. The piastre’s own rate is estimated from prices. It could be several times out. Practically nobody could change piastres into dollars. ${cited(
			sapequesPress(
				'L’Avenir du Tonkin, 11 September 1939',
				'la piastre ne vaut plus que trois cent cinquante sapèques'
			)
		)}`
	}
];
const FAVOURED_YEN = BIS_1943('so fixed as to give a high purchasing power to the Japanese yen');
const PIASTRE_FRANC = BIS_1943('corresponds to a rate of Fr.fcs 175.64 = £1');
/** Rates fixed by governments, kept for converting between the two: the dollar estimates don't follow them. */
export const R174_OWN: {
	id: CurrencyId;
	hub: CurrencyId;
	years: [number, number];
	value: number;
	source: string;
	note: string;
}[] = [
	{
		id: 'THB',
		hub: 'JPY',
		years: [1943, 1944],
		value: 1,
		source: 'bis-ar-1943',
		note: `One baht to the yen from April 1942, fixed by an agreement with Japan, which had troops in Thailand, not by a market. ${cited(BAHT_GOLD)}`
	},
	{
		id: 'X-ICP',
		hub: 'JPY',
		years: [1943, 1944],
		value: 1 / 0.976,
		source: 'bis-ar-1943',
		note: `97.60 yen to 100 piastres from January 1943, fixed between the French colonial government and Japan, which had troops in Indochina, not by a market. It favoured the yen. ${cited(PIASTRE_YEN)} ${cited(FAVOURED_YEN)}`
	},
	{
		id: 'X-ICP',
		hub: 'X-FRR',
		years: [1942, 1944],
		value: 1 / 10,
		source: 'bis-ar-1943',
		note: `Ten francs to the piastre, the official rate: the yen’s of January 1943 was worked out from it (derived: 0.976 yen at 14 pence, with 175.64 francs to the pound). ${cited(PIASTRE_FRANC)}`
	}
];
/** Equal to the yen by decree: how they're still changed for it in 1943–44. */
export const R174_YEN_PAR: CurrencyId[] = ['X-CNM', 'X-CNF'];
const OCCUPIED_CITES = [
	BIS_1945_RESTORED,
	BIS_1945_MALAYA,
	HKD_WITHDRAWN,
	BAHT_GOLD,
	PIASTRE_YEN,
	PIASTRE_FRANC,
	FAVOURED_YEN,
	GUILDER_1945,
	TAIPEI_RICE
];

// ── Years the converter still said had no rate (2027-01-01) ───────────────────
// Found by asking the app's own converter for every national currency and year since 1793.
/** Of points on a line, the average up to the last: rates read on dated days. */
const overDays = (points: readonly (readonly [day: number, rate: number])[]) =>
	points.slice(1).reduce((sum, [d, r], i) => {
		const [d0, r0] = points[i]!;
		return sum + ((r + r0) / 2) * (d - d0);
	}, 0) /
	(points.at(-1)![0] - points[0]![0]);

const KLOVLAND = [
	book('klovland-2004', 292, 'have been multiplied by four'),
	book('klovland-2004', 304, 'Table A1. Exchange rates monthly 1819 - 1914')
];
/** Speciedaler to the pound, 1819–74: each year's average of the month-ends, a quarter of the printed figure. */
export const SPECIEDALER = [
	...[6.124, 6.6672, 7.9794, 8.9855, 7.6211, 6.4672, 4.9459, 5.8461, 6.1083, 6.169, 6.2034, 6.1626],
	...[
		6.0872, 6.3315, 6.0519, 5.422, 5.1445, 5.0445, 5.0657, 5.1537, 4.9813, 4.7244, 4.4488, 4.4806
	],
	...[4.6575, 4.6039, 4.5544, 4.5599, 4.5316, 4.6035, 4.6382, 4.5853, 4.5247, 4.5612, 4.39, 4.3968],
	...[4.4723, 4.4861, 4.464, 4.4609, 4.4326, 4.4361, 4.4854, 4.475, 4.466, 4.4646, 4.4736, 4.4788],
	...[4.4944, 4.5372, 4.5387, 4.5019, 4.4882, 4.4988, 4.5161, 4.5323]
];
const NORWAY: CrossRate[] = SPECIEDALER.map((ratio, i) => ({
	id: 'X-NOR',
	to: 'GBP',
	year: 1819 + i,
	ratio,
	tier: 'B',
	source: 'norges-bank-fx',
	note: `What a pound cost at the Christiania exchange: the average of the ${i ? 'month-ends' : 'month-ends from April, when quotations began'} (derived), and the pound’s rate to the dollar.${i < 23 ? ' Until April 1842 the notes couldn’t be changed for silver at their face, and were worth less than it: 45% of it in July 1822.' : ''} ${cited(...KLOVLAND)}`
}));

const MOLDOVA_TABLE = book('wb-fsu-handbook-1996', 373, [
	'TABLE 7-1. Price indices and exchange rates',
	'MOLDOVA'
]);
const TURKMEN_TABLE = book('wb-fsu-handbook-1996', 465, [
	'TABLE 7-1. Price indices and exchange rates',
	'TURKMENISTAN'
]);
const TURKMEN_START = book(
	'imf-areaer-1994',
	522,
	'at the conversion rate of manat 1 to Russian ruble 500, and the official exchange rate was set at manat 2 per US$1'
);
/** Lei to the dollar, January to November 1993; the coupon was a thousandth of a leu. */
export const MOLDOVA_1993 = [0.5, 0.6, 0.7, 0.8, 0.9, 1.1, 1.0, 1.2, 1.4, 2.2, 3.4];
const ZAGREB_1991 = [
	book('skrabo-2010', 165, 'utvrđena na 55 hrvatskih dinara za 1 njemačku marku'),
	book('skrabo-2010', 165, 'na 48-50 u prosincu te 1991. godine')
];
const DENAR_PEG = wiki('Macedonian denar', [
	'The denar was introduced with a fixed exchange rate of 360 denars to the Deutsche Mark',
	'There was a devaluation in October 1992 and change to the basket peg, new devaluation in December 1992'
]);
const DENAR_1993 = book(
	'mk-nbrm-1993',
	32,
	'an increase from Denar 7.6556, at the beginning of the year'
);
const DENAR_PARALLEL = book(
	'mk-nbrm-1993',
	30,
	'the existence of parallel exchange rate, significantly higher than the official'
);
/** The mark's monthly averages to the dollar, May to December 1992 (BIS). */
const MARKS_1992 = [1.6207, 1.5742, 1.4903, 1.4516, 1.447, 1.4829, 1.5873, 1.5814];
/** 360 to the mark to September; then midway between 360 and the 765.56 (old denars) of January 1993. */
export const DENARS_1992 = mean(
	MARKS_1992.map((m, i) => m * (i < 5 ? 360 : Math.sqrt(360 * 765.56)))
);
const WON_2009 = book('kdi-2024-06', 105, ['1,200', '2,500', '3,824']);
const CRIBB = book('cribb-1981', 133, [
	'dropped during its first week of official circulation from f.5.00',
	'par with the NICA-guilder and still sinking'
]);
/** Dutch guilders to the Republic's rupiah at a Jakarta money-changer's: day of the run, and the rate. */
export const RUPIAH_1946 = overDays([
	[0, 5],
	[7, 2],
	[32, 1.5],
	[62, 1]
]);
export const RUPIAH_1947 = overDays([
	[0, 1],
	[45, 0.85],
	[81, 0.5],
	[181, 0.3]
]);
const silver = (grams: number) => 31.1034768 / grams;
const NO_LATER = 'No rate was found for these years';
const PROBED: CrossRate[] = [
	...NORWAY,
	{
		id: 'MDC',
		to: 'USD',
		year: 1993,
		ratio: 1000 * mean(MOLDOVA_1993),
		tier: 'D',
		source: 'wb-fsu-1996',
		note: `The average of the months from January to November, when the leu replaced the coupon at 1,000 to one (derived). A dollar went from about 500 coupons to 3,400. ${cited(MOLDOVA_TABLE)}`
	},
	{
		id: 'MDL',
		to: 'USD',
		year: 1993,
		ratio: 3.7,
		tier: 'D',
		source: 'wb-fsu-1996',
		note: `December’s average: the leu was introduced on 29 November. ${cited(MOLDOVA_TABLE)}`
	},
	{
		id: 'TMM',
		to: 'USD',
		year: 1993,
		ratio: 2,
		tier: 'D',
		source: 'wb-fsu-1996',
		note: `The official rate in November and December, set when the manat was introduced on 1 November. By the next April it was 33.5. ${cited(TURKMEN_TABLE, TURKMEN_START)}`
	},
	{
		id: 'HRD',
		to: 'USD',
		year: 1991,
		ratio: 55 * 1.567,
		tier: 'D',
		source: 'skrabo-2010',
		note: `For December, as the dinar was introduced on the 23rd: Croatia set it at 55 to the German mark, and a dollar was 1.567 marks (derived). It was changed at par for Yugoslavia’s dinars, of which exchange offices had asked 48 to 50 for a mark that month. ${cited(...ZAGREB_1991)}`
	},
	{
		id: 'MKN',
		to: 'USD',
		year: 1992,
		ratio: DENARS_1992,
		tier: 'D',
		source: 'mk-nbrm-1993',
		note: `An estimate of the official rate from May: 360 denars to the German mark, and from the devaluations of October and December midway between that and January 1993’s 765.56, with the mark’s monthly rate to the dollar (derived). The parallel rate was far higher, by how much isn’t said. ${cited(DENAR_PEG, DENAR_1993, DENAR_PARALLEL)}`
	},
	{
		id: 'KPW',
		to: 'USD',
		year: 2009,
		ratio: 38.24,
		tier: 'D',
		source: 'kdi-2024-06',
		note: `What a dollar cost on the market in October 2009, 3,824 old won, at the 100 to 1 of the currency reform that began on 30 November (derived). The new won fell fast: a year later a dollar cost over 1,000. ${cited(WON_2009)}`
	},
	{
		id: 'X-PLB',
		to: 'USD',
		year: 1945,
		ratio: 270,
		tier: 'D',
		source: 'pl-official-fx',
		note: 'What a dollar cost on Warsaw’s open market in October 1945, the only figure found for the year. No official rate was set until April 1946, at 100. Source: Federal Reserve, Review of Foreign Developments no. 37.'
	},
	...(
		[
			[
				1946,
				RUPIAH_1946,
				'from its issue at the end of October to December, when it fell from 5 guilders to 1'
			],
			[
				1947,
				RUPIAH_1947,
				'from January to July, when it fell from 1 guilder to 0.30; no later figure was found'
			]
		] as const
	).map(([year, guilders, when]): CrossRate => ({
		id: 'X-IDP',
		to: 'NLG',
		year,
		ratio: 1 / guilders,
		tier: 'D',
		source: 'cribb-1981',
		note: `The Republic of Indonesia’s rupiah at the largest money-changer’s in Jakarta: an average of ${Number(guilders.toPrecision(2))} guilders of the returning Dutch administration, ${when} (derived). Those guilders are taken at their official par with the Netherlands’, which few could deal at. Rates differed from region to region. ${cited(CRIBB)}`
	})),
	...[1810, 1811, 1812].map((year): CrossRate => ({
		id: 'NLG',
		to: 'GBP',
		year,
		ratio: Math.sqrt((2.358 / 0.2189) * (2.396 / 0.2669)),
		tier: 'D',
		source: 'clio-gbp',
		note: 'An estimate: no rate was found for 1810–1812, when the Netherlands was part of France, so it is taken midway between Clio Infra’s 10.8 guilders to the pound in 1809 and 8.98 in 1813 (derived).'
	})),
	{
		id: 'NLG',
		to: 'GBP',
		year: 1801,
		ratio: Math.sqrt((2.607 / 0.22) * (2.459 / 0.2231)),
		tier: 'D',
		source: 'clio-gbp',
		note: 'An estimate: no rate was found for 1801, so it is taken midway between Clio Infra’s 11.9 guilders to the pound in 1800 and 11 in 1802 (derived).'
	},
	// By the silver or gold in the coin, where its own years (missing-currencies.ts, allen-unger.ts) leave gaps.
	...(
		[
			[
				'X-CHZ',
				1793,
				1820,
				'XAG',
				Math.sqrt(10.44 * 10.63),
				'D',
				'kelly-zurich',
				'The gulden’s silver, taken midway between the 10.44 g of 1780 and the 10.63 g of 1821 (derived).'
			],
			[
				'X-CHZ',
				1822,
				1850,
				'XAG',
				Math.sqrt(10.63 * 10.5),
				'C',
				'kelly-zurich',
				'The gulden’s silver, taken midway between the 10.63 g of 1821 and the 10.5 g of 1851 (derived).'
			],
			[
				'X-CHG',
				1799,
				1815,
				'XAG',
				2.138,
				'D',
				'kelly-geneva',
				'The florin’s silver, 2.138 g, as before 1798. Geneva was part of France until 1813, and French money was legal there; the old money’s own rate wasn’t found.'
			],
			[
				'X-ESB',
				1809,
				1849,
				'XAG',
				12.78,
				'D',
				'allen-unger-europe',
				`${NO_LATER}: the lliura’s 12.78 g of silver in 1808 is carried on. It was money of account.`
			],
			[
				'X-ESY',
				1801,
				1858,
				'XAG',
				16.23,
				'D',
				'allen-unger-europe',
				`${NO_LATER}: the lliura’s 16.23 g of silver in 1770–1800 is carried on. It was money of account.`
			],
			[
				'X-INP',
				1793,
				1799,
				'XAG',
				31.1034768 / Math.sqrt(2.77778 * 2.91368),
				'D',
				'wiki-goa-rupia',
				'Taken at par with the Mughal rupee’s silver, midway between the years before and after (derived).'
			],
			[
				'X-INH',
				1818,
				1818,
				'XAU',
				2.725,
				'C',
				'chalmers-1893',
				'The star pagoda’s legal 2.725 g of fine gold, as in the years before. Madras changed its accounts to the rupee in 1818.'
			],
			[
				'X-SVR',
				1877,
				1877,
				'XAG',
				31.1034768 / 11.059,
				'D',
				'young-1925',
				'Taken as an eighth of a silver peso of 25 g at .900, as in the years before (derived).'
			],
			[
				'X-PTI',
				1793,
				1800,
				'XAU',
				13.145 / 6400 / 1.25,
				'D',
				'wiki-portuguese-peca',
				'The mainland real’s gold, 0.002054 g, at 1.25 island réis to the real (derived). The premium is an average.'
			],
			[
				'X-NOR',
				1816,
				1818,
				'XAG',
				25.28,
				'D',
				'norges-bank-fx',
				'The speciedaler’s legal 25.28 g of silver. Notes weren’t changed for it and were worth less, by how much wasn’t found: in April 1819, when quotations began, 18% less.'
			]
		] as const
	).flatMap(([id, from, to, metal, grams, tier, source, note]) =>
		Array.from({ length: to - from + 1 }, (_, i): CrossRate => ({
			id,
			to: metal as CurrencyId,
			year: from + i,
			ratio: silver(grams),
			tier,
			source,
			note
		}))
	)
];

const SYDNEY_STERLING = butlin1953(
	129,
	'in February 1819 Store receipts were accepted for bills on the Treasury at par'
);
const CEYLON = (page: number, quote: string) => book('chalmers-1893', page, quote);
const TIMOR_1976 = read(
	'UN General Assembly, resolution 31/53 of 1 December 1976, as copied by the East Timor and Indonesia Action Network',
	'https://etan.org/etun/genasRes.htm',
	'Rejects the claim that East Timor has been integrated into Indonesia'
);
const PROBED_PEGS: Peg[] = (
	[
		[
			'X-BZH',
			'X-GTP',
			1,
			1894,
			1894,
			'B',
			'The Guatemalan dollar was the standard from 1887, until the gold dollar replaced it that year.',
			book('chalmers-1893', 145, 'the Guatemalan dollar was made the standard of value')
		],
		[
			'X-TWY',
			'X-TWL',
			1,
			1946,
			1946,
			'D',
			'The Bank of Taiwan, by then under the Republic of China, replaced the yen one for one in May 1946 with what is now called the Old Taiwan dollar. This is that dollar’s rate for the months after.',
			wiki('Old Taiwan dollar', 'replacement for the Taiwan yen at the rate of one to one')
		],
		[
			'X-PAP',
			'GBP',
			1,
			1927,
			1927,
			'B',
			'One Palestine pound was one pound sterling.',
			wiki('Palestine pound', '1:1 with sterling and divided into 1,000 mils')
		],
		[
			'X-PAP',
			'GBP',
			1,
			1948,
			1949,
			'C',
			'One Palestine pound was one pound sterling. Its notes stayed in use after the Mandate ended in May 1948, until Israel’s pound, Jordan’s dinar and, in Gaza in 1951, Egypt’s pound replaced them.',
			wiki('Palestine pound', [
				'1:1 with sterling and divided into 1,000 mils',
				'In the Gaza Strip, the Palestine pound continued to circulate until April 1951'
			])
		],
		[
			'FRF',
			'X-FRR',
			1 / 100,
			1959,
			1959,
			'B',
			'One new franc was 100 old ones. It was introduced on 1 January 1960.',
			book(
				'imf-ar-1960',
				127,
				'A "new franc," equivalent to 100 old francs, was made legal tender on January 1 in France'
			)
		],
		[
			'SKK',
			'CSK',
			1,
			1992,
			1992,
			'B',
			'At par with the Czechoslovak koruna, which it replaced on 8 February 1993.',
			book('sk-27-1993', 1, 'Dňom prechodu na slovenskú menu je 8. február 1993.')
		],
		[
			'RUR',
			'SUR',
			1,
			1991,
			1991,
			'D',
			'At par with the Soviet rouble, which it continued.',
			wiki('Russian ruble', 'The currency replaced the Soviet ruble at par')
		],
		[
			'MDC',
			'RUR',
			1,
			1992,
			1992,
			'D',
			'The coupon replaced the rouble at par, so the rouble’s rate for the year is taken.',
			wiki('Moldovan cupon', 'It replaced the Soviet rouble at par')
		],
		[
			'IQD',
			'GBP',
			1,
			1931,
			1931,
			'C',
			'One Iraqi dinar was one pound sterling. It was first issued in April 1932.',
			wiki('Iraqi dinar', 'The dinar was pegged at par with sterling until 1959')
		],
		[
			'X-LSP',
			'X-FRR',
			1 / 20,
			1919,
			1919,
			'B',
			'One pound was 20 French francs.',
			wiki(
				'Syrian pound',
				'The pound (or livre in French) was introduced in 1919 and was set at a value of 20 francs.'
			)
		],
		[
			'BEF',
			'X-FRR',
			1,
			1831,
			1831,
			'C',
			'One Belgian franc was one French franc. It was introduced in 1832.',
			wiki('Belgian franc', 'which was equivalent to the French franc')
		],
		[
			'TPE',
			'PTE',
			1,
			1976,
			1976,
			'C',
			'One Timorese escudo was one Portuguese escudo. Indonesia, which had invaded in December 1975, brought in its rupiah. The UN General Assembly rejected its claim to have integrated the territory.',
			book(
				'pt-dg-277-1957',
				1278,
				'A unidade monetária da província de Timor é o escudo, trocável ao par pelo escudo da metrópole'
			)
		],
		[
			'X-NSD',
			'GBP',
			5,
			1871,
			1871,
			'B',
			'The colony’s law made the sovereign five dollars. Canada’s dollar replaced it on 1 July 1871.',
			novaScotia1864(
				320,
				'a sovereign, being of full weight at the rate of one pound sterling or five dollars'
			)
		],
		[
			'X-NSC',
			'GBP',
			1.25,
			1860,
			1860,
			'B',
			'£125 of Nova Scotia’s currency to £100 sterling, until the province’s dollar replaced it that year.',
			mccullough1983(
				89,
				'The change was apparently complete in 1837 and from that date until Nova Scotia adopted decimal currency in 1860 the par was £125'
			)
		],
		[
			'X-PEC',
			'GBP',
			1.5,
			1871,
			1871,
			'B',
			'The sovereign was rated at 30 shillings, until the act of 1871 brought in the dollar.',
			mccullough1983(84, 'in 1848 Prince Edward Island adopted a par of £150 currency')
		],
		[
			'X-ICP',
			'MXP',
			1,
			1885,
			1887,
			'C',
			'Taken as the Mexican silver dollar it was struck to match. In 1888, when the piastre has a rate of its own, the two were the same to within 1%.',
			wiki(
				'French Indochinese piastre',
				'The piastre was initially equivalent to the Spanish silver dollar or Philippine peso or Mexican peso'
			)
		],
		[
			'X-NIG',
			'NLG',
			1,
			1817,
			1853,
			'D',
			'Taken at par with the Dutch guilder. The colony’s copper and paper were worth less than silver for much of this time, by how much wasn’t found.',
			wiki('Netherlands Indies gulden', 'in earlier years regular Dutch coins of')
		],
		[
			'X-ITN',
			'X-FRR',
			1 / 4.25,
			1861,
			1861,
			'B',
			'United Italy took the piastra of 1.2 ducats at 5.1 lire, 4.25 to the ducat (derived), and a lira was a French franc.',
			wiki('Two Sicilies ducat', 'a rate of 1 piastra = 5.1 lire was established')
		],
		[
			'X-GHA',
			'GBP',
			40 / 9,
			1889,
			1889,
			'B',
			'Gold dust at its legal £3 12s the ounce, 4s 6d the ackie, until the colonial government demonetised it on 12 April 1889.',
			book('chalmers-1893', 215, 'to demonetise gold dust and nuggets')
		],
		[
			'X-JMP',
			'GBP',
			1,
			1840,
			1840,
			'B',
			'The currency of the United Kingdom, made Jamaica’s from 31 December 1840.',
			book(
				'chalmers-1893',
				111,
				'That existing contracts in local currency should be settled at the rate of 166'
			)
		],
		[
			'X-PEL',
			'PES',
			1 / 10,
			1931,
			1931,
			'C',
			'One libra was ten silver soles. It went out of use as Peru left the gold standard.',
			wiki('Peruvian libra', 'It was fixed in value to 10 soles de plata')
		],
		[
			'X-SUB',
			'USD',
			5.3,
			1947,
			1947,
			'D',
			'The State Bank’s official rate, until the reform of December 1947 replaced these notes. On the black market a dollar bought far more.',
			GOSBANK
		],
		[
			'X-TZR',
			'INR',
			1,
			1915,
			1920,
			'D',
			'The silver rupie, taken at par with India’s. British and Belgian forces occupied the colony in 1916. The paper the Germans issued in the war was worth less.',
			wiki('German East African rupie', [
				'The Rupie was initially equivalent to the Indian rupee.',
				'German East Africa was occupied by British and Belgian forces'
			])
		],
		[
			'X-PGM',
			'X-DEP',
			1,
			1915,
			1915,
			'C',
			'Taken at the German mark. Australia occupied the colony in 1914 and replaced the mark with its pound in 1915.',
			wiki(
				'New Guinean mark',
				'It was equal to the German Mark, which was also legal tender in the colony.'
			)
		],
		[
			'X-PLM',
			'X-DEP',
			1,
			1917,
			1918,
			'C',
			'The marka was made equal to the German mark when the German occupation authorities set it up in December 1916.',
			wiki('Polish marka', 'equivalent to the German mark')
		],
		[
			'X-DET',
			'X-DEG',
			1 / 3,
			1873,
			1873,
			'B',
			'The coinage act of 9 July 1873 counted the thaler at three marks.',
			doc('de-muenzgesetz-1873', 'der Thaler zum Werthe von 3 Mark')
		],
		[
			'X-SER',
			'SEK',
			1,
			1873,
			1873,
			'B',
			'One riksdaler riksmynt became one krona under the act of 1873.',
			book('se-rskr-1873-97', 40, 'en Krona räknas lika med En Riksdaler Riksmynt')
		],
		[
			'X-TZS',
			'INR',
			8 / 17,
			1908,
			1908,
			'B',
			'The Zanzibari rupee replaced the dollar (ryal) at 2⅛ rupees.',
			doc('syb-1896', 'The dollar has a fixed value of 2 rupees 2 annas')
		],
		[
			'X-NIR',
			'USD',
			1,
			1912,
			1912,
			'C',
			'The conversion law of 20 March 1912 gave the córdoba the gold of a US dollar: 1.672 g at .900 (derived). Notes were exchanged for it from March 1913.',
			book('ni-conversion-1912', 1, [
				'contendrá un gramo y seiscientos setenta y dos miligramos de oro'
			])
		],
		[
			'X-CDK',
			'USD',
			50,
			1963,
			1963,
			'D',
			'The official rate of Katanga’s government, until the Congo took over its money, one for one, in January 1963. The market paid much less for it.',
			read(
				'International Bank for Reconstruction and Development (1964). The Economy of the Republic of Congo (Léopoldville), vol. 2, report AF-23a, “Currency Equivalents”',
				'https://documents1.worldbank.org/curated/en/867701468028818383/pdf/multi0page.pdf#page=2',
				['Franc katangais (FK)', 'U. S. $1.00 = FK 50']
			)
		],
		[
			'X-MUL',
			'X-FRR',
			2,
			1822,
			1839,
			'D',
			'Two livres to the franc on Bourbon (Réunion), a London handbook’s round figure of 1821. The Spanish dollar passed there at 11 livres in 1824.',
			book('kelly-cambist-1821', 110, '2 of which equal 1 French Franc')
		],
		[
			'X-LKR',
			'GBP',
			Math.sqrt((28 / 3) * (80 / 7)),
			1806,
			1811,
			'D',
			'An estimate, 10.3 rix-dollars to the pound: midway between the 1s 9d of 1812, which the government fixed, and the 9⅓ of the years to 1805 (derived). From the end of 1805 bills were sold at what bidders offered, and the money fell.',
			CEYLON(353, 'invited public tenders at competition rates')
		],
		[
			'X-LKR',
			'GBP',
			Math.sqrt(18 * 15),
			1814,
			1824,
			'D',
			'An estimate, 16.4 rix-dollars to the pound: midway between 18 at the end of 1813 and about 15 in 1825 (derived). The money was paper that couldn’t be changed for silver.',
			CEYLON(
				354,
				'Inconvertible paper, with subsidiary coins, now formed the local standard of value'
			)
		],
		[
			'X-AUC',
			'GBP',
			1.5,
			1816,
			1816,
			'D',
			'Taken at the 50% premium on sterling of late 1815. It rose further through 1816, by how much isn’t said, until “currency” notes were forbidden in November.',
			butlin1953(104, 'throughout 1816 was deliberately increased')
		],
		[
			'X-AUC',
			'GBP',
			1.015,
			1817,
			1818,
			'C',
			'Only notes in sterling were allowed from 23 November 1816. The Bank of New South Wales charged 1 to 2% for bills on London until August 1818, and 1% after: 1.5% is taken (derived).',
			SYDNEY_STERLING
		],
		[
			'X-AUC',
			'GBP',
			1,
			1819,
			1821,
			'C',
			'At par with sterling: from February 1819 bills on London were sold at par.',
			SYDNEY_STERLING
		],
		[
			'X-AUC',
			'GBP',
			(1.025 + 1.09) / 2,
			1822,
			1822,
			'D',
			'The middle of the two premiums on bills on London that are known for the year: 2½% from June and 8 to 10% in November (derived).',
			butlin1953(154, 'temporarily sell bills on the Treasury at a premium of 21')
		],
		[
			'X-AUC',
			'GBP',
			60 / 52,
			1829,
			1829,
			'C',
			'The Spanish dollar was five shillings of currency, and the government took it at 4s 4d sterling until 15 August 1829.',
			butlin1953(
				179,
				'At 4s. 4d. sterling per dollar the local valuation of 5s. “currency” represented a premium of 15.38 per cent.'
			)
		]
	] as const
).map(([id, to, ratio, from, until, tier, note, cite]) => ({
	id,
	to,
	ratio,
	years: [from, until],
	tier,
	note: `Derived from a fixed rate. ${note}`.replace(
		'Derived from a fixed rate. An estimate',
		'An estimate'
	),
	cite,
	...(id === 'TPE' && { also: [TIMOR_1976] })
}));
const PROBED_CITES = [
	...KLOVLAND,
	MOLDOVA_TABLE,
	TURKMEN_TABLE,
	TURKMEN_START,
	...ZAGREB_1991,
	DENAR_PEG,
	DENAR_1993,
	DENAR_PARALLEL,
	CRIBB
];

// ── Single years and short-lived money still empty on 2027-01-02 ──────────────
const LIGANDA = (country: string, code: string, quote: string | string[]): Citation =>
	read(
		`Liganda, Monetary History: ${country} (currency units)`,
		`https://liganda.ch/ligmohi/${code}_ccyunit.html`,
		quote
	);
/** 20 gold francs, 5.80645 g fine, in dollars of 1.50463 g, and in perpera of 0.304878 g. */
const NAPOLEON_USD = 5.80645 / 1.50463;
const NAPOLEON_PAR = 5.80645 / 0.304878;
/** Late in 1915 one cost 30 perpera of paper, and 31½ from the Serbian-French bank. */
export const PERPER_1915 = between(NAPOLEON_PAR, (30 + 31.5) / 2) / NAPOLEON_USD;
const PERPER_GOLD = doc('novakovic-perper', [
	'u danima kapitulacije Srbije plaćan 1 napoleon džor 30 perpera u papiru',
	'1500 komada napoleona džora po 35 din, ili 31 1/2 perpera u papiru po komadu'
]);
const geometric = (xs: readonly number[]) => Math.exp(mean(xs.map(Math.log)));
export const GOLD_YUAN_1948 = [4.5, 9, 38.5, 75.7];
export const GOLD_YUAN_1949 = [289, 1884.34, 8898.46, 813_880, 23_280_000];
/** Officially 4 to the dollar at first, and 100,000 to the People's Bank's yuan at the end. */
export const GOLD_YUAN_FALL = book(
	'bundesbank-metadata',
	53,
	'5 June 1949: Introduction of the jen min pi; conversion rate: 100,000 gold yuan = 1 jen min pi'
);
const PEOPLES_PEIPING = FRUS(
	'1949, vol. IX',
	'frus1949v09/d691',
	'document 691',
	'the consul general at Peiping, 15 February 1949',
	[
		'at the beginning of January the rate of exchange in “liberated areas” in North China was three GY to one PB'
	]
);
const PEOPLES_FIRST = read(
	'The Paper (澎湃新闻), 2019, on the renminbi’s rate from 1949',
	'https://www.thepaper.cn/newsDetail_forward_3992983',
	['1949年1月18日，中国人民银行首次正式公布人民币汇率', '1949年，1美元兑80元旧人民币']
);
const PEOPLES_NANKING = FRUS(
	'1949, vol. IX',
	'frus1949v09/d761',
	'document 761',
	'Nanking, 12 July 1949',
	['Announcement official rate started May 16th at PN 545', 'July 12th, 1800']
);
const PEOPLES_DECEMBER = FRUS(
	'1949, vol. IX',
	'frus1949v09/d782',
	'document 782',
	'Washington, 10 December 1949',
	['has moved since April of this year from 1 to 600 to the present 1 to 18,000']
);
/** Months from 1 January 1949, and the People's Bank's yuan to the dollar; its ends are carried. */
const PEOPLES_YUAN: [number, number][] = [
	[0, 80],
	[0.6, 80],
	[3.5, 600],
	[4.5, 545],
	[5.2, 770],
	[5.45, 1500],
	[6.4, 1800],
	[11.3, 18_000],
	[12, 18_000]
];
export const PEOPLES_YUAN_1949 = mean(
	Array.from({ length: 12 }, (_, i) => logLine(PEOPLES_YUAN, i + 0.5))
);
/** December 1922's gold price at Tiflis, in dollars: 235 million Azerbaijani and 190 million Armenian roubles for ten. */
const GOLD_TEN_USD = 7.7423 / 1.50463;
export const AZERBAIJAN_END = 235e6 / GOLD_TEN_USD;
export const ARMENIA_END = 190e6 / GOLD_TEN_USD;
/** One Transcaucasian or Georgian rouble was 100 Azerbaijani or 150 Armenian ones in January 1923. */
export const CAUCASUS_START = between(AZERBAIJAN_END / 100, ARMENIA_END / 150);
const CAUCASUS_GOLD = read(
	'Заря Востока (Tiflis), no. 163, December 1922, p. 3 (National Parliamentary Library of Georgia)',
	'https://dspace.nplg.gov.ge/handle/1234/465196',
	['Золотая 10 р.—235.000.000.', 'Зол. 10 руб.—190.']
);
/** What one gold rouble was exchanged for in April 1924. */
export const CAUCASUS_1924 = 12_500_000_000;
/** Dollar notes at Tiflis on 31 December 1923, the official rate. */
export const CAUCASUS_DECEMBER_1923 = 99_000_000;
const CAUCASUS_END = read(
	'Заря Востока (Tiflis), no. 552, April 1924, p. 4 (National Parliamentary Library of Georgia)',
	'https://dspace.nplg.gov.ge/bitstream/1234/474833/1/Zaria_Vostoka_1924_N552.pdf',
	'12.500.000.000 руб. закзнаками за 1 рубль золотом'
);
const CAUCASUS_TIFLIS = read(
	'Заря Востока (Tiflis), no. 466, January 1924, p. 6, the exchange’s bulletin of 31 December 1923, in thousands of roubles (National Parliamentary Library of Georgia)',
	'https://dspace.nplg.gov.ge/bitstream/1234/474233/1/Zaria_Vostoka_1924_N466.pdf',
	'99.000'
);
const JAPANESE_GUILDERS = [
	book('cribb-1981', 125, [
		'by the end of March',
		'in the following months, reaching f. 10 in June'
	]),
	book('cribb-1981', 128, 'had stabilized at around 1:15-20')
];
/** Japanese guilders to one of the Dutch administration's on Java, 6 March to October 1946 (day of the run, rate). */
export const JAPANESE_GUILDERS_1946 = overDays([
	[0, 100 / 3],
	[25, 25],
	[101, 10],
	[218, 17.5]
]);
/** Guilders to roepiah ORI: 3⅓ in mid-1947 (Cribb), 175 on 13 March 1950, at a steady rate between. */
export const ORI_PER_GUILDER = [1948.5, 1949.5].map(
	(year) => (10 / 3) * (175 / (10 / 3)) ** ((year - 1947.5) / (1950.2 - 1947.5))
) as [number, number];
export const ORI_END = LIGANDA('Indonesia', 'ID', '1 : 175 Indonesian (ORI) Rupiah');
const ORI_NOTE =
	'An estimate that could be several times out: as if the Republic of Indonesia’s money had fallen at a steady pace from July 1947, when a guilder was worth 3⅓, to March 1950, when it was exchanged at 175 (derived). No dated rate was found between.';
export const CHINA_1945 = LIGANDA('China', 'CN', [
	'1 Chinese Dollar (1935) = 0.1 Manchurian Yuan',
	'1 Chinese Dollar (1935) = 2.50 Meng-Chiang Yuan'
]);
const THEAL_HALF = read(
	'Theal, G. M. (1889). History of South Africa: The Republics and Native Territories from 1854 to 1872. London: Swan Sonnenschein, p. 215',
	ia('historysouthafr03theagoog'),
	'the paper previously issued was not current at more than half its nominal value'
);
const THEAL_1865 = read(
	'Theal, G. M. (1889). History of South Africa: The Republics and Native Territories from 1854 to 1872. London: Swan Sonnenschein, p. 157',
	ia('historysouthafr03theagoog'),
	'they soon fell greatly in value compared with gold or silver'
);
const CEYLON_COINS = book(
	'codrington-1924',
	145,
	'Value of rix-dollar calculated on that of various coins'
);
const LEFT_CROSS: CrossRate[] = [
	{
		id: 'X-CNG',
		to: 'USD',
		year: 1948,
		ratio: geometric(GOLD_YUAN_1948),
		tier: 'E',
		source: 'shanghai-prices-1958',
		note: `The geometric mean of Shanghai’s market rates from September to December (derived). The official rate was 4 when this money began on 19 August, and the government ordered people to hand in their dollars for it; by December the market’s was about 76. The monthly rates are in ${GOLD_BOOK}.`
	},
	{
		id: 'X-CNG',
		to: 'USD',
		year: 1949,
		ratio: geometric(GOLD_YUAN_1949),
		tier: 'E',
		source: 'shanghai-prices-1958',
		note: `The geometric mean of Shanghai’s market rates from January to May (derived). They went from 289 to 23 million, so it is right for no month but March or April. The monthly rates are in ${GOLD_BOOK}.`
	}
];
export const MANCHURIA_1945 = LIGANDA(
	'China',
	'CN',
	'1 Chinese Dollar (1935) = 0.1 Manchurian Yuan'
);
const KORUNA_1945 = doc(
	'cs-91-1945',
	'Československá koruna nahrazuje v poměru 1 : 1 dosavadní korunové měnové jednotky (Kč, K, Ks) ve všech právních poměrech'
);
export const PEIPING_1945 = FRUS(
	'1945, vol. VII',
	'frus1945v07/d915',
	'document 915',
	'the vice consul at Peiping, 28 December 1945',
	[
		'conversion of puppet FRB notes into CNC or fapi in accordance with the 5 to 1 rate will begin here'
	]
);
const THEAL_1873 = read(
	'Theal, G. M. (1919). History of South Africa from 1873 to 1884, vol. 1. London: Allen & Unwin, p. 248',
	ia('historyofsouthaf01gmth'),
	'in gold with which to redeem the paper currency'
);
// ── The Korean yang and three more, 1800–1900 ────────────────────────────────
const DALLET = (page: number, quote: string) =>
	read(
		`Dallet, Ch. (1874). Histoire de l’Église de Corée, vol. 2. Paris: Palmé, p. ${page}`,
		ia('histoiredeleglis0000parc'),
		quote
	);
const DALLET_INTRO = read(
	'Dallet, Ch. (1874). Histoire de l’Église de Corée, vol. 1. Paris: Palmé, introduction, pp. XLI and CLXXII',
	ia('histoiredelgli01dall'),
	[
		'cent cinquante sapèques (deux ou trois francs)',
		'deux sapèques et demie valent un sou de France'
	]
);
const DALLET_1839 = DALLET(136, '500 taëls coréens, environ 1,280 francs de notre monnaie');
const OPPERT = read(
	'Oppert, E. (1880). A Forbidden Land: Voyages to the Corea. London: Sampson Low, pp. 146–147',
	ia('forbiddenlandvoy00oppe'),
	[
		'All business transactions are concluded in this coin, 1100 of which go to a Mexican dollar (about four shillings sterling).',
		'For the past few years how- ever false copper money has been coined'
	]
);
const REPOSITORY = (page: string, quote: string | string[]) =>
	read(
		`The Korean Repository, vol. 1 (1892). Seoul: Trilingual Press, ${page} (read on the page image)`,
		ia(
			'kwon_translationofofficialreportconcerningtheattackontheroyalpalaceatseoulkoreaandthemurdero_v1_1896'
		),
		quote
	);
const REPOSITORY_1891 = REPOSITORY('p. 32', [
	'depreciated still further during 1891 and at one time stood below 3300 to the dollar',
	'During the month of December it fluctuated between 2700-3000'
]);
const REPOSITORY_1892 = REPOSITORY('pp. 240, 292, 324, 351 and 380', [
	'(3000 cash) coins to the dollar',
	'Cash changed at 3230 per yen during the month.',
	'Cash changed at 3300 per yen during the month.',
	'Cash changed for 3230 per yen.',
	'Cash changed for 3220 to 3250 per yen during the month.'
]);
const BISHOP_1894 = read(
	'Bishop, I. L. (1898). Korea and Her Neighbors. New York: Revell, p. 66',
	ia('koreaandherneig02birdgoog'),
	'the only coin accepted was the cash, of which at that time 3,200 nominally went to the dollar'
);
const GRIFFIS_KOREA = read(
	'Griffis, W. E. (1882). Corea: The Hermit Nation. New York: Scribner, p. 452 (read on the page image)',
	ia('coreahermitnatio00grif_0'),
	[
		'100 Corean sapek = 1 franc, or 10 pence, or 19 cents',
		'1 tael or ounce of silver = 670, 640, or 630 cash, according to the varying rates of exchange'
	]
);
const MANGI_YORAM = read(
	'萬機要覽 (Man’gi yoram, 1808), 財用編五',
	'https://zh.wikisource.org/wiki/萬機要覽/財用編五',
	'甲辰。銀七千五百四十兩。錢六萬九千六百八十四兩。{{*|都折價錢九萬八千六百四十二兩。}}'
);
/** A Japanese book read on the page images of the National Diet Library: `image` is the image’s number. */
const ndl = (citation: string, pid: number, image: number, quote: string | string[]) =>
	read(citation, `https://dl.ndl.go.jp/pid/${pid}/1/${image}`, quote);
const PUSAN_1877 = ndl(
	'石幡貞 (1878). 朝鮮帰好余録, vol. 1. Tokyo: the author, leaf 39',
	894217,
	51,
	'韓錢六百五十文。畧低我金壹圓。'
);
const WONSAN_1880 = ndl(
	'外務省 (1886). 通商彙編, vol. 1, p. 102, Wonsan’s report for December 1880',
	804354,
	60,
	'方今居留地內我紙幣ト交換ノ比較ハ一圓ニ付三百三十三文三分'
);
const PUSAN_1882 = ndl(
	'農商務省商務局. 商況年報 明治15年度前編, p. 167',
	803143,
	101,
	'韓錢一貫文ニ付我通貨三圓十五錢'
);
const PUSAN_1883 = ndl(
	'外務省 (1886). 通商彙編, vol. 3, p. 250, with vol. 2, image 75, for January to June',
	804356,
	133,
	'朝鮮國釜山港韓錢相塲一覽表 明治十六年自七月至十二月'
);
const PUSAN_1884 = ndl(
	'外務省 (1886). 通商彙編, vol. 4, p. 215, with vol. 5, p. 331, for July to December',
	804357,
	121,
	'朝鮮國釜山港韓錢相塲一覽表 明治十七年自一月至六月'
);
const SEOUL_1885 = ndl(
	'外務省 (1886). 通商彙編, vol. 6, p. 182, Seoul’s report of 22 June 1885',
	804359,
	106,
	'壹文錢ハ格外ニ高ク五文錢ニ比スレバ一倍以上ノ高直故ニ十八割內外ナリ'
);
const PUSAN_1887 = ndl(
	'松田行蔵 (1888). 朝鮮国慶尚忠清江原道旅行紀事. Pusan: 商法会議所, explanatory notes',
	766890,
	1,
	'一百文ヲ以テ我拾五錢五厘ニ替ヘ'
);
const PUSAN_1889 = ndl('実利通信, no. 1 (April 1889), p. 38', 902352, 22, [
	'目下當港の市價七百文「十四割にて九十八錢」',
	'昨年初夏頃迄は一疋に付韓錢八百文(十五割'
]);
const PUSAN_1891 = ndl(
	'林武一 (1891). 朝鮮案内. Tokyo: the author, pp. 72–73 and 110',
	766882,
	72,
	['昨年秋以來相庭非常ニ騰貴シ昨今尙ホ二十二割ト云フ', '壹貫文ハ我カ通貨金貳圓貳拾錢ナリ']
);
/** Pusan quoted the yen price of 1,000 coins in tenths of a yen (割): 20 was two yen. A yang is 100 coins. */
const fromWari = (wari: number) => 100 / wari;
/** Yang to the franc in 1839 and in the missionaries’ years after; and to the dollar after the bad money of 1866. */
const YANG_1839 = 500 / 1280;
const YANG_MISSION = 1 / 2;
const YANG_1868 = 11;
const YANG_1877 = 6.5;
const YANG_WONSAN = 3.333;
/** The printed averages of 1881 and 1882, and means of the twelve months’ daily rates in 1883 and 1884. */
const WARI_1881 = 29.44;
const WARI_1882 = 31.27;
const WARI_1883 = mean([
	32.62, 32.56, 30.85, 31.8, 30.05, 27.88, 25.88, 25.9, 24.43, 21.06, 18.92, 19.12
]);
const WARI_1884 = mean([
	17.55, 17.43, 20.93, 19.46, 17.99, 18.7, 19.68, 20.29, 19.4, 18.94, 17, 17.84
]);
/** From 1892 Seoul’s market counted each coin, old or new, as five cash: a yang of 100 coins was 500. */
const SEOUL_COUNT = 500;
const SEOUL_DECEMBER_1891 = (2700 + 3000) / 2 / SEOUL_COUNT;
const YANG_1892 = (3230 + 3300 + 3230 + 3235) / 4 / SEOUL_COUNT;
const BISCOE = read(
	'Adamec, L. W., ed. (1980). Historical and Political Gazetteer of Afghanistan, vol. 5: Kandahar. Graz: Akademische Druck- u. Verlagsanstalt, p. XIII, after Capt. W. Biscoe’s report of 1879–80',
	ia('dli.pahar.3558'),
	['The following is the relative value in Indian coinage', '1 Kabuli rupee']
);
/** Kabul rupees to the Indian: Vigne's two-thirds in 1836, 13 annas 4 pies in 1879–80. */
const KABULI_1836 = 1.5;
const KABULI_1880 = 16 / (13 + 4 / 12);
/** Twelve pence against sixteen, about 1898. */
const KABULI_1898 = 16 / 12;
const KISHEN_SINGH = read(
	'Rhodes, N. G. (1983). The Gaden Tangka of Tibet. Oriental Numismatic Society Occasional Paper 17, p. 4',
	'https://orientalnumismaticsociety.org/archive/OP_017.pdf',
	'Both were equal in value at 6 annas'
);
const ELLIOT_COWRIES = doc(
	'prinsep-1858-2',
	'as many as 6,600 Cowrees may be obtained for the rupee'
);
const KABULI_1840 = read(
	'Vigne, G. T. (1840). A Personal Narrative of a Visit to Ghuzni, Kabul, and Afghanistan. London: Whittaker, p. 373',
	ia('dli.pahar.0269'),
	'averaging about two-thirds of the value of those of Hindustan'
);
const LENZ = read(
	'Lenz, O. (1884). Timbuktu: Reise durch Marokko, die Sahara und den Sudan, vol. 2. Leipzig: Brockhaus, p. 156',
	ia('timbuktureisedur02lenz'),
	['Barth erwähnt, dass 3000 Schnecken einem spanischen Thaler entsprechen', '4500 Stück']
);
const JAIME = read(
	'Jaime, G. (1894). De Koulikoro à Tombouctou. Paris: Les Libraires associés, chapter XI',
	ia('dekoulikorotom00jaim'),
	['cours de Koulikoro (89-90)', 'ce qui fait que 1000 n’est que 800']
);
const PIETRI = read(
	'Pietri, C. (1885). Les Français au Niger: voyages et combats. Paris: Hachette, p. 41, n. 1',
	ia('lesfranaisaunig00pietgoog/page/n62'),
	'Actuellement à Ségou trois mille cauris valent cinq francs en argent.'
);
const BAILLAUD_COWRIES = read(
	'Baillaud, É. (1902). Sur les routes du Soudan. Toulouse: Privat, p. 71',
	ia('surlesroutesduso00bail/page/n96'),
	[
		'lorsque nous disons que l’on a 5000 cauris pour 5 francs, il faut comprendre 50 fois 80, soit, dans notre numération, 4000'
	]
);
/** Jaime’s 1,000 for 2 francs, by the Bambara count: 800 shells. */
const JAIME_PER_FRANC = 800 / 2;
const PIETRI_PER_FRANC = 3000 / 5;
/** Travellers on cowries (R-174, 2027-01-02). In Bambara a "hundred" is 80 and a "thousand" 800. */
const MAGE_COWRIES = doc('mage-1868', [
	'Sa valeur sur les bords du haut Niger est d’à peu près 3 francs le mille',
	'que 1000 (_guiné oguinaïé_) n’est que 800'
]);
const GALLIENI = read(
	'Gallieni, J. (1885). Voyage au Soudan français (Haut-Niger et pays de Ségou), 1879–1881. Paris: Hachette, p. 380',
	ia('missiondexplorat00gall/page/n389'),
	'On nous donnait généralement de 3 à 5000 cauris pour cinq francs ou plutôt 2400 à 4000'
);
const DUBOIS = read(
	'Dubois, F. (1897). Tombouctou la mystérieuse. Paris: Flammarion, p. 191',
	ia('tombouctoulamys01dubogoog/page/n208'),
	'Moyennant 1.500 cauris (2 fr. 50)'
);
const HOURST = read(
	'Hourst, É. (1898). La mission Hourst: sur le Niger et au pays des Touaregs. Paris: Plon, p. 15',
	ia('lamissionhoursts00hour'),
	'Il en faut de trois à cinq mille pour équivaloir à cinq francs'
);
const SIMMONDS = read(
	'Simmonds, P. L. (1858). The Dictionary of Trade Products. London: Routledge, p. 112, “Cowries”',
	ia('dictionarytrade00simmgoog/page/n131'),
	'6000 to 7000 being equal to a rupee or two shillings'
);
/** Cowries to the franc: Barth’s 3,000 to a dollar of 5.4 francs, and Lenz’s 4,500 to one of 4.55. */
const BARTH_PER_FRANC = 3000 / 5.4;
const LENZ_PER_FRANC = 4500 / 4.55;
const MAGE_PER_FRANC = 800 / 3;
const HOGENDORN_1895 = read(
	'Hogendorn, J. and Johnson, M. (1986). The Shell Money of the Slave Trade. Cambridge: Cambridge University Press, p. 140, Table 9.4',
	'https://archive.org/details/shellmoneyofslav0000hoge',
	'Value of one head (2,000 cowries) in terms of shillings and pence, 1850–1895, at Accra, Whydah, and Lagos'
);
const LEFT: Peg[] = (
	[
		[
			'X-MEP',
			'USD',
			PERPER_1915,
			1915,
			1915,
			'D',
			'An estimate: midway between gold par, at which the paper perper passed at first, and the 30 to 31½ perpera paid for a 20-franc gold coin when Serbia fell, late in the year (derived). By then a dollar was worth about 8 paper perpera.',
			PERPER_GOLD
		],
		[
			'X-CNR',
			'USD',
			GOLD_YUAN_1948[3]! / 3,
			1948,
			1948,
			'E',
			'An estimate for December, its first month: three gold yuan to one of these in Communist-held North China at the start of January, and Shanghai’s market rate for the gold yuan that month, 75.7 (derived). It could be several times out.',
			PEOPLES_PEIPING
		],
		[
			'X-CNR',
			'USD',
			PEOPLES_YUAN_1949,
			1949,
			1949,
			'D',
			'The People’s Bank’s official rates on nine dates, with a steady rise between them, averaged over the year (derived). A dollar went from 80 yuan in January to 18,000 in December.',
			PEOPLES_NANKING
		],
		[
			'ATS',
			'USD',
			10,
			1945,
			1945,
			'D',
			'The Allied armies’ rate for their schilling notes. Austria’s own schilling replaced those one for one in December. On the black market a dollar cost far more.',
			LIGANDA('Austria', 'AT', '28.10.1945 Fixed US Dollar at 1 : 10')
		],
		[
			'X-YUF',
			'USD',
			300.5,
			1945,
			1945,
			'D',
			'An estimate: no rate that anyone dealt at was found for 1945, so 1946’s is carried back a year. The official rate was 50.',
			wiki('Yugoslav dinar', 'pegged to the US dollar at a rate of 50 dinara to the dollar')
		],
		[
			'X-HRN',
			'X-YUF',
			40,
			1945,
			1945,
			'E',
			'An estimate: new Yugoslav dinars replaced the kuna at 40 to one from 30 June to 9 July, and the dinar’s own rate is 1946’s, carried back (derived). It could be several times out.',
			wiki('Independent State of Croatia kuna', 'at a rate of 40 kuna = 1 dinar')
		],
		[
			'X-PLB',
			'X-SUB',
			1,
			1944,
			1944,
			'D',
			'One złoty to the Soviet rouble, decreed on 24 August 1944 by the Soviet-backed Polish Committee of National Liberation, and the rouble’s official rate. A dollar cost far more on the open market: 270 złoty in October 1945.',
			read(
				'Dekret Polskiego Komitetu Wyzwolenia Narodowego, Dziennik Ustaw 1944 nr 3, poz. 11, art. 3',
				'https://eli.gov.pl/eli/DU/1944/11/ogl/pol/pdf',
				'po kursie 1 rubel równa się 1 złotemu'
			)
		],
		[
			'X-PLG',
			'USD',
			5,
			1945,
			1945,
			'D',
			'An estimate: the German occupiers’ forced rate of 1944, carried into January 1945, when this money was withdrawn. It was worth far less on the open market.',
			wiki('Polish złoty', 'The fixed exchange rate was 2 złoty per 1 Reichsmark.')
		],
		[
			'X-XOP',
			'X-AUP',
			1,
			1943,
			1945,
			'E',
			'An estimate: the par with the Australian pound that Japan’s occupation authorities set in 1942. Nobody could change it into dollars, no source says what it bought, and it was probably worth much less by the end.',
			doc(
				'schuler-australia-2005',
				'Oceanic shillings were substituted for Australian pounds at 20 Oceanic shillings = 20 Australian shillings'
			)
		],
		[
			'X-CNE',
			'X-CNU',
			0.1,
			1945,
			1945,
			'D',
			'Ten of China’s national yuan to one: the Nationalist government’s rate of November 1945 for Manchukuo’s yuan, which these notes replaced one for one in December, and the national yuan’s rate to the dollar.',
			CHINA_1945
		],
		[
			'X-CNM',
			'X-CNU',
			0.1,
			1945,
			1945,
			'E',
			'An estimate. This was the money of Manchukuo, the state Japan had set up in occupied Manchuria. Ten of China’s national yuan, the Nationalist government’s rate for these notes from November 1945, after Japan’s surrender, and the national yuan’s yearly average (derived). The rate dates from the end of the year but is used for all of it. It could be many times out.',
			MANCHURIA_1945
		],
		[
			'X-CZB',
			'X-CSR',
			1,
			1945,
			1945,
			'D',
			'An estimate: at par with the new Czechoslovak koruna, which replaced it on 1 November 1945 and was officially 50 to the dollar. The German occupiers had fixed it at 10 to the Reichsmark, which had no steady value by 1945. Notes and deposits were blocked and released only in part, so it was worth less to most holders.',
			KORUNA_1945
		],
		[
			'X-SKS',
			'X-CSR',
			1,
			1945,
			1945,
			'D',
			'An estimate: at par with the new Czechoslovak koruna, which replaced it on 1 November 1945 and was officially 50 to the dollar. Under the wartime Slovak Republic, a client state of Nazi Germany, it was fixed at 11.62 to the Reichsmark, which had no steady value by 1945. Notes and deposits were blocked and released only in part, so it was worth less to most holders.',
			KORUNA_1945
		],
		[
			'X-CNF',
			'X-CNU',
			5,
			1945,
			1945,
			'E',
			'An estimate. This was money of the Japanese occupation. Five to China’s national yuan, the Nationalist government’s rate for these notes after Japan’s surrender, and the national yuan’s yearly average (derived). The rate dates from the end of the year but is used for all of it. It could be many times out.',
			PEIPING_1945
		],
		[
			'X-CNJ',
			'X-CNU',
			2.5,
			1945,
			1945,
			'E',
			'An estimate: 2½ to China’s national yuan, at which the Nationalist government called in this money of the Japanese occupation from November 1945, and the national yuan’s yearly average (derived). It could be several times out.',
			CHINA_1945
		],
		[
			'X-IDJ',
			'X-NIG',
			100 / 3,
			1945,
			1945,
			'E',
			'100 of these notes for 3 guilders, proclaimed by the Allied command on 30 September 1945, after Japan’s surrender. On Java they were exchanged only from March 1946. Earlier in 1945 they were worth more.',
			LIGANDA('Indonesia', 'ID', '100 Japanese Military Yen = 3 Netherlands Indies Guilders')
		],
		[
			'X-IDJ',
			'X-NIG',
			JAPANESE_GUILDERS_1946,
			1946,
			1946,
			'D',
			'About 17 of these notes to a guilder of the returning Dutch administration in Java’s markets: 33 on 6 March, 25 by the end of the month, 10 in June and 15 to 20 by October, averaged over those months (derived). The Dutch exchanged them at 100 for 3. The Republic of Indonesia banned those guilders, and took the notes at 50 to its rupiah in October.',
			JAPANESE_GUILDERS[0]!
		],
		['X-IDP', 'X-NIG', ORI_PER_GUILDER[0], 1948, 1948, 'E', ORI_NOTE, ORI_END],
		['X-IDP', 'X-NIG', ORI_PER_GUILDER[1], 1949, 1949, 'E', ORI_NOTE, ORI_END],
		[
			'X-NGB',
			'X-NGP',
			1,
			1968,
			1968,
			'D',
			'One Nigerian pound, the parity the Bank of Biafra was set up to keep. The notes were meant for use inside Biafra only.',
			doc('symes-biafra', 'The Bank shall maintain existing parity of the Nigerian pound.')
		],
		[
			'X-NGB',
			'X-NGP',
			Math.sqrt(50),
			1969,
			1969,
			'E',
			'An estimate that could be many times out: about seven to the Nigerian pound, midway between par in 1968 and the fifty to one at which speculators bought the notes up after Biafra’s defeat in January 1970 (derived).',
			doc(
				'symes-biafra',
				'speculators who were purchasing them at fifty Biafran pounds to one Nigerian pound'
			)
		],

		[
			'X-AZR',
			'X-XTR',
			1,
			1918,
			1918,
			'D',
			'The Transcaucasian rouble’s own rate: Azerbaijan decreed all kinds of rouble equal on 9 October 1918.',
			LIGANDA(
				'Azerbaijan',
				'AZ',
				'1 Transcaucasian Ruble (all types) = 1 Russian Ruble (all types)'
			)
		],
		[
			'X-AZR',
			'USD',
			AZERBAIJAN_END,
			1923,
			1923,
			'D',
			'From what ten gold roubles cost in late December 1922 (derived). This money ended in January 1923.',
			CAUCASUS_GOLD
		],
		[
			'X-AMS',
			'USD',
			ARMENIA_END,
			1923,
			1923,
			'D',
			'From what ten gold roubles cost in late December 1922 (derived). This money ended in January 1923.',
			CAUCASUS_GOLD
		],
		[
			'X-GEA',
			'X-XTR',
			1,
			1919,
			1919,
			'D',
			'The Transcaucasian rouble’s own rate: Georgia’s replaced it one for one that year.',
			wiki('Georgian maneti', 'replaced the first Transcaucasian rouble at par')
		],
		[
			'X-GEA',
			'USD',
			CAUCASUS_START,
			1922,
			1923,
			'E',
			'The turn of the year 1922–23. One Georgian rouble was exchanged as 100 Azerbaijani or 150 Armenian ones in January 1923; this is the middle of what those two make it, from the price of gold roubles in December (derived).',
			CAUCASUS_1923
		],
		[
			'X-XTR',
			'USD',
			between(CAUCASUS_START, CAUCASUS_DECEMBER_1923),
			1923,
			1923,
			'E',
			'An estimate that could be many times out: midway between about 335,000 to the dollar when it began in January and 99 million at Tiflis on 31 December (derived).',
			CAUCASUS_TIFLIS
		],
		[
			'X-XTR',
			'X-SUB',
			CAUCASUS_1924,
			1924,
			1924,
			'D',
			'What the last notes were exchanged at from April, 12.5 thousand million to the Soviet gold rouble, and that rouble’s rate. Earlier in the year they were worth far more: at Tiflis a dollar was about 1.6 thousand million on 11 March.',
			CAUCASUS_END
		],
		[
			'X-ITJ',
			'ITL',
			between(1 / 0.21, 100 / 12),
			1920,
			1920,
			'D',
			'An estimate, 6.3 krone to the lira: midway between the black market’s rate of November 1919 and the market’s of November 1921 (derived).',
			wiki('Fiume krone', 'On the black market however, one Fiume krone sold for 21 centesimi.')
		],
		[
			'X-ITJ',
			'ITL',
			between(100 / 26, 2.5),
			1923,
			1923,
			'D',
			'An estimate, 3.1 krone to the lira: midway between the market’s rate of March 1922 and the 2.5 at which Italy bought the notes in from March 1924, after annexing the city (derived).',
			FIUME_DECREE
		],
		[
			'X-INF',
			'XAG',
			silver(10.69),
			1815,
			1834,
			'D',
			'The silver of the Indian rupee of 1835, 10.69 g, which this rupee equalled, at silver’s price in America.',
			wiki(
				'French Indian rupee',
				'It was equal to the Indian rupee issued by the Indian government.'
			)
		],

		[
			'X-ZAT',
			'GBP',
			2,
			1872,
			1872,
			'D',
			'An estimate, two paper pounds to the pound sterling: midway between 1871’s four and par in 1873 (derived).',
			THEAL_1873
		],
		[
			'X-ZAT',
			'GBP',
			1,
			1873,
			1873,
			'D',
			'At par with gold, in which the republic redeemed the notes from this year with a bank’s loan of £60,000. Before that they were worth far less.',
			THEAL_1873
		],
		[
			'X-ZAT',
			'GBP',
			Math.SQRT2,
			1865,
			1865,
			'D',
			'An estimate, 1.41 paper pounds to the pound sterling: midway between par, at which the notes were issued in June, and the half to which they had fallen by 1866 (derived).',
			THEAL_1865
		],
		[
			'X-ZAT',
			'GBP',
			2,
			1866,
			1866,
			'D',
			'The first notes passed at no more than half their face in 1866: two paper pounds to the pound sterling.',
			THEAL_HALF
		],
		[
			'X-ZAT',
			'GBP',
			between(2, 1 / 0.3),
			1867,
			1867,
			'D',
			'An estimate, 2.58 paper pounds to the pound sterling: midway between 1866’s two and 1868’s 3⅓ (derived).',
			THEAL_HALF
		],
		[
			'X-VCC',
			'GBP',
			2.25,
			1798,
			1798,
			'D',
			'A coin par, from 27 July, when an Act rated the Spanish dollar at 9s. The pound, paper since 1797, was still close to its gold.',
			book('chalmers-1893', 85, 'The Spanish round dollar was to pass at 9')
		],

		[
			'X-FRM',
			'XAG',
			50 * silver(4.5),
			1797,
			1797,
			'E',
			'An estimate: about two per cent of their face in coin, to which they had sunk after July 1796, at the coin franc’s silver (derived). They stopped being legal tender in February 1797 and were worth virtually nothing by May.',
			read(
				'White, A. D. (1912). Fiat Money Inflation in France (Project Gutenberg)',
				'https://www.gutenberg.org/ebooks/6949',
				'speedily sank to about two per cent of their nominal value'
			)
		],
		[
			'X-AMR',
			'USD',
			Math.sqrt((125_000 / 0.7) * 3e6),
			1922,
			1922,
			'E',
			'An estimate: 1921’s rate, carried into January 1922, when these notes were exchanged at 15 to the new rouble. It could be several times out.',
			ARMENIA_1922
		],
		[
			'X-AUC',
			'GBP',
			1.2,
			1800,
			1808,
			'D',
			'Rough: sterling was usually at a premium of 20 per cent before October 1812. No year is tied to it.',
			butlin1953(103, 'usually at a premium of 20 per cent')
		],
		[
			'X-AUC',
			'GBP',
			1.2,
			1810,
			1810,
			'D',
			'Rough: sterling was usually at a premium of 20 per cent before October 1812. No year is tied to it.',
			butlin1953(103, 'usually at a premium of 20 per cent')
		],
		[
			'X-LKR',
			'GBP',
			between(240 / 28.5, 240 / 27.4),
			1794,
			1794,
			'D',
			'An estimate, 8.59 rix-dollars to the pound: midway between 1793’s rate and 1795’s (derived).',
			CEYLON_COINS
		],
		[
			'X-LKR',
			'GBP',
			between(240 / 22, 9.375),
			1797,
			1799,
			'D',
			'An estimate, 10.1 rix-dollars to the pound: midway between 1796’s rate and 1800’s (derived).',
			CEYLON_COINS
		],
		[
			'X-KRJ',
			'X-FRR',
			YANG_1839,
			1800,
			1838,
			'D',
			'1839’s rate, 2.56 French francs to the yang, carried back. The treasury’s own accounts bear it out: silver bought for three embassies cost 2.7 to 3.8 yang a tael in 1776–84, and 1839’s rate comes to about 3.3 (derived).',
			MANGI_YORAM
		],
		[
			'X-KRJ',
			'X-FRR',
			YANG_1839,
			1839,
			1839,
			'D',
			'A bishop’s letter reckons 500 Korean taels (yang) at about 1,280 French francs: 2.56 francs to the yang (derived). Ten yang given to a beggar at about that time are put at twenty francs.',
			DALLET_1839
		],
		[
			'X-KRJ',
			'X-FRR',
			YANG_MISSION,
			1840,
			1865,
			'D',
			'Two French francs to the yang: 100 coins at two francs, by the letters of the French missionaries, who were in Korea until 1866. Another passage puts two and a half coins at a sou, which is the same. The letters behind it aren’t dated.',
			DALLET_INTRO
		],
		[
			'X-KRJ',
			'MXP',
			YANG_1868,
			1866,
			1868,
			'E',
			'1,100 copper cash to the Mexican dollar, 11 yang (derived), by a merchant who sailed there in these years, just after the regent put out bad copper money. He also traded in China, where a dollar fetched about as many cash, so he may have mixed the two.',
			OPPERT
		],
		[
			'X-KRJ',
			'MXP',
			between(YANG_1868, YANG_1877),
			1869,
			1876,
			'E',
			'An estimate, 8.5 yang to the Mexican dollar: midway between the 11 reported for 1866–68 and the 6.5 to the yen of 1877, when a yen was about a dollar (derived). Chinese coins passed beside Korean ones until 1874.',
			PUSAN_1877
		],
		[
			'X-KRJ',
			'JPY',
			YANG_1877,
			1877,
			1877,
			'D',
			'650 coins were worth a little less than one yen in Pusan: 6.5 yang to the yen (derived). It was a famine year.',
			PUSAN_1877
		],
		[
			'X-KRJ',
			'JPY',
			between(YANG_1877, YANG_WONSAN),
			1878,
			1879,
			'D',
			'An estimate, 4.65 yang to the yen: midway between the rates of 1877 and 1880 (derived).',
			WONSAN_1880
		],
		[
			'X-KRJ',
			'JPY',
			YANG_WONSAN,
			1880,
			1880,
			'D',
			`333.3 coins to the Japanese paper yen in the settlement at Wonsan, about December: 3.33 yang (derived). A book of 1882 makes 100 coins 19 US cents, which agrees.`,
			WONSAN_1880
		],
		[
			'X-KRJ',
			'JPY',
			fromWari(WARI_1881),
			1881,
			1881,
			'C',
			'Pusan’s average for the year: 1,000 coins bought 2.94 Japanese paper yen, so a yen was 3.4 yang (derived). The consul’s monthly averages run from 2.78 to 3.11 yen.',
			PUSAN_1882
		],
		[
			'X-KRJ',
			'JPY',
			fromWari(WARI_1882),
			1882,
			1882,
			'C',
			'Pusan’s average for the year: 1,000 coins bought 3.13 Japanese paper yen, so a yen was 3.2 yang (derived). Coins grew scarce after the soldiers’ rising in Seoul in July, and 1,000 fetched up to 4.70.',
			PUSAN_1882
		],
		[
			'X-KRJ',
			'JPY',
			fromWari(WARI_1883),
			1883,
			1883,
			'C',
			'The average of Pusan’s daily rates: 1,000 coins bought 2.68 Japanese paper yen, so a yen was 3.7 yang (derived). They fell from 3.26 in January to 1.91 in December, as new coins were struck.',
			PUSAN_1883
		],
		[
			'X-KRJ',
			'JPY',
			fromWari(WARI_1884),
			1884,
			1884,
			'C',
			'The average of Pusan’s daily rates: 1,000 coins bought 1.88 Japanese paper yen, so a yen was 5.3 yang (derived). Pusan took only plain coins, not the new five-cash ones of Seoul.',
			PUSAN_1884
		],
		[
			'X-KRJ',
			'JPY',
			fromWari(18),
			1885,
			1885,
			'D',
			'About 18 on the scale in which Pusan priced Korean coins, by a report from Seoul in June: 1,000 plain coins bought 1.80 yen, so a yen was 5.6 yang (derived). Seoul mostly used five-cash coins, worth less than twice a plain one.',
			SEOUL_1885
		],
		[
			'X-KRJ',
			'JPY',
			between(fromWari(18), fromWari(15.5)),
			1886,
			1886,
			'D',
			'An estimate, 6 yang to the yen: midway between the rates of 1885 and 1887 (derived).',
			PUSAN_1887
		],
		[
			'X-KRJ',
			'JPY',
			fromWari(15.5),
			1887,
			1887,
			'D',
			'100 plain coins for 15.5 sen, used by a Japanese trader who crossed the south from October: 6.5 yang to the yen (derived).',
			PUSAN_1887
		],
		[
			'X-KRJ',
			'JPY',
			fromWari(15),
			1888,
			1888,
			'D',
			'1,000 plain coins bought 1.50 yen in Pusan in early summer: 6.7 yang to the yen (derived).',
			PUSAN_1889
		],
		[
			'X-KRJ',
			'JPY',
			fromWari(14),
			1889,
			1889,
			'D',
			'1,000 plain coins bought 1.40 yen in Pusan in the spring: 7.1 yang to the yen (derived).',
			PUSAN_1889
		],
		[
			'X-KRJ',
			'JPY',
			between(fromWari(14), fromWari(22)),
			1890,
			1890,
			'D',
			'An estimate, 5.7 yang to the yen: midway between Pusan’s rate of 1889 and the one it rose to that autumn, 2.20 yen for 1,000 plain coins (derived).',
			PUSAN_1891
		],
		[
			'X-KRJ',
			'JPY',
			between(fromWari(22), SEOUL_DECEMBER_1891),
			1891,
			1891,
			'D',
			'An estimate, 5.1 yang to the yen: midway between Pusan’s rate early in the year, 2.20 yen for 1,000 coins, and Seoul’s in December (derived).',
			REPOSITORY_1891
		],
		[
			'X-KRJ',
			'JPY',
			YANG_1892,
			1892,
			1892,
			'C',
			'Seoul’s rate from September to December, 3,220 to 3,300 “cash” to the silver yen. Each coin counted as five cash, so that is 6.5 yang of 100 coins (derived).',
			REPOSITORY_1892
		],
		[
			'X-KRJ',
			'JPY',
			3200 / SEOUL_COUNT,
			1893,
			1893,
			'D',
			'A traveller’s rate from early 1894, 3,200 “cash” to the dollar. Seoul counted each coin as five cash, so that is 6.4 yang of 100 coins (derived). It was nearly the same in late 1892.',
			BISHOP_1894
		],
		[
			'X-AFR',
			'INR',
			KABULI_1836,
			1837,
			1856,
			'D',
			'About two-thirds of an Indian rupee, as in 1836. By 1857 it was nearly the same: about 11 annas of 16 (derived).',
			KABULI_1840
		],
		[
			'X-AFR',
			'INR',
			between(KABULI_1836, KABULI_1880),
			1858,
			1878,
			'D',
			'An estimate, 1.34 to the Indian rupee: midway between the two-thirds of an Indian rupee of the 1830s to 1850s and the 13 annas 4 pies of 1879 (derived).',
			BISCOE
		],
		[
			'X-AFR',
			'INR',
			KABULI_1880,
			1879,
			1880,
			'C',
			'13 annas 4 pies of the Indian rupee’s 16 annas: 1.2 to the Indian rupee (derived), by a British political officer at Kandahar.',
			BISCOE
		],
		[
			'X-AFR',
			'INR',
			between(KABULI_1880, KABULI_1898),
			1881,
			1897,
			'D',
			'An estimate, 1.26 to the Indian rupee: midway between 13 annas 4 pies in 1880 and 12 annas about 1898 (derived).',
			BISCOE
		],
		[
			'X-XTB',
			'INR',
			16 / 6,
			1879,
			1880,
			'C',
			'Six annas of the Indian rupee’s 16: 2.67 tangkas to the rupee (derived), by an explorer in Tibet in September 1879. By the end of 1881 it was three.',
			KISHEN_SINGH
		],
		[
			'X-MLC',
			'MXP',
			3000,
			1851,
			1854,
			'D',
			'3,000 cowries to the Spanish dollar at Timbuktu, by Heinrich Barth, who was there in 1853–54. Gold was cheap there, so the same shells were worth over twice as much in gold.',
			LENZ
		],
		[
			'X-MLC',
			'X-FRR',
			between(BARTH_PER_FRANC, MAGE_PER_FRANC),
			1855,
			1863,
			'E',
			'An estimate, 385 cowries to the French franc: midway between Timbuktu’s rate in 1853–54 and Ségou’s in 1864–66 (derived).',
			MAGE_COWRIES
		],
		[
			'X-MLC',
			'X-FRR',
			MAGE_PER_FRANC,
			1864,
			1866,
			'D',
			'About 267 cowries to the French franc on the upper Niger, by Eugène Mage, who was held at Ségou: 3 francs for a “thousand”, which was 800 shells there.',
			MAGE_COWRIES
		],
		[
			'X-MLC',
			'X-FRR',
			between(MAGE_PER_FRANC, LENZ_PER_FRANC),
			1867,
			1879,
			'E',
			'An estimate, 514 cowries to the French franc: midway between Ségou’s rate in 1864–66 and Timbuktu’s in 1880 (derived).',
			LENZ
		],
		[
			'X-MLC',
			'MXP',
			4500,
			1880,
			1880,
			'D',
			'Usually 4,500 cowries to the silver dollar at Timbuktu, and once 5,000. Further south it was nearer 3,000.',
			LENZ
		],
		[
			'X-MLC',
			'X-FRR',
			640,
			1881,
			1881,
			'D',
			'About 640 cowries to the French franc near Ségou, by Joseph Gallieni, who waited there until March 1881: 2,400 to 4,000 for a five-franc piece. The middle is taken.',
			GALLIENI
		],
		[
			'X-MLC',
			'X-FRR',
			PIETRI_PER_FRANC,
			1882,
			1885,
			'D',
			'600 cowries to the French franc at Ségou, by Camille Pietri, an officer on the Niger to 1883: “at present” 3,000 for five francs, in a book of 1885. In the Bambara count, which he doesn’t mention, that would be 2,400 shells. It was 640 in 1881.',
			PIETRI
		],
		[
			'X-MLC',
			'X-FRR',
			between(PIETRI_PER_FRANC, JAIME_PER_FRANC),
			1886,
			1888,
			'E',
			'An estimate, 490 cowries to the French franc: midway between the rates of about 1885 and of 1889 (derived).',
			JAIME
		],
		[
			'X-MLC',
			'X-FRR',
			JAIME_PER_FRANC,
			1889,
			1890,
			'D',
			'400 cowries to the French franc at Koulikoro, on the Niger: 2 francs for a “thousand”, which was 800 shells. They were worth less at Timbuktu.',
			JAIME
		],
		[
			'X-MLC',
			'X-FRR',
			between(JAIME_PER_FRANC, 600),
			1891,
			1894,
			'E',
			'An estimate, 490 cowries to the French franc: midway between the rates of 1890 and 1895 (derived).',
			DUBOIS
		],
		[
			'X-MLC',
			'X-FRR',
			600,
			1895,
			1895,
			'D',
			'600 cowries to the French franc on the boats from Djenné to Timbuktu, by Félix Dubois: 1,500 shells, or 2 francs 50, for the passage.',
			DUBOIS
		],
		[
			'X-MLC',
			'X-FRR',
			800,
			1896,
			1896,
			'D',
			'About 800 cowries to the French franc on the Niger, by Émile Hourst: 3,000 to 5,000 for five francs. The middle is taken.',
			HOURST
		],
		[
			'X-MLC',
			'X-FRR',
			4000 / 5,
			1897,
			1900,
			'D',
			'800 cowries to the French franc, the usual rate inside the Niger’s bend and the French administration’s at Timbuktu, by Émile Baillaud, who was there in 1898–99: “5,000” for five francs, which was 4,000 shells. On the river’s plains it was 1,040, and at Dori and Say as few as 560.',
			BAILLAUD_COWRIES
		],
		[
			'X-NGC',
			'GBP',
			80_000,
			1896,
			1900,
			'E',
			'An estimate: 1895’s rate at Lagos, 6 pence for 2,000 cowries, carried forward: 80,000 to the pound (derived).',
			HOGENDORN_1895
		],
		[
			'X-INW',
			'INR',
			6600,
			1846,
			1857,
			'D',
			'The 6,600 cowries to the rupee of about 1845, carried forward. A dictionary of 1858 has 6,000 to 7,000.',
			ELLIOT_COWRIES
		],
		[
			'X-INW',
			'INR',
			6500,
			1858,
			1858,
			'D',
			'6,000 to 7,000 cowries to the rupee, in a trade dictionary of 1858. The middle is taken.',
			SIMMONDS
		],
		[
			'X-INW',
			'INR',
			6500,
			1859,
			1860,
			'E',
			'An estimate: the 6,500 cowries to the rupee of 1858, carried forward.',
			SIMMONDS
		]
	] as const
).map(([id, to, ratio, from, until, tier, note, cite]) => ({
	id,
	to,
	ratio,
	years: [from, until],
	tier,
	note,
	cite,
	...(id === 'X-CNR' && from === 1949 && { also: [PEOPLES_FIRST, PEOPLES_DECEMBER] }),
	...(id === 'X-KRJ' && from === 1880 && { also: [GRIFFIS_KOREA] }),
	...(id === 'X-INW' && from === 1846 && { also: [SIMMONDS] }),
	...(id === 'X-IDJ' && from === 1946 && { also: [JAPANESE_GUILDERS[1]!] })
}));
export const R174_PEGS: Peg[] = [
	...LEFT,
	...PROBED_PEGS,
	...OLD,
	...SRANG,
	...FOURTH,
	...AFGHAN,
	...TIBET,
	...VIETNAM,
	hyderabad(
		[1868, 1873],
		ASSAY,
		'C',
		'The official rate, by assay: 116 rupees 14 annas 6 pies of Hyderabad for 100 Indian. The British Resident’s money orders were sold at it until January 1874.',
		HYDERABAD_1874
	),
	hyderabad(
		[1874, 1875],
		ASSAY,
		'D',
		'The official rate, by assay, 116 rupees 14 annas 6 pies of Hyderabad for 100 Indian. The market asked more in 1874, by how much isn’t said.',
		HYDERABAD_1874
	),
	hyderabad(
		[1876, 1876],
		(114 + 12 / 16 + 11 / 192) / 100,
		'C',
		'114 rupees 12 annas 11 pies of Hyderabad for 100 Indian, the rate of the Resident’s bills in the season of 1876–77.',
		HYDERABAD_1876
	),
	hyderabad(
		[1877, 1877],
		(115 + 5 / 16 + 9 / 192) / 100,
		'C',
		'115 rupees 5 annas 9 pies of Hyderabad for 100 Indian, the average rate of the Resident’s bills from February to April. A famine report took the rupee of later that year at a round 20% below the Indian.',
		HYDERABAD_1877
	),
	hyderabad(
		[1878, 1892],
		ASSAY,
		'D',
		'No yearly rate was found. The official one, 116 rupees 14 annas 6 pies of Hyderabad for 100 Indian, is close to the “normal relation of about 116” that a newspaper gave in 1904; the market moved around it.',
		HYDERABAD_LAW
	),
	hyderabad(
		[1893, 1894],
		1.22,
		'D',
		'122 rupees of Hyderabad for 100 Indian, a colliery’s “approximate normal” rate in the year to June 1894.',
		HYDERABAD_1894
	),
	hyderabad(
		[1895, 1898],
		Math.sqrt(1.22 * Math.sqrt(1.06 * 1.29)),
		'D',
		'An estimate, 119½ rupees of Hyderabad for 100 Indian: the middle (geometric mean) of 122 in 1893–94 and 117 for 1899–1903. The rupee lost value after its free coinage ended in 1893.',
		HYDERABAD_1904
	),
	hyderabad(
		[1899, 1903],
		Math.sqrt(1.06 * 1.29),
		'D',
		'117 rupees of Hyderabad for 100 Indian, the middle (geometric mean) of the 106 to 129 it moved between in these five years, sometimes within two months.',
		HYDERABAD_1904
	),
	{
		id: 'X-RSN',
		to: 'X-FRR',
		ratio: 1,
		years: [1868, 1868],
		tier: 'D',
		note: 'At par with the French franc, as the decree of March 1868 meant the coinage to be. The old tax para still passed at 95 to the franc, and the new coins came out only in February 1869.',
		cite: FRANC_1868
	},
	{
		id: 'X-RSN',
		to: 'X-FRR',
		ratio: 1,
		years: [1869, 1872],
		tier: 'C',
		note: 'At par with the French franc: the para of the first coins, of copper, was the centime. The dinar was named in the law of 1873, and foreign coins did most of the paying.',
		cite: FRANC_1868
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: Math.sqrt(1.31 * 1.44),
		years: [1935, 1936],
		tier: 'D',
		note: 'An estimate, 1.37 to the Indian rupee: the middle (geometric mean) of 1.31 in 1934 and 1.44 in 1937. The central bank has no rate for these years.',
		cite: NEPAL
	},
	{
		id: 'NPR',
		to: 'INR',
		ratio: Math.sqrt(1.48 * 1.28),
		years: [1940, 1940],
		tier: 'D',
		note: 'An estimate, 1.38 to the Indian rupee: the middle (geometric mean) of 1.48 in 1939 and 1.28 in 1941. The central bank has no rate for this year.',
		cite: NEPAL
	}
];

// ── Georgia's coupon, 1993–95 ─────────────────────────────────────────────────
const HANDBOOK_1996 = 'wb-fsu-handbook-1996';
const COUPON_TABLE_1993_94 = book(
	HANDBOOK_1996,
	189,
	'TABLE 7-1. Price indices and exchange rates'
);
const COUPON_TABLE_1995 = book(HANDBOOK_1996, 190, 'TABLE 7-1. Price indices and exchange rates');
const COUPON_YEARS = book(
	'wb-fsu-handbook-1995',
	227,
	'Data are from National bank of Georgia. An official exchange rates up to April, 1, 1993, are in rubles, after that - in coupons.'
);
const COUPON_DAYS = read(
	'National Bank of Georgia, Official Daily Exchange Rates, 1993–2000 (spreadsheet, archived 2010), 7–31 August 1993',
	'https://web.archive.org/web/20101221230231/http://www.nbg.gov.ge/uploads/exchangeratesunglisurad/official_daily_exchange_rates_19932000eng.xls',
	'Official Daily Exchange Rates, 1993-2000'
);
const COUPON_PAR = read(
	'World Bank, Georgia: Rehabilitation Credit, report P-6445-GE, 1994, PDF p. 6',
	'https://documents1.worldbank.org/curated/en/799711468032946620/pdf/multi-page.pdf',
	'introduced in April 1993 at a conversion rate of'
);
const COUPON_STREET = read(
	'Институт гуманитарно-политических исследований, Политический мониторинг: Грузия, июнь 1993',
	'https://web.archive.org/web/20251101085907/http://igpi.ru/monitoring/1047645476/jun1993/gruzia.html',
	'Наличный курс купона к доллару на черном рынке в Тбилиси колебался от 6,000 долларов США (за один купон) в начале июне, 7,000 долларов США к 10 июня и до 4,500 долларов США к 22 июня.'
);
const OFFICES = 'imf-wp-1999-65';
const COUPON_OFFICES = book(
	OFFICES,
	25,
	'Table 5. Georgia: Exchange Rates, NBG Credit and Money Supply, 1993-1996'
);
const COUPON_SPREAD = book(
	OFFICES,
	31,
	'The difference between the bureau and TICEX coupon/U.S. $ rate relative to the TICEX exchange rate in the same period.'
);
const COUPON_LATE_SEPTEMBER = book(
	OFFICES,
	10,
	'an even sharper appreciation, from over coupon 5 million to 3.4 million per U.S. dollar in a few days in late September'
);
const midway = (a: number, b: number) => Math.sqrt(a * b);
/**
 * The exchange offices' rate at the ends of April to July 1993 (derived): table 5's monthly changes,
 * chained back from December 1994, where chart 2 puts the offices 17.3% above the official 1.28 million.
 * The official column, chained the same way, gives the bank's own daily rates to within 0.1% in most
 * months. All the months are in R-174's data/georgia-coupon-offices.csv.
 */
const OFFICE_ENDS = [1302, 2454, 5109, 6810] as const;
/** The street rates of June 1993, with the offices' at both ends of the month. */
const COUPON_JUNE = (OFFICE_ENDS[1] + 6000 + 7000 + 4500 + OFFICE_ENDS[2]) / 5;
/** April to July 1993 (derived). April starts from the rouble's 684 of 1 April, which was the coupon's par. */
export const COUPON_STREET_MONTHS = [
	midway(684, OFFICE_ENDS[0]),
	midway(OFFICE_ENDS[0], OFFICE_ENDS[1]),
	COUPON_JUNE,
	midway(OFFICE_ENDS[2], OFFICE_ENDS[3])
];
/** The bank's daily rates for 7–31 August 1993, averaged (derived). The file begins on the 7th. */
export const COUPON_AUGUST = (7 * 5690 + 7 * 6875 + 7 * 7274 + 4 * 8066) / 25;
/** September 1993 to September 1995: handbook of 1996, table 7-1, pp. 189–190 (page images). */
export const COUPON_OFFICIAL_MONTHS = [
	...[11_739.5, 18_927, 34_987.4, 71_085.9],
	...[144_415, 196_779, 289_398, 659_267, 912_258, 794_333],
	...[821_290, 1_496_614, 2_110_000, 2_195_484, 1_816_533, 1_443_548],
	...[1_290_161, ...Array<number>(8).fill(1_300_000)]
];
export const COUPON_STREET_NOTE = `What exchange offices and the street asked. The official rate still valued a coupon as a rouble, and was about a fifth of this by June. The offices’ rate at each month’s end is worked out from its monthly changes; each month here is midway between two ends, and June also counts three black-market rates in Tbilisi (derived). ${[COUPON_PAR, COUPON_OFFICES, COUPON_STREET].map(citeText).join(' ')}`;
export const COUPON_AUGUST_NOTE = `The average of the National Bank’s daily rates from 7 August (derived). The World Bank also has about 7,000 for the month. ${citeText(COUPON_DAYS)}`;
export const COUPON_OFFICIAL_NOTE = `The National Bank’s official rate, averaged over the month. Exchange offices, open to everyone, were mostly within a fifth of it at the month’s end. They asked 39% more in August 1994 and 45% more in September, and 2% more a year later (partly derived). ${[COUPON_TABLE_1993_94, COUPON_TABLE_1995, COUPON_OFFICES, COUPON_SPREAD, COUPON_LATE_SEPTEMBER].map(citeText).join(' ')}`;
const COUPON_1993 = [...COUPON_STREET_MONTHS, COUPON_AUGUST, ...COUPON_OFFICIAL_MONTHS.slice(0, 4)];
const COUPON: CrossRate[] = [
	{
		id: 'GEK',
		to: 'USD',
		year: 1993,
		ratio: COUPON_1993.reduce((a, b) => a + b, 0) / COUPON_1993.length,
		tier: 'D',
		source: 'wb-fsu-1996',
		note: `The average of the coupon’s nine months, April to December (derived). It went from about 900 to 71,000, so this is far off for either end of the year. The published yearly figure, 12,280.4, counts the rouble in January to March, and the coupon at par with it until July. ${[COUPON_TABLE_1993_94, COUPON_OFFICES, COUPON_STREET].map(citeText).join(' ')}`
	},
	{
		id: 'GEK',
		to: 'USD',
		year: 1994,
		ratio: 1_073_327,
		tier: 'D',
		source: 'wb-fsu-1995',
		note: `The National Bank’s official rate for the year, which is the average of its twelve months. It rose from 144,415 in January to 2.2 million in October. ${citeText(COUPON_YEARS)}`
	}
];

// ── Korea’s nickel coin against the yen, 1897–1904 ───────────────────────────
const NICKEL_CHART = read(
	'도면회, “일본 화폐의 환류와 한국 정부의 백동화 남발”, 한국문화사 (우리역사넷, National Institute of Korean History), chart “1898∼1905년 사이 부산·한성의 엽전·백동화 시세”, and the text beside it',
	'https://contents.history.go.kr/mobile/km/view.do?levelId=km_008_0050_0020_0020',
	[
		'백동화 시세는 1898년 상반기까지 20할(백동화 10냥=일본 화폐 2엔)의 법정 가치를 유지하다가',
		'1902년 초 10할(백동화 10냥=일본 화폐 1엔)대까지 폭락하였다'
	]
);
/** Yang of nickel coin to the yen: the legal 5, then the mean of the chart’s monthly points. */
const NICKEL: CrossRate[] = (
	[
		[1897, 5],
		[1898, 5.1],
		[1899, 5.9],
		[1900, 6.45],
		[1901, 6.96],
		[1902, 8.92],
		[1903, 9.81],
		[1904, 10.2]
	] as const
).map(([year, ratio]) => ({
	id: 'X-KRJ',
	to: 'JPY',
	year,
	ratio,
	tier: year === 1897 ? 'C' : 'D',
	source: 'km-nickel-coin',
	note: `${
		year === 1897
			? 'The nickel coin kept its legal value, 5 yang to the yen, until the middle of 1898.'
			: `About ${ratio} yang of nickel coin to the yen in Seoul, ${year === 1898 ? 'from the legal 5 to June and a chart’s monthly points after it' : 'the average of a chart’s twelve monthly points'} (derived from the chart, so approximate). It fell because far too much was struck, much of it forged.${year > 1899 ? ' The old copper cash, used in the south, kept more of its value: about 6 or 7 yang to the yen.' : ''}`
	} ${citeText(NICKEL_CHART)}`
}));

// ── The Shanghai tael in 1867–68 ──────────────────────────────────────────────
const SHANGHAI_1868 = read(
	'A Retrospect of Political and Commercial Affairs in China during the Five Years 1868 to 1872. Shanghai: North-China Herald, 1873, p. 95, Imports, the year 1868',
	'https://archive.org/details/cu31924023144565',
	'the average exchange for six months’ sight Bank Bills as remittance, has been 5s. 11½d. per tael'
);
/** Clio Infra’s tael of 1866: taels to the pound. */
const TAEL_1866 = 3.1958;
const TAEL_1868 = 240 / 71.5;
const TAEL: CrossRate[] = [
	{
		id: 'X-CNT',
		to: 'GBP',
		year: 1867,
		ratio: Math.sqrt(TAEL_1866 * TAEL_1868),
		tier: 'D',
		source: 'nch-retrospect-1868',
		note: `An estimate: no rate was found for this year, so it is taken at the middle of the years beside it, 3.2 taels to the pound in 1866 and 3.36 in 1868 (derived), and the pound’s rate to the dollar. ${citeText(SHANGHAI_1868)}`
	},
	{
		id: 'X-CNT',
		to: 'GBP',
		year: 1868,
		ratio: TAEL_1868,
		tier: 'C',
		source: 'nch-retrospect-1868',
		note: `The year’s average at Shanghai for bank bills on London at six months, 5s. 11½d. to the tael, and the pound’s rate to the dollar. It ranged from 5s. 9½d. in March to 6s. 3¾d. in August. ${citeText(SHANGHAI_1868)}`
	}
];

// ── Puerto Rico on Mexican silver, 1879–89 ───────────────────────────────────
const PR_ORDER = read(
	'Navarro Zayas, Á. O. (2025). Índice documental sobre la legislación monetaria aplicable a Puerto Rico (1868–1894). Boletín de la Real Academia de la Historia 222(1), pp. 111 and 116',
	'https://www.rah.es/wp-content/uploads/2025/06/Indice-Documental_legislacion-monetaria-aplicable-a-Puerto-Rico-1868-1894.-Angel-O.-Navarro-Zayas.pdf',
	[
		'admitir a la circulación oficial la moneda de plata mejicana por igual valor que se admite la de los Estados Unidos de América',
		'La moneda de plata mejicana que adquiriese extranjero a 85 centavos y al circular toma valor de 100'
	]
);
const PR_SILVER = book(
	'kemmerer-1916-text',
	157,
	'transferred Porto Rico from a silver standard to a fiduciary standard'
);
const PR_MEXICAN = book(
	'kemmerer-1916-text',
	156,
	'for all practical purposes the Mexican peso was the monetary unit of the country'
);
const PR_TELEGRAPH = read(
	'Navarro Zayas, Á. O. (2023). Proyectos de reformas monetarias en Puerto Rico y los disturbios causados por la moneda de plata mexicana resellada (1888–1894). Boletín de la Real Academia de la Historia 220(1), pp. 107–108',
	'https://www.rah.es/wp-content/uploads/2023/06/5_Proyectos-de-reformas-monetarias-en-Puerto-Rico-y-los-disturbios-causados-por-la-moneda-de-plata-mexicana-resellada-1888-1894_-Angel-Osvaldo-Navarro-Zayas.pdf',
	[
		'la Compañía Telegráfica, limitada de las Indias Occidentales y Panamá, admitiría',
		'el peso mexicano a 75 centavos',
		'dada la depreciación de la plata mexicana (que era la única moneda que circulaba en Puerto Rico)'
	]
);
const PUERTO_RICO: CrossRate[] = Array.from({ length: 11 }, (_, i) => 1879 + i).map((year) => ({
	id: 'X-PRP',
	to: 'XAG',
	year,
	ratio: 1 / MEXICAN_DOLLAR,
	tier: 'D',
	source: 'kemmerer-pr-silver',
	note: `The silver in a Mexican peso, 24.44 g, at the year’s price of silver (derived). Mexican pesos were let in from February 1879 and became the island’s money. No exchange rate of these years was found.${year < 1881 ? ' Gold and Spanish coin were still leaving circulation.' : ''}${year > 1883 ? ' By law the peso was five pesetas, about 94 US cents.' : ''}${year > 1883 && year < 1887 ? ' In 1885 a Mexican one could be bought abroad for 85 centavos.' : ''}${year > 1886 ? ' New Mexican coin was shut out late in 1886, but the peso still went at about its silver: 75 US cents for telegrams in June 1889, and the same as its silver on average in 1890.' : ''} ${cited(...(year > 1886 ? [PR_MEXICAN, PR_TELEGRAPH] : [PR_MEXICAN, PR_SILVER, PR_ORDER]))}`
}));

// ── North Korea’s won in the war, 1950–53 ────────────────────────────────────
const WON_BEFORE = read(
	'Central Intelligence Agency (1957). The Foreign Trade of North Korea 1946–56, CIA/RR 108, pp. 32–33',
	'https://archive.org/details/cia-readingroom-document-cia-rdp79r01141a000900100002-8',
	[
		'North Korea has not announced an official exchange rate for the won.',
		'1949, 100 won to US $1',
		'which represents a crossrate of 120 won to US $1'
	]
);
const WON_WAR: CrossRate[] = [1950, 1951, 1952, 1953].map((year) => ({
	id: 'X-KPA',
	to: 'USD',
	year,
	ratio: 110,
	tier: 'E',
	source: 'cia-north-korea-1957',
	note: `An estimate for the war years, for which no rate was found: the middle of the CIA’s 100 won to the dollar in 1949 and 120 in 1954 (derived). No official rate was announced, and those in use in 1949 ran from 21 to 500, so this gives only the size. ${citeText(WON_BEFORE)}`
}));

export const R174_CROSS: CrossRate[] = [
	...LEFT_CROSS,
	...PROBED,
	...YEN_ZONE_1942,
	...CHILE_BOLIVIA_SURINAME.filter((p) => p.year === 1945),
	...KABUL.filter((p) => p.year < 1955),
	...KABUL_LATER.filter((p) => p.year > 1993),
	LIBERIA_2025,
	GOLD_1933,
	...NICKEL,
	...TAEL,
	...PUERTO_RICO,
	...WON_WAR,
	...COUPON,
	...BOLIVIA_KOREA.filter(isEarlyWon),
	...SIAM,
	...SAUDI,
	...PERSIA,
	...OTTOMAN,
	...PERSIA_OLD,
	...ESTIMATES,
	...SOVIET,
	...NANKING_YUAN,
	...REICHSMARK,
	...YUAN,
	...DRACHMA,
	...BAHT,
	...DINAR_1946_51,
	...DINAR_1952_53,
	...DINAR,
	{
		id: 'X-XTS',
		to: 'XAG',
		year: 1947,
		ratio: 50 / 3.33 / MEXICAN_DOLLAR,
		tier: 'D',
		source: 'bertsch-1996',
		note: `50 srang of paper to 3.33 Mexican silver dollars at Sakya: 15 to the dollar, taken at its 24.44 g of silver and silver’s price (derived). ${citeText(BERTSCH)}`
	},
	...[1915, 1916, 1917, 1918].map((year): CrossRate => ({
		id: 'X-BCF',
		to: 'GBP',
		year,
		ratio: 25.5,
		tier: 'B',
		source: 'bnb-1952',
		note: `Fixed in the war at 25.50 to the pound, apart from the franc of occupied Belgium, and the pound’s rate to the dollar. ${citeText(CONGO)}`
	}))
];

// ── Wartime notes in Switzerland, 1941–44 ─────────────────────────────────────
const SWISS_NOTES = read(
	'Bank for International Settlements, Fourteenth Annual Report (1944), p. 44, graph, and p. 43',
	'https://www.bis.org/publications/annual-report-1944.pdf',
	'bank-notes were quoted at rates reflecting supply and demand in fairly active markets'
);
const SWISS_CLEARING = read(
	'Schweizerische Nationalbank, Monatsbericht, December 1944, tables 7 and 8, pp. 12 and 14',
	'https://www.snb.ch/public/asset/fr/www-snb-ch/publications/statistical-publications/monthly-statistical-bulletin/1944/monatsbericht_1944_12/publications0_fr/monatsbericht_1944_12.n.pdf',
	'Die im schweizerischen Auslandclearing angewandten Kurse'
);
/**
 * Notes in Switzerland as a percentage of the clearing or official rate, by month from January 1941 to
 * September 1944, read off the graph at mid-month, to about one point.
 */
const NOTES = {
	USD: [
		[98.5, 98.1, 98.5, 97.7, 99.2, 100.9, 98.7, 93, 90.3, 90.5, 86.7, 74.6],
		[67.6, 67.6, 64.9, 57.3, 52.2, 57.5, 60.7, 61.9, 61.5, 62, 68.5, 78.2],
		[92.6, 89.2, 87.3, 87.7, 84.6, 79.7, 80.5, 80.1, 78, 78, 74.4, 71],
		[69.3, 66.6, 62.6, 60.9, 66.6, 69.3, 69.8, 74, 75.9]
	],
	'X-FRR': [
		[33, 29.8, 30.6, 33.5, 34, 31.9, 29.5, 26.5, 26.2, 25, 23.5, 20.9],
		[19, 19.2, 19.4, 18.2, 16.9, 17.5, 19, 17.6, 17.8, 14.8, 11.8, 12],
		[13.1, 15.4, 16.7, 19.7, 19.7, 19.7, 22.4, 20.6, 18.4, 16.5, 17, 14.5],
		[15.6, 14.6, 12.5, 12.7, 12.5, 12.5, 13.3, 15.6, 14.6]
	],
	'X-DER': [
		[35, 28.5, 30.6, 32.3, 32.3, 27.3, 29, 28.8, 23.3, 19.5, 19.4, 19.4],
		[19, 19.2, 19.4, 22, 18.4, 15.7, 17.8, 14.8, 13.3, 11.4, 11.4, 11],
		[11, 9.5, 12.1, 14, 11, 8.5, 6.6, 6.3, 7.4, 8.2, 8.3, 7.4],
		[6.5, 4.6, 4.4, 4.4, 5.1, 4.9, 4.7, 4.2, 5.3]
	],
	BEF: [
		[43, 37, 32.4, 34.5, 43.3, 51.6, 48.4, 38.8, 37.2, 45.2, 43.1, 39.7],
		[32.4, 28.3, 27.1, 28.1, 27.5, 25.6, 24.9, 22, 17.8, 17.5, 16.7, 21.1],
		[23, 25.2, 27.3, 31.9, 31.5, 28.5, 26.6, 29.2, 30.9, 31.7, 27.9, 23.5],
		[20.1, 22.4, 21.1, 14.6, 15, 16.5, 16.5, 20.3, 25.4]
	],
	NLG: [
		[41, 42.7, 42.3, 36.3, 35.5, 34.5, 33.4, 31.5, 29.2, 27.7, 26.2, 24.6],
		[20.9, 19, 18.6, 19, 19.5, 19.7, 20.3, 23.9, 22.4, 21, 20, 22.2],
		[25.5, 24.8, 27.7, 28.1, 26.5, 21, 16.1, 15, 15, 13, 11.2, 10],
		[8, 7.3, 6.6, 6.6, 7.2, 7.6, 10.6, 14.4, 18]
	],
	ITL: [
		[58.2, 54.8, 54.8, 55.7, 55.8, 48.5, 42.5, 36.6, 34.3, 30.5, 32.8, 30.7],
		[27.7, 26.5, 26, 25.8, 23.7, 22.4, 24.6, 26.9, 26.7, 24.1, 19, 17.3],
		[14.6, 12.1, 10.4, 10.4, 11, 10.4, 10.6, 9.7, 9.1, 8.3, 7.2, 5.9],
		[4.9, 3.8, 3.3, 2.9, 2.9, 2.8, 4, 4.6, 4.4]
	],
	'X-HUP': [
		[73.5, 70.2, 71.3, 67.3, 58.5, 52, 54.7, 60.5, 52.8, 43.5, 36.6, 39],
		[39.2, 38.3, 37.2, 36, 34.9, 36.3, 46.2, 48.2, 40.4, 37.9, 36.2, 31.6],
		[24.5, 22.1, 17.8, 16.5, 16.5, 15.9, 14.6, 12.5, 12.5, 12.9, 12.2, 11.8],
		[11.7, 10.7, 8.4, 7.6, 9.1, 18, 18.4, 16.9, 13.3]
	]
};
/** Swiss francs to the dollar, yearly averages (table 7; 1944's months are all 4.29). */
const SWISS_DOLLAR = [4.307, 4.3, 4.297, 4.29];
/**
 * Swiss francs to one unit in the clearing (table 8), with an earlier rate until a month of 1941: the lira's
 * changed on 4 June and the pengő's on 18 October. The table has 69.20 to 100 belgas, of five francs.
 */
const CLEARING: Record<
	Exclude<keyof typeof NOTES, 'USD'>,
	{ rate: number; before?: [months: number, rate: number]; was: (year: number) => string }
> = {
	'X-FRR': {
		rate: 0.1,
		was: () => 'The occupiers’ rate was 20 francs to the Reichsmark, or 50 to the dollar.'
	},
	'X-DER': {
		rate: 1.7301,
		was: (y) =>
			y === 1941
				? 'New York still quoted the official rate, 2.50, until 14 June.'
				: 'The official rate had been 2.50; nobody traded the two at it after 1941.'
	},
	BEF: {
		rate: 0.1384,
		was: () => 'The occupiers’ rate was 12.50 francs to the Reichsmark, or 31.25 to the dollar.'
	},
	NLG: {
		rate: 2.2958,
		was: () =>
			'The occupiers’ rate was 1.327 Reichsmarks to the guilder, or 1.88 guilders to the dollar.'
	},
	ITL: {
		rate: 0.2268,
		before: [5, 0.2245],
		was: (y) =>
			y === 1944
				? 'Where the Allies governed, their rate was 100.'
				: 'The official rate was about 19 to 20.'
	},
	'X-HUP': {
		rate: 1.0421,
		before: [9, 0.8525],
		was: (y) =>
			y === 1941
				? 'The official rate was about 5.1.'
				: 'The clearing rate was 1.65 pengő to the Reichsmark, or 4.13 to the dollar.'
	}
};
/** All that is applied after the pegs: money tied to the yen or the mark takes no rate from these. */
export const R174_LATE: CrossRate[] = [
	...R174_YEN,
	...COLONIAL_YEN,
	{
		id: 'X-DER',
		to: 'USD',
		year: 1945,
		ratio: 200,
		tier: 'D',
		source: 'ziemke-1975',
		note: `The black market’s rate after the surrender in May; no figure for the months before was found in Germany. The Allies’ 10 marks was a rate for their soldiers’ pay, and Germans couldn’t use it. ${cited(MARK_1945)}`
	}
];
/** Applied after the pegs: money fixed to one of these keeps its own dollar rate (R174_LINKS). */
export const R174_NOTES: CrossRate[] = Object.entries(CLEARING).flatMap(([id, c]) =>
	NOTES[id as keyof typeof CLEARING].map((months, i): CrossRate => {
		const year = 1941 + i;
		const francs = mean(
			months.map(
				(v, m) => (v / 100) * (i === 0 && c.before && m < c.before[0] ? c.before[1] : c.rate)
			)
		);
		return {
			id,
			to: 'USD',
			year,
			ratio: Number(((SWISS_DOLLAR[i]! * mean(NOTES.USD[i]!)) / 100 / francs).toPrecision(3)),
			tier: 'D',
			source: 'bis-ar-notes-1944',
			note: `What its notes fetched in Switzerland, against dollar notes there, ${year === 1944 ? 'on average from January to September' : 'on the year’s average'} (derived from a graph, so approximate). Notes couldn’t as a rule be sent home, so they were cheap. ${c.was(year)} ${cited(SWISS_NOTES, SWISS_CLEARING)}`
		};
	})
);
/**
 * Money fixed to one of the six in 1941–44, by whose rate the two are still converted: the note prices
 * are not its own, and it keeps its official dollar rate.
 */
export const R174_LINKS: Record<CurrencyId, CurrencyId> = {
	'X-PLG': 'X-DER',
	'X-CZB': 'X-DER',
	'X-SKS': 'X-DER',
	'X-HRN': 'X-DER',
	'X-RSO': 'X-DER',
	'X-UAO': 'X-DER',
	BGO: 'X-DER',
	DKK: 'X-DER',
	NOK: 'X-DER',
	LUF: 'X-DER',
	'X-LUR': 'X-DER',
	'X-MQF': 'X-FRR',
	'X-GPF': 'X-FRR',
	'X-REF': 'X-FRR',
	'X-TNF': 'X-FRR',
	'X-PMF': 'X-FRR',
	'X-ICP': 'X-FRR',
	DJF: 'X-FRR',
	'X-SOL': 'ITL'
};

export const R174_CITES: { label: string; cite: Citation }[] = [
	...PROBED_CITES.map((cite) => ({ label: 'Years without a rate (2027-01-01)', cite })),
	...OCCUPIED_CITES.map((cite) => ({ label: 'Japan’s yen zone 1942–44', cite })),
	...[
		KABUL_1953,
		KABUL_OFFICIAL,
		KABUL_1963,
		KABUL_REFORM,
		KABUL_1976,
		KABUL_1959_67,
		KABUL_1968,
		KABUL_1969_70,
		kabulTable(1975),
		KABUL_1976_77,
		AFGHAN_BUDGET
	].map((cite) => ({ label: 'AFA 1953–76', cite })),
	...[PESO_EXPORTS, PESO_IMPORTS].map((cite) => ({ label: 'PHP 1961', cite })),
	...[PIASTRE_1961, PIASTRE_1962].map((cite) => ({ label: 'X-SVP 1956–65', cite })),
	...[CHILE_METHOD, CHILE_TABLE].map((cite) => ({ label: 'X-CLS 1945–59', cite })),
	...[BOLIVIA_DUAL, BOLIVIA_BLACK].map((cite) => ({ label: 'BOP 1982–85', cite })),
	...[SURINAME_FREE, SURINAME_UNIFIED].map((cite) => ({ label: 'SRG 1993–94', cite })),
	{ label: 'BOL 1950–52', cite: BOLIVIA_IMPORTS },
	{ label: 'BOL 1953–56', cite: BOLIVIA_FREE },
	...[KOREA_OFFICIAL, KOREA_WAR].map((cite) => ({ label: 'KRO 1946–52 and KRH 1953–55', cite })),
	{ label: 'KRH 1954', cite: KOREA_BIDS },
	...[CIA_EGYPT, EGYPT_1985, EGYPT_1986, EGYPT_1988, EGYPT_1989].map((cite) => ({
		label: 'EGP 1985–90',
		cite
	})),
	...[AFEM, NIGERIA_1995, NIGERIA_1996].map((cite) => ({ label: 'NGN 1995–98', cite })),
	...[TREASURY_BASIS, GUATEMALA_1985, BANGUAT].map((cite) => ({ label: 'GTQ 1985–86', cite })),
	...[
		COUPON_TABLE_1993_94,
		COUPON_TABLE_1995,
		COUPON_YEARS,
		COUPON_DAYS,
		COUPON_PAR,
		COUPON_STREET,
		COUPON_OFFICES,
		COUPON_SPREAD,
		COUPON_LATE_SEPTEMBER
	].map((cite) => ({ label: 'GEK 1993–95', cite })),
	{ label: 'SVC 1985', cite: SALVADOR_1985 },
	...[HAITI_1990, HAITI_1991].map((cite) => ({ label: 'HTG 1990–91', cite })),
	...[GHANA_LICENCES, GHANA_COCOA, GHANA_OWN_DOLLARS, GHANA_PARALLEL, GHANA_CHITS].map((cite) => ({
		label: 'GHC 1977–82',
		cite
	})),
	...[MONACO_INDICES, MONACO_GDP, MONACO_WAGES].map((cite) => ({ label: 'CPI MC', cite })),
	...[BERMUDA_NO_INDEX, BERMUDA_INDEX, BERMUDA_1946, BERMUDA_1947].map((cite) => ({
		label: 'CPI BM',
		cite
	})),
	...[GHANA_1983, GHANA_1983_MEAN, GHANA_1983_CHECK].map((cite) => ({ label: 'GHC 1983', cite })),
	...[GUINEA_1983, GUINEA_1984, GUINEA_1985].map((cite) => ({ label: 'GNS 1981–85', cite })),
	{ label: 'UGS 1975–80', cite: UGANDA_1979 },
	...[UGANDA_1989, UGANDA_1987].map((cite) => ({ label: 'UGS and UGX 1986–89', cite })),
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
	{ label: 'X-IRQ 1886–93', cite: PERSIA_TABLE },
	{ label: 'X-IRQ 1895–96', cite: KERMAN_1895 },
	{ label: 'X-IRQ 1895', cite: ISFAHAN_1895 },
	{ label: 'X-XTS 1947', cite: BERTSCH },
	...[GOSBANK, ARNOLD_ROUBLE].map((cite) => ({ label: 'X-SUB and X-SUL 1930–49', cite })),
	...[
		CHUNGKING,
		CHUNGKING_JULY,
		CHUNGKING_1944,
		CHUNGKING_1945,
		SHANGHAI_1946,
		SHANGHAI_AUGUST
	].map((cite) => ({
		label: 'X-CNU 1942–46',
		cite
	})),
	{ label: 'X-GRR 1941–44', cite: SOVEREIGNS },
	...[ATHENS_MAY_1945, ATHENS_JUNE_1945].map((cite) => ({ label: 'X-GRC 1945', cite })),
	...[CRB_1943, CRB_FRANC, CRB_1944, CRB_1945].map((cite) => ({ label: 'X-CNN 1942–45', cite })),
	{ label: 'X-DER 1945', cite: MARK_1945 },
	{ label: 'X-DER 1946–48', cite: BAVARIA },
	{ label: 'JPY 1943–45', cite: YEN_PRICES },
	{ label: 'JPY 1943–45', cite: YEN_875 },
	...[TIME_1945, CAFFERY_1947].map((cite) => ({ label: 'X-FRR 1945–47', cite })),
	{ label: 'ITL 1945', cite: SOUTHARD },
	...[GATT_RUPIAH, HANSARD_RUPIAH].map((cite) => ({ label: 'X-IDP 1950–52', cite })),
	...[DINAR_TRADE, DINAR_1947, DINAR_COEFFICIENTS, DINAR_MARKET, DINAR_SETTLEMENT].map((cite) => ({
		label: 'X-YUF 1946–54',
		cite
	})),
	...[TICAL_1945, BAHT_1946, BAHT_1947].map((cite) => ({ label: 'THB 1945–47', cite })),
	...[SWISS_NOTES, SWISS_CLEARING].map((cite) => ({ label: 'Notes in Switzerland 1941–44', cite })),
	...[EGYPT_1976_RATES, EGYPT_1976_USE, EGYPT_1977_RATES, EGYPT_KEPT].map((cite) => ({
		label: 'EGP 1974–78',
		cite
	})),
	...[CERTIFICATES_1976, CERTIFICATES_END].map((cite) => ({ label: 'LKR 1968–77', cite })),
	{ label: 'JMD 1977–78', cite: JAMAICA_SPLIT },
	{ label: 'GNS 1972–80', cite: GUINEA_1976 },
	{ label: 'X-KRJ 1897–1904', cite: NICKEL_CHART },
	{ label: 'X-CNT 1867–68', cite: SHANGHAI_1868 },
	{ label: 'X-KPA 1950–53', cite: WON_BEFORE },
	...[PR_MEXICAN, PR_SILVER, PR_ORDER, PR_TELEGRAPH].map((cite) => ({
		label: 'X-PRP 1879–89',
		cite
	}))
];
