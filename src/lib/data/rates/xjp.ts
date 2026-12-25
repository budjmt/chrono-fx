/**
 * The bolívar's parallel rate, from the daily file that the past years come from (R-008, R-025;
 * scripts/data/sources/venezuela-parallel.ts). The site is closed to browsers' scripts, so this is
 * for the build script only, like wfp.ts.
 */
import type { CurrentRate } from '#lib/domain/types.js';
import { latestMonthly, MAX_AGE_DAYS, XJP } from './monthly-market.js';

export const XJP_URL = 'https://xjp.cl/Parallel_Daily_Full.csv';

const HEADER = '<DATE>,<OPEN>,<HIGH>,<LOW>,<CLOSE>,<VOL>';
/** The file stays in the bolívares of 2018, a million to today's. */
const OLD_BOLIVARES = 1e6;

export function xjpRate(
	csv: string,
	today: string,
	official: CurrentRate | undefined
): CurrentRate {
	const [header, ...lines] = csv.trim().split(/\r?\n/);
	if (header !== HEADER) throw new Error('another layout');
	const rows = lines.slice(-60).map((line) => {
		const [date = '', , , , close = ''] = line.split(',');
		return {
			date: date.replace(/^(\d\d)\/(\d\d)\/(\d{4})$/, '$3-$1-$2'),
			perUsd: Number(close || NaN) / OLD_BOLIVARES
		};
	});
	const o = latestMonthly(rows, today, official?.perUsd, { maxAgeDays: MAX_AGE_DAYS[XJP.id] });
	const n = (x: number) => x.toLocaleString('en', { maximumFractionDigits: 0 });
	return {
		perUsd: o.perUsd,
		date: o.date,
		source: XJP.id,
		tier: 'C',
		note: [
			`What a dollar cost on Venezuela’s parallel market on ${o.date}, from the prices DolarToday and EnParaleloVzla published (xjp.cl).`,
			official && `The official rate was ${n(official.perUsd)} on ${official.date}.`
		]
			.filter(Boolean)
			.join(' ')
	};
}

export async function fromXjp(
	fetch: typeof globalThis.fetch,
	today: string,
	official: CurrentRate | undefined,
	opts: { headers?: Record<string, string>; timeoutMs?: number } = {}
): Promise<CurrentRate> {
	const res = await fetch(XJP_URL, {
		headers: opts.headers,
		signal: AbortSignal.timeout(opts.timeoutMs ?? 60_000)
	});
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	return xjpRate(await res.text(), today, official);
}
