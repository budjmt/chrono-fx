// Run with pnpm exec tsx from the repository root. The candidate anchors exist only in memory.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pastCrossRate } from '../../../../../src/lib/domain/fx.ts';
import { pointAt } from '../../../../../src/lib/domain/history.ts';
import type { History } from '../../../../../src/lib/domain/types.ts';

const history = JSON.parse(readFileSync('static/data/core/history.json', 'utf8')) as History;
const gold = history.fx.XAU!;
const anchors = gold.anchors!;
const gap = Array.from({ length: 496 }, (_, index) => 651 + index);
const covered = (series: typeof gold) => gap.filter((year) => pointAt(series, year));
assert.deepEqual(covered(gold), []);

for (const [year, ratio] of [
	[864, 12],
	[1128, 7.5]
] as const) {
	const trialGold = {
		...gold,
		anchors: [
			...anchors,
			{ year, span: 0, value: 1 / ratio, tier: 'D' as const, source: anchors[0]!.source }
		].sort((a, b) => a.year - b.year)
	};
	const trial = { ...history, fx: { ...history.fx, XAU: trialGold } };
	assert.deepEqual(pointAt(trialGold, 650), pointAt(gold, 650));
	assert.deepEqual(pointAt(trialGold, 1147), pointAt(gold, 1147));
	const labels = covered(trialGold);
	console.log({ year, ratio, first: labels[0], last: labels.at(-1), labels: labels.length });
	for (const [from, to] of [
		['XAU', 'XAG'],
		['XAG', 'XAU'],
		['X-XRS', 'X-XFD'],
		['X-XFD', 'X-XRS'],
		['X-XRS', 'X-XEP'],
		['X-XRS', 'X-XWT'],
		['X-XBH', 'X-XEP']
	]) {
		const before = pastCrossRate(history, from, to, { year });
		const after = pastCrossRate(trial, from, to, { year });
		console.log(
			from,
			to,
			before.ok ? before.rate : 'gap',
			after.ok ? [after.rate, after.step.tier] : 'gap'
		);
	}
}
console.log('Baseline', history.version, '650', pointAt(gold, 650), '1147', pointAt(gold, 1147));
