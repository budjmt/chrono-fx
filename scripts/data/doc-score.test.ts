import { describe, expect, it } from 'vitest';
import { baseName, yearInText } from './doc-score.js';

describe('baseName', () => {
	it('drops CLDR’s years and the app’s own qualifiers, to find the name in an article', () => {
		expect(baseName('Angolan Kwanza (1977–1991)')).toBe('angolan kwanza');
		expect(baseName('Uruguayan peso (to 1975)')).toBe('uruguayan peso');
		expect(baseName('Silver (troy ounce)')).toBe('silver');
		expect(baseName('Royal Lao kip')).toBe('royal lao kip');
	});
});

describe('yearInText', () => {
	it('finds a year of the common era by its digits', () => {
		expect(yearInText(1812, 'issued from 1812 to 1819')).toBe(true);
		expect(yearInText(1813, 'issued from 1812 to 1819')).toBe(false);
	});
	it('finds a year before the common era written with BCE or BC (astronomical 0 is 1 BCE)', () => {
		expect(yearInText(-210, 'introduced in 211 bce')).toBe(true);
		expect(yearInText(-210, 'introduced in 211 b.c.')).toBe(true);
		expect(yearInText(-210, 'introduced in 211bc')).toBe(true);
		expect(yearInText(0, 'from 1 bce')).toBe(true);
		expect(yearInText(-210, 'in 1211 bce')).toBe(false);
		expect(yearInText(-210, 'in 211 ce')).toBe(false);
	});
});
