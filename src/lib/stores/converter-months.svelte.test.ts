/** Months of high inflation (F11), on the built datasets. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { CurrencyIndex } from '#lib/data/catalog.js';
import type { Catalog, History, Monthly } from '#lib/domain/types.js';
import { snapshot } from '#lib/test/fixtures.js';
import { ConverterState } from './converter.svelte.js';
import { AppSession, MONTHLY_ERROR } from './session.svelte.js';

const read = <T>(p: string) =>
	JSON.parse(readFileSync(resolve('static/data/core', p), 'utf8')) as T;
const index = new CurrencyIndex(read<Catalog>('catalog.json').currencies);
const history = read<History>('history.json');
const monthly = read<Monthly>('monthly.json');
const flush = () => new Promise((r) => setTimeout(r, 0));

const make = (link: string, loaded = true) => {
	const s = new ConverterState(index, snapshot, 'en-US');
	s.applyLink(new URLSearchParams(link));
	if (loaded) {
		s.history = history;
		s.monthly = monthly;
	}
	return s;
};

describe('months on offer', () => {
	it('only in years of high inflation, and only those with data', () => {
		const s = make('from=ARS&fromYear=1989&to=USD');
		expect(s.past!.monthsOn('from')).toHaveLength(12);
		expect(s.past!.episode('from')).toMatchObject({ economy: 'AR', stableYear: 1974 });
		expect(s.past!.monthsOn('to')).toEqual([]);
		s.setYear('from', 2010);
		expect(s.past!.monthsOn('from')).toEqual([]);
		// The German index starts in February 1920; January has a rate only.
		const de = make('from=X-DEP&fromYear=1920&to=USD&method=supported');
		expect(de.past!.monthsOn('from')).toHaveLength(12);
		expect(de.past!.monthTiers('from')!.every((t) => t)).toBe(true);
	});

	it('follow the currency’s country, not its neighbour’s', () => {
		// Marks of 1990 were steady, whatever happened to the currencies that later joined the euro.
		const s = make('from=DEM&fromYear=1990&to=USD');
		expect(s.past!.needsMonthly).toBe(false);
	});

	it('are all that some years have', () => {
		for (const [link, only, not] of [
			['from=USD&to=ZWG&toYear=2008', [2008], [2007, 2009, 2018]],
			['from=USD&to=HUF&toYear=1945', [1945], [1944]],
			// The tolar came in October 1991.
			['from=USD&to=SIT&toYear=1991', [1991], [1990]],
			['from=USD&to=DEM&toYear=1990', [], [1922]]
		] as const) {
			const s = make(link);
			for (const y of only) {
				expect(s.past!.tiersByYear('to', y, y, { otherYear: undefined })).toEqual([null]);
				expect(s.past!.monthsOnly('to', y)).toBe(true);
				expect(s.past!.monthTiers('to')!.some((t) => t)).toBe(true);
			}
			for (const y of not)
				expect(
					s.past!.tiersByYear('to', y, y, { otherYear: undefined })[0] === null &&
						s.past!.monthsOnly('to', y)
				).toBe(false);
		}
		// Two such years: either side's months can be chosen first.
		const both = make('from=HUF&fromYear=1945&to=ZWG&toYear=2008');
		expect(both.past!.monthTiers('to')![2]).toBe('D');
	});

	it('count while they are on offer, and are forgotten with the year', () => {
		const s = make('from=ARS&fromYear=1989-07&to=USD');
		expect(s.pin('from')).toEqual({ year: 1989, month: 7 });
		const july = s.result;
		s.setMonth('from', undefined);
		expect(s.pin('from')).toEqual({ year: 1989 });
		expect(july.ok && s.result.ok && july.factor !== s.result.factor).toBe(true);
		s.setMonth('from', 7);
		s.setCurrency('from', 'CHF');
		expect(s.pin('from')).toEqual({ year: 1989 });
	});

	it('use the unit of the month in a year with two', () => {
		const s = make('from=BRL&fromYear=1994-06&to=USD&toYear=1994&amount=2750');
		const before = s.result;
		expect(before.ok && before.steps[0]).toMatchObject({ operation: 'redenominate' });
		s.setMonth('from', 7);
		const after = s.result;
		expect(after.ok && after.steps.some((x) => x.operation === 'redenominate')).toBe(false);
	});

	it('travel in links, and swap with their side', () => {
		const s = make('from=ARS&fromYear=1989-07&to=USD&amount=5');
		expect(s.toSearchParams().get('fromYear')).toBe('1989-07');
		s.swap();
		expect(s.pin('to')).toEqual({ year: 1989, month: 7 });
		expect(s.pin('from')).toBeUndefined();
		expect(s.toSearchParams().get('toYear')).toBe('1989-07');
	});

	it('offer the other hyperinflations’ months where a year has no figure at all', () => {
		const s = make('from=X-HUP&fromYear=1945&to=USD');
		expect(s.result.ok).toBe(false);
		s.setMonth('from', 12);
		expect(s.result).toMatchObject({ ok: true, tier: 'D' });
	});
});

describe('days on offer', () => {
	it('only where the dollar was quoted', () => {
		const s = make('from=X-DEP&fromYear=1923-11&to=USD');
		// Sundays.
		for (const d of [4, 11, 18, 25]) expect(s.past!.daysOn('from')).not.toContain(d);
		expect(s.past!.dayTiers('from')).toHaveLength(30);
		expect(s.past!.dayTiers('from')![3]).toBeNull();
		expect(s.past!.dayTiers('from')![14]).toBe('C');
		s.setMonth('from', 12);
		expect(s.past!.dayTiers('from')).toBeUndefined();
		expect(make('from=ARS&fromYear=1989-07&to=USD').past!.dayTiers('from')).toBeUndefined();
	});

	it('count, travel in links, swap, and are forgotten with the month', () => {
		const s = make('from=X-DEP&fromYear=1923-11-15&to=USD&amount=2520000000000');
		expect(s.pin('from')).toEqual({ year: 1923, month: 11, day: 15 });
		expect(s.toSearchParams().get('fromYear')).toBe('1923-11-15');
		const day = s.result;
		s.setDay('from', 1);
		expect(day.ok && s.result.ok && s.result.factor / day.factor).toBeGreaterThan(15);
		s.swap();
		expect(s.pin('to')).toEqual({ year: 1923, month: 11, day: 1 });
		s.setMonth('to', 10);
		expect(s.pin('to')).toEqual({ year: 1923, month: 10 });
		s.setDay('to', 2);
		s.setYear('to', 1922);
		expect(s.pin('to')).toEqual({ year: 1922 });
	});
});

describe('loading the months', () => {
	const session = async (link: string, loadMonthly: () => Promise<Monthly>) => {
		const s = new AppSession(index, snapshot, {
			hasTemporal: () => false,
			loadHistory: () => Promise.resolve(history),
			loadMonthly
		});
		await s.start(new URLSearchParams(link), 'en-US');
		const settle = async () => {
			for (let i = 0; i < 3; i++) {
				s.syncHistory();
				s.syncMonthly();
				s.checkLinkMonths();
				await flush();
			}
		};
		await settle();
		return { s, settle };
	};

	it('happens only for a year that has them', async () => {
		const load = vi.fn(() => Promise.resolve(monthly));
		const { s, settle } = await session('from=ARS&fromYear=2010&to=USD', load);
		expect(load).not.toHaveBeenCalled();
		s.conv.setYear('from', 1989);
		await settle();
		expect(load).toHaveBeenCalledTimes(1);
		expect(s.conv.monthly).toBe(monthly);
	});

	it('reports a failure, and clears it on a retry', async () => {
		const load = vi
			.fn<() => Promise<Monthly>>()
			.mockRejectedValueOnce(new Error('offline'))
			.mockResolvedValueOnce(monthly);
		const { s, settle } = await session('from=ARS&fromYear=1989-07&to=USD', load);
		expect(s.monthlyError).toBe(MONTHLY_ERROR);
		s.retryHistory();
		await settle();
		expect(s.monthlyError).toBeUndefined();
		expect(s.conv.result.ok).toBe(true);
	});

	it('says when a link’s month isn’t on offer', async () => {
		const { s } = await session('from=ARS&fromYear=1974-05&to=USD', () => Promise.resolve(monthly));
		expect(s.linkProblems.map((p) => p.kind)).toEqual(['no-month']);
		expect(s.conv.pin('from')).toEqual({ year: 1974 });
	});

	it('says when a link’s day has no rate', async () => {
		const { s } = await session('from=X-DEP&fromYear=1923-11-18&to=USD', () =>
			Promise.resolve(monthly)
		);
		expect(s.linkProblems.map((p) => p.kind)).toEqual(['no-day']);
		expect(s.conv.pin('from')).toEqual({ year: 1923, month: 11 });
	});
});

describe('a month with a rate but no prices', () => {
	const amountOf = (s: ConverterState) => {
		if (!s.result.ok) throw new Error(s.result.reason);
		return s.result.amount;
	};

	it('is used, by selling the money in that month', () => {
		for (const method of ['accurate', 'supported']) {
			for (const [link, perDollar] of [
				// Estonia's rates of 1919 (R-014).
				['from=X-EEM&fromYear=1919-12&to=USD&toYear=1919', 97.054],
				['from=X-EEM&fromYear=1919-01&to=USD&toYear=1919', 12.59]
			] as const) {
				const s = make(`${link}&amount=1000&method=${method}`);
				expect(amountOf(s), link).toBeCloseTo(1000 / perDollar, 1);
				expect(s.effectiveMethod).toBe('cti');
			}
			// Months whose year has prices, but only yearly ones: Austria and Hungary, 1919–20.
			for (const id of ['X-ATK', 'X-HUK']) {
				const at = (when: string) =>
					amountOf(make(`from=${id}&fromYear=${when}&to=USD&toYear=1919&method=${method}`));
				expect(at('1919-03') / at('1919-12'), id).toBeGreaterThan(2);
				expect(at('1919-12') / at('1919'), id).toBeLessThan(0.8);
			}
		}
	});

	it('is used as the target too, and changes nothing where prices are known by the month', () => {
		const to = make('from=USD&fromYear=1919&to=X-EEM&toYear=1919-12&amount=1');
		expect(amountOf(to)).toBeCloseTo(97.05, 1);
		expect(to.effectiveMethod).toBe('itc');
		const ar = make('from=ARS&fromYear=1989-07&to=USD&toYear=1990');
		expect(ar.effectiveMethod).toBe('itc');
	});
});
