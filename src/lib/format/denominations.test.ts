import { describe, expect, it } from 'vitest';
import { denominationHeading } from './denominations.js';

describe('denominationHeading', () => {
	const items = ['5/–'];

	it('heads those of a currency in use only when not in common use', () => {
		expect(denominationHeading({ use: 'common', items })).toBeUndefined();
		expect(denominationHeading({ use: 'current', items })).toBeUndefined();
		expect(denominationHeading({ use: 'rare', items })).toBe('Rarely used');
		expect(denominationHeading({ use: 'past', note: 'Demonetised', items })).toBe('Demonetised');
	});

	it('never leaves those of an ended currency as if in use (R-133)', () => {
		const heading = (g: object) => denominationHeading({ use: 'current', items, ...g }, true);
		expect(heading({ years: '1959–1970' })).toBe('Used 1959–1970');
		expect(heading({})).toBe('Formerly used');
		expect(heading({ use: 'common' })).toBe('Formerly used');
		expect(heading({ use: 'rare', years: '1913–1966' })).toBe('Rarely used, 1913–1966');
		expect(heading({ use: 'rare' })).toBe('Formerly used, but rarely');
		expect(heading({ note: 'First dollar', years: '1980–2006' })).toBe('First dollar, 1980–2006');
	});
});
