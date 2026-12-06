import { describe, expect, it } from 'vitest';
import { denominationGroups, infoboxDenominations, singular } from './denominations.js';

describe('denominationGroups', () => {
	it('reads links, footnotes and a withdrawn line of its own', () => {
		expect(
			denominationGroups(
				"[[United States two-dollar bill|$2]]<br/>'''Discontinued, but still legal tender''': [[United States five-hundred-dollar bill|$500]], [[United States one-thousand-dollar bill|$1,000]]",
				'rare'
			)
		).toEqual([
			{ use: 'rare', items: ['$2'] },
			{ use: 'past', note: 'Discontinued, but still legal tender', items: ['$500', '$1,000'] }
		]);
		expect(
			denominationGroups(
				'[[Penny (United States coin)|1¢ (penny)]]{{efn|Minted for collectors only since 2025, but still widely used.}}; [[Nickel (United States coin)|5¢ (nickel)]]',
				'common'
			)
		).toEqual([{ use: 'common', items: ['1¢ (penny)', '5¢ (nickel)'] }]);
	});

	it('gives bare numbers the unit that follows them', () => {
		expect(denominationGroups('1, 10, 50 tyiyn, 1, 5, 10, 2,000 som', 'rare')[0]!.items).toEqual([
			'1 tyiyn',
			'10 tyiyn',
			'50 tyiyn',
			'1 som',
			'5 som',
			'10 som',
			'2,000 som'
		]);
		expect(denominationGroups('1, 2 & 5 groschen', 'common')[0]!.items).toEqual([
			'1 groschen',
			'2 groschen',
			'5 groschen'
		]);
		expect(denominationGroups('1, 2, 20 25 dirams', 'rare')[0]!.items).toEqual([
			'1 diram',
			'2 dirams',
			'20 dirams',
			'25 dirams'
		]);
	});

	it('reads fractions, digit groups, sign templates and list templates', () => {
		expect(denominationGroups('100 baisa, {{frac|1|2}}, 1, 5 rials', 'common')[0]!.items).toEqual([
			'100 baisa',
			'½ rial',
			'1 rial',
			'5 rials'
		]);
		expect(denominationGroups('{{gaps|10|000}}&nbsp;P, ƒ2 1/2', 'common')[0]!.items).toEqual([
			'10,000 P',
			'ƒ2½'
		]);
		expect(
			denominationGroups('[[Indian 1-rupee coin|{{INR}}1]], 2{{Cifrão}}50', 'common')[0]!.items
		).toEqual(['₹1', '2$50']);
		expect(
			denominationGroups(
				'{{cslist <!-- note -->\n | [[Bank of England £5 note|£5]]\n | [[Bank of England £10 note|£10]]{{efn|name=x}}\n }}',
				'common'
			)[0]!.items
		).toEqual(['£5', '£10']);
	});
});

describe('singular', () => {
	it('drops the plural after one, or less', () => {
		expect(singular('1 pesos dominicanos')).toBe('1 peso dominicano');
		expect(singular('1 meticais')).toBe('1 metical');
		expect(singular('½ dinars')).toBe('½ dinar');
		expect(singular('1 fils')).toBe('1 fils');
		expect(singular('5 rials')).toBe('5 rials');
	});
});

describe('infoboxDenominations', () => {
	it('keeps the articles about them, and nothing for an infobox without any', () => {
		expect(
			infoboxDenominations({
				frequently_used_banknotes: '¥1,000, ¥5,000',
				banknote_article: '[[Banknotes of the Japanese yen]]'
			})
		).toEqual({
			banknotes: [{ use: 'common', items: ['¥1,000', '¥5,000'] }],
			banknoteArticle: 'Banknotes of the Japanese yen'
		});
		expect(infoboxDenominations({ rarely_used_coins: '' })).toBeUndefined();
	});
});
