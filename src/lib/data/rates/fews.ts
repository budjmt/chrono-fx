/**
 * The monthly market rates of the Somali shilling (R-008) and of the shilling used in Somaliland (R-165),
 * from FEWS NET's data warehouse. FEWS NET lists the rows as public and asks for credit; they come from
 * FSNAU, Somalia's food-security unit. For the build script only, like wfp.ts.
 *
 * Its policy allows use of its APIs by other sites, while its robots.txt closes the site to programs; the
 * user decided on 2026-12-25 to use the API for public rates. Keep it to this one small request, for both
 * shillings, a month apart: it refuses large ones (403), and asks that bulk data be arranged with it.
 * The backups are rtfx.ts for Somalia and the official rate in somaliland.ts.
 */
import type { CurrentRate } from '#lib/domain/types.js';
import { FEWS, latestMonthly, monthName } from './monthly-market.js';

export const fewsUrl = (from: string) =>
	`https://fdw.fews.net/api/exchangeratevaluefacts/?format=json&country_code=SO&start_date=${from}&page_size=100`;

const SOURCE = 'FSNAU/FEWS NET, Somalia, Exchange rate';

/** The currencies taken, with the code FEWS NET gives each. */
export const FEWS_SHILLINGS = {
	// The official 571 has long been nominal: the market's rate was 55 times it in October 2026.
	SOS: { code: 'SOS', where: 'on Somalia’s markets', maxRatio: 100 },
	'X-SOH': { code: 'SLS', where: 'on the market in Somaliland', maxRatio: 2 }
} as const;
export type FewsShilling = keyof typeof FEWS_SHILLINGS;

export function fewsRate(
	body: unknown,
	today: string,
	official: CurrentRate | undefined,
	shilling: FewsShilling = 'SOS'
): CurrentRate {
	const { code, where, maxRatio } = FEWS_SHILLINGS[shilling];
	const results = (body as { results?: unknown } | null)?.results;
	if (!Array.isArray(results)) throw new Error('no results');
	const rows = (results as Record<string, unknown>[]).filter(
		(r) => r.to_currency === code && r.from_currency === 'USD' && r.source_document === SOURCE
	);
	if (rows.some((r) => r.data_usage_policy !== 'Public')) throw new Error('no longer public');
	const o = latestMonthly(
		rows.map((r) => ({
			date: String(r.period_date),
			perUsd: typeof r.value === 'number' ? r.value : NaN
		})),
		today,
		official?.perUsd,
		{ maxRatio }
	);
	return {
		perUsd: o.perUsd,
		date: o.date,
		source: FEWS.id,
		tier: 'C',
		note: [
			`What a dollar cost ${where} in ${monthName(o.date)}, from the monthly survey by FSNAU and FEWS NET.`,
			official &&
				`The official rate was ${official.perUsd.toLocaleString('en', { maximumFractionDigits: 0 })} on ${official.date}.`
		]
			.filter(Boolean)
			.join(' ')
	};
}

/** The one request; `fewsRate` reads each shilling from what it gives. */
export async function fetchFews(
	fetch: typeof globalThis.fetch,
	today: string,
	opts: { headers?: Record<string, string>; timeoutMs?: number } = {}
): Promise<unknown> {
	// Far enough back for the month before the oldest that still counts.
	const from = Temporal.PlainDate.from(today).subtract({ days: 160 }).toString();
	const res = await fetch(fewsUrl(from), {
		headers: { accept: 'application/json', ...opts.headers },
		signal: AbortSignal.timeout(opts.timeoutMs ?? 60_000)
	});
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	return res.json();
}
