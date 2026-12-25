/** Put the monthly market rates into a snapshot that has the daily ones (docs/spec.md §6.5). */
import type { RateSnapshot } from '../../src/lib/domain/types.js';
import { fromAsiaPress } from '../../src/lib/data/rates/asiapress.js';
import { fromBcc } from '../../src/lib/data/rates/bcc.js';
import {
	FEWS_SHILLINGS,
	fetchFews,
	fewsRate,
	type FewsShilling
} from '../../src/lib/data/rates/fews.js';
import { HELD_MARKET, heldRate } from '../../src/lib/data/rates/held-market.js';
import { FEWS, isFreshMonthly, MONTHLY_SOURCES } from '../../src/lib/data/rates/monthly-market.js';
import { RATE_SUDAN } from '../../src/lib/data/rates/providers.js';
import { fromRtfx } from '../../src/lib/data/rates/rtfx.js';
import { fromXjp } from '../../src/lib/data/rates/xjp.js';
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
	for (const [code, from] of Object.entries({
		VES: fromXjp,
		CUP: fromBcc,
		KPW: fromAsiaPress
	}))
		if (official[code])
			try {
				rates[code] = await from(fetch, today, official[code], opts);
			} catch (e) {
				problems.push(`${code}: ${(e as Error).message}`);
			}
	for (const code of Object.keys(HELD_MARKET))
		if (official[code])
			try {
				rates[code] = heldRate(code, today, official[code]);
			} catch (e) {
				problems.push(`${code}: ${(e as Error).message}`);
			}
	const shillings = (Object.keys(FEWS_SHILLINGS) as FewsShilling[]).filter((c) => official[c]);
	if (shillings.length)
		try {
			const body = await fetchFews(fetch, today, opts);
			for (const code of shillings)
				try {
					rates[code] = fewsRate(body, today, official[code], code);
				} catch (e) {
					problems.push(`${code}: ${(e as Error).message}`);
				}
		} catch (e) {
			problems.push(`${shillings.join(', ')}: ${(e as Error).message}`);
		}
	for (const [code, r] of Object.entries(previous?.market ?? {}))
		if (!rates[code] && isFreshMonthly(r, today)) rates[code] = r;
	// The survey's figure, even the last one kept, comes before the World Bank's estimate.
	if (official.SOS && rates.SOS?.source !== FEWS.id)
		try {
			rates.SOS = await fromRtfx(fetch, today, official.SOS, opts);
		} catch (e) {
			problems.push(`SOS, World Bank: ${(e as Error).message}`);
		}
	if (!Object.keys(rates).length) return problems;

	snapshot.market = rates;
	for (const [code, r] of Object.entries(rates))
		if (snapshot.rates[code]?.source !== RATE_SUDAN.id) snapshot.rates[code] = r;
	const used = new Set(Object.values(rates).map((r) => r.source));
	snapshot.sources.push(...MONTHLY_SOURCES.filter((s) => used.has(s.id)));
	return problems;
}
