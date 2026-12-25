import { describe, expect, it } from 'vitest';
import type { Year } from '../../src/lib/domain/types.js';
import { auditPlace, BASES, basisOf, REASONS, type HouseholdInputs } from './household.js';
import { checkHousehold } from './validate-household.js';
import { loadDataFiles } from './validate.js';

/** One place, "XA", 2009–2022: money AAA, 1.5 to the dollar, prices level, factor 1. */
function inputs(over: {
	factor?: (y: Year) => number | undefined;
	note?: (y: Year) => string;
	money?: (y: Year) => string | undefined;
	units?: Record<string, { id: string; ratio: number }[]>;
	/** The World Bank's own rate. */
	wb?: (y: Year) => number | undefined;
	rate?: (id: string, y: Year) => number | undefined;
	gdp?: (y: Year) => number;
	prices?: (place: string, y: Year) => number | undefined;
}): HouseholdInputs {
	const note =
		over.note ??
		((y: Year) =>
			[2011, 2017, 2021].includes(y)
				? 'ICP benchmark PPP'
				: y > 2011 && y < 2021
					? 'ICP time series PPP estimate'
					: '');
	const factor = over.factor ?? (() => 1);
	const wb = over.wb ?? (() => 1.5);
	const series = (f: (y: Year) => number | undefined) =>
		new Map(
			Array.from({ length: 14 }, (_, i) => 2009 + i).flatMap((y) => {
				const value = f(y);
				return value === undefined ? [] : [[`XA:${y}`, { value, footnote: note(y) }] as const];
			})
		);
	return {
		factor: series(factor),
		gdpFactor: series(over.gdp ?? factor),
		spendingLocal: series((y) => (wb(y) === undefined ? undefined : 1000 * wb(y)!)),
		spendingUsd: series((y) => (wb(y) === undefined ? undefined : 1000)),
		spendingPpp: series((y) =>
			wb(y) === undefined || !factor(y) ? undefined : (1000 * wb(y)!) / factor(y)!
		),
		gdpLocal: new Map(),
		gdpUsd: new Map(),
		places: [],
		moneyIn: (_, y) => (over.money ?? (() => 'AAA'))(y),
		unitsOf: (id) => over.units?.[id] ?? [{ id, ratio: 1 }],
		rate: over.rate ?? (() => 1.5),
		prices: over.prices ?? (() => 100),
		priceBreak: () => false
	};
}
const audit = (over: Parameters<typeof inputs>[0]) => auditPlace(inputs(over), 'XA', 2009, 2022);

describe('auditPlace', () => {
	it('rates a round B, and years carried from it C', () => {
		const { kept, excluded } = audit({});
		expect(excluded).toEqual([]);
		const tier = (y: Year) => kept.find((r) => r.year === y)?.tier;
		expect([tier(2010), tier(2011), tier(2014), tier(2017), tier(2021), tier(2022)]).toEqual([
			'C',
			'B',
			'C',
			'B',
			'B',
			'C'
		]);
	});

	it('turns a series restated in a later money back into that of the time', () => {
		// Old money 1,000 to the new until 2014, and the World Bank gives all of it in the new.
		const { kept } = audit({
			money: (y) => (y < 2015 ? 'OLD' : 'NEW'),
			units: {
				OLD: [
					{ id: 'OLD', ratio: 1 },
					{ id: 'NEW', ratio: 1000 }
				]
			},
			rate: (id) => (id === 'OLD' ? 1500 : 1.5)
		});
		expect(kept.find((r) => r.year === 2014)).toMatchObject({ value: 1000, restated: 'NEW' });
		expect(kept.find((r) => r.year === 2015)!.value).toBe(1);
		expect(kept.find((r) => r.year === 2015)!.restated).toBeUndefined();
	});

	it('leaves out figures in dollars, and in a unit that matches nothing', () => {
		expect(audit({ wb: () => 1, rate: () => 60 }).excluded[0]!.reason).toBe('dollars');
		expect(audit({ wb: () => 40 }).excluded[0]!.reason).toBe('unit');
		expect(audit({ wb: () => undefined }).excluded[0]!.reason).toBe('unchecked');
		expect(audit({ money: () => undefined }).excluded[0]!.reason).toBe('money');
	});

	it('knows the money where ours is the market’s rate and the World Bank’s the official one', () => {
		const x = inputs({ rate: () => 6 });
		expect(auditPlace(x, 'XA', 2009, 2022).excluded[0]!.reason).toBe('unit');
		expect(auditPlace({ ...x, isMarket: () => true }, 'XA', 2009, 2022).excluded).toEqual([]);
		const far = { ...inputs({ rate: () => 60 }), isMarket: () => true };
		expect(auditPlace(far, 'XA', 2009, 2022).excluded[0]!.reason).toBe('unit');
	});

	it('won’t choose between two units it can’t tell apart', () => {
		const units = {
			AAA: [
				{ id: 'AAA', ratio: 1 },
				{ id: 'BBB', ratio: 1.05 }
			]
		};
		expect(audit({ units }).kept).toEqual([]);
	});

	it('leaves out impossible price levels and factors far from GDP’s', () => {
		expect(audit({ factor: () => 0.1 }).excluded[0]!.reason).toBe('level');
		expect(audit({ gdp: () => 0.2 }).excluded[0]!.reason).toBe('gdp');
	});

	it('leaves out the years that rest on a jump, not the rounds', () => {
		// Before the first round: everything carried back over it.
		const early = audit({ factor: (y) => (y < 2010 ? 0.6 : 1) });
		expect(early.excluded).toEqual([{ year: 2009, reason: 'jump' }]);
		// Between rounds: the years between them.
		const between = audit({ factor: (y) => (y < 2020 ? 1 : 1.5) });
		expect(between.excluded.map((e) => e.year)).toEqual([2018, 2019, 2020]);
		expect(between.kept.some((r) => r.year === 2021)).toBe(true);
		// After the last: on to the end.
		expect(audit({ factor: (y) => (y < 2022 ? 1 : 1.5) }).excluded.map((e) => e.year)).toEqual([
			2022
		]);
	});

	it('rates a year in which prices more than doubled D', () => {
		const p = (place: string, y: Year) => (place === 'US' ? undefined : y < 2011 ? 100 : 250);
		expect(audit({ prices: p }).kept.find((r) => r.year === 2011)!.tier).toBe('D');
	});
});

describe('basisOf', () => {
	const of = (note: string, year: Year, anchors = [2011, 2017, 2021]) =>
		basisOf('XA', note, year, anchors);
	it('reads the World Bank’s footnotes', () => {
		expect(of('ICP benchmark PPP (currency unit adjusted for WDI data)', 2017)).toBe('benchmark');
		expect(of('Eurostat-OECD annual PPP', 2021)).toBe('annual');
		expect(of('Eurostat-OECD annual PPP', 2019)).toBe('yearly');
		expect(of('Interpolated PPP from imputed or extrapolated values', 2018)).toBe('imputed');
		expect(of('Imputed PPP based on a regression model', 2021)).toBe('imputed');
		expect(of('PPP is based on experimental ICP participation.', 2017)).toBe('between');
		expect(of('', 2025)).toBe('extrapolated');
		expect(of('', 2000)).toBe('far');
		expect(of('', 2021, [])).toBe('unstated');
		expect(basisOf('RO', '', 2021, [])).toBe('unnoted');
	});
});

describe('committed household factors', () => {
	const { household: h, history, catalog } = loadDataFiles();

	it('pass every invariant', () => {
		expect(checkHousehold(h!, history, catalog)).toEqual([]);
	});

	it('name their release and cover most economies', () => {
		expect(h!.release).toBe('2026-12-16');
		expect([h!.first, h!.last]).toEqual([1990, 2025]);
		expect(Object.keys(h!.places).length).toBeGreaterThan(200);
		expect(h!.bases).toEqual(Object.values(BASES));
		expect(h!.reasons).toEqual(Object.values(REASONS));
	});

	it('never quote West Bank and Gaza or Liberia, given in US dollars', () => {
		expect(h!.places['PS']).toBeUndefined();
		expect(h!.places['LR']).toBeUndefined();
	});
});
