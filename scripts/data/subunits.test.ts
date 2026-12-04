import { describe, expect, it } from 'vitest';
import { infoboxSubunits, ratioOf } from './subunits.js';

describe('infoboxSubunits', () => {
	it('reads ratios however they are written', () => {
		expect(ratioOf('{{frac|1|100}}')).toBe(100);
		expect(ratioOf('{{Fraction|100}}')).toBe(100);
		expect(ratioOf('{{frac|1|1,000}}')).toBe(1000);
		expect(ratioOf('<sup>1</sup>⁄<sub>20</sub>')).toBe(20);
		expect(ratioOf('{{frac|5|100}}')).toBe(20);
		expect(ratioOf('{{ndash}}')).toBeUndefined();
	});

	it('reads names, plurals, symbols and disuse', () => {
		expect(
			infoboxSubunits({
				subunit_ratio_1: '{{frac|1|20}}',
				subunit_name_1: '[[shilling]] ({{lang|af|sjieling}})',
				symbol_subunit_1: 's or /–',
				subunit_ratio_2: '{{frac|1|240}}',
				subunit_name_2: '[[penny]]',
				symbol_subunit_2: 'd'
			})
		).toEqual([
			{ name: 'shilling', per: 20, plural: 'shillings', symbol: 's' },
			{ name: 'penny', per: 240, plural: 'pence', symbol: 'd' }
		]);
		expect(
			infoboxSubunits({
				subunit_ratio_1: '{{frac|1|100}}',
				subunit_name_1: '[[céntimo]] (¢)',
				subunit_inline_note_1: 'because of [[inflation]], céntimos are no longer in use.'
			})
		).toEqual([{ name: 'céntimo', per: 100, plural: 'céntimos', symbol: '¢', use: 'past' }]);
		// English says 1000 fils.
		expect(
			infoboxSubunits({
				subunit_ratio_1: '{{frac|1|1000}}',
				subunit_name_1: '[[Fils (currency)|fils]]',
				plural_subunit_1: 'fulūs (Arabic)'
			})
		).toEqual([{ name: 'fils', per: 1000 }]);
	});

	it('leaves what it can’t read alone', () => {
		expect(infoboxSubunits({ subunit_name_1: 'sen (no longer in use)' })).toBeUndefined();
		expect(
			infoboxSubunits({
				subunit_ratio_1: '{{frac|1|100}}',
				subunit_name_1: '{{native name|cs|haléř}}<br/>{{native name|sk|halier}}'
			})
		).toBeUndefined();
	});
});
