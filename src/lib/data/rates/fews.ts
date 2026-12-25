/**
 * The Somali shilling's monthly market rate, from FEWS NET's data warehouse (R-008). FEWS NET lists
 * the rows as public and asks for credit; they come from FSNAU, Somalia's food-security unit. For
 * the build script only, like wfp.ts.
 *
 * Its policy allows use of its APIs by other sites, while its robots.txt closes the site to programs; the
 * user decided on 2026-12-25 to use the API for public rates. Keep it to this one small request, a month's
 * apart: it refuses large ones (403), and asks that bulk data be arranged with it. rtfx.ts is the backup.
 */
import type { CurrentRate } from '#lib/domain/types.js';
import { FEWS, latestMonthly, monthName } from './monthly-market.js';

export const fewsUrl = (from: string) =>
	`https://fdw.fews.net/api/exchangeratevaluefacts/?format=json&country_code=SO&start_date=${from}&page_size=100`;

const SOURCE = 'FSNAU/FEWS NET, Somalia, Exchange rate';
const MAX_RATIO = 100;

export function fewsRate(
	body: unknown,
	today: string,
	official: CurrentRate | undefined
): CurrentRate {
	const results = (body as { results?: unknown } | null)?.results;
	if (!Array.isArray(results)) throw new Error('no results');
	const rows = (results as Record<string, unknown>[]).filter(
		(r) => r.to_currency === 'SOS' && r.from_currency === 'USD' && r.source_document === SOURCE
	);
	if (rows.some((r) => r.data_usage_policy !== 'Public')) throw new Error('no longer public');
	const o = latestMonthly(
		rows.map((r) => ({
			date: String(r.period_date),
			perUsd: typeof r.value === 'number' ? r.value : NaN
		})),
		today,
		official?.perUsd,
		// The official 571 has long been nominal: the market's rate was 55 times it in October 2026.
		{ maxRatio: MAX_RATIO }
	);
	return {
		perUsd: o.perUsd,
		date: o.date,
		source: FEWS.id,
		tier: 'C',
		note: [
			`What a dollar cost on Somalia’s markets in ${monthName(o.date)}, from the monthly survey by FSNAU and FEWS NET.`,
			official &&
				`The official rate was ${official.perUsd.toLocaleString('en', { maximumFractionDigits: 0 })} on ${official.date}.`
		]
			.filter(Boolean)
			.join(' ')
	};
}

export async function fromFews(
	fetch: typeof globalThis.fetch,
	today: string,
	official: CurrentRate | undefined,
	opts: { headers?: Record<string, string>; timeoutMs?: number } = {}
): Promise<CurrentRate> {
	// Far enough back for the month before the oldest that still counts.
	const from = Temporal.PlainDate.from(today).subtract({ days: 160 }).toString();
	const res = await fetch(fewsUrl(from), {
		headers: { accept: 'application/json', ...opts.headers },
		signal: AbortSignal.timeout(opts.timeoutMs ?? 60_000)
	});
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	return fewsRate(await res.json(), today, official);
}
