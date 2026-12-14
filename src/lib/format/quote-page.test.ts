import { describe, expect, it } from 'vitest';
import { quotePage } from './quote-page.js';

describe('quotePage', () => {
	const html = quotePage(
		['a < b & “c”', 'd'],
		'fr',
		{ citation: 'X & Y', url: 'https://e.g/?a=1&b=2' },
		'https://app/?x=1&y=2'
	);
	it('is in the quotation’s language, every paragraph of it, the text escaped', () => {
		expect(html).toContain('<html lang="fr">');
		expect(html).toContain('<blockquote><p>a &lt; b &amp; “c”</p><p>d</p></blockquote>');
	});
	it('marks its citation, note and way back as English', () => {
		expect(html).toContain('<footer lang="en">');
		expect(html).toContain('href="https://e.g/?a=1&amp;b=2">X &amp; Y</a>');
		expect(html).toContain('translate.google.com/?sl=fr&amp;text=a%20%3C%20b');
		expect(html).toContain('href="https://app/?x=1&amp;y=2"');
		expect(html).toContain('>Back to ChronoFX</a>');
	});
});
