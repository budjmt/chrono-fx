import { describe, expect, it } from 'vitest';
import { book } from './cite.js';
import { excerptText, HISTORIES, quotePage, quotePages } from './sources/histories.js';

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

describe('passage pages', () => {
	it('are in the passage’s language, the source line in English, the text escaped', () => {
		const html = quotePage('a < b & “c”', 'fr', { citation: 'X & Y', url: 'https://e.g/?a=1&b=2' });
		expect(html).toContain('<html lang="fr">');
		expect(html).toContain('<p>a &lt; b &amp; “c”</p>');
		expect(html).toContain('<footer lang="en">');
		expect(html).toContain('href="https://e.g/?a=1&amp;b=2">X &amp; Y</a>');
		expect(html).toContain('translate.google.com/?sl=fr&amp;text=a%20%3C%20b');
	});
	it('exist for every passage not in English, and only those', () => {
		const pages = quotePages();
		const foreign = HISTORIES.flatMap((h) => h.excerpts.filter((e) => e.lang));
		expect(pages.size).toBe(foreign.length);
		expect(pages.get('quotes/X-XMS-1.html')).toContain('Les Mérovingiens');
	});
});
