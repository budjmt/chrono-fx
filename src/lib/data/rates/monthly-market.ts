/**
 * Monthly market rates for currencies the daily providers quote only officially (R-008;
 * docs/spec.md §6.5). The files are large and closed to browsers, so they are read when the bundled
 * snapshot is made, never live. A figure counts for a set number of days from its own date; after
 * that the official rate is used.
 */
// Relative, not #lib: this module also runs in the Node build scripts.
import { daysBetween } from '../../domain/period.js';
import type { CurrentRate, Source } from '#lib/domain/types.js';

export const WFP: Source = {
	id: 'wfp-market-rates',
	name: 'World Food Programme, food prices (exchange rate, unofficial)',
	url: 'https://data.humdata.org/organization/wfp',
	license: 'CC BY 3.0 IGO',
	ref: {
		type: 'dataset',
		author: 'World Food Programme',
		title: 'Food prices: exchange rate (unofficial)',
		detail:
			'Malawi, Yemen, South Sudan and Sudan. The median is taken where there are several markets. CC BY 3.0 IGO',
		container: 'Humanitarian Data Exchange',
		url: 'https://data.humdata.org/organization/wfp'
	}
};

export const FEWS: Source = {
	id: 'fews-market-rates',
	name: 'FSNAU/FEWS NET, Somalia, exchange rate',
	url: 'https://fdw.fews.net/',
	license: 'Public, with attribution (FEWS NET data policy)',
	ref: {
		type: 'dataset',
		author: 'FSNAU and FEWS NET',
		title: 'Somali shilling per US dollar: exchange rate',
		container: 'FEWS NET Data Warehouse',
		// The policy asks for the address of its terms with the credit.
		url: 'https://help.fews.net/fdp/data-and-information-use-and-attribution-policy'
	}
};

/** Sources whose bundled figures come out monthly. */
export const MONTHLY_SOURCES: Source[] = [WFP, FEWS];
const MONTHLY = new Set(MONTHLY_SOURCES.map((s) => s.id));

/** A monthly figure older than this many days, or dated after today, isn't used. */
export const MONTHLY_MAX_AGE_DAYS = 100;

export function isFreshMonthly(rate: CurrentRate | undefined, today: string): rate is CurrentRate {
	if (!rate || !MONTHLY.has(rate.source)) return false;
	try {
		const age = daysBetween(rate.date, today);
		return age >= 0 && age <= MONTHLY_MAX_AGE_DAYS;
	} catch {
		return false;
	}
}

/** "October 2026", for a date. */
const MONTHS =
	'January February March April May June July August September October November December'.split(
		' '
	);
export const monthName = (date: string) =>
	`${MONTHS[Number(date.slice(5, 7)) - 1]} ${date.slice(0, 4)}`;

export interface MonthlyObservation {
	date: string;
	/** Units per US dollar; the median where there are several markets. */
	perUsd: number;
	markets: number;
}

/** Market rates below or above these multiples of the official one are taken as errors. */
const OFFICIAL_RATIO = { min: 0.8, max: 50 };
/** A change from the figure before of more than this many times is taken as an error. */
const MAX_STEP = 2;

/**
 * The newest figure not dated after today, if it is recent and plausible; throws otherwise.
 * `official` is the official rate now, `rows` every market's figures.
 */
export function latestMonthly(
	rows: { date: string; perUsd: number }[],
	today: string,
	official: number | undefined,
	maxRatio = OFFICIAL_RATIO.max
): MonthlyObservation {
	const byDate = new Map<string, number[]>();
	for (const { date, perUsd } of rows) {
		if (!/^\d{4}-(0[1-9]|1[0-2])-\d{2}$/.test(date) || date > today) continue;
		if (!Number.isFinite(perUsd) || perUsd <= 0) throw new Error(`bad figure for ${date}`);
		byDate.set(date, [...(byDate.get(date) ?? []), perUsd]);
	}
	const dates = [...byDate.keys()].sort();
	const date = dates.at(-1);
	if (!date) throw new Error('no figures');
	if (daysBetween(date, today) > MONTHLY_MAX_AGE_DAYS) throw new Error(`last figure is of ${date}`);
	const median = (d: string) => {
		const xs = byDate.get(d)!.sort((a, b) => a - b);
		const mid = xs.length >> 1;
		return xs.length % 2 ? xs[mid]! : (xs[mid - 1]! + xs[mid]!) / 2;
	};
	const perUsd = median(date);
	if (official !== undefined) {
		const ratio = perUsd / official;
		if (ratio < OFFICIAL_RATIO.min || ratio > maxRatio)
			throw new Error(`${perUsd} is implausible against the official ${official}`);
	}
	const before = dates.at(-2);
	// Prices can really double over a long gap, so only a figure of the last few months is a check.
	if (before && daysBetween(before, date) <= MONTHLY_MAX_AGE_DAYS) {
		const step = perUsd / median(before);
		if (step > MAX_STEP || step < 1 / MAX_STEP)
			throw new Error(`${perUsd} is implausible after ${median(before)}`);
	}
	return { date, perUsd, markets: byDate.get(date)!.length };
}
