import { afterEach, describe, expect, it, vi } from 'vitest';
import opentype from 'opentype.js';
import subsetFont from 'subset-font';
import { buildSignFont } from './sign-font.js';

describe('buildSignFont', () => {
	it('makes a WOFF2 font with a glyph for each sign', async () => {
		const square =
			'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M0 0h10v10H0z"/></svg>';
		const woff2 = await buildSignFont([
			{ char: '⃁', svg: square },
			{ char: '⃂', svg: square }
		]);
		expect(woff2.subarray(0, 4).toString('latin1')).toBe('wOF2');
		// Back to a plain font, to read its character map.
		const sfnt = await subsetFont(woff2, '⃁⃂⃃', { targetFormat: 'sfnt' });
		const font = opentype.parse(
			sfnt.buffer.slice(sfnt.byteOffset, sfnt.byteOffset + sfnt.byteLength)
		);
		expect(font.charToGlyphIndex('⃁')).toBeGreaterThan(0);
		expect(font.charToGlyphIndex('⃂')).toBeGreaterThan(0);
		expect(font.charToGlyphIndex('⃃')).toBe(0);
	});

	afterEach(() => vi.useRealTimers());
	it('makes the same bytes whenever it is built', async () => {
		const sign = {
			char: '⃁',
			svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M0 0h10v10H0z"/></svg>'
		};
		vi.useFakeTimers({ toFake: ['Date'], now: Date.UTC(2026, 5, 1) });
		const before = await buildSignFont([sign]);
		vi.setSystemTime(Date.UTC(2027, 5, 1));
		expect((await buildSignFont([sign])).equals(before)).toBe(true);
	});
});
