import { expect, it } from 'vitest';
import { leading } from './leading.js';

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
