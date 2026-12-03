import { describe, expect, it } from 'vitest';
import { choosePictures, flagIn, flagOver, infoboxImages } from './icons.js';
import type { Currency } from '../../src/lib/domain/types.js';
import type { FlagStatement } from './sources/wikimedia.js';

const s = (file: string, start?: number, end?: number, rank: FlagStatement['rank'] = 'normal') =>
	({ code: 'DE', item: 'Q183', file, start, end, rank }) as FlagStatement;

describe('flagOver', () => {
	const s = (file: string, start?: number, end?: number) => ({
		code: 'AF',
		item: 'Q889',
		file,
		...(start !== undefined ? { start } : {}),
		...(end !== undefined ? { end } : {}),
		rank: 'normal' as const
	});
	it('picks the flag in force for most of the years, not the last year’s', () => {
		const flags = [s('1930.svg', 1930, 1973), s('1974.svg', 1974, 2001), s('2002.svg', 2002)];
		expect(flagOver(flags, 1927, 2002)?.file).toBe('1930.svg');
		expect(flagOver(flags, 1995, 2002)?.file).toBe('1974.svg');
		expect(flagOver(flags, 1900, 1920)).toBeUndefined();
	});
});

describe('flagIn', () => {
	const flags = [
		s('Flag of Germany (3-2).svg', 1919, 1933),
		s('Flag of Germany (1935–1945).svg', 1935, 1945),
		s('Merchant flag of Germany (1946–1949).svg', 1947, 1949),
		s('Flag of Germany.svg', 1949, undefined, 'preferred'),
		s('Undated.svg')
	];

	it('picks the flag in force in the year, latest start first', () => {
		expect(flagIn(flags, 1925)?.file).toBe('Flag of Germany (3-2).svg');
		expect(flagIn(flags, 1949)?.file).toBe('Flag of Germany.svg');
		expect(flagIn(flags, 2001)?.file).toBe('Flag of Germany.svg');
	});

	it('never picks an excluded flag or an undated one', () => {
		expect(flagIn(flags, 1940)).toBeUndefined();
		expect(flagIn([s('Undated.svg')], 2000)).toBeUndefined();
	});
});

describe('infoboxImages', () => {
	it('classifies banknotes and coins and names generic titles after the currency', () => {
		const box = {
			image_1: '100 som 2016 ob.jpg',
			image_title_1: '100&nbsp;som note (2016)',
			image_2: 'File:Coins.png',
			image_title_2: "''Coins''",
			image_3: '',
			image_title_3: 'A missing picture'
		};
		expect(infoboxImages(box, 'Kyrgyz Som')).toEqual([
			{ kind: 'note', file: '100 som 2016 ob.jpg', alt: '100 som note (2016)' },
			{ kind: 'coin', file: 'Coins.png', alt: 'Kyrgyz Som coins' }
		]);
	});
});

describe('choosePictures', () => {
	const cur = (id: string, issuer: string, validTo?: number) =>
		({
			id,
			name: id,
			aliases: [],
			issuers: [issuer],
			region: 'europe',
			validTo
		}) as unknown as Currency;
	const de = [
		s('Flag of Germany (3-2).svg', 1919, 1933),
		s('Flag of Germany.svg', 1949, undefined, 'preferred')
	];
	const names = (t: string) => t;

	it('gives the latest currency of an issuer with none current its current flag', () => {
		// Ids without a curated picture (DEM has a coin).
		const p = choosePictures(
			[cur('X-DE-1', 'DE', 1925), cur('X-DE-2', 'DE', 2001)],
			names,
			de,
			new Map()
		);
		expect(p.get('X-DE-2')?.primary).toMatchObject({ kind: 'flag', territory: 'DE' });
		// The dated flag since 1949 is today's flag: shown once.
		expect(p.get('X-DE-2')?.all).toHaveLength(1);
		expect(p.get('X-DE-1')?.primary?.kind).toBe('era-flag');
	});

	it('shows a period flag only when no other currency shows the same flag', () => {
		const ao = [{ ...s('Flag of Angola.svg', 1975), code: 'AO', item: 'Q916' }];
		const p = choosePictures(
			[cur('AOA', 'AO'), cur('AON', 'AO', 1999), cur('AOR', 'AO', 1999)],
			names,
			ao,
			new Map([
				['AON', { image_1: 'Note.jpg', image_title_1: '100 kwanza banknote' }],
				['AOR', { image_1: 'Coin.jpg', image_title_1: '1 kwanza coin' }]
			])
		);
		expect(p.get('AOA')?.primary?.kind).toBe('flag');
		// Angola's flag since 1975 is shared, so the notes, then coins, come first.
		expect(p.get('AON')?.primary).toMatchObject({ kind: 'note', file: 'Note.jpg' });
		expect(p.get('AOR')?.primary).toMatchObject({ kind: 'coin', file: 'Coin.jpg' });
		// The gallery still has the flag of the time.
		expect(p.get('AON')?.all.map((x) => x.kind)).toEqual(['note', 'era-flag']);
	});

	it('uses a unique period flag before a banknote', () => {
		const p = choosePictures(
			[cur('X-DEM-1920', 'DE', 1925), cur('X-DEM-2001', 'DE', 2001)],
			names,
			de,
			new Map([['X-DEM-1920', { image_1: 'N.jpg', image_title_1: 'Banknote' }]])
		);
		expect(p.get('X-DEM-1920')?.primary).toMatchObject({
			kind: 'era-flag',
			file: 'Flag of Germany (3-2).svg'
		});
		expect(p.get('X-DEM-1920')?.all.map((x) => x.kind)).toEqual(['era-flag', 'note']);
	});
});
