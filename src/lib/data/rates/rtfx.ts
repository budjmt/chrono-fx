/**
 * The Somali shilling's monthly market rate, from the World Bank's "Real Time Prices" on the Humanitarian
 * Data Exchange (R-008). It is an estimate: the World Bank fills the months no survey covers with a
 * model, and gives every market the same figure, so it is rated D. For the build script only, like wfp.ts.
 *
 * For most countries its `exchange_rate_unofficial` is the official rate: don't use it for another without
 * checking. For Somalia it is not (35,784 against 571 in August 2026).
 *
 * It replaced FEWS NET's own figure, as that site's robots.txt closes it to programs.
 */
import type { CurrentRate } from '#lib/domain/types.js';
import { latestMonthly, MAX_AGE_DAYS, monthName, RTFX } from './monthly-market.js';
import { splitCsvLine } from './wfp.js';

const HDX = 'https://data.humdata.org';
export const RTFX_LOOKUP_URL = `${HDX}/api/3/action/package_show?id=somalia-real-time-prices`;
const FILE = 'Real Time Currency Prices for Somalia';
const MAX_RATIO = 100;
const COLUMNS = ['DATES', 'mkt_name', 'currency', 'exchange_rate_unofficial'] as const;

/** The national line of the file. Throws if the file isn't one. */
export function rtfxRows(csv: string): { date: string; perUsd: number }[] {
	const lines = csv.split(/\r?\n/);
	const head = splitCsvLine((lines[0] ?? '').replace(/^\uFEFF/, ''));
	const [date, market, currency, rate] = COLUMNS.map((c) => head.indexOf(c)) as [
		number,
		number,
		number,
		number
	];
	if ([date, market, currency, rate].some((i) => i < 0)) throw new Error('a column is missing');
	const rows = [];
	for (const line of lines.slice(1)) {
		if (!line) continue;
		const f = splitCsvLine(line);
		if (f.length !== head.length) throw new Error('a line is cut short');
		if (f[market] !== 'Market Average' || !f[rate]) continue;
		if (f[currency] !== 'SOS') throw new Error(`figures in ${f[currency]}`);
		rows.push({ date: f[date]!, perUsd: Number(f[rate]) });
	}
	return rows;
}

export function rtfxRate(
	csv: string,
	today: string,
	official: CurrentRate | undefined
): CurrentRate {
	// The official 571 has long been nominal: the market's rate was over 60 times it in August 2026.
	const o = latestMonthly(rtfxRows(csv), today, official?.perUsd, {
		maxRatio: MAX_RATIO,
		maxAgeDays: MAX_AGE_DAYS[RTFX.id]
	});
	return {
		perUsd: o.perUsd,
		date: o.date,
		source: RTFX.id,
		tier: 'D',
		note: [
			`The World Bank’s estimate of what a dollar cost on Somalia’s markets in ${monthName(o.date)}, from surveys and a model.`,
			official &&
				`The official rate was ${official.perUsd.toLocaleString('en', { maximumFractionDigits: 0 })} on ${official.date}.`
		]
			.filter(Boolean)
			.join(' ')
	};
}

export async function fromRtfx(
	fetch: typeof globalThis.fetch,
	today: string,
	official: CurrentRate | undefined,
	opts: { headers?: Record<string, string>; timeoutMs?: number } = {}
): Promise<CurrentRate> {
	const get = async (url: string, what: string) => {
		const res = await fetch(url, {
			headers: opts.headers,
			signal: AbortSignal.timeout(opts.timeoutMs ?? 60_000)
		});
		if (!res.ok) throw new Error(`${what}: HTTP ${res.status}`);
		return res;
	};
	const { license_id, resources } =
		(
			(await (await get(RTFX_LOOKUP_URL, 'the listing')).json()) as {
				result?: { license_id?: string; resources?: { name?: string; url?: string }[] };
			}
		).result ?? {};
	if (license_id !== 'cc-by') throw new Error(`its licence is now ${license_id}`);
	const url = resources?.find((r) => r.name === FILE)?.url;
	if (!url?.startsWith(`${HDX}/`)) throw new Error('no currency file listed');
	return rtfxRate(await (await get(url, 'the file')).text(), today, official);
}
