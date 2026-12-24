/** Household purchasing power (R-063), on the committed data. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { convert, convertInverse, isOneToOne, type ConversionContext } from './convert.js';
import { kitOf, placesFor, type Household } from './household.js';
import { Lineage } from './lineage.js';
import type { Catalog, ConversionSideInput, History, RateSnapshot, Year } from './types.js';

const read = <T>(p: string) =>
	JSON.parse(readFileSync(new URL(`../../../static/data/${p}`, import.meta.url), 'utf8')) as T;
const catalog = read<Catalog>('core/catalog.json');
const history = read<History>('core/history.json');
const byId = new Map(catalog.currencies.map((c) => [c.id, c]));
const ctx: ConversionContext = {
	snapshot: read<RateSnapshot>('rates/latest.json'),
	history,
	lineage: new Lineage(history.lineage, (id) => byId.get(id)),
	household: kitOf(read<Household>('core/household.json'))
};

const side = (currency: string, place?: string, year?: Year): ConversionSideInput => ({
	currency,
	...(year === undefined ? {} : { pin: { year } }),
	...(place ? { place } : {})
});
const run = (amount: number, from: ConversionSideInput, to: ConversionSideInput) =>
	convert({ amount, from, to, method: 'household' }, ctx);
const ok = (r: ReturnType<typeof run>) => {
	if (!r.ok) throw new Error(JSON.stringify(r));
	return r;
};
const why = (r: ReturnType<typeof run>) =>
	r.ok ? 'ok' : r.reason === 'no-household' ? r.why : r.reason;

describe('household purchasing power in 2021, the reviewed figures', () => {
	it.each([
		['GBP', 'GB', 73.5537],
		['INR', 'IN', 1946.895027],
		['JPY', 'JP', 10944.4421],
		['EUR', 'DE', 74.2662],
		['EUR', 'PT', 61.248]
	])('US$100 is %s in %s', (currency, place, amount) => {
		const r = ok(run(100, side('USD', 'US', 2021), side(currency, place, 2021)));
		expect(r.amount).toBeCloseTo(amount, 4);
		expect(r.tier).toBe('B');
		expect(r.steps.map((s) => s.operation)).toEqual(['household']);
	});

	it('€100 in Germany is €82.47 in Portugal, and back', () => {
		const there = ok(run(100, side('EUR', 'DE', 2021), side('EUR', 'PT', 2021)));
		expect(there.amount).toBeCloseTo(82.47, 2);
		const back = ok(run(there.amount, side('EUR', 'PT', 2021), side('EUR', 'DE', 2021)));
		expect(back.amount).toBeCloseTo(100, 9);
		const inverse = convertInverse(
			there.amount,
			{ from: side('EUR', 'DE', 2021), to: side('EUR', 'PT', 2021), method: 'household' },
			ctx
		);
		expect(ok(inverse).amount).toBeCloseTo(100, 9);
		expect(isOneToOne(there)).toBe(false);
	});

	it('goes through a third place to the same answer', () => {
		const direct = ok(run(100, side('GBP', 'GB', 2021), side('INR', 'IN', 2021)));
		const yen = ok(run(100, side('GBP', 'GB', 2021), side('JPY', 'JP', 2021)));
		const via = ok(run(yen.amount, side('JPY', 'JP', 2021), side('INR', 'IN', 2021)));
		expect(via.amount).toBeCloseTo(direct.amount, 6);
	});

	it('is the same amount in the same place', () => {
		const r = ok(run(100, side('EUR', 'DE', 2021), side('EUR', 'DE', 2021)));
		expect(r.amount).toBe(100);
		expect(isOneToOne(r)).toBe(true);
	});

	it('leaves the usual conversion alone', () => {
		const usual = (to: string) =>
			convert(
				{
					amount: 100,
					from: side('USD', 'US', 2021),
					to: side(to, undefined, 2021),
					method: 'itc'
				},
				ctx
			);
		expect(usual('INR')).toMatchObject({ ok: true, tier: 'A' });
		expect(ok(usual('INR')).amount).toBeCloseTo(7391.8, 1);
		expect(ok(usual('EUR')).amount).toBeCloseTo(84.55, 2);
	});
});

describe('what it won’t do', () => {
	it('asks for a place rather than guess one', () => {
		const r = run(100, side('EUR', undefined, 2021), side('EUR', 'PT', 2021));
		expect(r).toMatchObject({ ok: false, why: 'place', side: 'from', currency: 'EUR' });
		expect(run(100, side('USD', 'US', 2021), side('XOF', undefined, 2021))).toMatchObject({
			why: 'place',
			side: 'to'
		});
		expect(why(run(1, side('USD', 'QQ', 2021), side('INR', 'IN', 2021)))).toBe('unknown-place');
	});

	it('stands nothing in for a missing factor', () => {
		// Argentina's end in 2021; Lebanon's before 2021 rest on a jump; none before 1990.
		const at = (currency: string, place: string, year: Year) =>
			run(100, side('USD', 'US', year), side(currency, place, year));
		expect(at('ARS', 'AR', 2023)).toMatchObject({
			why: 'factor',
			place: 'Argentina',
			year: 2023,
			detail: 'the World Bank’s figures for it end in 2021'
		});
		expect(at('LBP', 'LB', 2019)).toMatchObject({ why: 'factor' });
		expect(at('INR', 'IN', 1985)).toMatchObject({
			detail: 'the World Bank’s figures begin in 1990'
		});
		expect(why(run(100, side('USD', 'US'), side('ARS', 'AR')))).toBe('factor');
		expect(why(run(100, side('USD', 'US', 2021), side('TWD', undefined, 2021)))).toBe('no-place');
	});

	it('is for whole years', () => {
		const month = { currency: 'USD', place: 'US', pin: { year: 2021, month: 5 as const } };
		expect(why(run(1, month, side('INR', 'IN', 2021)))).toBe('month');
	});

	it('refuses money a place didn’t use that year', () => {
		expect(run(1, side('EUR', 'HR', 2021), side('USD', 'US', 2021))).toMatchObject({
			why: 'money',
			place: 'Croatia',
			used: 'HRK'
		});
		expect(why(run(1, side('EUR', 'IN', 2021), side('USD', 'US', 2021)))).toBe('money');
		expect(why(run(1, side('FRF', 'DE', 1995), side('USD', 'US', 1995)))).toBe('money');
	});
});

describe('units of the time', () => {
	it('keeps the lira of 2004 a million to the lira of 2005', () => {
		const lira = ok(run(1, side('USD', 'US', 2004), side('TRL', 'TR', 2004)));
		expect(lira.amount).toBeGreaterThan(500_000);
		expect(lira.amount).toBeLessThan(1_425_540);
		const next = ok(run(1, side('USD', 'US', 2005), side('TRY', 'TR', 2005)));
		expect(next.amount).toBeGreaterThan(0.5);
		expect(next.amount).toBeLessThan(1.4);
	});

	it('gives marks and euros of 1995 at the fixed ratio', () => {
		const dem = ok(run(100, side('USD', 'US', 1995), side('DEM', 'DE', 1995)));
		const eur = ok(run(100, side('USD', 'US', 1995), side('EUR', 'DE', 1995)));
		expect(dem.amount / eur.amount).toBeCloseTo(1.95583, 6);
	});

	it('takes today’s euro in Bulgaria, whose latest factor is in leva', () => {
		const r = ok(run(100, side('EUR', 'DE'), side('EUR', 'BG')));
		// 0.4146 against 0.7189 in the release's own euros.
		expect(r.amount).toBeCloseTo(57.68, 1);
		expect(r.steps.map((s) => s.operation)).toEqual(['household', 'redenominate']);
	});
});

describe('different years', () => {
	const there = ok(run(100, side('USD', 'US', 1950), side('INR', 'IN', 2021)));

	it('carries the earlier amount to the later year with its own place’s prices', () => {
		expect(there.steps.map((s) => s.operation)).toEqual(['inflate', 'household']);
		const [inflate] = there.steps;
		expect(inflate).toMatchObject({ economy: 'US', fromYear: 1950, toYear: 2021 });
		expect(there.steps.at(-1)).toMatchObject({ year: 2021, acrossYears: true });
		expect(['A', 'B']).not.toContain(there.tier);
	});

	it('gives the amount back in reverse', () => {
		const back = ok(run(there.amount, side('INR', 'IN', 2021), side('USD', 'US', 1950)));
		expect(back.amount).toBeCloseTo(100, 9);
		expect(back.steps.map((s) => s.operation)).toEqual(['household', 'inflate']);
	});

	it('follows a member of the euro by its own prices, not the area’s', () => {
		const r = ok(run(100, side('DEM', 'DE', 1985), side('EUR', 'PT', 2021)));
		expect(r.steps[0]).toMatchObject({ operation: 'inflate', economy: 'DE' });
		expect(r.steps.map((s) => s.operation)).toEqual(['inflate', 'redenominate', 'household']);
	});

	it('refuses a place with no price index of its own', () => {
		// Senegal is priced with Côte d'Ivoire's elsewhere; not here.
		expect(run(1, side('XOF', 'SN', 2011), side('USD', 'US', 2021))).toMatchObject({
			why: 'path',
			detail: 'prices'
		});
		expect(ok(run(1, side('XOF', 'SN', 2021), side('USD', 'US', 2021))).tier).toBe('B');
	});
});

describe('now', () => {
	it('is the latest year with factors, and says so', () => {
		const r = ok(run(100, side('USD', 'US'), side('INR', 'IN')));
		expect(r.steps[0]).toMatchObject({ year: 2025, latest: true });
		expect(r.amount).toBeCloseTo(1983.89, 1);
		expect(r.tier).toBe('C');
	});
});

describe('placesFor', () => {
	const names = (currency: string, year: Year) =>
		placesFor(ctx, side(currency), { year }).map((p) => p.code);
	it('offers the places that used the money that year', () => {
		expect(names('INR', 2021)).toEqual(['IN']);
		expect(names('EUR', 2021)).toEqual(expect.arrayContaining(['DE', 'PT', 'ME', 'XK']));
		expect(names('EUR', 2021)).not.toContain('HR');
		expect(names('EUR', 2023)).toContain('HR');
		expect(names('USD', 2021)).toEqual(expect.arrayContaining(['US', 'EC', 'SV', 'PR']));
		expect(names('TWD', 2021)).toEqual([]);
	});
});
