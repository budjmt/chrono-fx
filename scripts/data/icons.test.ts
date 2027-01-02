import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import sharp from 'sharp';
import {
	BLANK_BACKS,
	cachedPicture,
	captionOf,
	choosePictures,
	drawingAt,
	flagIn,
	flagOver,
	infoboxImages,
	jpegInPdf,
	mayShow,
	objectBox,
	OTHER_SIDES
} from './icons.js';
import type { Currency } from '../../src/lib/domain/types.js';
import type { FlagStatement } from './sources/wikimedia.js';

const s = (file: string, start?: number, end?: number, rank: FlagStatement['rank'] = 'normal') =>
	({ code: 'DE', item: 'Q183', file, start, end, rank }) as FlagStatement;

describe('drawingAt', () => {
	const svg = Buffer.from(
		'<svg xmlns="http://www.w3.org/2000/svg" width="40" height="20"><path d="M10 5h20v10h-20z"/></svg>'
	);
	const corner = async (png: Buffer) => {
		const { data, info } = await sharp(png)
			.ensureAlpha()
			.raw()
			.toBuffer({ resolveWithObject: true });
		return { width: info.width, height: info.height, rgba: [...data.subarray(0, 4)] };
	};

	it('draws a small drawing large, on nothing', async () => {
		expect(await corner(await drawingAt(svg, 200))).toEqual({
			width: 200,
			height: 100,
			rgba: [0, 0, 0, 0]
		});
	});

	it('puts one on a ground, with a margin', async () => {
		expect(await corner(await drawingAt(svg, 200, '#ffffff'))).toEqual({
			width: 260,
			height: 160,
			rgba: [255, 255, 255, 255]
		});
	});
});

describe('captionOf', () => {
	it('gives a picture one other side, which is no picture’s own front', () => {
		const others = Object.values(OTHER_SIDES).map((o) => o.file);
		expect(new Set(others).size).toBe(others.length);
		for (const [front, { file }] of Object.entries(OTHER_SIDES)) {
			expect(file).not.toBe(front);
			expect(OTHER_SIDES[file]).toBeUndefined();
		}
	});
	it('says that a back is blank only where a source does', () => {
		const file = 'LIB-10A-Republic of Liberia-25 cents (1880).jpg';
		expect(captionOf('25 cents, 1880', file)).toBe('25 cents, 1880. The back is blank.');
		expect(captionOf('25 cents, 1880.', file)).toBe('25 cents, 1880. The back is blank.');
		expect(captionOf('1 dollar', 'Another note.jpg')).toBe('1 dollar');
		for (const [name, b] of Object.entries(BLANK_BACKS)) {
			expect(b.quote, name).not.toBe('');
			expect(b.source, name).not.toBe('');
			expect(b.url, name).toMatch(/^https?:/);
		}
	});
});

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

	it('shows a curated object for a unit that was never a coin or a note', () => {
		// X-XBS's is a Babylonian duck weight (CURRENCY_IMAGES); it has no issuer, so no flag.
		const p = choosePictures([{ ...cur('X-XBS', 'XX'), issuers: [] }], names, [], new Map());
		expect(p.get('X-XBS')?.primary).toMatchObject({ kind: 'object', round: false });
		// Its GALLERY_IMAGES follow it, never in its place: coins struck later, then weights, the
		// Code of Hammurabi, the silver ring of about 2250 BCE and Urukagina's cone of about 2350 BCE.
		expect(p.get('X-XBS')?.all.map((x) => x.kind)).toEqual([
			'object',
			'coin',
			'coin',
			'coin',
			'coin',
			'object',
			'object',
			'object',
			'object',
			'object'
		]);
	});

	it('keeps a note marked `icon: false` to the gallery', () => {
		// LTT's 1 talonas of 1992 (GALLERY_IMAGES): its icon is the infobox's note, not given here.
		const p = choosePictures([{ ...cur('LTT', 'XX'), issuers: [] }], names, [], new Map());
		expect(p.get('LTT')?.all.map((x) => x.kind)).toEqual(['note']);
		expect(p.get('LTT')?.primary).toBeUndefined();
	});

	it('shows a period flag only when no other currency shows the same flag', () => {
		const ao = [{ ...s('Flag of Angola.svg', 1975), code: 'AO', item: 'Q916' }];
		const p = choosePictures(
			[cur('AOA', 'AO'), cur('X-AO-1', 'AO', 1999), cur('X-AO-2', 'AO', 1999)],
			names,
			ao,
			new Map([
				['X-AO-1', { image_1: 'Note.jpg', image_title_1: '100 kwanza banknote' }],
				['X-AO-2', { image_1: 'Coin.jpg', image_title_1: '1 kwanza coin' }]
			])
		);
		expect(p.get('AOA')?.primary?.kind).toBe('flag');
		// Angola's flag since 1975 is shared, so the notes, then coins, come first.
		expect(p.get('X-AO-1')?.primary).toMatchObject({ kind: 'note', file: 'Note.jpg' });
		expect(p.get('X-AO-2')?.primary).toMatchObject({ kind: 'coin', file: 'Coin.jpg' });
		// The gallery still has the flag of the time.
		expect(p.get('X-AO-1')?.all.map((x) => x.kind)).toEqual(['note', 'era-flag']);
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

/** A white picture with dark rectangles [x, y, width, height], as RGBA. */
function picture(width: number, height: number, rects: number[][], shade = 40) {
	const px = new Uint8Array(width * height * 4).fill(255);
	for (const [x, y, w, h] of rects)
		for (let j = y!; j < y! + h!; j++)
			for (let i = x!; i < x! + w!; i++) px.set([shade, shade, shade, 255], (j * width + i) * 4);
	return px;
}

describe('objectBox', () => {
	it('keeps the obverse of a coin shown beside its reverse', () => {
		const px = picture(200, 100, [
			[10, 10, 80, 80],
			[110, 10, 80, 80]
		]);
		expect(objectBox(px, 200, 100, 4)).toEqual({ left: 10, top: 10, width: 80, height: 80 });
	});

	it('keeps the front of a note shown above its back, however thin the gap', () => {
		const px = picture(200, 200, [
			[10, 5, 180, 90],
			[10, 97, 180, 90]
		]);
		expect(objectBox(px, 200, 200, 4)).toEqual({ left: 10, top: 5, width: 180, height: 90 });
	});

	it('keeps a note whole across a pale band, and a small panel beside its main part', () => {
		// A narrow printed panel, a band of nothing, then the rest of the note.
		const px = picture(300, 120, [
			[0, 10, 40, 100],
			[60, 10, 240, 100]
		]);
		expect(objectBox(px, 300, 120, 4)).toEqual({ left: 0, top: 10, width: 300, height: 100 });
	});

	it('trims a transparent background', () => {
		const px = new Uint8Array(100 * 100 * 4);
		for (let j = 20; j < 70; j++)
			for (let i = 30; i < 80; i++) px.set([200, 150, 50, 255], (j * 100 + i) * 4);
		expect(objectBox(px, 100, 100, 4)).toEqual({ left: 30, top: 20, width: 50, height: 50 });
	});
});

describe('jpegInPdf', () => {
	const jpeg = (width: number, height: number) =>
		sharp({ create: { width, height, channels: 3, background: '#808080' } })
			.jpeg()
			.toBuffer();
	const object = (n: number, width: number, height: number, data: Buffer) =>
		Buffer.concat([
			Buffer.from(
				`${n} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} ` +
					`/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${data.length} >>\nstream\n`,
				'latin1'
			),
			data,
			Buffer.from('\nendstream\nendobj\n', 'latin1')
		]);

	it('takes out the JPEG of the given size, whole', async () => {
		const small = await jpeg(3, 2);
		const large = await jpeg(5, 4);
		const pdf = Buffer.concat([
			Buffer.from('%PDF-1.5\n', 'latin1'),
			object(1, 3, 2, small),
			object(2, 5, 4, large),
			Buffer.from('%%EOF\n', 'latin1')
		]);
		const got = jpegInPdf(pdf, 5, 4);
		expect(got.subarray(0, 2)).toEqual(Buffer.from([0xff, 0xd8]));
		expect(await sharp(got).metadata()).toMatchObject({ width: 5, height: 4 });
	});

	it('refuses a size it does not hold', async () => {
		const pdf = Buffer.concat([Buffer.from('%PDF-1.5\n'), object(1, 3, 2, await jpeg(3, 2))]);
		expect(() => jpegInPdf(pdf, 4, 4)).toThrow(/0 JPEGs of 4×4/);
	});
});

describe('mayShow', () => {
	it('accepts an attribution-only file only when its holder is named', () => {
		expect(mayShow('Guinee-25Sylis.jpg', 'Attribution')).toBe(true);
		expect(mayShow('Nobody named.jpg', 'Attribution')).toBe(false);
	});

	it('accepts the free licenses and no others', () => {
		expect(mayShow('a.jpg', 'CC BY-SA 4.0')).toBe(true);
		expect(mayShow('a.jpg', 'Attribution-NoDerivs')).toBe(false);
		expect(mayShow('a.jpg', 'Fair use')).toBe(false);
	});
});

describe('cachedPicture', () => {
	it('makes a picture once, and leaves no partial file', async () => {
		const dir = mkdtempSync(join(tmpdir(), 'pictures-'));
		try {
			const path = join(dir, 'new', 'a.png');
			let made = 0;
			const make = async () => Buffer.from(`picture ${++made}`);
			expect((await cachedPicture(path, make)).toString()).toBe('picture 1');
			expect((await cachedPicture(path, make)).toString()).toBe('picture 1');
			expect(made).toBe(1);
			expect(readdirSync(join(dir, 'new'))).toEqual(['a.png']);
		} finally {
			rmSync(dir, { recursive: true });
		}
	});
});
