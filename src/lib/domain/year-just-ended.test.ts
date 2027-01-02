/** A year just ended, before its yearly figures are out (R-183), on the committed data. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { seriesResult } from '#lib/data/coverage-series.js';
import { latestNote } from '#lib/format/summary.js';
import { convert, isOneToOne, type ConversionContext } from './convert.js';
import { kitOf, type Household } from './household.js';
import { Lineage } from './lineage.js';
import type {
	Catalog,
	ConversionMethod,
	ConversionSideInput,
	History,
	RateSnapshot,
	Year
} from './types.js';

const read = <T>(p: string) =>
	JSON.parse(readFileSync(new URL(`../../../static/data/${p}`, import.meta.url), 'utf8')) as T;
const catalog = read<Catalog>('core/catalog.json');
const full = read<History>('core/history.json');
const byId = new Map(catalog.currencies.map((c) => [c.id, c]));
const household = kitOf(read<Household>('core/household.json'));

/** The last year with yearly rates (the dollar's own rate apart), and the year after: just ended. */
const last = full.fx.GBP!.start + full.fx.GBP!.values.length - 1;
const ended = last + 1;
const ctx: ConversionContext = {
	snapshot: { ...read<RateSnapshot>('rates/latest.json'), date: `${ended + 1}-01-01` },
	history: full,
	lineage: new Lineage(full.lineage, (id) => byId.get(id)),
	household
};
const side = (currency: string, year?: Year, place?: string): ConversionSideInput => ({
	currency,
	...(year === undefined ? {} : { pin: { year } }),
	...(place ? { place } : {})
});
const run = (
	from: ConversionSideInput,
	to: ConversionSideInput,
	method: ConversionMethod = 'itc',
	c = ctx
) => convert({ amount: 100, from, to, method }, c);

describe('a year just ended, its own figures not out', () => {
	it.each(['itc', 'cti'] as const)('uses the latest rates and prices (%s)', (method) => {
		for (const [from, to, asNow] of [
			[side('GBP', ended), side('USD', ended), [side('GBP'), side('USD')]],
			[side('GBP', 1990), side('USD', ended), [side('GBP', 1990), side('USD')]],
			[side('GBP', ended), side('USD', 1990), [side('GBP'), side('USD', 1990)]]
		] as const) {
			const r = run(from, to, method);
			const now = run(asNow[0], asNow[1], method);
			expect(now.ok).toBe(true);
			expect(r).toEqual({ ...now, latestFor: ended });
			expect(latestNote(r)).toContain(`Yearly figures for ${ended} aren’t out yet`);
			expect(latestNote(now)).toBeUndefined();
		}
	});

	it.each(['itc', 'cti'] as const)(
		'rests on the latest prices where the other side is now (%s)',
		(method) => {
			// As much as now, by the tier of the index whose latest year stands for both.
			for (const [from, to, economy] of [
				[side('GBP', ended), side('USD'), method === 'itc' ? 'GB' : 'US'],
				[side('USD'), side('GBP', ended), method === 'itc' ? 'US' : 'GB'],
				[side('VES', ended), side('VES'), 'VE']
			] as const) {
				const r = run(from, to, method);
				const now = run(side(from.currency), side(to.currency), method);
				const s = full.cpi[economy]!;
				const year = s.start + s.values.length - 1;
				expect(r).toMatchObject({ ok: true, latestFor: ended });
				expect(r.ok && r.factor).toBe(now.ok && now.factor);
				const moved = r.ok ? r.steps.filter((x) => x.operation === 'inflate') : [];
				expect(moved).toMatchObject([
					{ economy, fromYear: year, toYear: year, factor: 1, latest: true }
				]);
			}
			// The year after Venezuela's latest prices, as the year just ended.
			const priced = full.cpi.VE!.start + full.cpi.VE!.values.length - 1;
			const c = { ...ctx, snapshot: { ...ctx.snapshot, date: `${priced + 2}-01-01` } };
			const tier = (id: string, year?: Year) => {
				const r = run(side(id, year), side(id), method, c);
				return r.ok && r.tier;
			};
			expect(tier('VES', priced + 1)).toBe(tier('VES', priced));
			expect(tier('VES', priced + 1)).not.toBe('A');
			expect(tier('GBP', priced + 1)).toBe('A');
			expect(tier('VES')).toBe('A');
		}
	);

	it('is an estimate of the year, not the same money as now', () => {
		const r = run(side('USD', ended), side('USD'));
		expect(r.ok && r.factor).toBe(1);
		expect(isOneToOne(r)).toBe(false);
		expect(isOneToOne(run(side('USD', ended), side('USD', ended)))).toBe(true);
	});

	it('rates the latest year with prices by its own figure, converted to now', () => {
		// Venezuela's prices more than doubled in 2025, so its figure for the year is rough: not A.
		const s = full.cpi.VE!;
		const year = s.start + s.values.length - 1;
		const r = run(side('VES', year), side('VES'));
		const own = seriesResult('prices', byId.get('VES')!, year, ctx);
		expect(r).toMatchObject({ ok: true, factor: 1 });
		expect(r).not.toHaveProperty('latestFor');
		expect(r.ok && r.tier).not.toBe('A');
		expect(r.ok && r.tier).toBe(own.ok && own.tier);
		expect(run(side('VES', year), side('VES', year))).toMatchObject({ ok: true, tier: 'A' });
	});

	it('leaves the years before it, and later gaps, as they are', () => {
		const before = run(side('GBP', last), side('USD', last));
		expect(before.ok && before.latestFor).toBeUndefined();
		// The same gap a year later is no longer the year just ended.
		const later = { ...ctx, snapshot: { ...ctx.snapshot, date: `${ended + 2}-01-01` } };
		expect(run(side('GBP', ended), side('USD', ended), 'itc', later).ok).toBe(false);
		// Saint Helena's prices end before 2025, when others' are out, so it stays a gap.
		const early = { ...ctx, snapshot: { ...ctx.snapshot, date: '2026-06-01' } };
		expect(run(side('SHP', 2023), side('SHP', 2025), 'itc', early).ok).toBe(false);
	});

	it('takes the year’s own rates once they are out, and the latest prices until those are', () => {
		const c: ConversionContext = {
			...ctx,
			snapshot: { ...ctx.snapshot, date: `${ended}-01-01` },
			history: {
				...full,
				cpi: Object.fromEntries(
					Object.entries(full.cpi).map(([e, s]) => [
						e,
						{ ...s, values: s.values.slice(0, last - s.start) }
					])
				)
			}
		};
		const rate = run(side('USD', last), side('GBP', last), 'cti', c);
		expect(rate.ok && rate.latestFor).toBeUndefined();
		expect(rate.ok && rate.factor).toBeCloseTo(full.fx.GBP!.values.at(-1)!, 9);
		// A conversion that needs the year's prices uses the latest for both.
		const r = run(side('GBP', 1990), side('USD', last), 'itc', c);
		const now = run(side('GBP', 1990), side('USD'), 'itc', c);
		expect(now.ok).toBe(true);
		expect(r).toEqual({ ...now, latestFor: last });
	});

	it('fills in no product’s price, and no year of a coverage line', () => {
		const bread = run(side('USD', 2024), side('USD', ended), 'bread');
		expect(!bread.ok && bread.reason).toBe('no-quantity-price');
		for (const series of ['fx', 'prices'] as const)
			expect(seriesResult(series, byId.get('GBP')!, ended, ctx).ok).toBe(false);
	});

	it('compares households by the latest factors', () => {
		const r = run(side('GBP', ended, 'GB'), side('INR', ended, 'IN'), 'household');
		const now = run(side('GBP', undefined, 'GB'), side('INR', undefined, 'IN'), 'household');
		expect(now.ok).toBe(true);
		expect(r).toEqual({ ...now, latestFor: ended });
	});
});
