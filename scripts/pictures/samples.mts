// One US dollar in each currency, in the years its pictures date from, as the app formats it.
// pnpm tsx .cache/review/samples.mts picks.json eras.json out.json
import { readFileSync, writeFileSync } from 'node:fs';
import { convert } from '#lib/domain/convert.js';
import { Lineage } from '#lib/domain/lineage.js';
import { currencySymbol, moneyOf } from '#lib/format/currency.js';
import { formatMoney } from '#lib/format/number.js';
import type { Catalog, History, RateSnapshot } from '#lib/domain/types.js';

const [picksPath, erasPath, out] = process.argv.slice(2);
const read = <T,>(p: string) => JSON.parse(readFileSync(p, 'utf8')) as T;
const catalog = read<Catalog>('static/data/core/catalog.json');
const history = read<History>('static/data/core/history.json');
const picks = read<Record<string, { notes: { year?: number }[]; coins: { year?: number }[] }>>(
	picksPath!
);
const eras = read<Record<string, { from: number; to?: number }[]>>(erasPath!);
const byId = new Map(catalog.currencies.map((c) => [c.id, c]));
const lineage = new Lineage(history.lineage, (id) => byId.get(id));
const snapshot: RateSnapshot = {
	date: '2026-12-01',
	generatedAt: '',
	base: 'USD',
	rates: {},
	sources: []
};
const ctx = { snapshot, history, lineage };
const usd = byId.get('USD')!;

const outList: Record<string, unknown>[] = [];
for (const id of [...new Set([...Object.keys(picks), ...Object.keys(eras)])].sort()) {
	const c = byId.get(id);
	if (!c) continue;
	const p = picks[id] ?? { notes: [], coins: [] };
	const from = c.validFrom ?? 1900;
	const to = Math.min(c.validTo ?? 2025, 2025);
	const ys = [
		...new Set(
			[...p.notes, ...p.coins]
				.map((x) => x.year)
				.filter((y): y is number => !!y && y >= from && y <= to)
		)
	].sort();
	// The pictures' years (up to three), else the currency's last full year.
	const years = (ys.length > 3 ? [ys[0]!, ys[Math.floor(ys.length / 2)]!, ys.at(-1)!] : ys).concat(
		ys.length ? [] : [Math.max(from, to === (c.validTo ?? -1) ? to - 1 : to)]
	);
	for (const year of years) {
		const r = convert(
			{
				amount: 1,
				from: { currency: 'USD', pin: { year } },
				to: { currency: id, pin: { year } },
				method: 'itc'
			},
			ctx
		);
		outList.push(
			r.ok
				? {
						id,
						name: c.name,
						year,
						expression: `${formatMoney(1, moneyOf(usd), 'en')} in ${year} = ${formatMoney(r.amount, moneyOf(c), 'en')}`,
						value: r.amount,
						tier: r.tier,
						via: r.steps
							.filter((s) => s.operation === 'redenominate')
							.map((s) => ('to' in s ? s.to : ''))
							.join(' → '),
						symbol: currencySymbol(c) ?? null,
						family: c.familyOf ?? null
					}
				: {
						id,
						name: c.name,
						year,
						expression: `1 US dollar in ${year}: no conversion (${r.reason})`,
						failed: r.reason
					}
		);
	}
}
writeFileSync(out!, JSON.stringify(outList, null, 1));
console.log(
	`${outList.length} samples, ${outList.filter((x) => x.failed).length} without a conversion`
);
