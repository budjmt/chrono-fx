/**
 * Where wheat hands over to a price index, for money older than any index (docs/spec.md §4.2,
 * "Through British prices", R-179). Wheat kept until today makes old money look several times too
 * small, as wheat has become very cheap beside other goods. So it is kept only until England's
 * consumer prices can take over.
 */
import { pastCrossRate } from './fx.js';
import { priceRatio } from './inflation.js';
import { worstTier } from './reliability.js';
import type { CurrencyId, EconomyId, History, Step, StepBasis, Year } from './types.js';

export const WHEAT: CurrencyId = 'X-XWT';
export const BRITISH: { currency: CurrencyId; economy: EconomyId } = {
	currency: 'GBP',
	economy: 'GB'
};
/**
 * Wheat has a price in every year from 1260. A harvest moves one year's price by a third or more,
 * so the hand-over takes the average of these years, in the prices of the middle one.
 */
export const HANDOVER: { from: Year; to: Year; year: Year } = { from: 1260, to: 1280, year: 1270 };

type FxStep = Extract<Step, { operation: 'fx' }>;

const cache = new WeakMap<History, FxStep | null>();

/** Pounds for a hectolitre of wheat at the hand-over; undefined where a year lacks a price. */
export function handoverStep(history: History): FxStep | undefined {
	let step = cache.get(history);
	if (step === undefined) cache.set(history, (step = work(history) ?? null));
	return step ?? undefined;
}

function work(history: History): FxStep | undefined {
	const { from, to, year } = HANDOVER;
	const steps: FxStep[] = [];
	const costs: number[] = [];
	for (let y = from; y <= to; y++) {
		const price = pastCrossRate(history, WHEAT, BRITISH.currency, { year: y });
		const prices = priceRatio(history, BRITISH.economy, { year: y }, { year });
		if (!price.ok || price.step.operation !== 'fx' || !prices.ok) return undefined;
		steps.push(price.step);
		costs.push(price.rate * prices.factor);
	}
	const first = steps[0]!;
	const basis = joined(
		// Each year's wheat has a note of its own: one for all of them says enough.
		steps
			.flatMap((s) => s.basis ?? [])
			.map((b) => (b.key === WHEAT ? { ...b, note: undefined } : b))
	);
	const [low, high] = [Math.min(...costs), Math.max(...costs)].map((c) => c.toFixed(2));
	const note = `The geometric mean of ${costs.length} yearly prices of wheat in Southern England, ${from}–${to} (Thorold Rogers, A History of Agriculture and Prices in England, through Allen–Unger), each put into the prices of ${year}: £${low} to £${high} a hectolitre. One harvest moves a year’s price by a third or more.`;
	return {
		operation: 'fx',
		from: WHEAT,
		to: BRITISH.currency,
		rate: Math.exp(costs.reduce((sum, c) => sum + Math.log(c), 0) / costs.length),
		...(first.via ? { via: first.via } : {}),
		period: { year },
		average: { from, to },
		sources: [...new Set(steps.flatMap((s) => s.sources))],
		notes: [note, ...new Set(basis.flatMap((b) => b.note ?? []))],
		basis,
		tier: worstTier(steps.map((s) => s.tier))
	};
}

/** Runs of years resting on the same data, as one. */
function joined(all: StepBasis[]): StepBasis[] {
	const runs = new Map<string, StepBasis>();
	for (const b of all) {
		const key = [b.series, b.key, b.source, b.tier, b.note].join('|');
		const run = runs.get(key);
		if (run) run.to = b.to;
		else runs.set(key, { ...b });
	}
	return [...runs.values()];
}

/** The same step the other way: pounds into wheat. */
export const reversed = (s: FxStep): FxStep => ({
	...s,
	from: s.to,
	to: s.from,
	rate: 1 / s.rate
});
