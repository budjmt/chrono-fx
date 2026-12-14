import { describe, expect, it } from 'vitest';
import { newestFirst, pictureYear, yearsIn } from './picture-year';

const modern = { from: 1831, to: 2002 };
const ancient = { from: -117, to: 1912 };

describe('yearsIn', () => {
	it('reads a year after a comma and a range', () => {
		expect(
			yearsIn('A 1000 cruzados banknote from 1987, featuring Machado', { from: 1986, to: 1989 })
		).toEqual([[1987, 1987]]);
		expect(yearsIn('Gros tournois of Louis IX, 1266–1270', { from: 1258, to: 1795 })).toEqual([
			[1266, 1270]
		]);
		expect(
			yearsIn('Coin of Shah Alam II, Ahmadnagar Mint, 1806-37', { from: 1540, to: 1835 })
		).toEqual([[1806, 1837]]);
	});
	it('completes a shortened second year', () => {
		expect(
			yearsIn('Gold dinar of Sulayman ibn Abd al-Malik, 716–17 CE', { from: 697, to: 750 })
		).toEqual([[716, 717]]);
	});
	it('takes BCE years as astronomical', () => {
		expect(yearsIn('Denarius with the head of Roma, 194–190 BCE', { from: -210, to: 388 })).toEqual(
			[[-193, -189]]
		);
	});
	it('does not take face values or catalogue numbers for years', () => {
		expect(yearsIn('1,000 francs banknote', modern)).toEqual([]);
		expect(yearsIn('1000 Franc Note.jpg', modern)).toEqual([]);
		expect(
			yearsIn('Qianlong Tongbao 1 cash coin of the Qing dynasty (1736–1795)', ancient)[0]
		).toEqual([1736, 1795]);
		expect(yearsIn('A string of 200 cash coins of the Northern Song dynasty', ancient)).toEqual([]);
		expect(
			yearsIn('Monnaie - Haïti, 1 centime, Paris, 1895 - btv1b113370739 (1 of 2)', modern)
		).toEqual([[1895, 1895]]);
	});
	it('puts a number with a word after it last', () => {
		expect(yearsIn('2000 rupees note, 2018', { from: 1835, to: 2026 })).toEqual([
			[2018, 2018],
			[2000, 2000]
		]);
	});
});

describe('pictureYear', () => {
	it('dates flags by the last year they flew in the currency’s life', () => {
		expect(pictureYear({ kind: 'flag', alt: 'Flag of Belgium' }, modern)).toBe(2002);
		expect(
			pictureYear({ kind: 'era-flag', alt: 'Flag of Spain, 1874–1931' }, { from: 1800, to: 2002 })
		).toBe(1931);
		expect(
			pictureYear({ kind: 'era-flag', alt: 'Flag of Peru, since 1825' }, { from: 1863, to: 1985 })
		).toBe(1985);
	});
	it('falls back to the file name, then to the currency’s last year', () => {
		expect(
			pictureYear(
				{ kind: 'note', alt: 'S/. 20 banknote obverse', file: '20 soles de 1879.JPG' },
				{ from: 1863, to: 1985 }
			)
		).toBe(1879);
		expect(pictureYear({ kind: 'coin', alt: '1 franc coin' }, modern)).toBe(2002);
		expect(
			pictureYear(
				{
					kind: 'coin',
					alt: '1 Deutsche Mark coin',
					file: '1-DM-Münze v. u. r. (2023-05-16 Sp 2).JPG'
				},
				{ from: 1948, to: 2002 }
			)
		).toBe(2002);
		expect(pictureYear({ kind: 'coin', alt: '1 franc coin' }, modern, 1922)).toBe(1922);
	});
});

describe('newestFirst', () => {
	it('sorts newest first, flags first among equals, otherwise keeping the order', () => {
		const list = [
			{ kind: 'coin', alt: '40 francs coin, 1835' },
			{ kind: 'note', alt: '1,000 francs banknote' },
			{ kind: 'flag', alt: 'Flag of Belgium' },
			{ kind: 'coin', alt: '1 franc coin, 1922' }
		];
		expect(newestFirst(list, modern).map((p) => p.alt)).toEqual([
			'Flag of Belgium',
			'1,000 francs banknote',
			'1 franc coin, 1922',
			'40 francs coin, 1835'
		]);
	});
});
