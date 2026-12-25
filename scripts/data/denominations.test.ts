import { describe, expect, it } from 'vitest';
import type { Currency } from '../../src/lib/domain/types.js';
import {
	denominationGroups,
	denominationsByCurrency,
	infoboxDenominations,
	singular,
	withCommemoratives,
	withCurated,
	withEnded
} from './denominations.js';
import { COINS_AND_NOTES, COMMEMORATIVES } from './sources/coins-and-notes.js';
import { ENDED_PIECES } from './sources/ended-coins-and-notes.js';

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

	it('reads the templates that write an amount', () => {
		const items = (raw: string) => denominationGroups(raw, 'current')[0]!.items;
		expect(items('1, 25 cents, {{val|p=$|1}}, {{val|p=$|1000}}, ₡{{val|20000}}')).toEqual([
			'1 cent',
			'25 cents',
			'$1',
			'$1000',
			'₡20,000'
		]);
		expect(items('{{shilingi|50}}, {{shilingi|1,000}}')).toEqual(['50/=', '1,000/=']);
		expect(items('{{KRW|1,000}}, {{RUB|5}}')).toEqual(['₩1,000', '₽5']);
		// Left bare, for the currency's symbol.
		expect(items('{{Currency|10|RSD|linked=no}}, {{Currency|1,000|RSD|linked=no}}')).toEqual([
			'10',
			'1,000'
		]);
		expect(items('1 and 5 centésimos, {{frac|1|10}}, {{1/4}}, and 1 balboa')).toEqual([
			'1 centésimo',
			'5 centésimos',
			'1/10 balboa',
			'¼ balboa',
			'1 balboa'
		]);
	});

	it('gives numbers with no unit to come the sign before them', () => {
		expect(denominationGroups('c.10, 20, 50; Bs1, 2, 5', 'current')[0]!.items).toEqual([
			'c.10',
			'c.20',
			'c.50',
			'Bs1',
			'Bs2',
			'Bs5'
		]);
	});

	it('reads on over a line broken after a comma', () => {
		expect(denominationGroups('1, 5 centimes, 1, 5,\n20, 50 francs', 'current')).toEqual([
			{
				use: 'current',
				items: ['1 centime', '5 centimes', '1 franc', '5 francs', '20 francs', '50 francs']
			}
		]);
		// Not into the next item of a list.
		expect(denominationGroups('\n* 1 cent,\n* $1', 'common')[0]!.items).toEqual(['1 cent', '$1']);
	});

	it('reads a thousand written with a point', () => {
		expect(denominationGroups('500, 1.000 ouguiya', 'current')[0]!.items).toEqual([
			'500 ouguiya',
			'1,000 ouguiya'
		]);
	});
});

describe('singular', () => {
	it('drops the plural after one, or less', () => {
		expect(singular('1 pesos dominicanos')).toBe('1 peso dominicano');
		expect(singular('1 meticais')).toBe('1 metical');
		expect(singular('½ dinars')).toBe('½ dinar');
		expect(singular('1 fils')).toBe('1 fils');
		expect(singular('5 rials')).toBe('5 rials');
		expect(singular('1 pence')).toBe('1 penny');
		expect(singular('1 lisente')).toBe('1 sente');
		expect(singular('1 quetzales')).toBe('1 quetzal');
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

	it('reads those used, not said how commonly, only when asked', () => {
		const box = {
			used_coins: '5, 10 cents',
			used_banknotes: '$1',
			rarely_used_banknotes: '$2'
		};
		expect(infoboxDenominations(box, true)).toEqual({
			banknotes: [
				{ use: 'current', items: ['$1'] },
				{ use: 'rare', items: ['$2'] }
			],
			coins: [{ use: 'current', items: ['5 cents', '10 cents'] }]
		});
		expect(infoboxDenominations(box)).toEqual({ banknotes: [{ use: 'rare', items: ['$2'] }] });
	});

	it('links an article, not a section of one', () => {
		expect(
			infoboxDenominations({
				frequently_used_coins: '1',
				coin_article: '[[Zimbabwean bond coins#Banknotes]]'
			})!.coinArticle
		).toBe('Zimbabwean bond coins');
	});
});

describe('denominationsByCurrency', () => {
	const currency = (id: string, more: Partial<Currency>) =>
		({ id, code: id, name: id, issuers: [], eras: [], wiki: 'Polish złoty', ...more }) as Currency;

	it('gives a shared infobox to the currency in use whose code it carries', () => {
		const boxes = new Map([['Polish złoty', { iso_code: 'PLN', used_coins: '1 gr, 1 zł' }]]);
		const out = denominationsByCurrency(
			[currency('PLN', { iso: 'PLN' }), currency('X-PLO', { validTo: 1841 })],
			boxes
		);
		expect(Object.keys(out)).toEqual(['PLN']);
	});

	it('gives an ended currency’s pieces their years, and leaves out another’s (R-133)', () => {
		const wiki = 'Angolan escudo';
		const boxes = new Map([[wiki, { used_coins: '1, 5 escudos', used_banknotes: '20 escudos' }]]);
		const out = denominationsByCurrency(
			[
				currency('X-AOE', { wiki, validFrom: 1958, validTo: 1977 }),
				currency('X-AOP', { wiki, validFrom: 1914, validTo: 1928 })
			],
			boxes
		);
		const years = '1958–1977';
		expect(out).toEqual({
			'X-AOE': {
				coins: [{ years, use: 'current', items: ['1 escudo', '5 escudos'] }],
				banknotes: [{ years, use: 'current', items: ['20 escudos'] }]
			}
		});
	});

	it('leaves out an ended currency’s used pieces until they are looked at', () => {
		const boxes = new Map([['Polish złoty', { used_coins: '1 gr' }]]);
		expect(denominationsByCurrency([currency('X-NEW', { validTo: 1900 })], boxes)).toEqual({});
	});
});

describe('withEnded', () => {
	const found = {
		coins: [{ use: 'current' as const, items: ['1¢'] }],
		banknotes: [{ use: 'rare' as const, items: ['$1'] }]
	};

	it('keeps the lists named, with their own years or the currency’s', () => {
		expect(withEnded(found, { coins: {}, banknotes: { years: '1920–1930' } }, '1900–1930')).toEqual(
			{
				coins: [{ years: '1900–1930', use: 'current', items: ['1¢'] }],
				banknotes: [{ years: '1920–1930', use: 'rare', items: ['$1'] }]
			}
		);
		expect(withEnded(found, { coins: { years: null } }, '1900–1930')).toEqual({
			coins: [{ use: 'current', items: ['1¢'] }]
		});
	});

	it('gives none where the infobox is about another currency', () => {
		expect(withEnded(found, { not: 'Another’s' }, '1900–1930')).toBeUndefined();
	});
});

describe('ENDED_PIECES', () => {
	it('leaves out pieces never used', () => {
		const notes = ENDED_PIECES.DDM as { banknotes: { groups: { items: string[] }[] } };
		expect(notes.banknotes.groups[0]!.items).not.toContain('M200');
		expect(ENDED_PIECES['X-XCD']).not.toHaveProperty('coins');
	});
});

describe('withCurated', () => {
	const cite = { citation: 'Bank', url: 'https://bank.example', quote: 'q' };

	it('replaces the list it has, says where it is from, and keeps the other', () => {
		expect(
			withCurated(
				{
					banknotes: [{ use: 'common', items: ['$1', '$5'] }],
					coins: [{ use: 'common', items: ['5 cents'] }]
				},
				{
					banknotes: {
						groups: [{ use: 'current', items: ['$5'] }],
						cites: [cite],
						read: '2026-12-19'
					}
				}
			)
		).toEqual({
			banknotes: [{ use: 'current', items: ['$5'] }],
			coins: [{ use: 'common', items: ['5 cents'] }],
			sources: [
				{ of: 'banknotes', citation: 'Bank', url: 'https://bank.example', read: '2026-12-19' }
			]
		});
	});
});

describe('withCommemoratives', () => {
	const cite = { citation: 'Bank', url: 'https://bank.example', quote: 'q' };

	it('gives those a list marks a group of their own, and drops a group left empty', () => {
		expect(
			withCommemoratives(
				{
					banknotes: [
						{ use: 'common', items: ['$20'] },
						{ use: 'rare', items: ['$20 (Commemorative)', '$150 (Commemorative note)'] }
					]
				},
				undefined
			)
		).toEqual({
			banknotes: [
				{ use: 'common', items: ['$20'] },
				{ use: 'commemorative', items: ['$20', '$150'] }
			]
		});
	});

	it('moves or adds those named, with their note and source', () => {
		const named = {
			items: ['20 rupees'],
			note: 'Issued for circulation',
			cites: [cite],
			read: 'd'
		};
		const group = { use: 'commemorative', note: 'Issued for circulation', items: ['20 rupees'] };
		const sources = [
			{ of: 'coins', citation: 'Bank', url: cite.url, read: 'd', commemorative: true }
		];
		expect(
			withCommemoratives(
				{ coins: [{ use: 'current', items: ['10 rupees', '20 rupees'] }] },
				{ coins: named }
			)
		).toEqual({ coins: [{ use: 'current', items: ['10 rupees'] }, group], sources });
		expect(
			withCommemoratives({ coins: [{ use: 'current', items: ['1 rupee'] }] }, { coins: named })
		).toEqual({ coins: [{ use: 'current', items: ['1 rupee'] }, group], sources });
	});

	it('leaves a list with none as it is', () => {
		const d = { coins: [{ use: 'common' as const, items: ['5c'] }] };
		expect(withCommemoratives(d, undefined)).toEqual(d);
	});
});

describe('COINS_AND_NOTES', () => {
	it('leaves out the notes withdrawn in Sudan and Korea’s Olympic note', () => {
		expect(COINS_AND_NOTES.SDG!.banknotes!.groups[0]!.items).not.toContain('LS 50');
		expect(COINS_AND_NOTES.KRW!.banknotes!.groups[0]!.items).not.toContain('₩2,000');
		expect(COMMEMORATIVES.KRW!.banknotes!.items).toEqual(['₩2,000']);
	});

	it('has the 2 kina coin and Guinea’s 25 and 50 franc notes as withdrawn', () => {
		const past = (groups: { use: string; items: string[] }[]) =>
			groups.filter((g) => g.use === 'past').flatMap((g) => g.items);
		expect(past(COINS_AND_NOTES.PGK!.coins!.groups)).toEqual(['1t', '2t', 'K2']);
		expect(past(COINS_AND_NOTES.GNF!.banknotes!.groups)).toEqual(['25 francs', '50 francs']);
	});
});
