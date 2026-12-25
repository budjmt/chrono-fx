/**
 * The Cuban peso's floating rate, from the Central Bank of Cuba (R-008): "Segmento III", which banks and
 * exchange offices use with the public since 18 December 2025. The other two segments, 24 and 120
 * pesos, are for the state's allotments. For the build script only, like wfp.ts: the bank asks sites
 * to cache its answers on their own server.
 */
import type { CurrentRate } from '#lib/domain/types.js';
import { BCC, latestMonthly, MAX_AGE_DAYS } from './monthly-market.js';

export const bccUrl = (from: string, to: string) =>
	`https://api.bc.gob.cu/v1/tasas-de-cambio/historico?fechaInicio=${from}&fechaFin=${to}&codigoMoneda=USD`;

export function bccRate(
	body: unknown,
	today: string,
	official: CurrentRate | undefined
): CurrentRate {
	if (!Array.isArray(body)) throw new Error('not a list');
	const o = latestMonthly(
		(body as Record<string, unknown>[]).map((r) => ({
			date: String(r.fecha),
			perUsd: typeof r.tasaEspecial === 'number' ? r.tasaEspecial : NaN
		})),
		today,
		official?.perUsd,
		// 932 against the fixed 24 in December 2026: 39 times.
		{ maxRatio: 200, maxAgeDays: MAX_AGE_DAYS[BCC.id] }
	);
	return {
		perUsd: o.perUsd,
		date: o.date,
		source: BCC.id,
		tier: 'C',
		note: [
			`The Central Bank of Cuba’s floating rate for the public on ${o.date} (“Segmento III”).`,
			official && `The fixed official rate was ${official.perUsd} on ${official.date}.`
		]
			.filter(Boolean)
			.join(' ')
	};
}

export async function fromBcc(
	fetch: typeof globalThis.fetch,
	today: string,
	official: CurrentRate | undefined,
	opts: { headers?: Record<string, string>; timeoutMs?: number } = {}
): Promise<CurrentRate> {
	const from = Temporal.PlainDate.from(today).subtract({ days: 40 }).toString();
	const res = await fetch(bccUrl(from, today), {
		headers: { accept: 'application/json', ...opts.headers },
		signal: AbortSignal.timeout(opts.timeoutMs ?? 60_000)
	});
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	return bccRate(await res.json(), today, official);
}
