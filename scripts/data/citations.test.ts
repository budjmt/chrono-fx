import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { checkCitationsRemembered, pageText, quotes, WIKI_CACHE, workbookText } from './cite.js';
import { allCitations } from './citations.js';

describe('curated data citations', () => {
	it('every entry cites a source with a quote', () => {
		for (const { label, cite } of allCitations()) {
			expect(cite.url, label).toMatch(/^https:\/\//);
			for (const q of quotes(cite)) expect(q.trim(), label).not.toBe('');
		}
	});

	// The source texts are cached locally by `pnpm data:citations` (not committed), so CI skips this.
	// What `pnpm data:citations` passed isn't read again, unless it or its text has changed since. With
	// nothing remembered, all are, which is slower than the default 5 s under a full run.
	// Those from books are in citations-books.test.ts: apart, the two run at once.
	it.skipIf(!existsSync(WIKI_CACHE))(
		'every quote from a text or an article appears in it',
		() => {
			const cites = allCitations().filter(({ cite }) => !cite.book);
			expect(checkCitationsRemembered(cites, false).problems).toEqual([]);
		},
		60_000
	);
});

describe('web page citations, checked against the page’s text', () => {
	it('drops markup: inline without a space, blocks as breaks, scripts entirely', () => {
		const text = pageText(
			'<p>the <em>aurelianus</em>, the weight of which&nbsp;had been raised to 1/80</p><p>Next</p>' +
				'<script>var a = "<p>no</p>";</script><p>Caf&eacute; &#8217;20 for 1&#x2019;</p>'
		);
		expect(text).toContain('the aurelianus, the weight of which had been raised to 1/80');
		expect(text).toMatch(/1\/80\s+Next/);
		expect(text).not.toContain('var a');
		expect(text).toContain('Café ’20 for 1’');
	});

	it('writes a workbook a line per row, with its day numbers as dates', () => {
		expect(
			workbookText(
				[
					{ B: 'Date', C: 'Rate' },
					{ B: '34283', C: '416170.29' }
				],
				'B'
			)
		).toBe('Date Rate\n1993-11-10 416170.29');
	});
});
