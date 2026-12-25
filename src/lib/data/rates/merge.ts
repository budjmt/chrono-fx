/**
 * Pure merge logic for current rates (docs/spec.md §6.5): used live in the browser and by the
 * build-time fallback snapshot script.
 */
// Relative, not #lib: this module also runs in the Node build scripts.
import { daysBetween } from '../../domain/period.js';
import type { CurrencyId, CurrentRate, RateSnapshot, Source, Tier } from '#lib/domain/types.js';

/**
 * Currencies whose providers quote an official rate far better than anyone can buy at: D where the
 * street pays several times as much for a dollar, C where it pays two or three times (checked
 * 2026-12-04 against history.json's latest years and the currencies' Wikipedia articles).
 */
export const OFFICIAL_ONLY: Readonly<Record<CurrencyId, 'B' | 'C' | 'D'>> = {
	...{ CUP: 'D', KPW: 'D', SDG: 'D', SOS: 'D', TMT: 'D', YER: 'D' },
	...{ BIF: 'C', ERN: 'C', MMK: 'C', MWK: 'C' },
	// R-008, 2026-12-24. South Sudan's is the fallback for its market rate.
	...{ SSP: 'D', LYD: 'B' },
	// Venezuela's too: a sixth weaker on the parallel market.
	...{ VES: 'C' },
	// R-008: a market rate since July 2024 in name, but a dollar is about a fifth dearer outside the banks.
	// The fallback for the market rate held by hand (held-market.ts).
	...{ ETB: 'B' }
};
export const OFFICIAL_ONLY_NOTES = {
	B: 'This is the official rate. A dollar costs more on the market.',
	C: 'This is the official rate. People pay two or three times as much for a dollar.',
	D: 'This is the official rate. People pay several times as much for a dollar.'
};
/** Where the market's price is nearer than those notes say. */
const OWN_NOTES: Readonly<Record<CurrencyId, string>> = {
	SSP: 'This is the official rate. On the market a dollar cost about a quarter more in November 2026, 7,753 pounds, by the World Food Programme’s survey.',
	LYD: 'This is the official rate. On the market in Tripoli a dollar cost about half as much again in October 2026, 9.89 dinars, by the World Food Programme’s survey.',
	KPW: 'This is the official rate. On North Korea’s markets a dollar cost about 500 times as much in December 2026, 65,000 won, by AsiaPress’s weekly reports.',
	VES: 'This is the official rate. On the parallel market a dollar cost about a sixth more in December 2026, 1,101 bolívares on the 10th, by xjp.cl’s daily figures.',
	MMK: 'This is the official rate. On the parallel market a dollar cost more than twice as much in November 2026, 5,100 kyats, by the World Bank’s economic monitor.',
	ERN: 'This is the official rate. On the parallel market a dollar cost around 40% more in 2025, by the African Development Bank’s estimate.',
	TMT: 'This is the official rate. On the black market a dollar cost about five times as much in November 2026, 18 manats, by Chronicles of Turkmenistan.',
	BIF: 'This is the official rate. On the parallel market a dollar cost about twice as much in July 2026, by the World Bank’s outlook for Burundi.',
	ETB: 'This is the official rate. On the parallel market a dollar cost about a fifth more at the end of November 2026, roughly 194 birr, by the UN Development Programme’s economic profile.'
};
export const officialNote = (code: CurrencyId, tier: 'B' | 'C' | 'D') =>
	OWN_NOTES[code] ?? OFFICIAL_ONLY_NOTES[tier];

export interface ProviderRates {
	source: Source;
	tier: Tier;
	/** A market rate, not an official one: `OFFICIAL_ONLY` doesn't apply. */
	market?: boolean;
	/** Shown with each rate taken from this provider. */
	note?: string;
	/** Units per 1 USD, with observation date. */
	rates: Map<CurrencyId, { perUsd: number; date: string }>;
}

export interface MergeOptions {
	/** Currencies we want rates for (current catalog entries). */
	wanted: Set<CurrencyId>;
	/** Providers in priority order. Earlier providers win. */
	providers: ProviderRates[];
	previous?: RateSnapshot;
	/** Relative change vs the previous snapshot that triggers a warning. */
	maxJump?: number;
	/** Observations older than this many days (vs `today`) trigger a warning. */
	maxAgeDays?: number;
	today: string;
	now: string;
}

export interface MergeResult {
	snapshot: RateSnapshot;
	missing: CurrencyId[];
	warnings: string[];
}

export function mergeRates(opts: MergeOptions): MergeResult {
	const { wanted, providers, previous, today, now } = opts;
	const maxJump = opts.maxJump ?? 0.25;
	const maxAgeDays = opts.maxAgeDays ?? 14;
	const rates: Record<CurrencyId, CurrentRate> = {};
	const warnings: string[] = [];
	const usedSources = new Map<string, Source>();

	for (const code of [...wanted].sort()) {
		if (code === 'USD') {
			rates.USD = { perUsd: 1, date: today, source: 'definition', tier: 'A' };
			continue;
		}
		for (const p of providers) {
			const r = p.rates.get(code);
			if (!r || !Number.isFinite(r.perUsd) || r.perUsd <= 0) continue;
			const official = p.market ? undefined : OFFICIAL_ONLY[code];
			rates[code] = {
				perUsd: r.perUsd,
				date: r.date,
				source: p.source.id,
				...(official
					? { tier: official, note: officialNote(code, official) }
					: { tier: p.tier, ...(p.note ? { note: p.note } : {}) })
			};
			usedSources.set(p.source.id, p.source);
			break;
		}
	}

	for (const [code, r] of Object.entries(rates)) {
		const age = daysBetween(r.date, today);
		if (age > maxAgeDays) warnings.push(`${code}: observation is ${age} days old`);
		const prev = previous?.rates[code];
		if (prev) {
			const change = Math.abs(r.perUsd / prev.perUsd - 1);
			if (change > maxJump) {
				warnings.push(
					`${code}: changed ${(change * 100).toFixed(1)}% since ${previous.date} (${prev.perUsd} → ${r.perUsd})`
				);
			}
		}
	}

	const missing = [...wanted].filter((c) => !rates[c]).sort();
	const sources: Source[] = [
		{ id: 'definition', name: 'Base currency (USD = 1)', url: '' },
		...usedSources.values()
	];

	return {
		snapshot: { date: today, generatedAt: now, base: 'USD', rates, sources },
		missing,
		warnings
	};
}
