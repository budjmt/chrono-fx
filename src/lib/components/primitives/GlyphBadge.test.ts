import { describe, expect, it } from 'vitest';
import catalog from '../../../../static/data/core/catalog.json' with { type: 'json' };
import { glyphFor } from './GlyphBadge.svelte';

describe('what a badge shows', () => {
	it('is a short symbol without its full stop, or the code', () => {
		expect(glyphFor('BGN', 'лв.')).toEqual({ text: 'лв', code: false });
		expect(glyphFor('X-ABC', 'florins')).toEqual({ text: 'ABC', code: true });
	});

	it('is a sign the app draws, whole, however many letters are under it', () => {
		const drawn = catalog.currencies.filter((c) => 'drawn' in c && c.drawn && c.symbol);
		expect(drawn.map((c) => c.id)).toEqual(
			expect.arrayContaining(['X-DKM', 'X-DEL', 'X-EGR', 'ILR'])
		);
		for (const c of drawn)
			expect(glyphFor(c.id, c.symbol, true), c.id).toEqual({ text: c.symbol, code: false });
	});
});
