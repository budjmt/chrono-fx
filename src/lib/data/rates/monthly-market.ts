/**
 * Monthly market rates for currencies the daily providers quote only officially (R-008;
 * docs/spec.md §6.5). The files are large and closed to browsers, so they are read when the bundled
 * snapshot is made, never live. A figure counts for a set number of days from its own date; after
 * that the official rate is used.
 */
// Relative, not #lib: this module also runs in the Node build scripts.
import { daysBetween } from '../../domain/period.js';
import type { CurrentRate, Source } from '#lib/domain/types.js';
import { HELD_MARKET, HELD_SOURCES } from './held-market.js';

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
			'Malawi, Yemen, South Sudan, Sudan and Libya. The median is taken where there are several markets. CC BY 3.0 IGO',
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

export const RTFX: Source = {
	id: 'wb-rtfx-somalia',
	name: 'World Bank, Real Time Prices: Somalia’s unofficial exchange rate',
	url: 'https://data.humdata.org/dataset/somalia-real-time-prices',
	license: 'CC BY 4.0',
	ref: {
		type: 'dataset',
		author: 'World Bank',
		title: 'Somalia: Real Time Prices',
		detail:
			'Real Time Currency Prices for Somalia, exchange_rate_unofficial, the market average. CC BY 4.0',
		container: 'Humanitarian Data Exchange',
		url: 'https://data.humdata.org/dataset/somalia-real-time-prices'
	}
};

export const XJP: Source = {
	id: 'xjp-ve-daily',
	name: 'xjp.cl, Datos del tipo de cambio venezolano: the parallel dollar',
	url: 'https://xjp.cl/',
	license: 'CC BY 4.0 (the compiler’s; its sources’ own terms are unknown)',
	ref: {
		type: 'webpage',
		author: 'Jacques-Palmer, D.',
		date: '2026',
		title: 'Datos del tipo de cambio venezolano',
		container: 'xjp.cl',
		detail: 'Parallel_Daily_Full.csv; from DolarToday and EnParaleloVzla. CC BY 4.0',
		url: 'https://xjp.cl/'
	}
};

export const BCC: Source = {
	id: 'bcc-floating',
	name: 'Banco Central de Cuba, tasas de cambio: Segmento III',
	url: 'https://www.bc.gob.cu/tasas-de-cambio',
	license:
		'The rates page offers its figures for other sites (“Publica las tasas en tu sitio”); the site’s general terms ask for permission to copy. A single figure is taken',
	ref: {
		type: 'webpage',
		author: 'Banco Central de Cuba',
		title: 'Tasas de cambio',
		detail: 'Segmento III, pesos per US dollar',
		url: 'https://www.bc.gob.cu/tasas-de-cambio'
	}
};

export const ASIAPRESS: Source = {
	id: 'asiapress-weekly',
	name: 'AsiaPress, latest prices on North Korea’s markets: the dollar',
	url: 'https://www.asiapress.org/korean/nk-korea-prices/',
	license: 'No terms of reuse found (“All Rights Reserved”). A single figure is taken',
	ref: {
		type: 'webpage',
		author: 'AsiaPress',
		title: '북한 시장 최신 물가 정보',
		detail: '1USD 환율, won per US dollar',
		url: 'https://www.asiapress.org/korean/nk-korea-prices/'
	}
};

/**
 * Sources whose bundled figures are market rates: daily for Venezuela and Cuba, weekly for North Korea,
 * single figures for those held by hand (held-market.ts), else monthly.
 */
export const MONTHLY_SOURCES: Source[] = [WFP, FEWS, RTFX, XJP, BCC, ASIAPRESS, ...HELD_SOURCES];
const MONTHLY = new Set(MONTHLY_SOURCES.map((s) => s.id));

/** A monthly figure older than this many days, or dated after today, isn't used. */
export const MONTHLY_MAX_AGE_DAYS = 100;
/** A shorter limit, where the figures are daily and move fast; a longer one for a file that lags. */
export const MAX_AGE_DAYS: Readonly<Record<string, number>> = {
	[RTFX.id]: 180,
	[XJP.id]: 30,
	[BCC.id]: 30,
	[ASIAPRESS.id]: 30,
	...Object.fromEntries(
		Object.values(HELD_MARKET).flatMap((h) => (h.maxAgeDays ? [[h.source.id, h.maxAgeDays]] : []))
	)
};

export function isFreshMonthly(rate: CurrentRate | undefined, today: string): rate is CurrentRate {
	if (!rate || !MONTHLY.has(rate.source)) return false;
	try {
		const age = daysBetween(rate.date, today);
		return age >= 0 && age <= (MAX_AGE_DAYS[rate.source] ?? MONTHLY_MAX_AGE_DAYS);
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
	{ maxRatio = OFFICIAL_RATIO.max, maxAgeDays = MONTHLY_MAX_AGE_DAYS } = {}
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
	if (daysBetween(date, today) > maxAgeDays) throw new Error(`last figure is of ${date}`);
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
