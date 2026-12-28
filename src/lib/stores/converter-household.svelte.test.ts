/** Household purchasing power (R-063) in the converter's state, on the built datasets. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { DIGITAL_ASSETS } from '#lib/data/assets.js';
import { CurrencyIndex } from '#lib/data/catalog.js';
import { kitOf, type Household, type HouseholdKit } from '#lib/domain/household.js';
import type { Catalog, History } from '#lib/domain/types.js';
import { snapshot } from '#lib/test/fixtures.js';
import { ConverterState } from './converter.svelte.js';
import { AppSession, HOUSEHOLD_ERROR } from './session.svelte.js';

const read = <T>(p: string) =>
	JSON.parse(readFileSync(resolve('static/data/core', p), 'utf8')) as T;
const index = new CurrencyIndex([...read<Catalog>('catalog.json').currencies, ...DIGITAL_ASSETS]);
const history = read<History>('history.json');
const household = kitOf(read<Household>('household.json'));

const make = (link: string) => {
	const s = new ConverterState(index, snapshot, 'en-US');
	s.applyLink(new URLSearchParams(link));
	s.history = history;
	s.household = household;
	return s;
};
const YEARS = 'fromYear=2021&toYear=2021&amount=100';

describe('household purchasing power', () => {
	it('is only ever chosen, and changes nothing until it is', () => {
		const s = make(`from=USD&to=INR&${YEARS}`);
		const before = s.result;
		expect(s.effectiveMethod).toBe('itc');
		expect(before.ok && before.amount).toBeCloseTo(7391.8, 1);
		s.setHousehold(true);
		s.setPlace('from', 'US');
		expect(s.result.ok && s.result.amount).toBeCloseTo(1946.895, 3);
		// The usual conversion, still to be seen beside it.
		expect(s.usual?.ok && s.usual.amount).toBeCloseTo(7391.8, 1);
		expect(s.alternative).toBeUndefined();
		s.setHousehold(false);
		expect(s.result).toEqual(before);
		expect(s.toSearchParams().get('fromPlace')).toBeNull();
	});

	it('goes back to the method in use before it', () => {
		const s = make('from=USD&fromYear=1990&to=INR&method=cti');
		s.setHousehold(true);
		s.setHousehold(false);
		expect(s.method).toBe('cti');
	});

	it('takes the only place of a currency, and asks where there are several', () => {
		const s = make(`from=EUR&to=INR&${YEARS}&method=household`);
		expect(s.place('to')).toBe('IN');
		expect(s.place('from')).toBeUndefined();
		expect(s.places('from').length).toBeGreaterThan(20);
		expect(s.result).toMatchObject({ ok: false, why: 'place', side: 'from' });
	});

	it('keeps both places in a link, for one currency in two', () => {
		const s = make(`from=EUR&to=EUR&${YEARS}&method=household&fromPlace=de&toPlace=PT`);
		expect(s.display('to')).toBe('82.47');
		const link = s.toSearchParams();
		expect(Object.fromEntries(link)).toMatchObject({
			method: 'household',
			fromPlace: 'DE',
			toPlace: 'PT'
		});
		expect(make(link.toString()).result).toEqual(s.result);
		// Typed on the other side.
		s.input('to', '82.47');
		expect(s.display('from')).toBe('100.00');
	});

	it('moves the places with the sides, and drops one with its currency', () => {
		const s = make(`from=EUR&to=USD&${YEARS}&method=household&fromPlace=DE&toPlace=US`);
		s.swap();
		expect([s.place('from'), s.place('to')]).toEqual(['US', 'DE']);
		s.setCurrency('to', 'INR');
		expect([s.place('from'), s.place('to')]).toEqual(['US', 'IN']);
		s.setCurrency('from', 'EUR');
		expect(s.place('from')).toBeUndefined();
	});

	it('never sends anyone to the months of a year, which it refuses', () => {
		const link = 'from=USD&fromYear=2023&to=ARS&toYear=2023';
		expect(make(link).past!.monthsOnly('to', 2023)).toBe(true);
		const s = make(`${link}&method=household&fromPlace=US`);
		expect(s.past!.monthsOnly('to', 2023)).toBe(false);
		expect(s.result).toMatchObject({ ok: false, why: 'factor', place: 'Argentina' });
	});

	it('is dropped for a digital asset, which has no country', () => {
		const s = make(`from=USD&to=INR&${YEARS}&method=household&fromPlace=US`);
		s.setCurrency('to', 'BTC');
		expect(s.byHousehold).toBe(false);
		expect(s.method).toBe('accurate');
		expect(make('from=BTC&to=USD&method=household&toPlace=US').byHousehold).toBe(false);
	});

	it('rates a side’s years by its own place', () => {
		const s = make('from=USD&to=INR&fromYear=2021&method=household&fromPlace=US');
		expect(s.past!.tiersByYear('from', 2020, 2021)).toEqual(['C', 'C']);
		const t = make('from=EUR&to=INR&fromYear=2021&method=household');
		expect(t.past!.tiersByYear('from', 2020, 2021)).toEqual([null, null]);
		t.setPlace('from', 'DE');
		expect(t.past!.tiersByYear('from', 2020, 2021)).toEqual(['C', 'C']);
	});
});

describe('loading the factors', () => {
	const session = (load: () => Promise<HouseholdKit>) =>
		new AppSession(index, snapshot, { hasTemporal: () => false, loadHousehold: load });

	it('waits until the comparison is chosen', async () => {
		const load = vi.fn(() => Promise.resolve(household));
		const s = session(load);
		await s.start(new URLSearchParams('from=USD&to=INR'), 'en-US');
		s.syncHousehold();
		expect(load).not.toHaveBeenCalled();
		s.conv.setHousehold(true);
		s.syncHousehold();
		await vi.waitFor(() => expect(s.conv.household).toBe(household));
		s.syncHousehold();
		expect(load).toHaveBeenCalledTimes(1);
	});

	it('says when they couldn’t be loaded, and tries again when asked', async () => {
		let calls = 0;
		const s = session(() =>
			++calls === 1 ? Promise.reject(new Error('offline')) : Promise.resolve(household)
		);
		await s.start(new URLSearchParams('from=USD&to=INR&method=household'), 'en-US');
		s.syncHousehold();
		await vi.waitFor(() => expect(s.blockingError).toBe(HOUSEHOLD_ERROR));
		s.syncHousehold();
		expect(calls).toBe(1);
		s.retryHistory();
		await vi.waitFor(() => expect(s.conv.household).toBe(household));
	});

	it('forgets a link’s places when another opens', async () => {
		const s = session(() => Promise.resolve(household));
		await s.start(
			new URLSearchParams('from=EUR&to=EUR&method=household&fromPlace=DE&toPlace=PT'),
			'en-US'
		);
		s.open(new URLSearchParams('from=EUR&to=EUR&method=household'));
		expect([s.conv.fromPlace, s.conv.toPlace]).toEqual([undefined, undefined]);
	});
});
