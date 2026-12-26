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
	const ids = (ref: string, users: User[]) => {
		const { shown, approximate } = shownIn(ref, users, () => 1);
		return [shown.map((u) => u.currency.id).join(' '), approximate];
	};

	it('has every colour, dotted, where only the wider borders are known', () => {
		expect(ids('t:CN', [user('X-CNF', true), user('X-CNN', true)])).toEqual(['X-CNF X-CNN', true]);
	});

	it('shows both currencies of a contested place, and not as unknown', () => {
		expect(ids('r:UA-23', [user('UAH', true), user('RUB', true)])).toEqual(['RUB UAH', false]);
	});

	it('dots a contested place too when only one of its currencies is looked at', () => {
		expect(ids('r:UA-23', [user('UAH', true)])).toEqual(['UAH', true]);
	});

	it('has three colours to a place at most, what is used all over it first', () => {
		const users = [user('AAA', true), user('BBB', false), user('CCC', false), user('DDD', false)];
		expect(ids('h:Somewhere', users)).toEqual(['BBB CCC DDD', false]);
	});
});
