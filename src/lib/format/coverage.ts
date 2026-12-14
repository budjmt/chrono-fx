/**
 * Coverage summaries for browsing (S5) and the reliability filter (U9), from the per-currency
 * spans in summary.json.
 */
import { formatYears } from '#lib/domain/period.js';
import { TIERS } from '#lib/domain/reliability.js';
import type { CoverageSpan, Tier, Year } from '#lib/domain/types.js';

/** Whether `t` is at least as reliable as `min` (A is best). */
export const meetsTier = (t: Tier, min: Tier) => TIERS.indexOf(t) <= TIERS.indexOf(min);

export function tierAt(spans: readonly CoverageSpan[], year: Year): Tier | undefined {
	return spans.find(([from, to]) => from <= year && year <= to)?.[2];
}

/** The best tier anywhere in `spans`. */
export function bestTier(spans: readonly CoverageSpan[]): Tier | undefined {
	return TIERS.find((t) => spans.some((s) => s[2] === t));
}

export interface CoverageText {
	/** "1792–2025" */
	range: string;
	/** Tiers present, best first: "A–C", or "B" */
	tiers: string;
	/** Every span: "1792–1910 C, 1911–1959 B, 1960–2025 A" */
	detail: string;
	/** Years inside the range without data. */
	gaps: number;
	/** Its best and worst tiers, for chips in their colours. */
	best: Tier;
	worst: Tier;
}

const years = formatYears;

export function describeCoverage(spans: readonly CoverageSpan[]): CoverageText | undefined {
	if (!spans.length) return undefined;
	const first = spans[0]![0];
	const last = spans.at(-1)![1];
	const present = TIERS.filter((t) => spans.some((s) => s[2] === t));
	const covered = spans.reduce((n, [a, b]) => n + b - a + 1, 0);
	return {
		range: years(first, last),
		tiers: present.length > 1 ? `${present[0]}–${present.at(-1)}` : present[0]!,
		best: present[0]!,
		worst: present.at(-1)!,
		detail: spans.map(([a, b, t]) => `${years(a, b)} ${t}`).join(', '),
		gaps: last - first + 1 - covered
	};
}

const regionNames = (() => {
	try {
		return new Intl.DisplayNames(['en'], { type: 'region' });
	} catch {
		return undefined;
	}
})();

const names = new Map<string, string>();

/** English name of an issuer code; `withdrawn` names codes Intl would map to their successors. */
export function territoryName(code: string, withdrawn: Record<string, string> = {}): string {
	if (withdrawn[code]) return withdrawn[code];
	let name = names.get(code);
	if (name === undefined) {
		try {
			name = regionNames?.of(code) ?? code;
		} catch {
			name = code;
		}
		names.set(code, name);
	}
	return name;
}

const STEPS = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 2500, 5000];

/**
 * Round years for a timeline's ticks from `lo` to `hi` (astronomical), at most `most` of them,
 * round as written, so 2000 BCE (-1999), not -2000 (2001 BCE).
 */
export function timelineTicks(lo: Year, hi: Year, most = 5): Year[] {
	const step = STEPS.find((s) => (hi - lo + 1) / s <= most) ?? STEPS.at(-1)!;
	const ticks: Year[] = [];
	// BCE: written 1 - y.
	for (let n = Math.floor((1 - lo) / step) * step; n >= Math.max(1 - hi, 1); n -= step) {
		if (n > 0) ticks.push(1 - n);
	}
	for (let y = Math.ceil(Math.max(lo, 1) / step) * step; y <= hi; y += step) ticks.push(y);
	return ticks;
}
