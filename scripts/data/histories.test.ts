import { describe, expect, it } from 'vitest';
import { book } from './cite.js';
import { excerptText, HISTORIES, quotations, quotePage, quotePages } from './sources/histories.js';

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
		expect(mero!.page).toBe('quotes/X-XMS-1.html');
		const ota = quotations(HISTORIES.find((h) => h.id === 'X-OTA')!);
		expect(ota.map((q) => q.lang)).toEqual([undefined, 'tr']);
		expect(ota[0]!.source.citation).toMatch(/pp\. 34, 58, 135, 19$/);
		expect(ota[1]!.page).toBe('quotes/X-OTA-2.html');
	});
});

describe('quotation pages', () => {
	it('are in the quotation’s language, the rest in English, the text escaped', () => {
		const html = quotePage(['a < b & “c”', 'd'], 'fr', {
			citation: 'X & Y',
			url: 'https://e.g/?a=1&b=2'
		});
		expect(html).toContain('<html lang="fr">');
		expect(html).toContain('<blockquote><p>a &lt; b &amp; “c”</p><p>d</p></blockquote>');
		expect(html).toContain('<footer lang="en">');
		expect(html).toContain('href="https://e.g/?a=1&amp;b=2">X &amp; Y</a>');
		expect(html).toContain('translate.google.com/?sl=fr&amp;text=a%20%3C%20b');
		expect(html).toContain('>Back to ChronoFX</a>');
	});
	it('exist for every quotation not in English, and only those', () => {
		const pages = quotePages();
		const foreign = HISTORIES.flatMap((h) => quotations(h).filter((q) => q.lang));
		expect(pages.size).toBe(foreign.length);
		expect(pages.get('quotes/X-XMS-1.html')).toContain('Les deux frères');
	});
});
