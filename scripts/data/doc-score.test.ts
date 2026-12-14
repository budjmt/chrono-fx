import { describe, expect, it } from 'vitest';
import { baseName } from './doc-score.js';

describe('baseName', () => {
	it('drops CLDR’s years and the app’s own qualifiers, to find the name in an article', () => {
		expect(baseName('Angolan Kwanza (1977–1991)')).toBe('angolan kwanza');
		expect(baseName('Uruguayan peso (to 1975)')).toBe('uruguayan peso');
		expect(baseName('Silver (troy ounce)')).toBe('silver');
		expect(baseName('Royal Lao kip')).toBe('royal lao kip');
	});
});
