/**
 * The North Korean won's market rate, from AsiaPress's weekly reports (R-008): what people in the northern
 * provinces tell it a dollar costs. A web page, so for the build script only, like wfp.ts. The yearly
 * averages of 2023–25 rest on the same reports (scripts/data/sources/market-years.ts).
 */
import type { CurrentRate } from '#lib/domain/types.js';
import { ASIAPRESS, latestMonthly, MAX_AGE_DAYS } from './monthly-market.js';

const cell = (row: string, column: number) =>
	new RegExp(`<td class="column-${column}">([^<]*)`).exec(row)?.[1]?.trim() ?? '';

/** The page's table: a date, four prices, the yuan and, last, the dollar ("65,000원", once "58.000원"). */
export function asiaPressRows(html: string): { date: string; perUsd: number }[] {
	if (!/<th class="column-7">\s*1USD 환율/.test(html)) throw new Error('no dollar column');
	return html.split('<tr ').flatMap((row) => {
		const day = /^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(cell(row, 1));
		const won = /^(\d{1,3}(?:[,.]\d{3})*)원$/.exec(cell(row, 7));
		// Weeks without a survey have "／".
		if (!day || !won) return [];
		const [, y, m, d] = day;
		return [
			{
				date: `${y}-${m!.padStart(2, '0')}-${d!.padStart(2, '0')}`,
				perUsd: Number(won[1]!.replace(/[,.]/g, ''))
			}
		];
	});
}

export function asiaPressRate(
	html: string,
	today: string,
	official: CurrentRate | undefined
): CurrentRate {
	const o = latestMonthly(asiaPressRows(html), today, official?.perUsd, {
		// 65,000 against the official 130 in December 2026: 500 times.
		maxRatio: 2000,
		maxAgeDays: MAX_AGE_DAYS[ASIAPRESS.id]
	});
	return {
		perUsd: o.perUsd,
		date: o.date,
		source: ASIAPRESS.id,
		tier: 'C',
		note: [
			`What a dollar cost on markets in North Korea’s northern provinces on ${o.date}, from AsiaPress’s weekly reports.`,
			official && `The official rate was ${Math.round(official.perUsd)} on ${official.date}.`
		]
			.filter(Boolean)
			.join(' ')
	};
}

export async function fromAsiaPress(
	fetch: typeof globalThis.fetch,
	today: string,
	official: CurrentRate | undefined,
	opts: { headers?: Record<string, string>; timeoutMs?: number } = {}
): Promise<CurrentRate> {
	const res = await fetch(ASIAPRESS.url, {
		headers: { ...opts.headers },
		signal: AbortSignal.timeout(opts.timeoutMs ?? 60_000)
	});
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	return asiaPressRate(await res.text(), today, official);
}
