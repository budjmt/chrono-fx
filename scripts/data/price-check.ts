import { PRICE_YEARS_ACCEPTED } from './price-years-accepted.js';
import type { MonthObs, Obs } from './sources/index.js';

/** A year whose growth in the World Bank's prices looks wrong, and the rules that say so (R-109, R-115). */
export interface PriceFlag {
	area: string;
	year: number;
	rules: string[];
	/** Growth on the year before, percent: the World Bank's, the IMF outlook's, and the IMF months'. */
	growth: { wb: number; weo?: number; months?: number };
}

/** From this year, growth is held to within RECENT of the IMF outlook's: it reaches every amount in today's money. */
const RECENT_FROM = 2015;
const RECENT = 0.015;

const series = (obs: readonly Obs[]) => {
	const out = new Map<string, Map<number, number>>();
	for (const o of obs) {
		if (!out.has(o.area)) out.set(o.area, new Map());
		out.get(o.area)!.set(o.year, o.value);
	}
	return out;
};

/**
 * The World Bank's yearly prices against the IMF's months and its outlook. The World Bank's index is the IMF's own yearly
 * one, so this finds where the IMF's files disagree with each other: hidden changes of base, part-year averages and misplaced years.
 *
 * a. the year averages fewer than 11 months;
 * b. its ratio to the mean of the months moves by over 2% from the year before, and the outlook doesn't agree with it within 1%;
 * c. its growth is over 10% from the outlook's;
 * d. three values repeat three from up to five years earlier;
 * e. the months fall over 10% in one month, and growth is over 4 points below the outlook's;
 * f. from 2015, its growth is over 1.5% from the outlook's.
 *
 * Years of the outlook that are fiscal years aren't compared (c, e, f).
 */
export function suspectPriceYears(
	wb: readonly Obs[],
	months: readonly MonthObs[],
	weo: readonly (Obs & { fiscal: boolean })[]
): PriceFlag[] {
	const outlook = series(weo.filter((o) => !o.fiscal));
	const byMonth = new Map<string, Map<number, number>>();
	for (const o of months) {
		if (!byMonth.has(o.area)) byMonth.set(o.area, new Map());
		byMonth.get(o.area)!.set(o.month, o.value);
	}
	const flags: PriceFlag[] = [];
	for (const [area, values] of series(wb)) {
		const m = byMonth.get(area);
		const w = outlook.get(area);
		const inYear = (y: number) => [...Array(12).keys()].flatMap((k) => m?.get(y * 12 + k) ?? []);
		const mean = (y: number) => {
			const v = inYear(y);
			return v.length ? v.reduce((a, b) => a + b, 0) / v.length : undefined;
		};
		const ratio = (s: (y: number) => number | undefined, y: number) => {
			const [a, b] = [s(y - 1), s(y)];
			return a && b ? b / a : undefined;
		};
		for (const year of values.keys()) {
			const wbG = ratio((y) => values.get(y), year);
			if (!wbG) continue;
			const weoG = ratio((y) => w?.get(y), year);
			const monthsG = ratio(mean, year);
			const count = inYear(year).length;
			const off = weoG === undefined ? undefined : Math.abs(wbG / weoG - 1);
			const falls = [...Array(12).keys()].some((k) => {
				const [p, q] = [m?.get(year * 12 + k - 1), m?.get(year * 12 + k)];
				return p && q && q / p < 0.9;
			});
			const repeats = [1, 2, 3, 4, 5].some((lag) =>
				[0, 1, 2].every((k) => {
					const [p, q] = [values.get(year - k), values.get(year - k - lag)];
					const before = ratio((y) => values.get(y), year - k);
					return p && q && before && Math.abs(before - 1) > 1e-4 && Math.abs(p / q - 1) < 1e-4;
				})
			);
			const rules = [
				count > 0 && count < 11 && 'a',
				monthsG && Math.abs(wbG / monthsG - 1) > 0.02 && !(off !== undefined && off < 0.01) && 'b',
				off && off > 0.1 && 'c',
				repeats && 'd',
				falls && weoG && wbG - weoG < -0.04 && 'e',
				year >= RECENT_FROM && off && off > RECENT && 'f'
			].filter((r) => typeof r === 'string');
			if (rules.length)
				flags.push({
					area,
					year,
					rules,
					growth: {
						wb: (wbG - 1) * 100,
						...(weoG ? { weo: (weoG - 1) * 100 } : {}),
						...(monthsG ? { months: (monthsG - 1) * 100 } : {})
					}
				});
		}
	}
	return flags.sort((a, b) => a.area.localeCompare(b.area) || a.year - b.year);
}

/** The flagged years the app still uses and nobody has accepted, and accepted entries that no longer flag anything. */
export function checkPriceYears(
	flags: readonly PriceFlag[],
	used: (area: string, year: number, growth: number) => boolean
): { open: PriceFlag[]; stale: string[] } {
	const live = flags.filter((f) => used(f.area, f.year, f.growth.wb));
	const accepts = (f: PriceFlag) =>
		PRICE_YEARS_ACCEPTED.some(
			(a) => a.area === f.area && f.year >= a.years[0] && f.year <= a.years[1]
		);
	return {
		open: live.filter((f) => !accepts(f)),
		stale: PRICE_YEARS_ACCEPTED.filter(
			(a) => !live.some((f) => f.area === a.area && f.year >= a.years[0] && f.year <= a.years[1])
		).map((a) => `${a.area} ${a.years[0]}–${a.years[1]}`)
	};
}
