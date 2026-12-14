import { describe, expect, it } from 'vitest';
import { book } from './cite.js';
import { excerptText, HISTORIES } from './sources/histories.js';

describe('histories', () => {
	it('show the source’s words alone, parts joined where some are left out', () => {
		expect(excerptText(book('blet-lemarquand-2010', 179, 'a'))).toBe('a');
		expect(excerptText(book('blet-lemarquand-2010', 179, ['a', 'b']))).toBe('a […] b');
	});
	it('quote a source for every excerpt', () => {
		for (const h of HISTORIES)
			for (const e of h.excerpts) expect(e.cite.quote, `${h.id}`).toBeTruthy();
	});
});
