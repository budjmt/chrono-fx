/** Put the monthly market rates into a snapshot that has the daily ones (docs/spec.md §6.5). */
import type { RateSnapshot } from '../../src/lib/domain/types.js';
import { fromFews } from '../../src/lib/data/rates/fews.js';
import { isFreshMonthly, MONTHLY_SOURCES } from '../../src/lib/data/rates/monthly-market.js';
import { RATE_SUDAN } from '../../src/lib/data/rates/providers.js';
import { fromWfp } from '../../src/lib/data/rates/wfp.js';

/**
 * Changes `snapshot`; returns what went wrong. A currency whose download fails keeps the last
 * snapshot's market rate while that is recent, and otherwise its official rate.
 */
export async function addMonthly(
	fetch: typeof globalThis.fetch,
	snapshot: RateSnapshot,
	previous: RateSnapshot | undefined,
	today: string,
	opts: Parameters<typeof fromWfp>[3] = {}
): Promise<string[]> {
	const official = Object.fromEntries(
		Object.entries(snapshot.rates).filter(([, r]) => r.source !== RATE_SUDAN.id)
	);
	const { rates, problems } = await fromWfp(fetch, today, official, opts);
	if (official.SOS)
		try {
			rates.SOS = await fromFews(fetch, today, official.SOS, opts);
		} catch (e) {
			problems.push(`SOS: ${(e as Error).message}`);
		}
	for (const [code, r] of Object.entries(previous?.market ?? {}))
		if (!rates[code] && isFreshMonthly(r, today)) rates[code] = r;
	if (!Object.keys(rates).length) return problems;

	snapshot.market = rates;
	for (const [code, r] of Object.entries(rates))
		if (snapshot.rates[code]?.source !== RATE_SUDAN.id) snapshot.rates[code] = r;
	const used = new Set(Object.values(rates).map((r) => r.source));
	snapshot.sources.push(...MONTHLY_SOURCES.filter((s) => used.has(s.id)));
	return problems;
}
