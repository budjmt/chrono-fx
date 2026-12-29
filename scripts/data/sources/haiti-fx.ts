/**
 * Haiti's paper gourde, 1885–1918, mostly from the premium on American gold. Until 2026-12-25 the app had the
 * legal par of 5 francs for these years.
 *
 * The US Mint asked every country for the year's "premium on gold". Its answers mean what they say: a
 * dollar cost 1 + premium/100 gourdes, not premium/100. The report of 1906 puts 1,312,344 gourdes burned
 * in 1905 at "about $223,000", 5.9 to the dollar, where the premium is 522½%; 1,904,480 burned by August
 * 1906 at $342,800, 5.6 to the dollar, more than that year's highest figure (522) would be as a price; and
 * the gourde that August at "about 19 cents", 5.3 to the dollar, where the year's average premium is 433%.
 * The Statesman's Year-Book of 1913 differs: "at present about 1s. 4d.", 3 to the dollar.
 *
 * The Mint's own answers start in 1897. They were read on the page images for 1897–1902 and 1915–18. Those for
 * 1890–96 and 1901 are the US consuls': the report from Port-au-Prince has a table for 1890–96, which the
 * National Bank of Haiti's (Mint report of 1900, p. 373) repeats except for 37½ in 1896; the consul at Cape
 * Haitien has 17, 13, 18, 22 and 39% for 1892–96. 1914 is one dispatch.
 *
 * 1903 is from the daily Le Nouvelliste: 53 of its quotations, at least two a month, read on the page images
 * (docs/research/investigations/R-136-silver-pesos/data/haiti-1903.csv). The range a consul gave, "from 150
 * to 600 per cent", fits 1904, when the same paper goes from 152 in January to 600 in October. Its "Or
 * américain … 149 %" is a premium, not a price: on 7 January 300,000 gourdes "à 20 % de prime" are 250,000 in
 * American gold, and on 28 February drafts on France at 166½% stand 2 to 2¾% above gold at 160%. (The bonds
 * in the same table are prices.)
 *
 * 1901 is Paul Dreyfus's average in L'Économiste français, which the paper reprinted. He sets it beside "118 3/4
 * en 1890, 172 1/4 en 1896 et 112 1/4 en 1900": 172¼ is the Mint's figure for 1899, and 1890 was nearer 18¾,
 * so two of the three are misprinted. The Gonaïves consul's 125% bears out 1901.
 *
 * 1885–89 (R-136, 2026-12-28) are from Deléage, who was there in 1886, and two Haitian writers named Marcelin.
 * The premium is on exchange ("la prime du change"), not said to be on the dollar or on the franc. The state's first paper of 1884
 * stayed near par (curation.ts); its second, two millions voted in October 1884, came out in 1885.
 */
import {
	citeText,
	deleage1887,
	doc,
	marcelin1892,
	marcelin1896,
	nouvelliste,
	read,
	type Citation
} from '../cite.js';
import type { Tier } from '../../../src/lib/domain/types.js';
import type { GapYearRate } from './gap-years-fx.js';

export const FIVE_GOURDES: Citation = doc(
	'frus-1919-v2-314',
	'at the rate of five gourdes for one dollar, or, if he so desires, to accept in exchange at par the new bank notes'
);

const BURNED = doc('mint-haiti-1905', '1,312,344 gourdes, about $223,000 American gold');

const MINT: [year: number, premium: number, quote: string][] = [
	[1897, 72, 'Gold is at a premium of 72 per cent'],
	[1898, 148, 'Highest, 191 per cent; lowest, 109 per cent; average, 148 per cent'],
	[1899, 172.25, 'Highest, 186; lowest, 140; average, 172'],
	[
		1902,
		138,
		'The national currency is subject to great fluctuations, averaging last year 138 per cent'
	],
	[1904, 400, 'Highest, 610; lowest, 135; average, 400 per cent'],
	[1905, 522.5, 'Highest premium was 595 per cent ; lowest, 450 per cent; average, 522'],
	[1906, 433, 'with an average premium of 433 per cent'],
	[1907, 407, 'with an average premium of 407 per cent'],
	[1908, 642, 'with an average premium of 642 per cent'],
	[1909, 525, 'Premium on gold during 1909: Highest, 610; lowest, 375'],
	[1910, 429, 'Average 429'],
	[1911, 345.29, 'Average 345.29'],
	[1913, 325, 'average premium, 325 per cent'],
	[1915, 578.6, 'highest 870 per cent, lowest 430 per cent, and average 578.6 per cent']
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
/** Mint reports whose scanned text is too poor to check by machine; read on the page images. */
const mintPage = (report: number, page: number, item: string, leaf: number, quote: string) =>
	read(
		`United States, Director of the Mint, Annual Report (${report}), p. ${page}, Haiti`,
		`https://archive.org/details/${item}/page/n${leaf}`,
		quote
	);
const YEAR_1900 = mintPage(
	1901,
	314,
	'annualreportofdi1901unit_h3l5',
	319,
	'American gold, October, 81½ per cent; June, 148 per cent; average, 112 per cent.'
);
const YEAR_1916 = mintPage(
	1917,
	164,
	'annualreportofdi1917unit_x6g6',
	171,
	'Highest, 480 per cent; lowest, 360 per cent: average, 411 per cent.'
);
const YEAR_1918 = mintPage(
	1919,
	169,
	'annualreportofdi1919unit',
	174,
	'The premium on gold for 1918 was: Highest, 400 per cent; lowest, 300 per cent; average, 350 per cent.'
);
const JUNE_1914 = doc(
	'frus-1914-519',
	'one and one-half million gourdes, representing in American gold at the prevailing rate of exchange (viz 380 premium) about $312,500'
);
const YEAR_1917 = doc(
	'mint-haiti-1917',
	'The premium on gold for 1917 was 400 per cent. The actual currency of the country is the paper gourde, which exchanges at 5 for 1'
);
const YEAR_1901 = consuls(
	'1901',
	'commercialrelat02unkngoog',
	574,
	581,
	'This year, the average rate of premium has been 125 per cent'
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

const PAPER_1885 = deleage1887(183, [
	'jetait de nouveau, en 1885, deux millions de gourdes-papier sur le marché. — La prime du change bondit jusqu’à 65 0/0.',
	'La prime revint insensiblement à 27 ou 28 0/0.'
]);
const FRANCS_1886 = deleage1887(
	57,
	'deux ou trois mille gourdes (environ huit ou dix mille francs)'
);
const LOAN_1886 = marcelin1896(55, 'Billets contre or (change très élevé)');
const FEBRUARY_1890 = marcelin1892(86, 'En février de cette année (1890) le change était à 43 %');
const UP_TO_50 = marcelin1896(57, 'le change souvent montait jusqu’à 50 0/0');

const LOW_1903 = nouvelliste('9 January 1903', '12710', 2, 'Le change est toujours à 135 %');
const HIGH_1903 = nouvelliste('30 November 1903', '12988', 2, 'Or Américain……G 192 %');
/** The mean of the twelve months' means (derived), from the readings in haiti-1903.csv. */
const PREMIUM_1903 = 158.6;
const AVERAGE_1901 = read(
	'Dreyfus, P., in L’Économiste français, 7 February 1903, reprinted in Le Nouvelliste (Port-au-Prince), 12 March 1903, p. 2',
	'https://dloc.com/UF00000081/12763',
	'la prime sur l’or américain a varié pendant la même année de 101,25 à 140 65 %, soit une moyenne de 123 3/4 %'
);

export const HAITI_FX: GapYearRate[] = [
	row(
		1885,
		Math.sqrt(rate(65) * rate(27.5)),
		'deleage-1887',
		'D',
		`An estimate: about 1.45 paper gourdes to the dollar. New paper money sent the premium on exchange up to 65%; it then fell back to 27 or 28%. This is the middle (geometric mean, derived) of 1.65 and 1.275. If the premium was reckoned in francs, it would be about 4% more. ${citeText(PAPER_1885)}`
	),
	row(
		1886,
		Math.sqrt(rate(27.5) * 1.55),
		'deleage-1887',
		'D',
		`An estimate: about 1.41 paper gourdes to the dollar, between 1.275 and 1.55 (their geometric mean, derived). The premium on exchange was back to 27 or 28% by the time Deléage wrote, late in the year, but a loan of April was made at a “very high” exchange. He also reckons a gourde at 3⅓ to 4 francs, 1.30 to 1.55 to the dollar (derived). ${citeText(PAPER_1885)} ${citeText(FRANCS_1886)} ${citeText(LOAN_1886)}`
	),
	...[1887, 1888, 1889].map((year) =>
		row(
			year,
			Math.sqrt(rate(27.5) * rate(43)),
			'marcelin-1892',
			'D',
			`An estimate: about 1.35 paper gourdes to the dollar. No rate for the year was found. It lies between the premiums on exchange of 27½% in 1886 and 43% in February 1890, after the civil war (their geometric mean, derived), so 1887 may be too high and 1889 too low. Between 1886 and 1892 it “often rose to 50%”. ${citeText(FEBRUARY_1890)} ${citeText(UP_TO_50)}`
		)
	),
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
		1900,
		rate(112),
		'us-mint-haiti',
		'C',
		`${rate(112).toFixed(2)} paper gourdes to the dollar (derived): American gold was at an average premium of 112% in the year. ${citeText(YEAR_1900)}`
	),
	row(
		1901,
		rate(123.75),
		'nouvelliste',
		'C',
		`${rate(123.75).toFixed(2)} paper gourdes to the dollar (derived): American gold was at an average premium of 123¾% in the year. The US consul at Gonaïves has 125%. A report from another port that August has about 150%, above the 101¼ to about 141% that the average is drawn from. ${citeText(AVERAGE_1901)} ${citeText(YEAR_1901)}`
	),
	row(
		1903,
		rate(PREMIUM_1903),
		'nouvelliste',
		'C',
		`${rate(PREMIUM_1903).toFixed(2)} paper gourdes to the dollar (derived): American gold was at an average premium of about 159%, the mean of the twelve months in 53 of the Port-au-Prince daily’s quotations. It ran from 135% in January to 192% in March and November, and ended the year at 143%. ${citeText(LOW_1903)} ${citeText(HIGH_1903)}`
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
	row(
		1914,
		rate(380),
		'us-state-haiti-1914',
		'D',
		`${rate(380).toFixed(2)} paper gourdes to the dollar (derived), on one day, 9 June 1914: gold was at a premium of 380%, and the American minister put 1½ million gourdes at $312,500. ${citeText(JUNE_1914)}`
	),
	row(
		1916,
		rate(411),
		'us-mint-haiti',
		'C',
		`${rate(411).toFixed(2)} paper gourdes to the dollar (derived): gold was at an average premium of 411% in the year. ${citeText(YEAR_1916)}`
	),
	row(
		1917,
		5,
		'us-senate-haiti-1922',
		'C',
		`Five gourdes to the dollar, the rate American officers set after the United States occupied Haiti in 1915. A Marine general told the Senate that it had held since, with little change. ${citeText(FIVE_SINCE)} The US Mint has the same rate for the year. ${citeText(YEAR_1917)}`
	),
	row(
		1918,
		rate(350),
		'us-mint-haiti',
		'D',
		`${rate(350).toFixed(2)} paper gourdes to the dollar (derived): gold was at an average premium of 350%, between 300 and 400%. A Marine general told the Senate that the rate had stayed at about five. ${citeText(YEAR_1918)}`
	)
];

export const HAITI_CITES: { label: string; cite: Citation }[] = [
	{ label: 'HTG 1885–86', cite: PAPER_1885 },
	{ label: 'HTG 1886', cite: LOAN_1886 },
	{ label: 'HTG 1886, in francs', cite: FRANCS_1886 },
	{ label: 'HTG 1887–89, February 1890', cite: FEBRUARY_1890 },
	{ label: 'HTG 1887–89, up to 50%', cite: UP_TO_50 },
	{ label: 'HTG 1890–96', cite: TABLE_1896 },
	{ label: 'HTG 1900', cite: YEAR_1900 },
	{ label: 'HTG 1901', cite: YEAR_1901 },
	{ label: 'HTG 1901, the average', cite: AVERAGE_1901 },
	{ label: 'HTG 1903, January', cite: LOW_1903 },
	{ label: 'HTG 1903, November', cite: HIGH_1903 },
	{ label: 'HTG 1914', cite: JUNE_1914 },
	{ label: 'HTG 1916', cite: YEAR_1916 },
	{ label: 'HTG 1917', cite: FIVE_SINCE },
	{ label: 'HTG 1917, the Mint', cite: YEAR_1917 },
	{ label: 'HTG 1918', cite: YEAR_1918 },
	{ label: 'HTG 1905, the gourdes burned', cite: BURNED },
	{ label: 'HTG 1912', cite: LAW_1913 },
	{ label: 'HTG 1919', cite: FIVE_GOURDES },
	...MINT.map(([year, , quote]) => ({
		label: `HTG ${year}`,
		cite: doc(`mint-haiti-${year}` as Parameters<typeof doc>[0], quote)
	}))
];
