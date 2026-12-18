/**
 * R-109: the same conversions on two builds of the data, the app's and one with proposed.patch applied.
 * Run: npx tsx conversion-effects.ts <repository root> <patched copy's root> > conversion-effects.csv
 */
import { readFileSync } from 'node:fs';
import type { Catalog, HistoryCore } from '../../../../../src/lib/domain/types.js';

const [app, patched] = process.argv.slice(2);
if (!app || !patched) throw new Error('Give the two roots.');

const engine = `${app}/src/lib/domain`;
const { convert } = (await import(
	`${engine}/convert.ts`
)) as typeof import('../../../../../src/lib/domain/convert.js');
const { Lineage } = (await import(
	`${engine}/lineage.ts`
)) as typeof import('../../../../../src/lib/domain/lineage.js');

const context = (root: string) => {
	const read = <T>(file: string) =>
		JSON.parse(readFileSync(`${root}/static/data/core/${file}`, 'utf8')) as T;
	const catalog = read<Catalog>('catalog.json');
	const history = read<HistoryCore>('history.json');
	const byId = new Map(catalog.currencies.map((c) => [c.id, c]));
	return {
		snapshot: { date: '2026-11-29', generatedAt: '', base: 'USD', rates: {}, sources: [] },
		history,
		lineage: new Lineage(history.lineage, (id) => byId.get(id))
	} as unknown as Parameters<typeof convert>[1];
};

const CASES: [number, string, number, string, number][] = [
	[100, 'CDF', 2005, 'CDF', 2025],
	[1000, 'CDF', 2009, 'CDF', 2010],
	[100, 'ROL', 1989, 'RON', 2025],
	[100, 'ROL', 1980, 'RON', 2025],
	[1000, 'ROL', 1990, 'RON', 2025],
	[100, 'LSL', 2008, 'LSL', 2025],
	[100, 'LSL', 2009, 'LSL', 2010],
	[1000, 'DJF', 2012, 'DJF', 2025],
	[1000, 'DJF', 2000, 'DJF', 2025],
	[100, 'BZD', 2004, 'BZD', 2025],
	[100, 'BZD', 2000, 'BZD', 2025],
	[1000, 'IQD', 2006, 'IQD', 2025],
	[1000, 'IQD', 2000, 'IQD', 2025],
	[100, 'KES', 2005, 'KES', 2025],
	[100, 'KES', 1980, 'KES', 2025],
	[100, 'NGN', 1985, 'NGN', 2025],
	[1000, 'HRD', 1992, 'EUR', 2025],
	[100, 'GHC', 1990, 'GHS', 2025],
	[10000, 'GHC', 2000, 'GHS', 2025],
	[100, 'MVR', 2003, 'MVR', 2025],
	[100, 'GEL', 2000, 'GEL', 2025],
	[1000, 'RWF', 1994, 'RWF', 2025],
	[1000, 'RWF', 1995, 'RWF', 2025],
	[1000, 'ALL', 2002, 'ALL', 2025]
];

const contexts = [context(app), context(patched)];
console.log('conversion,app_now,tier_now,proposed,tier_proposed,change_pct');
for (const [amount, from, y1, to, y2] of CASES) {
	const [now, then] = contexts.map((ctx) =>
		convert(
			{
				amount,
				from: { currency: from, pin: { year: y1 } },
				to: { currency: to, pin: { year: y2 } },
				method: 'itc'
			},
			ctx
		)
	);
	const show = (r: typeof now) => (r?.ok ? `${r.amount.toPrecision(6)},${r.tier}` : ',none');
	const change = now?.ok && then?.ok ? ((then.amount / now.amount - 1) * 100).toFixed(1) : '';
	console.log(`${amount} ${from} ${y1} -> ${to} ${y2},${show(now)},${show(then)},${change}`);
}
