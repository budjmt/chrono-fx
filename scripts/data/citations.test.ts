import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
	BOOK_CACHE,
	BOOKS,
	book,
	checkCitations,
	findInBook,
	pageText,
	quotes,
	readBooks,
	WIKI_CACHE,
	workbookText
} from './cite.js';
import { allCitations } from './citations.js';

describe('curated data citations', () => {
	it('every entry cites a source with a quote', () => {
		for (const { label, cite } of allCitations()) {
			expect(cite.url, label).toMatch(/^https:\/\//);
			for (const q of quotes(cite)) expect(q.trim(), label).not.toBe('');
		}
	});

	// The source texts are cached locally by `pnpm data:citations` (not committed), so CI skips this.
	// Reads every cached source: over 1,200 quotes, slower than the default 5 s under a full run.
	it.skipIf(!existsSync(WIKI_CACHE))(
		'every quote appears in its cited source',
		() => {
			expect(checkCitations(allCitations())).toEqual([]);
		},
		60_000
	);
});

describe('book citations, checked against the PDF', () => {
	it('finds a quote over a line-break hyphen, a ligature and a page turn', () => {
		const pages = ['1\nThe ﬁrst hyperinfla-\ntion of the cen-', '2\ntury began here.', '3\nOther.'];
		expect(findInBook(pages, 'The first hyperinflation of the cen', 0)).toBe(0);
		// From page 1 on to page 2, over its number and the broken word.
		expect(findInBook(pages, 'hyperinflation of the century began', 0)).toBe(0);
		expect(findInBook(pages, 'tury began here', 1)).toBe(1);
		// Cited on the wrong page: found where it is.
		expect(findInBook(pages, 'Other', 0)).toBe(2);
		expect(findInBook(pages, 'not in it', 0)).toBeUndefined();
		// A space left after a ligature.
		expect(findInBook(['nothing signiﬁ cant'], 'nothing significant', 0)).toBe(0);
		// Hyphens either side of one letter.
		expect(findInBook(['a pound-a-head tax'], 'a-head tax', 0)).toBe(0);
	});

	// The PDF is held only where it was downloaded (not committed), so CI skips this.
	const pdf = resolve(BOOK_CACHE, '../..', BOOKS['hanke-kwok-2009'].file);
	it.skipIf(!existsSync(pdf))('checks the quote, and the page it is on', () => {
		const quote = 'Zimbabwe experienced the first hyperinflation of the 21st century.';
		const on = (page: number, q = quote) => [
			{ label: 'test', cite: book('hanke-kwok-2009', page, q) }
		];
		readBooks(on(353).map((x) => x.cite));
		expect(checkCitations(on(353))).toEqual([]);
		expect(checkCitations(on(354))).toEqual([
			expect.stringContaining('quote is on p. 353, not p. 354')
		]);
		expect(checkCitations(on(353, 'the first deflation of the 21st century'))).toEqual([
			expect.stringContaining('quote not found')
		]);
	});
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
