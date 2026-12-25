/**
 * The rouble used in Transnistria: the Transnistrian Republican Bank's official rate (R-162). No other
 * provider has it. For the build script only: the bank's table is closed to browsers.
 */
// Relative, not #lib: this module also runs in the Node build scripts.
import { daysBetween } from '../../domain/period.js';
import type { CurrentRate, Source } from '#lib/domain/types.js';
import type { ProviderRates } from './merge.js';

export const PRB_CURRENCY = 'X-MDR';

export const PRB: Source = {
	id: 'prb-official',
	name: 'Transnistrian Republican Bank, official rates',
	url: 'https://www.cbpmr.net/kursval.php',
	license:
		'© Transnistrian Republican Bank. It offers its rates as a CSV file and as a panel for other sites, and states no terms for the figures. A single figure is taken',
	ref: {
		type: 'webpage',
		author: 'Transnistrian Republican Bank',
		title: 'Официальные курсы валют',
		detail: 'roubles per US dollar',
		url: 'https://www.cbpmr.net/kursval.php'
	}
};

/** The rates in force on a date, which the bank sets the day before. */
export const prbUrl = (date: string) =>
	`https://www.cbpmr.net/csv.php?vid=val&date=${date}&lang=ru`;

/** A rate older than this many days isn't used. */
export const PRB_MAX_AGE_DAYS = 30;

export const isFreshPrb = (rate: CurrentRate | undefined, today: string): rate is CurrentRate => {
	if (rate?.source !== PRB.id) return false;
	const age = daysBetween(rate.date, today);
	return age >= 0 && age <= PRB_MAX_AGE_DAYS;
};

/** The dollar's line of the table: date, name, code, units, roubles for them, ISO number. */
export function prbRate(csv: string, today: string): { perUsd: number; date: string } {
	const m = /^(\d{2})\.(\d{2})\.(\d{4}),.*,USD,(\d+),(\d+(?:\.\d+)?),840\s*$/m.exec(csv);
	if (!m) throw new Error('Transnistrian Republican Bank: no dollar rate');
	const date = `${m[3]}-${m[2]}-${m[1]}`;
	const perUsd = Number(m[5]) / Number(m[4]);
	if (!Number.isFinite(perUsd) || perUsd <= 0)
		throw new Error('Transnistrian Republican Bank: bad dollar rate');
	const age = daysBetween(date, today);
	if (age < 0 || age > PRB_MAX_AGE_DAYS)
		throw new Error(`Transnistrian Republican Bank: rate of ${date}`);
	return { perUsd, date };
}

export async function fromPrb(
	fetch: typeof globalThis.fetch,
	today: string,
	opts: { headers?: Record<string, string>; timeoutMs?: number } = {}
): Promise<ProviderRates> {
	const res = await fetch(prbUrl(today), {
		...(opts.headers ? { headers: opts.headers } : {}),
		signal: AbortSignal.timeout(opts.timeoutMs ?? 30_000)
	});
	if (!res.ok) throw new Error(`Transnistrian Republican Bank: HTTP ${res.status}`);
	// The names are in Windows-1251; the code, date and figures are plain ASCII.
	return prbProvider(prbRate(await res.text(), today));
}

const prbProvider = (rate: { perUsd: number; date: string }): ProviderRates => ({
	source: PRB,
	tier: 'A',
	rates: new Map([[PRB_CURRENCY, rate]])
});

/** The last snapshot's rate, while recent, for when the bank's site doesn't answer. */
export function previousPrb(rate: CurrentRate | undefined, today: string) {
	return isFreshPrb(rate, today)
		? prbProvider({ perUsd: rate.perUsd, date: rate.date })
		: undefined;
}
