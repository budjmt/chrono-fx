// Run from the repository root with pnpm exec tsx. The candidate exists only in memory.
import { readFileSync } from 'node:fs';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { Lineage } from '../../../../../src/lib/domain/lineage.ts';
import {
	compareReliability,
	keepsPayersPrices
} from '../../../../../src/lib/domain/reliability.ts';
import type {
	Catalog,
	ConversionMethod,
	History,
	Monthly,
	RateSnapshot
} from '../../../../../src/lib/domain/types.ts';

const read = <T,>(path: string): T => JSON.parse(readFileSync(path, 'utf8')) as T;
const catalog = read<Catalog>('static/data/core/catalog.json');
const history = read<History>('static/data/core/history.json');
const monthly = read<Monthly>('static/data/core/monthly.json');
const snapshot = read<RateSnapshot>('static/data/rates/latest.json');
const currency = (id: string) => catalog.currencies.find((item) => item.id === id);
const lineage = new Lineage(history.lineage, currency);
const base = { history, monthly, snapshot, lineage };

const spain = history.fx.ESP!;
const amended = new Set([1946, 1947, 1948]);
const segments = spain.segments.map((segment): (typeof spain.segments)[number] => {
	if (!amended.has(segment[0])) return segment;
	if (segment[0] !== segment[1] || segment[3] !== 'A')
		throw new Error('Expected one tier-A segment for each target year');
	return [segment[0], segment[1], segment[2], 'C', segment[4]];
});
const trial = {
	...base,
	history: { ...history, fx: { ...history.fx, ESP: { ...spain, segments } } }
};

const methods = ['itc', 'cti', 'ref'] as const;
function calculate(context: typeof base, from: string, to: string, year1: number, year2: number) {
	const run = (method: ConversionMethod) =>
		convert(
			{
				amount: 1000,
				from: { currency: from, pin: { year: year1 } },
				to: { currency: to, pin: { year: year2 } },
				method
			},
			context
		);
	const results = { itc: run('itc'), cti: run('cti'), ref: run('ref') };
	const supported = compareReliability(results.cti, results.itc) < 0 ? 'cti' : 'itc';
	if (!results[supported].ok) throw new Error('Sample needs a fallback outside this comparison');
	const accurate = keepsPayersPrices(results.itc, results.cti) ? 'itc' : supported;
	return { results, supported, accurate };
}

const totals = {
	conversions: 0,
	valueChanges: 0,
	tierChanges: 0,
	supportedSwitches: 0,
	supportedValueChanges: 0,
	accurateSwitches: 0
};
for (const other of ['USD', 'GBP']) {
	for (const [from, to] of [
		['ESP', other],
		[other, 'ESP']
	] as const) {
		for (const year1 of [1945, 1946, 1947, 1948, 1949, 1950]) {
			for (const year2 of [1945, 1946, 1947, 1948, 1949, 1950]) {
				const before = calculate(base, from, to, year1, year2);
				const after = calculate(trial, from, to, year1, year2);
				for (const method of methods) {
					const old = before.results[method];
					const next = after.results[method];
					totals.conversions++;
					if (old.ok !== next.ok || (old.ok && next.ok && old.amount !== next.amount))
						totals.valueChanges++;
					if (old.ok && next.ok && old.tier !== next.tier) totals.tierChanges++;
					if (
						from === 'ESP' &&
						year1 === year2 &&
						amended.has(year1) &&
						method === 'itc' &&
						old.ok &&
						next.ok
					)
						console.log(from, to, year1, old.amount, old.tier, next.amount, next.tier);
				}
				if (before.supported !== after.supported) {
					totals.supportedSwitches++;
					const old = before.results[before.supported];
					const next = after.results[after.supported];
					if (old.ok && next.ok && Math.abs(old.amount / next.amount - 1) > 1e-10) {
						totals.supportedValueChanges++;
						if (totals.supportedValueChanges === 1)
							console.log(
								'supported example',
								from,
								year1,
								to,
								year2,
								before.supported,
								old.amount,
								after.supported,
								next.amount
							);
					}
				}
				if (before.accurate !== after.accurate) totals.accurateSwitches++;
			}
		}
	}
}
console.log(history.version, catalog.version, monthly.version, snapshot.date, totals);
