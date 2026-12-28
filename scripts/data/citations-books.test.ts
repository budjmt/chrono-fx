import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
	BOOK_CACHE,
	BOOKS,
	book,
	checkCitations,
	checkCitationsRemembered,
	findInBook,
	readBooks,
	WIKI_CACHE
} from './cite.js';
import { allCitations } from './citations.js';

describe('book citations, checked against the PDF', () => {
	// The books' text is cached locally by `pnpm data:citations` (not committed), so CI skips this.
	// As in citations.test.ts, which has the rest of the citations, what passed before isn't read
	// again: apart, the two run at once.
	it.skipIf(!existsSync(WIKI_CACHE))(
		'every quote from a book appears in it',
		() => {
			const cites = allCitations().filter(({ cite }) => cite.book);
			expect(checkCitationsRemembered(cites, false).problems).toEqual([]);
		},
		60_000
	);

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
