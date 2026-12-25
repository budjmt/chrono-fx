import { describe, expect, it } from 'vitest';
import { POLITIKA_MARK, YU_MARK_ENDS } from './sources/hyperinflations.js';

const DAY = 86_400_000;
/** The graph's rate on a day, in the dinar of July 1992, rising evenly between month-ends. */
function graph(day: string): number {
	const d = new Date(day);
	const [y, m] = [d.getUTCFullYear(), d.getUTCMonth()];
	const i = (y - 1991) * 12 + m;
	const [start, end] = [Date.UTC(y, m, 0), Date.UTC(y, m + 1, 0)];
	const [a, b] = [YU_MARK_ENDS[i]!, YU_MARK_ENDS[i + 1]!];
	return a * (b / a) ** ((d.getTime() - start) / (end - start || DAY));
}

describe('the Yugoslav black market’s mark, read off a graph', () => {
	const off = POLITIKA_MARK.map(([day, dinars]) => {
		// Ten old dinars to one of July 1992; the paper's 1 July is still in the old.
		const unit = day <= '1992-07-01' ? 10 : 1;
		return { day, by: Math.abs(Math.log(dinars / unit / graph(day))) };
	});

	it('agrees with the rates Politika printed', () => {
		const far = off.filter((x) => x.by > Math.log(1.14)).map((x) => x.day);
		expect(far).toEqual(['1991-10-01', '1992-11-28']);
		const median = off.map((x) => x.by).sort((a, b) => a - b)[11]!;
		expect(median).toBeLessThan(0.05);
	});
});
