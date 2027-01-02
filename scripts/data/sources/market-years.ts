/**
 * Yearly averages of what a dollar cost on the market, for currencies whose official rate was not what
 * people paid (R-008). Each run starts at the year after market and official rates were last close:
 *
 * - The World Food Programme's "Exchange rate (unofficial)", retail: the plain average of the year's
 *   monthly figures, from the markets that `src/lib/data/rates/wfp.ts` reads,
 *   and from Addis Ababa and Gitega. Read 2026-12-24.
 * - Somalia 1995–2025: the monthly survey by FSNAU and FEWS NET, the plain average of the year's months, from
 *   a file the user downloaded on 2026-12-25. August 1998 (22,200) is a slip and left out.
 * - Malawi's exchange bureaux before 2023: the median selling price for cash, read off the
 *   coordinates of figure 1.27 of the World Bank's Malawi Economic Monitor of December 2022 (p. 34).
 *   The official rate read the same way averages 809 for 2021, against 805.9 published.
 * - Libya 2014–17: the yearly averages printed on figure 1 of Masaoud and Almhjobe (2021), p. 37.
 * - South Sudan 2013–20 and Burundi 2024–25: read off the coordinates of the lines in IMF charts, and
 *   checked against figures the IMF prints, the official rate read the same way, or the survey.
 * - Ethiopia 2018–19, when the survey has seven months and six: the official rate raised by the mean of
 *   the twelve monthly premiums in figure 1 of IMF Country Report 25/189 (p. 5), read off the picture.
 * - Cuba 2023–25: the informal market's yearly average as ECLAC gives it.
 * - Cuba 2021–22: no published average was found, so the mean of the rates at the year's start and end:
 *   40 (Vidal and Luis 2024), 72 and 170 (Luis 2023). elTOQUE's daily line, in
 *   de Miranda's article (Cuban Horizon, Columbia Law School), runs from 40 on 31 December 2020 to 67 on
 *   25 October 2021. In 2022 the rate came near 200 before it fell back (Luis 2023).
 * - North Korea 2003–09: one or two readings a year in table 3-4 of Lee, Nam and Choi (KDI, 2024).
 * - North Korea 2010–22: read off that report's charts, which average each month's reports from Pyongyang,
 *   Sinuiju and Hyesan. 2010–13: the price of rice in won over its price in dollars, month by month
 *   (figure 3-4), as the report worked out the second from the first at the market's rate. 2014–22: the
 *   dollar line itself (figure 3-5).
 * - North Korea 2023–25: the yearly averages printed in KDI's Review of the North Korean Economy (2026).
 * - North Korea 2026: the mean of the months' means of AsiaPress's weekly reports (50), read 2027-01-01. The same
 *   sum gives KDI's printed averages for 2024 and 2025: 13,708.75 and 28,355.
 * - Cuba 2026: the mean of the months' means of the Central Bank of Cuba's daily "Segmento III" (336 days), read
 *   2027-01-01. January to September average 531, as ECLAC has it, against 583 on the informal market.
 * - Turkmenistan 2017–25: reports of the EBRD and of Chronicles of Turkmenistan, which give rates for some
 *   months or for a run of years, not averages. 2020 and 2021 are halfway between two months' rates.
 * - Eritrea 2025: the official rate raised by the African Development Bank's estimate of the market's premium (2025).
 * - Burma 2022–25: the plain average of the year's days on the parallel line of two World Bank charts, read off
 *   their coordinates. The central bank's rate read the same way averages 1,932.9 for 2022, against 1,932.54
 *   published.
 */
import type { CurrencyId, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, doc } from '../cite.js';

export const MARKET_YEAR_SOURCES = [
	'wfp-market-years',
	'wb-rtfx-syr',
	'so-fews-fx',
	'wb-mem-2022',
	'ebrd-tr-2018-tkm',
	'ebrd-tr-2019-tkm',
	'ebrd-tr-2020-tkm',
	'ebrd-tr-2021-tkm',
	'ebrd-tr-2022-tkm',
	'hronikatm-2026-11',
	'afdb-eri-2025',
	'wb-mmr-2025-12',
	'wb-mmr-2026-12',
	'cepal-cub-informal',
	'luis-2023',
	'masaoud-almhjobe-2021',
	'imf-cr-17-73',
	'imf-cr-22-266',
	'imf-cr-25-189',
	'imf-cr-26-150',
	'kdi-2024-06',
	'kdi-review-2026-01',
	'asiapress-2026',
	'bcc-2026'
];

/** The figures quoted, and what the charts are where they are read off a line. */
export const MARKET_YEAR_CITES = [
	book('cepal-bp-2023-cub', 2, [
		'La cotización promedio para el año (enero-noviembre) en el mercado informal se situó en 212 pesos cubanos por dólar.'
	]),
	book(
		'cepal-ee-2025-cub',
		3,
		'cuya cotización promedio para el año 2024 se estimó en 325 pesos cubanos por dólar'
	),
	// The date of the second official rate, too.
	book('cepal-bp-2025-cub', 2, [
		'Desde agosto de 2022, Cuba mantiene un régimen cambiario dual (fijo): 24 pesos cubanos por dólar para el sector estatal y 120 pesos cubanos por dólar para el sector no estatal y los hogares',
		'El mercado informal registró una cotización promedio de 375 pesos cubanos por dólar entre enero y noviembre.'
	]),
	doc(
		'vidal-luis-2024',
		'set the unified official exchange rate at 24 pesos per dollar, the dollar traded at 40 in the informal market'
	),
	doc('luis-2023', [
		'the CUP depreciated in the parallel market ending 2021 at CUP 72 = US$ 1',
		'The parallel market closed 2022 at CUP 170 = US$1'
	]),
	book(
		'masaoud-almhjobe-2021',
		33,
		'Annual data on the average exchange rate in the Libyan parallel market during 1970-2020 were collected and combined.'
	),
	book('imf-cr-17-73', 20, ['Parallel market rate', '(South Sudanese Pound per U.S. Dollar)']),
	book('imf-cr-22-266', 46, 'Exchange Rate Developments: January 2017 – January 2022'),
	book('imf-cr-25-189', 5, 'Parallel Market Premium'),
	book('imf-cr-26-150', 34, 'Parallel BIF/USD EOP'),
	book(
		'ebrd-tr-2018-tkm',
		2,
		'the exchange rate in the parallel market reached 16 to 17 manats per dollar in September 2018, significantly up from 6.6 manats in September 2017'
	),
	book(
		'ebrd-tr-2019-tkm',
		2,
		'The parallel market exchange rate stayed around 17 to 19 manats per US dollar in the first three quarters of 2019'
	),
	book(
		'ebrd-tr-2020-tkm',
		2,
		'the parallel market exchange rate has depreciated from 18 to 19 manats per US dollar in January 2020 to 23 to 24 manats in September 2020'
	),
	book(
		'ebrd-tr-2021-tkm',
		2,
		'to TMM 40 in April 2021 but has recovered since then to TMM 20-25 per US dollar as of October 2021'
	),
	book(
		'ebrd-tr-2022-tkm',
		2,
		'the parallel market exchange rate stabilised in March 2022 at around 19 TMM per US$'
	),
	// The check on 2022, a year later.
	book(
		'ebrd-tr-2023-tkm',
		2,
		'the black-market exchange rate stabilised in 2022 at around TMM 19 per US dollar'
	),
	doc(
		'hronikatm-2026-11',
		'На протяжении нескольких предыдущих лет доллар продавался примерно по 19,50 маната.'
	),
	// Where Burma's run starts, the first chart, and the check on the second: it reads 4,302.98 for these six months.
	doc('wb-myanmar-2023', 'A parallel exchange rate emerged in August 2021'),
	book('wb-mmr-2025-12', 34, 'Figure 64: Kyat per US dollar'),
	book(
		'wb-mmr-2026-12',
		2,
		'the parallel-market rate weakened to an average of MMK 4,303 per US dollar'
	),
	book('kdi-2024-06', 105, ['1,200', '2,500', '3,824']),
	book('kdi-2024-06', 107, '3개 지역 쌀 가격과 달러 환율을 월별 평균값으로 환산 후 계산함'),
	book('kdi-2024-06', 108, '북한 시장 달러 및 위안 환율 추이(2014. 1~2024. 8)'),
	// The checks on the chart's readings: 8,150 won on average in 2014–19, and 14.1% more in 2023 than in 2022.
	book('kdi-2024-06', 116, '8,150'),
	book('kdi-review-2026-01', 32, ['8,325', '13,709', '28,355', '(14.1%)']),
	doc(
		'piie-2010-won',
		'one week to convert a limited amount of their old currency to the new currency at a rate of 100:1'
	)
].map((cite, i) => ({ label: `Market years ${i}`, cite }));

const n = (x: number) =>
	x.toLocaleString('en', { maximumFractionDigits: x < 100 ? 2 : 0, useGrouping: true });

/** The official figure for the note, and whose it is where it isn't the official average. */
type Other = [value: number, whose?: 'un' | 'wb' | 'bank' | 'estimate'];
const official = ([value, whose]: Other): string =>
	whose === 'bank'
		? `The World Bank’s figure for the official average was ${n(value)}.`
		: whose === 'estimate'
			? `The World Bank’s own estimate, for want of an official average, was ${n(value)}.`
			: officialOr([value, whose]);
const officialOr = ([value, whose]: Other) =>
	whose === 'un'
		? `The UN’s rate for its own operations was ${n(value)}.`
		: whose === 'wb'
			? `The World Bank’s own estimate, nearer the official rate, was ${n(value)}.`
			: `The official rate was ${n(value)}.`;

const survey = (where: string, value: number, other: Other, months = 'twelve', more = '') => ({
	value,
	source: 'wfp-market-years',
	note: `What a dollar cost on the market ${where}: the average of ${months} monthly figures of the World Food Programme’s survey. ${more}${official(other)}`
});
const syria = (value: number, other: Other) => ({
	value,
	source: 'wb-rtfx-syr',
	note: `What a dollar cost on Syria’s markets: the average of twelve months, each the middle figure of the markets surveyed. ${official(other)}`
});
const somalia = (value: number, other: Other, months = 'twelve') => ({
	value,
	source: 'so-fews-fx',
	note: `What a dollar cost on Somalia’s markets: the average of ${months} monthly figures of the survey by FSNAU and FEWS NET. ${official(other)}`
});
const bureaux = (value: number, other: Other, months = 'twelve') => ({
	value,
	source: 'wb-mem-2022',
	note: `What a dollar cost in cash at Malawi’s exchange bureaux: the average of ${months} months, read off a World Bank chart to about 5 kwacha. ${official(other)}`
});

const libya = (value: number, other: Other) => ({
	value,
	source: 'masaoud-almhjobe-2021',
	note: `What a dollar cost on Libya’s parallel market, on average over the year, from a study in Sebha University’s journal. ${official(other)}`
});
const chart = (source: string, where: string, value: number, other: Other) => ({
	value,
	source,
	note: `What a dollar cost on the parallel market in ${where}: the year’s average, read off a chart in an IMF report. ${official(other)}`
});
const manat = (
	value: number,
	source: string,
	how: string,
	tier: Tier = 'C',
	where = 'parallel'
) => ({
	value,
	source,
	tier,
	note: `What a dollar cost on the ${where} market in Turkmenistan${how}. The official rate was 3.5.`
});
/** Eritrea's fixed rate raised by the bank's undated "around 40%". */
const nakfa = () => ({
	value: 21.1,
	source: 'afdb-eri-2025',
	tier: 'D' as Tier,
	note: 'What a dollar cost on the parallel market in Eritrea, roughly: the official rate raised by “around 40%”, the African Development Bank’s estimate, which it doesn’t date. The official rate was 15.075.'
});
const burma = (value: number, other: Other, source = 'wb-mmr-2025-12') => ({
	value,
	source,
	note: `What a dollar cost on the parallel market in Burma: the year’s average, read off a chart in a World Bank report. ${official(other)}`
});
/** The official rate raised by the year's mean premium, in per cent. */
const premium = (rate: number, percent: number) => ({
	value: Math.round(rate * (1 + percent / 100) * 10) / 10,
	source: 'imf-cr-25-189',
	note: `What a dollar cost on the parallel market in Ethiopia: about ${percent}% more than the official rate, the average of the twelve monthly figures in an IMF chart. ${official([rate])}`
});

/** Cuba's fixed rates: one from January 2021, two from August 2022. */
const informal = (year: Year, value: number, source: string, how: string, tier: Tier = 'C') => ({
	value,
	source,
	tier,
	note: `What a dollar cost on Cuba’s informal market, ${how}. ${
		year === 2021
			? 'The official rate was 24.'
			: year === 2022
				? 'The official rate was 24, and from August also 120 for the public.'
				: 'The official rates were 24 for the state and 120 for the public.'
	}`
});
const eclac = (year: Year, value: number, months = '') =>
	informal(
		year,
		value,
		'cepal-cub-informal',
		`the average the UN’s regional commission (ECLAC) gives for the year${months}${year === 2025 ? ', while it was still rising' : ''}`
	);
const ends = (year: Year, from: number, to: number) =>
	informal(
		year,
		(from + to) / 2,
		'luis-2023',
		`halfway between about ${from} pesos at the start of the year and ${to} at its end, for want of an average`,
		'D'
	);

/** North Korea. Until the reform of 30 November 2009 the won was the old one, 100 of which became one new one. */
const OLD_WON =
	' These are won from before the reform of 30 November 2009, when 100 of them became one new won.';
const readings = (value: number, when: string, other: number) => ({
	value,
	source: 'kdi-2024-06',
	tier: 'D' as const,
	note: `What a dollar cost on North Korea’s markets ${when}, from reports the Korea Development Institute put together. No average for the year was found. The official rate was ${other}.${OLD_WON}`
});
const kdiChart = (value: number, other: number, how = '', tier: Tier = 'C') => ({
	value,
	source: 'kdi-2024-06',
	tier,
	note: `What a dollar cost on the markets of Pyongyang, Sinuiju and Hyesan: the year’s average, read off a chart by the Korea Development Institute${how}. The official rate was ${other}.`
});
const BY_RICE = ' from the price of rice in won and in dollars';
const asiaPress = (value: number, dailyNk: string, other: string) => ({
	value,
	source: 'kdi-review-2026-01',
	note: `What a dollar cost on the markets of North Korea’s northern provinces: the year’s average of AsiaPress’s reports, as the Korea Development Institute prints it. Daily NK’s reports give ${dailyNk}. ${other}`
});

const LILONGWE = 'in Lilongwe';
const TRIPOLI = 'in Tripoli';
const KHARTOUM = 'in Khartoum';
const ADDIS = 'in Addis Ababa';
const GITEGA = 'in Gitega';
const SOUTH_SUDAN = 'in South Sudan (the median of the markets surveyed)';

const NEAR_19 = ': about 19.50 manats “for several years” before 2026';

const YEARS: Record<
	CurrencyId,
	Record<Year, { value: number; source: string; note: string; tier?: Tier }>
> = {
	// 2019: 791 at the bureaux, 6% over the official 745.5. The survey starts in January 2023.
	MWK: {
		2020: bureaux(833.5, [749.5]),
		2021: bureaux(918.9, [805.9]),
		2022: bureaux(1264.8, [949.0], 'January to November’s eleven'),
		2023: survey(LILONGWE, 1744.25, [1161.09]),
		2024: survey(LILONGWE, 2966.667, [1736.51, 'un']),
		2025: survey(LILONGWE, 4058.333, [1750.8, 'wb'])
	},
	// The market was dearer from the first figures there are, 4.2 in 2013 against the fixed 2.95, until the
	// rates met in August 2021. 2022: 532 on the market, 534.5 officially; 2023: 943 and 930.
	// The charts' averages for July to June are 4.25, 6.59, 219, 250, 308 and 519 for 2013/14, 2014/15 and
	// 2017/18 to 2020/21; the IMF prints 4.3, 6.6, 220.0, 251.3, 307.6 and 523.0. Their official lines
	// average 46.7, 114.0, 141.3, 158.2 and 166.0 for 2016–20, within 0.3% of the World Bank's.
	SSP: {
		2013: chart('imf-cr-17-73', 'South Sudan', 4.2, [2.95]),
		2014: chart('imf-cr-17-73', 'South Sudan', 4.6, [2.95]),
		2015: chart('imf-cr-17-73', 'South Sudan', 12.1, [3.6]),
		2016: chart('imf-cr-17-73', 'South Sudan', 54.7, [46.73]),
		2017: chart('imf-cr-22-266', 'South Sudan', 156, [113.65]),
		2018: chart('imf-cr-22-266', 'South Sudan', 244, [141.39]),
		2019: chart('imf-cr-22-266', 'South Sudan', 294, [158]),
		2020: chart('imf-cr-22-266', 'South Sudan', 396, [165.91]),
		2021: survey(SOUTH_SUDAN, 484.993, [306.36]),
		2024: survey(SOUTH_SUDAN, 3182.87, [2163.1]),
		2025: survey(SOUTH_SUDAN, 5769.142, [3657.33, 'wb'])
	},
	// 2013: 1.29 on the market, 1.27 officially. The study's 2018 (4.5) is well under the survey's twelve
	// months, whose lowest is 4.68; its 2019 and 2020 (4.15 and 5.5) agree within 3%. The survey
	// starts in June 2017 (8.51 for seven months). 2022: 5.07 on the market, 4.81 officially.
	LYD: {
		2014: libya(1.72, [1.27]),
		2015: libya(3.1, [1.38]),
		2016: libya(4.43, [1.39]),
		2017: libya(7.91, [1.39]),
		2018: survey(TRIPOLI, 6.2092, [1.36]),
		2019: survey(TRIPOLI, 4.2758, [1.4]),
		2020: survey(TRIPOLI, 5.5875, [1.39]),
		2021: survey(TRIPOLI, 5.0955, [4.51], 'eleven (none for December)'),
		2023: survey(TRIPOLI, 5.3575, [4.81]),
		2024: survey(TRIPOLI, 6.84, [4.83]),
		2025: survey(TRIPOLI, 7.3833, [5.3])
	},
	// The IMF's chart has the market 12 to 13% over the official rate in 2015 and 2016, and 18.5% in 2017.
	// For the survey's years to 2023 the chart gives 28.3, 44.4, 56.2, 80.4 and 106.5: within 5% of it. In
	// 2025 the market went on rising after June, to about 180 in November (UNDP, Quarterly Economic Profile,
	// June 2026, figure 8).
	ETB: {
		2017: survey(ADDIS, 28.6545, [23.87], 'eleven (none for January)'),
		2018: premium(27.43, 24),
		2019: premium(29.07, 33),
		2020: survey(ADDIS, 45.2917, [34.93]),
		2021: survey(ADDIS, 56.4391, [43.73], 'eleven (none for September)'),
		2022: survey(ADDIS, 76.875, [51.76]),
		2023: survey(ADDIS, 103.375, [54.6], 'eight (none for April, May, July or October)'),
		2024: survey(ADDIS, 118.889, [82.6], 'nine (none for July, October or December)'),
		2025: survey(
			ADDIS,
			152,
			[119.46, 'wb'],
			'January to June’s six',
			'The price went on rising, to about 180 in November, so the whole year’s average was higher. '
		)
	},
	// 2014: 1,558 on the market, 1,547 officially. The survey stops in April 2024. The IMF chart's
	// month-ends average 3,391, 3,469 and 4,310 for 2021–23, within 3.1% of the survey.
	BIF: {
		2015: survey(GITEGA, 1826.965, [1571.9]),
		2016: survey(GITEGA, 2337.353, [1654.63]),
		2017: survey(GITEGA, 2712.61, [1729.06]),
		2018: survey(GITEGA, 2638.125, [1782.88]),
		2019: survey(GITEGA, 2958.194, [1845.62]),
		2020: survey(GITEGA, 3037.5, [1915.05]),
		2021: survey(GITEGA, 3399.167, [1975.95]),
		2022: survey(GITEGA, 3366.667, [2034.31]),
		2023: survey(GITEGA, 4292.5, [2574.05]),
		2024: chart('imf-cr-26-150', 'Burundi', 6410, [2885.25]),
		2025: chart('imf-cr-26-150', 'Burundi', 7160, [2943.14])
	},
	// 2016 stays official, as no figure for its market was found.
	TMT: {
		2017: manat(6.6, 'ebrd-tr-2018-tkm', ' in September 2017, for want of an average', 'D'),
		2018: manat(
			16.5,
			'ebrd-tr-2018-tkm',
			' in September 2018, 16 to 17 manats, for want of an average',
			'D'
		),
		2019: manat(18, 'ebrd-tr-2019-tkm', ' from January to September 2019, 17 to 19 manats'),
		2020: manat(
			21,
			'ebrd-tr-2020-tkm',
			': halfway between January’s 18 to 19 manats and September’s 23 to 24, for want of an average',
			'D'
		),
		2021: manat(
			31.25,
			'ebrd-tr-2021-tkm',
			': halfway between April’s 40 manats and October’s 20 to 25, for want of an average',
			'D'
		),
		2022: manat(19, 'ebrd-tr-2022-tkm', ' from March 2022, about 19 manats'),
		2023: manat(19.5, 'hronikatm-2026-11', NEAR_19, 'C', 'black'),
		2024: manat(19.5, 'hronikatm-2026-11', NEAR_19, 'C', 'black'),
		2025: manat(19.5, 'hronikatm-2026-11', NEAR_19, 'C', 'black')
	},
	// Only the year of the bank's paper: earlier years stay official, as no figure for their market was found.
	ERN: { 2025: nakfa() },
	// The parallel rate appeared in August 2021. 2021 stays official (1,615), as its average isn't known.
	MMK: {
		2022: burma(2448, [1932.54]),
		2023: burma(3130, [2100]),
		2024: burma(4351, [2100]),
		2025: burma(4302, [2100], 'wb-mmr-2026-12')
	},
	// From 2021, when one official rate of 24 replaced the companies' 1 and the exchange offices' 24, which
	// people had paid until the offices ran out of dollars.
	CUP: {
		2021: ends(2021, 40, 72),
		2022: ends(2022, 72, 170),
		2023: eclac(2023, 212, ' to November'),
		2024: eclac(2024, 325),
		2025: eclac(2025, 375, ' to November'),
		2026: {
			value: 604.117,
			source: 'bcc-2026',
			note: 'What a dollar cost at banks and exchange offices at the Central Bank of Cuba’s floating rate for the public (“Segmento III”): the average of the year’s months. The informal market, which earlier years have, was about 10% dearer to September. The fixed official rate was 24.'
		}
	},
	'X-KPL': {
		2003: readings(778.5, 'in April and July 2003, 670 and 887 won', 150),
		2004: readings(1333, 'in March and August 2004, 1,200 and 1,466 won', 150),
		2005: readings(2470, 'in June and August 2005, 2,500 and 2,440 won', 138),
		2006: readings(2825, 'in April and December 2006, 2,500 and 3,150 won', 141),
		2007: readings(3300, 'in October 2007', 139),
		2008: readings(3200, 'in May 2008', 139),
		2009: readings(3824, 'in October 2009', 139)
	},
	// July 2002: 150 on the market and officially. The chart's 2014–19 average 8,145, against the 8,150
	// printed (p. 116), its 2023 8,325 against 8,332, and its 2022 7,308 against the 7,302 that the printed
	// rise to 2023 gives. AsiaPress's own reports average 8,501, 8,224, 5,968 and 7,221 for 2019–22: within
	// 5% of it. In 2010 the monthly rate went from about 200 to 2,000, and the rice line is near the axis.
	// The months from 2020 are in missing-months.ts. 2018 keeps the official rate: the market's 457 was within 5% of it.
	// The official averages of 2019–22 are the IMF's twelve months. The Syrian Center for Policy Research has 1,935, 3,393, 4,392 and 10,565 for 2020–23.
	'X-SYL': {
		2019: syria(607.7, [436.5]),
		2020: syria(1907.4, [877.942]),
		2021: syria(3350.8, [1256]),
		2022: syria(4375.4, [2505.75]),
		2023: syria(10485.9, [9644.62, 'estimate']),
		2024: syria(14694.8, [14144.8, 'estimate'])
	},
	KPW: {
		2010: kdiChart(
			1260,
			101,
			`${BY_RICE}, to within about a tenth. It rose from a few hundred won to about 2,000 in the year`,
			'D'
		),
		2011: kdiChart(3210, 96, BY_RICE),
		2012: kdiChart(5320, 100, BY_RICE),
		2013: kdiChart(8320, 99, BY_RICE),
		2014: kdiChart(7990, 99),
		2015: kdiChart(8370, 108),
		2016: kdiChart(8190, 108),
		2017: kdiChart(8070, 108),
		2018: kdiChart(8130, 105),
		2019: kdiChart(8120, 108),
		2020: kdiChart(7980, 107),
		2021: kdiChart(5850, 107),
		2022: kdiChart(7310, 109),
		2023: asiaPress(8325, '8,332', 'The official rate was 110.'),
		2024: asiaPress(13709, '13,120', 'The official rate was 110.'),
		2025: asiaPress(28355, '28,966', 'The official rate was 110 the year before.'),
		2026: {
			value: 60560.4,
			source: 'asiapress-2026',
			note: 'What a dollar cost on the markets of North Korea’s northern provinces: the average of the year’s months, from AsiaPress’s weekly reports. The official rate was 130.'
		}
	},
	// The UN's 2008 repeats its 2007. From 2009 the World Bank's figures follow the market too: within 5% of the
	// survey, but 10% higher in 2025. Before 1995 the UN's rate stays.
	SOS: {
		1995: somalia(6360.3, [5725, 'un'], 'ten (none for September or December)'),
		1996: somalia(7473.9, [6882.5, 'un']),
		1997: somalia(7972.3, [7608.3, 'un']),
		1998: somalia(
			7970.7,
			[7318, 'un'],
			'eleven (August’s, 22,200, is left out as a slip: July’s is 7,883 and September’s 8,015)'
		),
		1999: somalia(9671.5, [8736.6, 'un'], 'eleven (none for February)'),
		2000: somalia(10600.6, [9571.5, 'un']),
		2001: somalia(18716.9, [16810.9, 'un']),
		2002: somalia(20756.3, [20025.3, 'un']),
		2003: somalia(19398.2, [17706.1, 'un']),
		2004: somalia(16196.6, [14886.2, 'un']),
		2005: somalia(15568.2, [15251.3, 'un']),
		2006: somalia(13949.6, [14091.6, 'un']),
		2007: somalia(18202, [14406, 'un']),
		2008: somalia(30599.9, [14406, 'un']),
		2009: somalia(31585.4, [31558.9, 'bank']),
		2010: somalia(31137.5, [31269.7, 'bank']),
		2011: somalia(29614.6, [29966.8, 'bank']),
		2012: somalia(22662.9, [22516, 'bank']),
		2013: somalia(19121.7, [19283.8, 'bank']),
		2014: somalia(19654.2, [20230.9, 'bank']),
		2015: somalia(21962.2, [22254.2, 'bank']),
		2016: somalia(22920.4, [23061.8, 'bank']),
		2017: somalia(22527.9, [23098, 'bank']),
		2018: somalia(23712.9, [23954.2, 'estimate']),
		2019: somalia(24795.4, [25064.6, 'estimate']),
		2020: somalia(25523.2, [25761.2, 'estimate']),
		2021: somalia(25590.8, [26039, 'estimate']),
		2022: somalia(26019.2, [26832.5, 'estimate']),
		2023: somalia(26123.9, [27201, 'estimate']),
		2024: somalia(26981.1, [28117.8, 'estimate']),
		2025: somalia(27341.8, [30103.5, 'estimate'])
	},
	// 2022: 565 on the market, 547 officially.
	SDG: {
		2023: survey(KHARTOUM, 723.333, [623.33, 'un']),
		2024: survey(KHARTOUM, 1947.5, [1481.75, 'un']),
		2025: survey(KHARTOUM, 2940.25, [2213.07, 'wb'], 'eight (none for June to September)')
	}
};

export const MARKET_YEARS: {
	id: CurrencyId;
	year: Year;
	value: number;
	source: string;
	tier: Tier;
	area: string;
	note: string;
}[] = Object.entries(YEARS).flatMap(([id, years]) =>
	Object.entries(years).map(([year, r]) => ({
		id,
		year: Number(year),
		...r,
		tier: r.tier ?? 'C',
		area: 'market-years'
	}))
);
