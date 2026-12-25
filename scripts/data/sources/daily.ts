/**
 * Daily dollar rates of three hyperinflations, for choosing a day (docs/m6-spec.md, 6.5). One line
 * a month, one entry a day: "." a Sunday, "-" a day without a quotation.
 */
import type { CurrencyId, EconomyId, Tier } from '../../../src/lib/domain/types.js';

export interface DailyRates {
	currency: CurrencyId;
	economy: EconomyId;
	source: string;
	/** Units per US dollar, by ISO date. */
	values: ReadonlyMap<string, number>;
	tier: (date: string) => Tier;
	note: (date: string) => string | undefined;
}

function days(text: string): Map<string, number> {
	const out = new Map<string, number>();
	for (const line of text.trim().split('\n')) {
		const [month, ...values] = line.trim().split(' ');
		values.forEach((v, i) => {
			if (v !== '.' && v !== '-') out.set(`${month}-${String(i + 1).padStart(2, '0')}`, Number(v));
		});
	}
	return out;
}

/**
 * Statistisches Reichsamt (1925), pp. 9–10: the dollar at the Berlin exchange. Each figure was
 * checked against the index printed below it, and each month's average against p. 6. The report
 * averages July 1923 over more days than it quotes (353,412; these average 348,843).
 */
const BERLIN = days(`
1922-07 402 . 420 - 426.5 455 527.5 523 . 528.5 481 447.5 440 457.5 439 . 454.5 481.5 490 499 485 508.5 . 503 500 514 520.5 551 606 . 670
1922-08 644 777.5 830 762 789 . 752.5 763 780 867.5 870 782.5 . 825 1040 1012.5 1040 1160 1252.5 . 1170 1300 1440 1975 1850 1800 . 1450 1425 1550 1725
1922-09 1300 1350 . 1460 1425 1250 1300 1425 1370 . 1540 1495 1600 1555 1460 1487.5 . 1492.5 1475 1465 1395 1390 1407.5 . 1407.5 1460 1655 1667.5 1630 1650
1922-10 . 1815 1887.5 2130 2140 2160 2245 . 2600 2970 2600 2470 2725 2725 . 2880 2850 2900 3200 3560 4430 . 4085 4420 4477.5 4460 4150 4137.5 . 4187.5 4500
1922-11 4550 4937.5 6175 6025 . 6425 8450 9150 7800 7675 8200 . 8125 7050 7515 7525 6625 7000 . 6775 6175 - 6287.5 7062.5 7225 . 8025 8775 8375 7650.5
1922-12 7650 8250 . 8350 8375 8412.5 8100 7900 8350 . 8470 8440 8087.5 7675 7425 6350 . 6100 7312.5 6687.5 6750 6775 6925 . - - 7337.5 7570 7500 7350 .
1923-01 - 7260 7525 8025 8700 8538 . 9450 10000 10260 10450 10425 10350 . 11875 16650 18200 23025 19750 18750 . 22400 20000 21800 21600 23250 27000 . 33250 39750 49000
1923-02 41500 39800 37250 . 42250 37750 36600 33500 31100 30900 . 27800 27700 23500 19500 18900 19500 . 19850 23250 23000 22750 22700 22775 . 22750 22700 22700
1923-03 22800 22785 22795 . 22768 22575 20675 19400 20800 20850 . 20815 20840 20845 20875 20900 20910 . 20893 20885 20900 20913 20900 20915 . 20915 20905 20918 20975 - -
1923-04 . - 21100 21133 21133 21075 21080 . 21130 21150 21143 21085 21110 21110 . 21150 21210 25000 29500 25550 26050 . 27500 30250 29900 29200 29800 29800 . 29800
1923-05 - 31700 39250 37600 34275 . 37650 36375 37770 - 40475 43100 . 46000 42300 45375 46650 49000 - . - 57000 55500 55050 54300 55550 . 62020 59975 60000 69500
1923-06 74750 78250 . 76200 62500 77000 79500 78500 84000 . 80750 84250 98750 108000 107700 115000 . 148000 140000 130000 127000 136000 121500 . 114250 126000 153000 150000 154500 154500
1923-07 . 160000 160000 160600 166000 176000 176000 . 180000 186500 187000 187000 187000 - . 195600 218000 - 218000 284000 - . 350000 414000 - 760000 760000 - . 1100000 1100000
1923-08 1100e3 - 1100e3 - . 1650e3 3300e3 4860e3 4860e3 3900e3 - . 3700e3 3000e3 2700e3 2700e3 3200e3 - . 4200e3 5500e3 5300e3 5080e3 4700e3 - . 5600e3 6400e3 7500e3 11000e3 10300e3
1923-09 - . 9700e3 13000e3 20000e3 33200e3 53000e3 - . 50700e3 66200e3 96000e3 92400e3 90400e3 - . 132200e3 150000e3 182000e3 182000e3 110000e3 - . 147000e3 121000e3 126000e3 142400e3 160000e3 - .
1923-10 242e6 320e6 440e6 550e6 600e6 - . 838e6 1200e6 2975e6 5060e6 4000e6 - . 3760e6 4100e6 5500e6 8160e6 12000e6 - . 40000e6 56000e6 63000e6 65000e6 65000e6 65000e6 . 65000e6 65000e6 72500e6
1923-11 130e9 320e9 420e9 . 420e9 420e9 630e9 630e9 630e9 630e9 . 630e9 840e9 1260e9 2520e9 2520e9 2520e9 . 2520e9 4200e9 - 4200e9 4200e9 4200e9 . 4200e9 4200e9 4200e9 4200e9 4200e9
`);

/**
 * Danyi (2022), from the National Bank's archive: the private market's dollar, in pengő. Sundays
 * and holidays, which the source fills in between their neighbours, are left out. From 14 July
 * 1946 it quotes the dollar in tax pengő only. Those are turned into pengő with the source's own
 * daily value of a forint in pengő, which the National Bank worked out from gold and the dollar:
 * its formula is fitted to the 405 days that have all three. On the 31st a tax pengő was officially
 * 2 × 10²¹ pengő, where the fit gives 2.4.
 */
const BUDAPEST = days(`
1945-03 182.5 173.8 172.5 . 172.5 172.5 171.3 173.3 170 170 . 166.3 170 172.5 169 172.5 176.3 . 190 201.7 212.5 220 250 255 . 247.5 231.3 223.8 221.3 212.5 222.5
1945-04 . 246.8 260 242.5 237.5 207.5 228.8 . 215 222.5 210 210 202.5 190 . 218.8 250 242.5 217.5 237.5 226.3 . 246.3 232.5 233.1 246.3 245 250 . 250
1945-05 259.8 270 266.3 260.6 265.5 . 285 285 288.8 306.3 325 347.5 . 331.3 328.3 342.5 360 361.9 350 . 363.2 370 382.5 377.5 410 450 . 557.5 560 551.3 529.6
1945-06 508.8 551.3 . 579.4 605 599.4 620.6 706.9 781.3 . 841.3 735 698.8 666.3 595 716.3 . 715 683.8 680 643.6 614.4 640.6 . 626.9 610 594.4 628.8 631.9 635
1945-07 . 626.3 610.6 610 610 599.4 591.5 . 593.8 586.3 594.5 611.9 802.5 778.1 . 734.4 703.1 723.4 754.4 787.5 798.4 . 861.9 848.8 851.3 916.3 966.9 1041.3 . 1153.1 1306.3
1945-08 1308.8 1141.9 1193.8 1351.9 . 1421.9 1525 1803.8 1850 1890 1915 . 1943.8 1840 1728.5 1623.8 1482.4 1783.8 . 1687.4 1641.3 1695.6 1374.4 1428.1 1472.5 . 1398.8 1389.4 1453.8 1511.9 1506.3
1945-09 1463.8 . 1505.6 1486.3 1488.8 1429.4 1578.1 1651.9 . 1810 1801.3 1783.8 1801.3 1856.9 2000 . 2000 2425 2575 3075 3500 3625 . 4450 4350 3950 4423 4952 5544 .
1945-10 6950 6900 6750 6525 7000 7402 . 8275 8275 9050 11475 14600 20750 . 19000 15750 14500 14500 14600 12750 . 13125 13250 13750 14375 14875 16750 . 22500 22750 .
1945-11 . 21125 22625 . 28500 32000 34000 34250 36000 37000 . 40750 43500 48500 59000 67500 77000 . 97000 90000 87000 91000 93500 99000 . 1.08e5 1.085e5 1.05e5 1.03e5 1.065e5
1945-12 1.175e5 . 1.37e5 1.3425e5 1.35e5 1.3562e5 1.4e5 . . 1.9125e5 1.8375e5 1.895e5 2.1475e5 2.35e5 2.245e5 . 2.4675e5 3.4875e5 1.6625e5 1.5075e5 1.35e5 1.13e5 . 1.4125e5 . . 1.625e5 1.975e5 2.2625e5 . 2.825e5
1946-01 2.8e5 2.7e5 2.6375e5 2.7625e5 2.85e5 . 3.1875e5 3.425e5 3.8625e5 4.3375e5 4.575e5 4.825e5 . 5.1375e5 5.675e5 5.71e5 6.1e5 6.375e5 6.5e5 . 6.2375e5 6.0125e5 6.1125e5 6.575e5 6.525e5 6.9062e5 . 7.1062e5 7.275e5 7.5e5 7.8312e5
1946-02 8.5e5 . . 8.475e5 8.3125e5 8.0625e5 8.275e5 8.1938e5 8.9125e5 . 9.6638e5 1.05e6 1.17e6 1.345e6 1.6875e6 1.8812e6 . 2.1688e6 2.0062e6 2.0788e6 2.4125e6 2.4562e6 2.6375e6 . 2.95e6 2.9375e6 2.8125e6 2.8125e6
1946-03 3.0125e6 3.7e6 . 4.1e6 3.8125e6 3.825e6 3.85e6 3.9625e6 4.5875e6 . 4.6125e6 4.9e6 5.925e6 6.2625e6 . 7.575e6 . 7.9e6 8.875e6 1.0025e7 1.1625e7 1.415e7 1.6e7 . . 1.395e7 1.3625e7 1.5625e7 1.75e7 1.7625e7 .
1946-04 1.8625e7 2.0875e7 2.5125e7 . 2.1625e7 2.125e7 . 2.4625e7 2.5625e7 2.8875e7 3.475e7 4.1625e7 4.8e7 . 5.6875e7 6.425e7 6.825e7 7.625e7 8.75e7 1.085e8 . . 1.175e8 1.475e8 1.775e8 1.925e8 2.0925e8 . 2.1875e8 2.29e8
1946-05 . 3.1e8 4.075e8 5e8 . 6.55e8 7.125e8 8.175e8 9.625e8 1.1525e9 1.5e9 . 1.9938e9 2.2562e9 2.5938e9 2.9688e9 3.9188e9 5.2125e9 . 7.55e9 1.05e10 1.3688e10 1.7094e10 1.9225e10 2.125e10 . 3.325e10 4.25e10 4.8125e10 . 5.6375e10
1946-06 7.9375e10 . 1.125e11 1.625e11 2.5e11 3.45e11 4.8e11 7.175e11 . . 9.9e11 1.5e12 2.3e12 3.85e12 7.05e12 . 1.075e13 2.075e13 3.5e13 . 8e13 1.475e14 . 2.95e14 6e14 1.3e15 3.9e15 1.4e16 . .
1946-07 3.9e16 1e17 4.5e17 1.6e18 6.45e18 2.05e19 . 7.1e19 2.8e20 1.29e21 5.7e21 2.04e22 8.55e22 . 4.0089e23 1.529e24 5.1039e24 1.6762e25 6.2136e25 2.2401e26 . 1.1154e27 4.8059e27 1.804e28 8.049e28 7.4188e29 5.5569e30 . 4.3786e30 4.8046e30 4.6e30
`);

/**
 * The same dollar in tax pengő (R-141). For July the source quotes it so. Before, it is the pengő above
 * over that day's value of a tax pengő: the forint in pengő over the forint in tax pengő, in the table
 * the government published on 5 August 1947 for settling private claims (Magyar Közlöny, no. 176).
 */
export const TAX_PENGO = days(`
1946-01 280000 270000 263800 276200 274000 . 295100 314200 351100 394300 419700 446800 . 475700 525500 519100 530400 544900 528500 . 487300 452100 452800 466300 453100 460400 . 458500 466400 460100 477500
1946-02 500000 . . 498500 489000 411400 383100 357800 377600 . 399300 428600 460600 511400 622700 648600 . 695100 588300 533000 578500 538600 489300 . 472000 410300 318900 285500
1946-03 301200 347700 . 337400 295500 287600 276600 275200 312100 . 309600 300600 352700 364100 . 411700 . 411500 437200 457800 486400 570600 579700 . . 461900 412900 446400 460500 419600 .
1946-04 423300 409300 448700 . 366500 317200 . 324000 298000 317300 340700 392700 400000 . 427700 414500 401500 393000 344600 467700 . . 451900 460900 449400 463900 454900 . 460300 401800
1946-05 . 492100 522400 549500 . 584800 520100 520700 556400 543600 585900 . 675900 611400 584200 582100 602900 620500 . 692700 724400 786500 798300 655900 531100 . 593900 598600 566200 . 522000
1946-06 496100 . 568100 677100 806400 851900 786900 834300 . . 883900 847500 960100 1072000 1259000 . 1122000 1430000 1591000 . 2000000 1639000 . 1967000 2069000 2453000 3545000 4667000 . .
1946-07 5200000 5000000 4737000 4706000 5375000 5192000 . 5420000 5600000 6450000 9670000 1.275e7 1.9e7 . 2.83e7 3.838e7 4.25e7 5e7 6.3e7 9.75e7 . 1.65e8 2.669e8 3.7e8 8.25e8 2.975e9 7.688e9 . 2.2e9 2.325e9 2.3e9
`);

/**
 * What street dealers in Belgrade paid and asked, in cash, for a US dollar and then a Deutsche Mark, in dinars
 * of the day: the table "Devizni barometar" in the daily Borba (R-027). Read on the page images.
 *
 * - Day: the one printed under the table, the day before the issue (the Sunday, for Monday's). At 15:00, but 16:00
 *   on 2–7 December and 17:00 on 12 and 26 December.
 * - Unit: the paper prints thousands, millions or thousand millions of dinars, by the issue. December's are dinars of
 *   October 1993, January's of 1 January 1994 (1,000 million old to one).
 * - Checks: the middle dollar is 1.62 to 1.72 middle marks on every day. The mark's buying price of 3 January is
 *   damaged in print; the dollar's is clear.
 * - D: 10 December, whose table has no date in the scan (taken as the day before the issue); and 17 and 18 January,
 *   where the paper's own review of the month (26 January, p. 10) has other selling prices for the mark, 3.5 million
 *   for the table's 5 and 10 million for its 6.
 * - No figures, and none estimated: Saturdays, 8 and 31 December, 1, 2, 6 and 7 January, when no table came out for
 *   the day, and 23 January. The table headed 25 January, still in the old dinar, is left out: the new one had replaced it.
 */
const BORBA = `
1993-12-01 80e6 100e6 50e6 60e6
1993-12-02 80e6 100e6 50e6 60e6
1993-12-03 88e6 110e6 55e6 65e6
1993-12-05 180e6 255e6 110e6 150e6
1993-12-06 180e6 255e6 110e6 150e6
1993-12-07 210e6 255e6 130e6 150e6
1993-12-09 400e6 520e6 250e6 300e6
1993-12-10 720e6 1e9 450e6 550e6
1993-12-12 1.4e9 2e9 900e6 1.2e9
1993-12-13 1.6e9 2.3e9 1e9 1.3e9
1993-12-14 1.6e9 2e9 1e9 1.2e9
1993-12-15 4e9 6e9 2.5e9 3.5e9
1993-12-16 8.8e9 12e9 5.5e9 7e9
1993-12-17 14e9 20e9 9e9 12e9
1993-12-19 24e9 34e9 15e9 20e9
1993-12-20 24e9 34e9 15e9 20e9
1993-12-21 48e9 68e9 30e9 40e9
1993-12-22 64e9 85e9 40e9 50e9
1993-12-23 128e9 170e9 80e9 100e9
1993-12-24 240e9 430e9 150e9 250e9
1993-12-26 560e9 850e9 350e9 500e9
1993-12-27 800e9 1000e9 500e9 600e9
1993-12-28 960e9 1350e9 600e9 800e9
1993-12-29 1200e9 1700e9 750e9 1000e9
1993-12-30 6400e9 8500e9 4000e9 5000e9
1994-01-03 8e3 12e3 5e3 7e3
1994-01-04 13e3 17e3 8e3 10e3
1994-01-05 14e3 19e3 9e3 11e3
1994-01-09 128e3 205e3 80e3 120e3
1994-01-10 160e3 220e3 100e3 130e3
1994-01-11 160e3 250e3 100e3 150e3
1994-01-12 400e3 600e3 250e3 350e3
1994-01-13 640e3 1e6 400e3 600e3
1994-01-14 1.1e6 1.7e6 700e3 1e6
1994-01-16 4e6 6e6 2.5e6 3.5e6
1994-01-17 4.8e6 8.5e6 3e6 5e6
1994-01-18 6.4e6 10e6 4e6 6e6
1994-01-19 11e6 19e6 7e6 11e6
1994-01-20 19e6 30e6 12e6 18e6
1994-01-21 21e6 25e6 13e6 15e6
`;
const BORBA_DAYS = BORBA.trim()
	.split('\n')
	.map((line) => {
		const [date, ...prices] = line.split(' ');
		return { date: date!, prices: prices.map(Number) as [number, number, number, number] };
	});
/** Halfway between the dealers' buying and selling price of a dollar. */
const belgrade = (month: string) =>
	new Map(
		BORBA_DAYS.filter(({ date }) => date.startsWith(month)).map(({ date, prices: [buy, sell] }) => [
			date,
			(buy + sell) / 2
		])
	);
const BELGRADE_NOTE =
	'The price of a dollar in cash among Belgrade’s street dealers that day, halfway between their buying and selling prices, as the newspaper Borba printed them. The selling price was 19% to 79% above the buying one. Prices differed between towns and by the hour, and firms paying from their accounts paid more.';
/** Days whose date or price is less sure: see BORBA. */
const BELGRADE_DOUBTS = ['1993-12-10', '1994-01-17', '1994-01-18'];

export const DAILY_RATES: DailyRates[] = [
	{
		currency: 'X-DEP',
		economy: 'DE',
		source: 'reichsamt-1925',
		values: BERLIN,
		tier: (d) => (d >= '1923-10' ? 'C' : 'B'),
		note: () => 'The Berlin exchange’s quotation for the day.'
	},
	{
		currency: 'X-HUP',
		economy: 'HU',
		source: 'danyi-2022',
		values: BUDAPEST,
		tier: (d) => (d >= '1946-07-14' ? 'D' : 'C'),
		note: (d) =>
			d >= '1946-07-14'
				? 'The black market’s dollar that day, quoted in tax pengő and turned into pengő by estimate: right to about a quarter.'
				: 'The dollar’s price among private dealers that day (the black market from November 1945). The official rate was about half of it.'
	},
	{
		// After the pengő's: dailyOf takes an economy's first series as its main one.
		currency: 'X-HUT',
		economy: 'HU',
		source: 'danyi-2022',
		values: TAX_PENGO,
		tier: (d) => (d >= '1946-07-25' ? 'D' : 'C'),
		note: (d) =>
			d >= '1946-07'
				? 'The dollar’s price among private dealers that day, quoted in tax pengő.'
				: 'The dollar’s price among private dealers that day in pengő, over the day’s official value of a tax pengő (derived).'
	},
	{
		currency: 'X-YUO',
		economy: 'YU',
		source: 'borba-1993',
		values: belgrade('1993-12'),
		tier: (d) => (BELGRADE_DOUBTS.includes(d) ? 'D' : 'C'),
		note: () => BELGRADE_NOTE
	},
	{
		currency: 'X-YUG',
		economy: 'YU',
		source: 'borba-1993',
		values: belgrade('1994-01'),
		tier: (d) => (BELGRADE_DOUBTS.includes(d) ? 'D' : 'C'),
		note: () => BELGRADE_NOTE
	}
];
