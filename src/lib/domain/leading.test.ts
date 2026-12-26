import { describe, expect, it } from 'vitest';
import { leading, shownIn, type User } from './leading.js';

it('puts the currency most a place’s own first', () => {
	const user = (id: string, validFrom: number, approximate = false) => ({
		currency: { id, validFrom },
		approximate
	});
	const places: Record<string, number> = {
		GBP: 30,
		'X-NYC': 1,
		'X-VAC': 1,
		'X-VAT': 1,
		'X-XOP': 1
	};
	const first = (...list: ReturnType<typeof user>[]) =>
		leading(list, (c) => places[c.id]!).map((u) => u.currency.id);
	expect(first(user('GBP', 1209), user('X-NYC', 1672))).toEqual(['X-NYC', 'GBP']);
	expect(first(user('X-VAC', 1645), user('X-VAT', 1619))).toEqual(['X-VAT', 'X-VAC']);
	expect(first(user('X-XOP', 1940, true), user('GBP', 1209))).toEqual(['GBP', 'X-XOP']);
});

describe('shownIn', () => {
	const user = (id: string, approximate: boolean): User => ({ currency: { id }, approximate });
	const ids = (ref: string, users: User[], year: number) => {
		const { shown, approximate } = shownIn(ref, users, year, () => 1);
		return [shown.map((u) => u.currency.id).join(' '), approximate];
	};

	it('has one colour, hatched, where only the wider borders are known', () => {
		expect(ids('t:CN', [user('X-CNF', true), user('X-CNN', true)], 1942)).toEqual(['X-CNF', true]);
	});

	it('shows both currencies of a contested place, and not as unknown', () => {
		expect(ids('r:UA-23', [user('UAH', true), user('RUB', true)], 2024)).toEqual([
			'RUB UAH',
			false
		]);
	});

	it('hatches a contested place too when only one of its currencies is looked at', () => {
		expect(ids('r:UA-23', [user('UAH', true)], 2024)).toEqual(['UAH', true]);
	});

	it('has one colour to a place up to 1885', () => {
		const users = [user('AAA', false), user('BBB', false)];
		expect(ids('h:Somewhere', users, 1885)).toEqual(['AAA', false]);
		expect(ids('h:Somewhere', users, 1886)).toEqual(['AAA BBB', false]);
	});
});
