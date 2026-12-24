/** Digital assets (R-148), against the built pack: the prices and cases of the research handoff. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ASSET_IDS, assetPrice, isAsset, type AssetPack } from './assets.js';
import { convert, convertInverse, isOneToOne, type ConversionContext } from './convert.js';
import { Lineage } from './lineage.js';
import { parsePeriod } from './period.js';
import type { Catalog, ConversionMethod, History, Monthly, RateSnapshot, Step } from './types.js';

const read = <T>(p: string) => JSON.parse(readFileSync(resolve(p), 'utf8')) as T;
const pack = read<AssetPack>('static/data/packs/digital-assets.json');
const history = read<History>('static/data/core/history.json');
const monthly = read<Monthly>('static/data/core/monthly.json');
const byId = new Map(
	read<Catalog>('static/data/core/catalog.json').currencies.map((c) => [c.id, c])
);
const lineage = new Lineage(history.lineage, (id) => byId.get(id));

/** The pack as at a day, so that a later refresh of it changes nothing here. */
const until = (day: string): AssetPack => ({
	...pack,
	through: day,
	assets: Object.fromEntries(
		Object.entries(pack.assets).map(([id, s]) => [
			id,
			{ ...s, values: s.values.slice(0, (Date.parse(day) - Date.parse(s.start)) / 864e5 + 1) }
		])
	)
});
const rate = (perUsd: number) => ({
	perUsd,
	date: '2026-12-22',
	source: 'frankfurter',
	tier: 'A' as const
});
const snapshot: RateSnapshot = {
	date: '2026-12-22',
	generatedAt: '',
	base: 'USD',
	rates: { USD: rate(1), EUR: rate(0.8) },
	sources: []
};
const ctx: ConversionContext = {
	snapshot,
	history,
	lineage,
	monthly,
	assets: until('2026-12-21')
};

const side = (s: string) => {
	const [currency, when] = s.split('@') as [string, string | undefined];
	return { currency, ...(when ? { pin: parsePeriod(when)! } : {}) };
};
const run = (
	amount: number,
	from: string,
	to: string,
	method: ConversionMethod = 'itc',
	c: ConversionContext = ctx
) => convert({ amount, from: side(from), to: side(to), method }, c);
const amount = (...a: Parameters<typeof run>) => {
	const r = run(...a);
	if (!r.ok) throw new Error(`conversion failed: ${JSON.stringify(r)}`);
	return r.amount;
};
const csv = (name: string) => {
	const text = readFileSync(
		resolve('docs/research/investigations/R-148-digital-assets/data', name),
		'utf8'
	);
	const [head, ...rows] = text
		.trim()
		.split('\n')
		.map((l) => l.trim().split(','));
	return rows.map((r) => Object.fromEntries(head!.map((h, i) => [h, r[i]!])));
};

describe('golden: digital assets against the handoff', () => {
	it('US$100 held from 2025-01-01, to the cent, for each of the eight', () => {
		const rows = csv('pilot.csv');
		expect(rows.map((r) => r.asset).sort()).toEqual([...ASSET_IDS].sort());
		for (const r of rows) {
			const held = amount(100, 'USD@2025-01-01', `${r.asset}@2025-01-01`);
			for (const [day, usd] of [
				['2025-06-01', r.USD_100_held_to_June],
				['2025-12-31', r.USD_100_held_to_December]
			] as const)
				expect(
					amount(held, `${r.asset}@2025-01-01`, `USD@${day}`).toFixed(2),
					`${r.asset} ${day}`
				).toBe(usd);
			expect(amount(1, `${r.asset}@2025-12-31`, 'USD@2025-12-31')).toBe(
				Number(r.USD_per_asset_2025_12_31)
			);
		}
	});

	it('stablecoins at their own prices, not a dollar', () => {
		const on = (from: string, to: string) =>
			amount(100, `${from}@2023-03-11`, `${to}@2023-03-11`).toFixed(2);
		expect(on('USDT', 'USD')).toBe('100.78');
		expect(on('USDC', 'USD')).toBe('97.06');
		expect(on('USDT', 'USDC')).toBe('103.83');
	});

	it('yearly and monthly averages, of every day', () => {
		for (const [file, key] of [
			['full-years.csv', 'year'],
			['full-months.csv', 'month']
		] as const)
			for (const r of csv(file)) {
				const p = assetPrice(pack.assets[r.asset!], parsePeriod(r[key]!)!, snapshot.date);
				expect(p, `${r.asset} ${r[key]}`).toMatchObject({
					tier: 'C',
					quote: { kind: 'average', days: Number(r.daily_count) }
				});
				// Its sum, not its mean, which it rounds to 12 decimals.
				const mean = Number(r.sum_daily_USD) / Number(r.daily_count);
				expect(Math.abs(p!.usd / mean - 1)).toBeLessThan(1e-12);
			}
	});
});

describe('digital assets', () => {
	it('cross at a common day, both ways, at any size', () => {
		const p = (id: string) =>
			pack.assets[id]!.values.at(
				(Date.parse('2025-06-01') - Date.parse(pack.assets[id]!.start)) / 864e5
			)!;
		expect(amount(1, 'BTC@2025-06-01', 'DOGE@2025-06-01')).toBeCloseTo(p('BTC') / p('DOGE'), 6);
		for (const a of ASSET_IDS)
			for (const b of ASSET_IDS)
				for (const q of [1e-8, 1, 1e11]) {
					const there = amount(q, `${a}@2025-06-01`, `${b}@2025-06-01`);
					expect(there).toBeGreaterThan(0);
					expect(
						Math.abs(amount(there, `${b}@2025-06-01`, `${a}@2025-06-01`) / q - 1)
					).toBeLessThan(1e-12);
				}
		const inverse = convertInverse(
			50,
			{ from: side('BTC@2025-06-01'), to: side('USD@2025-06-01'), method: 'itc' },
			ctx
		);
		expect(inverse.ok && inverse.amount).toBeCloseTo(50 / p('BTC'), 15);
	});

	it('has no price outside the days it has, and none is carried forward', () => {
		const none = (from: string, to: string, c = ctx) =>
			expect(run(1, from, to, 'itc', c)).toMatchObject({ ok: false, reason: 'no-asset-price' });
		none('BTC@2010-07-17', 'USD@2010-07-17');
		expect(run(1, 'BTC@2010-07-18', 'USD@2010-07-18').ok).toBe(true);
		none('SOL@2019', 'USD');
		none('BTC@2005', 'USD');
		// The close of the 21st is of 00:00 UTC on the 22nd: the 22nd's isn't out.
		expect(run(1, 'BTC@2026-12-21', 'USD@2026-12-21').ok).toBe(true);
		none('BTC@2026-12-22', 'USD@2026-12-22');
		// A first year that is only partly priced has months and days, but no average.
		none('BTC@2010', 'USD@2010');
		expect(run(1, 'BTC@2010-08', 'USD@2010-08').ok).toBe(true);

		const gap = until('2026-12-21');
		const s = gap.assets.USDT!;
		const day = (Date.parse('2025-06-15') - Date.parse(s.start)) / 864e5;
		gap.assets.USDT = { ...s, values: s.values.with(day, null) };
		const holed = { ...ctx, assets: gap };
		none('BTC@2025-06-15', 'USDT@2025-06-15', holed);
		none('USDT@2025-06', 'USD@2025-06', holed);
		none('USDT@2025', 'USD@2025', holed);
		expect(run(1, 'USDT@2025-06-14', 'USD@2025-06-14', 'itc', holed).ok).toBe(true);
	});

	it('dates the last close, and doubts an old one', () => {
		const now = run(1, 'BTC', 'USD');
		expect(now).toMatchObject({
			ok: true,
			tier: 'B',
			steps: [{ period: 'current', date: '2026-12-21', quote: { kind: 'last-close' } }]
		});
		const old = run(1, 'BTC', 'USD', 'itc', { ...ctx, assets: until('2026-12-01') });
		expect(old).toMatchObject({
			ok: true,
			tier: 'D',
			steps: [{ date: '2026-12-01', quote: { stale: 21 } }]
		});
		// The other money keeps a date of its own.
		const eur = run(1, 'BTC', 'EUR');
		expect(eur.ok && eur.steps.map((s) => s.operation === 'fx' && s.date)).toEqual([
			'2026-12-21',
			'2026-12-22'
		]);
	});

	it('never takes a yearly rate for a day’s', () => {
		expect(run(1, 'BTC@2025-06-01', 'EUR@2025-06-01')).toMatchObject({
			ok: false,
			reason: 'no-history-rate',
			currency: 'EUR'
		});
		expect(run(1, 'EUR@2025-06', 'BTC@2025-06').ok).toBe(false);
		const year = run(1, 'BTC@2023', 'EUR@2023');
		const usd = amount(1, 'BTC@2023', 'USD@2023');
		expect(year.ok && year.amount).toBeCloseTo(usd * amount(1, 'USD@2023', 'EUR@2023'), 6);
		expect(year.ok && year.tier).toBe('C');
	});

	it('keeps one bitcoin one bitcoin, or sells it and follows the money’s own prices', () => {
		expect(run(1, 'BTC@2015', 'BTC')).toMatchObject({ ok: true, amount: 1 });
		const kept = run(1, 'BTC@2020-03-01', 'USD@2024-03-01');
		expect(kept.ok && kept.steps.map((s) => s.operation)).toEqual(['hold', 'fx']);
		expect(kept.ok && kept.amount).toBe(amount(1, 'BTC@2024-03-01', 'USD@2024-03-01'));

		const sold = run(1, 'BTC@2020-03-01', 'USD@2024-03-01', 'cti');
		const cpi = history.cpi.US!;
		const rise = cpi.values[2024 - cpi.start]! / cpi.values[2020 - cpi.start]!;
		expect(sold.ok && sold.amount).toBeCloseTo(
			amount(1, 'BTC@2020-03-01', 'USD@2020-03-01') * rise,
			6
		);
		// Sold for euros, the euro area's prices; bought with old marks, Germany's.
		const prices = (r: ReturnType<typeof run>) =>
			r.ok ? r.steps.flatMap((s) => (s.operation === 'inflate' ? s.economy : [])) : [];
		expect(prices(run(1, 'BTC@2015', 'EUR@2024', 'cti'))).toEqual(['EA']);
		expect(prices(run(1, 'DEM@1980', 'BTC@2020'))).toEqual(['DE', 'EA']);
		expect(prices(run(1, 'USD@1980', 'BTC', 'itc'))).toEqual(['US']);
	});

	it('gives a day of this year its own price, with no price change since', () => {
		const sold = run(1, 'BTC@2026-06-01', 'USD', 'cti');
		expect(sold.ok && sold.steps.map((s) => s.operation)).toEqual(['fx']);
		expect(sold.ok && sold.amount).toBe(amount(1, 'BTC@2026-06-01', 'USD@2026-06-01'));
		expect(amount(1, 'BTC@2026-06-01', 'USD')).toBe(amount(1, 'BTC', 'USD'));
	});

	it('never has a price index, an episode or a method of old money', () => {
		for (const id of ASSET_IDS) {
			expect(history.cpi[id]).toBeUndefined();
			expect(history.episodes?.some((e) => e.economy === id)).toBe(false);
			for (const m of ['itc', 'cti'] as const)
				for (const [a, b] of [
					[`${id}@2022`, 'USD'],
					['USD@2022', id]
				] as const) {
					const r = run(1, a, b, m);
					const priced = (s: Step) => s.operation === 'inflate' && s.currency === id;
					expect(r.ok && !r.steps.some(priced), `${a} ${b} ${m}`).toBe(true);
				}
			for (const m of ['ref', 'metal', 'wheat', 'barley', 'labour', 'bread'] as const)
				expect(run(1, `${id}@2022`, 'USD', m)).toMatchObject({ reason: 'asset-method' });
		}
	});

	it('leaves the Byzantine stavraton’s code alone', () => {
		expect(isAsset('X-XBT') || isAsset('XBT')).toBe(false);
		expect(byId.get('X-XBT')!.name).toBe('Byzantine stavraton');
		expect(run(1, 'X-XBT@1400', 'XAG@1400').ok).toBe(true);
	});

	it('waits for the pack, and says so', () => {
		const without: ConversionContext = { snapshot, history, lineage, monthly };
		expect(run(1, 'BTC', 'USD', 'itc', without)).toMatchObject({ reason: 'history-loading' });
		expect(run(1, 'EUR', 'USD', 'itc', without).ok).toBe(true);
	});

	it('doesn’t call a stablecoin at a dollar the same money', () => {
		const one = until('2026-12-21');
		one.assets.USDC = { ...one.assets.USDC!, values: one.assets.USDC!.values.map(() => 1) };
		const r = run(5, 'USDC', 'USD', 'itc', { ...ctx, assets: one });
		expect(r).toMatchObject({ ok: true, amount: 5 });
		expect(isOneToOne(r)).toBe(false);
	});
});
