/** Invariants over static/data/core/household.json (R-063), run with the rest by validate.ts. */
import { moneyIn, type Household } from '../../src/lib/domain/household.js';
import { pointAt } from '../../src/lib/domain/history.js';
import type { Catalog, History } from '../../src/lib/domain/types.js';

/** A price level against the United States outside this is a unit error or a rate nobody could get. */
const LEVEL = [0.15, 2.2] as const;

export function checkHousehold(h: Household, history: History, catalog: Catalog): string[] {
	const problems: string[] = [];
	const ids = new Set(catalog.currencies.map((c) => c.id));
	if (!/^\d{4}-\d{2}-\d{2}$/.test(h.release)) problems.push(`household: release ${h.release}`);
	if (h.places['US']?.values.some((v) => v !== 1)) problems.push('household US: not all 1');
	for (const [code, p] of Object.entries(h.places)) {
		const name = `household ${code}`;
		if (p.prices && !history.cpi[p.prices]) problems.push(`${name}: no prices ${p.prices}`);
		for (const [from, to, id] of p.money)
			if (!ids.has(id) || from > to) problems.push(`${name}: money ${id} ${from}–${to}`);
		const end = p.start + p.values.length - 1;
		if (p.start < h.first || end > h.last) problems.push(`${name}: ${p.start}–${end}`);
		if (p.values[0] == null || p.values.at(-1) == null)
			problems.push(`${name}: starts or ends with a year without a factor`);
		for (let y = h.first; y <= h.last; y++) {
			const v = p.values[y - p.start] ?? undefined;
			const rated = p.rated.filter(([a, b]) => a <= y && y <= b);
			const left = p.excluded?.some(([a, b]) => a <= y && y <= b);
			if (v === undefined) {
				if (rated.length) problems.push(`${name} ${y}: rated without a factor`);
				continue;
			}
			if (!(v > 0 && Number.isFinite(v))) problems.push(`${name} ${y}: ${v}`);
			if (left) problems.push(`${name} ${y}: used and left out`);
			if (rated.length !== 1 || !h.bases[rated[0]![2]] || !['B', 'C', 'D'].includes(rated[0]![3]))
				problems.push(`${name} ${y}: rated ${rated.length} times`);
			const money = moneyIn(p, y);
			const rate = money && pointAt(history.fx[money], y)?.value;
			if (!rate) problems.push(`${name} ${y}: no rate for ${money}`);
			else if (v / rate < LEVEL[0] || v / rate > LEVEL[1])
				problems.push(`${name} ${y}: price level ${(v / rate).toFixed(2)}`);
		}
	}
	return problems;
}
