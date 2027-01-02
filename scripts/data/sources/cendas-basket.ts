/**
 * R-192. What a family of five needs for a month in Venezuela, priced in shops by the research centre of the
 * teachers' federation (Cendas-FVM), in bolívares fuertes. The official index counted controlled prices, and
 * from 2014 it falls behind. Read in press reports of the centre's bulletins, not in the bulletins. Another
 * body with nearly the same name, Cenda, has a cheaper food basket of its own: none of its figures are here.
 */
import { monthNumber } from '../../../src/lib/domain/period.js';
import { doc } from '../cite.js';
import { mean, monthsOf, type Months, type MonthlyPrices } from '../monthly.js';

type Dated = readonly (readonly [year: number, month: number, value: number])[];
const months = (xs: Dated): Months => new Map(xs.map(([y, m, v]) => [monthNumber(y, m as 1), v]));

/** The wider basket (canasta básica familiar): food, cleaning goods, rent, services, health, clothing and school. */
const WIDER = months([
	[2012, 1, 7970.85],
	[2013, 3, 9883.61],
	[2013, 7, 21572 - 9314],
	[2013, 9, 25385.96 - 11631.87],
	[2013, 12, 30176.82 - 14554.77],
	[2014, 5, 42846.91 - 23392.11],
	[2014, 6, 21572 - 1011],
	[2014, 7, 21572],
	[2014, 8, 25385.96 - 844.33],
	[2014, 9, 25385.96],
	[2014, 10, 110116.47 - 83540.43],
	[2014, 11, 30176.82 - 2035.32],
	[2014, 12, 30176.82],
	[2015, 4, 42846.91 - 4886],
	[2015, 5, 42846.91],
	[2015, 6, 54204.69],
	[2015, 7, 78611.65 - 13598.11],
	[2015, 8, 78611.65],
	[2015, 10, 110116.47],
	[2015, 11, 139273.68 - 17420.05],
	[2015, 12, 139273.68],
	[2016, 6, 365101.19],
	[2016, 12, 743596],
	[2017, 1, 832259.95],
	[2017, 4, 1.21e6],
	[2017, 6, 2043083.39 - 304932.84],
	[2017, 7, 2043083.39],
	// "43,4% con respecto a agosto", but 43.39% "mensual" in the other report: October on September.
	[2017, 9, 5594119.73 / 1.4339],
	[2017, 10, 5594119.73],
	// 121,719 bolívares soberanos in November 2018, up 169,189.3% in the year.
	[2017, 11, 121719e5 / 1692.893],
	[2017, 12, 35392706.24 - 10269269.58],
	[2018, 1, 35392706.24]
]);

/** The food basket (canasta alimentaria familiar), 58 products. */
const FOOD = months([
	[2012, 1, 3601.92],
	[2012, 12, 4573.65],
	[2013, 1, 4684.49],
	[2013, 3, 4951],
	[2013, 5, 6277.77 / 1.055],
	[2013, 6, 6277.77],
	[2015, 7, 41681.7],
	[2015, 8, 50625.52],
	[2015, 11, 79255.26],
	[2015, 12, 93600],
	[2016, 1, 106752.72],
	[2016, 2, 142853.2 - 20877.73],
	[2016, 3, 142853.2],
	[2016, 6, 363866.73 - 86433.85],
	[2016, 7, 363866.73],
	[2016, 8, 383925.2],
	[2016, 9, 429626.08 - 24173.3],
	[2016, 10, 429626.08],
	[2017, 1, 621106.98],
	[2017, 3, 772614.3],
	[2017, 5, 990918.92],
	[2017, 7, 2012556.55 / 1.394],
	[2017, 8, 2012556.55],
	[2017, 9, 2681464.22],
	[2017, 10, 3918341.25],
	[2017, 12, 24402767.1 - 7901404.32],
	[2018, 1, 24402767.1]
]);

/** The value at a month between two known ones: `curve` is how it moves from one to the other. */
function between(known: Months, m: number, curve: (a: number, b: number, w: number) => number) {
	const ms = [...known.keys()].sort((a, b) => a - b);
	const i = ms.findIndex((x) => x >= m);
	if (i < 0 || (i === 0 && ms[0] !== m))
		throw new Error(`Cendas: month ${m} is outside the basket`);
	if (ms[i] === m) return known.get(m)!;
	const [a, b] = [ms[i - 1]!, ms[i]!];
	return curve(known.get(a)!, known.get(b)!, (m - a) / (b - a));
}

/** Food's share of the wider basket, in the months with both: 45% in January 2012, 76% in June 2016. */
const SHARE: Months = new Map(
	[...WIDER].filter(([m]) => FOOD.has(m)).map(([m, v]) => [m, FOOD.get(m)! / v])
);
/** The wider basket, and where only food is known, food divided by its share of it (derived). */
const KNOWN: Months = new Map([
	...[...FOOD].map(([m, v]): [number, number] => [
		m,
		v / between(SHARE, m, (a, b, w) => a + (b - a) * w)
	]),
	...WIDER
]);

const YEARS = [2013, 2014, 2015, 2016, 2017];
/** Every month of 2013–2017: those not known are on a line of steady growth between those that are (derived). */
const MONTHS: Months = new Map(
	YEARS.flatMap(monthsOf).map((m) => [m, between(KNOWN, m, (a, b, w) => a * (b / a) ** w)])
);
export const CENDAS_YEARS: Record<number, number> = Object.fromEntries(
	YEARS.map((y) => [y, mean(monthsOf(y).map((m) => MONTHS.get(m)!))])
);

/** The years whose months take the basket's level. */
const MONTHLY = [2015, 2016, 2017];
const NOTE =
	'The official index’s pattern of months, raised to the yearly level of what a family’s monthly needs cost in shops, as priced by the teachers’ federation’s research centre. The basket’s own months are too few, and its December 2017 too doubtful, to be shown.';

/**
 * The databases' months with 2015–2017 at the basket's yearly level. Each month is multiplied by a ratio
 * that changes as little as possible from one month to the next, while every year averages to the basket's
 * and the ratio reaches 1 in January 2018 (Denton's method, proportional, first differences). Raising each
 * year by one ratio would make prices leap every January; the basket's own months would make them fall in January 2018.
 */
export function withBasketLevel(official: MonthlyPrices): MonthlyPrices {
	const ms = MONTHLY.flatMap(monthsOf);
	const v = ms.map((m) => official.values.get(m));
	if (v.some((x) => x === undefined)) return official;
	const level = mean(v.slice(-12) as number[]) / CENDAS_YEARS[2017]!;
	// Each year's weights, which make its ratios average to the year's own: basket over official.
	const years = MONTHLY.map((y, k) => {
		const own = v.slice(k * 12, k * 12 + 12) as number[];
		const w = own.map((x) => x / mean(own) / 12);
		return {
			at: k * 12,
			w,
			ratio: (CENDAS_YEARS[y]! * level) / mean(own),
			square: w.reduce((a, x) => a + x * x, 0)
		};
	});
	let r = years.flatMap(({ ratio }) => Array.from({ length: 12 }, () => ratio));
	// Smooth, then put each year's average right again, until neither changes anything.
	for (let n = 0; n < 20_000; n++) {
		r = r.map((x, i) => x + ((r[i - 1] ?? x) + (r[i + 1] ?? 1) - 2 * x) / 4);
		for (const { at, w, ratio, square } of years) {
			const off = ratio - w.reduce((a, x, i) => a + x * r[at + i]!, 0);
			w.forEach((x, i) => (r[at + i]! += (x * off) / square));
		}
	}
	const values = new Map(official.values);
	const own = new Map(official.own);
	ms.forEach((m, i) => {
		values.set(m, v[i]! * r[i]!);
		// 2017's are up to 1.6 times the basket's own months, the others within 1.3.
		own.set(m, { source: 'cendas-basket', tier: i < 24 ? 'C' : 'D', note: NOTE });
	});
	return { ...official, values, own };
}

export const CENDAS_CITES = [
	doc('lapatilla-2017-03-06', [
		'en enero de 2012 la cesta estaba en 7.970,85 bolívares y en enero de este año subió a 832.259,95 bolívares'
	]),
	doc('lapatilla-2017-05-29', 'en marzo de 2013 la canasta básica estaba en 9.883,61 bolívares'),
	doc('lapatilla-2014-10-28', '11.631,87 bolívares'),
	doc('lapatilla-2015-01-26', [
		'30.176,82 bolívares, un alza de 2.035,32 bolívares',
		'diciembre 2013 a diciembre 2014 es de 14.554,77 bolívares'
	]),
	doc('lapatilla-2015-11-25', 'equivalente a 83.540,43 bolívares'),
	doc('lapatilla-2016-01-25', 'un aumento de 17.420,05 bolívares'),
	doc('lapatilla-2016-08-22', [
		'un incremento de Bs 86.433,85',
		'363.866,73 el de la CAF de julio 2016 vs. 365.101,19 bolívares, de la CBF de junio 2016'
	]),
	doc('lapatilla-2017-11-20', 'en octubre subió a 5.594.119,73'),
	doc('lapatilla-2018-02-28', [
		'es de Bs. 35.392.706,24',
		'aumento de 40,9% con respecto al mes de diciembre de 2017, lo cual representa 10.269.269,58 bolívares'
	])
];
