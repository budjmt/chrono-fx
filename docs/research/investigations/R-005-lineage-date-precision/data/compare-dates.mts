// Run from the repository root with pnpm exec tsx. Changes are confined to memory.
import { readFileSync } from 'node:fs';
import { convert } from '../../../../../src/lib/domain/convert.ts';
import { Lineage, linkMonth } from '../../../../../src/lib/domain/lineage.ts';
import type {
	Catalog,
	ConversionResult,
	History,
	Month,
	Monthly,
	Period,
	RateSnapshot
} from '../../../../../src/lib/domain/types.ts';

const read = <T,>(path: string): T => JSON.parse(readFileSync(path, 'utf8')) as T;
const catalog = read<Catalog>('static/data/core/catalog.json');
const history = read<History>('static/data/core/history.json');
const monthly = read<Monthly>('static/data/core/monthly.json');
const snapshot = read<RateSnapshot>('static/data/rates/latest.json');
const currencies = new Map(catalog.currencies.map((c) => [c.id, c]));
const currency = (id: string) => currencies.get(id);
const proposals: Record<string, string> = {
	'AON/AOR': '1995-07-01',
	'ALK/ALL': '1965-08-16',
	'GQE/XAF': '1985-01-02',
	'BRB/BRC': '1986-02-28',
	'X-SRP/X-RNP': '1956-04',
	'X-GHD/GHC': '1967-02',
	'GHC/GHS': '2007-07-03',
	'X-DZF/DZD': '1964-04-10',
	'MLF/XOF': '1984-06-01',
	'X-BSP/BSD': '1966-05-25',
	'ZRZ/ZRN': '1993-10-22',
	'MTP/MTL': '1972'
};
const version = (changed: boolean) => {
	const links = history.lineage.map((link) => {
		const date = proposals[link.from + '/' + link.to];
		return changed && date ? { ...link, date } : link;
	});
	const lineage = new Lineage(links, currency);
	return { monthly, snapshot, lineage, history: { ...history, lineage: links } };
};
const current = version(false);
const trial = version(true);
const show = (r: ConversionResult) =>
	r.ok ? { amount: Number(r.amount.toPrecision(12)), tier: r.tier } : { unavailable: r.reason };
for (const [key, date] of Object.entries(proposals)) {
	const [from, to] = key.split('/');
	if (!from || !to) throw new Error(`Invalid link key ${key}`);
	const year = Number(date.slice(0, 4));
	const l = history.lineage.find((l) => l.from === from && l.to === to);
	if (!l) throw new Error(`Missing shipped link ${key}`);
	let monthChanges = 0;
	let numericChanges = 0;
	for (let m = 0; m <= 12; ++m) {
		const pin: Period = m ? { year, month: m as Month } : { year };
		const state = (ctx: ReturnType<typeof version>, id: string) => ctx.lineage.place(id, pin);
		const inputs = [
			{ amount: 100, from: { currency: from, pin }, to: { currency: to, pin }, method: 'itc' },
			{ amount: 100, from: { currency: from, pin }, to: { currency: 'USD', pin }, method: 'cti' },
			{ amount: 100, from: { currency: to, pin }, to: { currency: 'USD', pin }, method: 'cti' }
		] as const;
		for (const input of inputs) {
			const baseline = show(convert(input, current));
			const proposal = show(convert(input, trial));
			if (JSON.stringify(baseline) !== JSON.stringify(proposal)) {
				++numericChanges;
				console.log(
					'changed result',
					key,
					m,
					input.from.currency,
					input.to.currency,
					baseline,
					proposal
				);
			}
			if (m === 0 && input === inputs[0]) console.log('annual sample', key, baseline, proposal);
		}
		if ([from, to].some((id) => state(current, id) !== state(trial, id))) {
			++monthChanges;
			console.log(
				'changed placement',
				key,
				m,
				[state(current, from), state(current, to)],
				[state(trial, from), state(trial, to)]
			);
		}
	}
	console.log(
		'summary',
		key,
		l.date,
		date,
		linkMonth(l),
		linkMonth({ ...l, date }),
		monthChanges,
		numericChanges
	);
}
console.log('versions', history.version, catalog.version, monthly.version);
console.log('snapshot date', snapshot.date);
