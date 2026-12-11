/**
 * Israel's pound per US dollar, 1952–1955, under the multiple formal rates of the New Economic
 * Policy (R-011). Michaely (1971), table 4-3, p. 90, gives the formal rate for exporters and for
 * importers: "Averages of the several formal rates in force in 1952, 1953, and 1954, weighted by
 * the value of transactions carried out at each rate"; in 1955 both are 1.800. The two are
 * combined here by the year's exports and imports in US dollars (UN Statistical Yearbook 1955,
 * table 146, pp. 392–393; 1954 provisional), as the user chose on 2026-12-11.
 * Derived: (importer's × imports + exporter's × exports) ÷ (imports + exports).
 */
import { book } from '../cite.js';
import type { Tier } from '../../../src/lib/domain/types.js';

/** [exporter's, importer's] formal rate, IL per dollar (Michaely, table 4-3). */
const FORMAL: Record<number, [number, number]> = {
	1952: [0.702, 0.694],
	1953: [1.163, 0.83],
	1954: [1.663, 1.506],
	1955: [1.8, 1.8]
};

/** [imports c.i.f., exports f.o.b.], million US dollars (UN Statistical Yearbook 1955, table 146). */
const TRADE: Record<number, [number, number]> = {
	1952: [321.0, 44.4],
	1953: [281.2, 59.7],
	1954: [289.7, 88.1]
};

/** The tables' rows as their text layers read, checked by `pnpm data:citations`. */
export const ISRAEL_FORMAL_CITES = [
	{
		label: 'ISRAEL formal rates (Michaely, table 4-3)',
		cite: book('michaely-1971', 90, [
			'Averages of the several formal rates in force in 1952, 1953, and 1954, weighted by the value of transactions carried out at each rate.',
			'1952* 0.702 0.694',
			'1953* 1.163 0.830',
			'1954* 1.663 1.506',
			'1955 1.800'
		])
	},
	{
		label: 'ISRAEL imports (UN Statistical Yearbook 1955, table 146)',
		cite: book('un-syb-1955', 392, '78.7 55.9 15 108.2 298.8 379.8 321.0 281.2 289.7')
	},
	{
		label: 'ISRAEL exports (UN Statistical Yearbook 1955, table 146)',
		cite: book('un-syb-1955', 393, '31.9 27.9 15 6.2 36.9 46.8 44.4 59.7 88.1')
	}
];

const fmt = (v: number) => v.toLocaleString('en', { maximumFractionDigits: 3 });

export function israelFormalFx(): { year: number; value: number; tier: Tier; note: string }[] {
	return Object.entries(FORMAL).map(([y, [exp, imp]]) => {
		const year = Number(y);
		const trade = TRADE[year];
		if (!trade)
			return {
				year,
				value: imp,
				tier: 'B' as Tier,
				note: 'The formal rate for exports and imports alike (Michaely 1971, table 4-3); a rate of 1.30 applied only to transactions of institutions.'
			};
		const [m, x] = trade;
		const value = Math.round(((imp * m + exp * x) / (m + x)) * 1e6) / 1e6;
		return {
			year,
			value,
			tier: 'B' as Tier,
			note: `Several formal rates were in force. This combines the importer's rate (${fmt(imp)}) and the exporter's (${fmt(exp)}), each the average of the rates weighted by what passed through them (Michaely 1971, table 4-3), by the year's imports ($${m} million) and exports ($${x} million) (UN Statistical Yearbook 1955, table 146).`
		};
	});
}
