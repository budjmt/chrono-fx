import { describe, expect, it } from 'vitest';
import { book } from './cite.js';
import { excerptText, HISTORIES, quotations } from './sources/histories.js';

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

describe('quotations', () => {
	it('put passages next to each other from one work together, with all their pages', () => {
		const [mero] = quotations(HISTORIES.find((h) => h.id === 'X-XMS')!);
		expect(quotations(HISTORIES.find((h) => h.id === 'X-XMS')!)).toHaveLength(1);
		expect(mero!.paragraphs).toHaveLength(3);
		expect(mero!.source.citation).toMatch(/Revue numismatique, 166, 175–198, p\. 179$/);
		const ota = quotations(HISTORIES.find((h) => h.id === 'X-OTA')!);
		expect(ota.map((q) => q.lang)).toEqual([undefined, 'tr']);
		expect(ota[0]!.source.citation).toMatch(/pp\. 34, 58, 135, 19$/);
	});
});
